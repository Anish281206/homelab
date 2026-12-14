import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { createSupabaseAdminClient } from "../../../../lib/supabase/admin";
import { createSupabaseServerClient, isSupabaseConfigured } from "../../../../lib/supabase/server";

export const runtime = "nodejs";

export async function POST(request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: "Account sign-in is not configured." }, { status: 503 });
  }

  const userClient = await createSupabaseServerClient();
  const { data: claimsData, error: claimsError } = await userClient.auth.getClaims();
  const userId = claimsData?.claims?.sub;

  if (claimsError || !userId) {
    return NextResponse.json({ error: "Sign in to verify this payment." }, { status: 401 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid payment verification request." }, { status: 400 });
  }

  const { razorpay_payment_id: paymentId, razorpay_subscription_id: subscriptionId, razorpay_signature: signature } = body ?? {};
  if (
    typeof paymentId !== "string" ||
    typeof subscriptionId !== "string" ||
    typeof signature !== "string" ||
    !/^[a-f\d]{64}$/i.test(signature)
  ) {
    return NextResponse.json({ error: "Payment verification details are incomplete." }, { status: 400 });
  }

  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret) {
    return NextResponse.json({ error: "Razorpay verification is not configured." }, { status: 503 });
  }

  let admin;
  try {
    admin = createSupabaseAdminClient();
  } catch {
    return NextResponse.json({ error: "Subscription storage is not configured." }, { status: 503 });
  }

  const { data: ownedSubscription, error: lookupError } = await admin
    .from("subscriptions")
    .select("provider_subscription_id")
    .eq("provider_subscription_id", subscriptionId)
    .eq("user_id", userId)
    .maybeSingle();

  if (lookupError) {
    console.error("Could not find subscription for payment verification:", lookupError);
    return NextResponse.json({ error: "Could not verify the subscription owner." }, { status: 500 });
  }
  if (!ownedSubscription) {
    return NextResponse.json({ error: "This subscription does not belong to your account." }, { status: 403 });
  }

  const expected = createHmac("sha256", secret)
    .update(`${paymentId}|${ownedSubscription.provider_subscription_id}`)
    .digest();
  const received = Buffer.from(signature, "hex");

  if (expected.length !== received.length || !timingSafeEqual(expected, received)) {
    return NextResponse.json({ error: "Razorpay payment signature is invalid." }, { status: 400 });
  }

  return NextResponse.json({
    verified: true,
    message: "Payment authorization verified. Your plan will update after Razorpay confirms the subscription."
  });
}
