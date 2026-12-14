import Razorpay from "razorpay";
import { NextResponse } from "next/server";
import { getPlan } from "../../../../lib/plans";
import { createSupabaseAdminClient } from "../../../../lib/supabase/admin";
import { createSupabaseServerClient, isSupabaseConfigured } from "../../../../lib/supabase/server";

export const runtime = "nodejs";

function jsonError(message, status) {
  return NextResponse.json({ error: message }, { status });
}

export async function POST(request) {
  if (!isSupabaseConfigured()) {
    return jsonError("Account sign-in is not configured.", 503);
  }

  const userClient = await createSupabaseServerClient();
  const { data: claimsData, error: claimsError } = await userClient.auth.getClaims();
  const userId = claimsData?.claims?.sub;

  if (claimsError || !userId) return jsonError("Sign in to choose a plan.", 401);

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonError("A valid plan selection is required.", 400);
  }

  const plan = getPlan(body?.planId);
  if (!plan || plan.id === "basic") return jsonError("Choose a paid plan to continue.", 400);

  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  const providerPlanId = process.env[`RAZORPAY_PLAN_ID_${plan.id.toUpperCase()}`];
  const totalCount = Number(process.env.RAZORPAY_SUBSCRIPTION_TOTAL_COUNT);

  if (
    !keyId ||
    !keySecret ||
    !providerPlanId ||
    !Number.isInteger(totalCount) ||
    totalCount < 1 ||
    totalCount > 120
  ) {
    return jsonError("Razorpay plans and subscription billing cycles are not fully configured.", 503);
  }

  let admin;
  try {
    admin = createSupabaseAdminClient();
  } catch {
    return jsonError("Subscription storage is not configured.", 503);
  }

  const { data: existingSubscriptions, error: existingError } = await admin
    .from("subscriptions")
    .select("id, status, plan_id, provider_subscription_id")
    .eq("user_id", userId)
    .in("status", ["created", "authenticated", "active", "pending"]);

  if (existingError) {
    console.error("Could not check existing subscriptions:", existingError);
    return jsonError("Could not check your current subscription. Please try again.", 500);
  }

  const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });

  if (existingSubscriptions?.length) {
    const existing = existingSubscriptions[0];
    if (existing.status === "created" && existing.plan_id === plan.id) {
      return NextResponse.json({
        keyId,
        subscriptionId: existing.provider_subscription_id,
        planName: plan.name,
        planPrice: plan.price
      });
    }

    if (existing.status === "created" && existing.plan_id !== plan.id) {
      try {
        await razorpay.subscriptions.cancel(existing.provider_subscription_id);
      } catch (error) {
        console.error("Could not cancel an unapproved Razorpay subscription:", error);
        return jsonError("The previous checkout could not be closed. Please retry it or contact customer care.", 502);
      }

      const { error: closeError } = await admin
        .from("subscriptions")
        .update({ status: "cancelled", updated_at: new Date().toISOString() })
        .eq("id", existing.id)
        .eq("user_id", userId);

      if (closeError) {
        console.error("Razorpay checkout was cancelled but Supabase could not update it:", closeError);
        return jsonError("The previous checkout was cancelled but your account could not be updated. Contact customer care.", 500);
      }
    } else {
      return jsonError(
        "An existing subscription is active or awaiting confirmation. Contact customer care before starting another plan.",
        409
      );
    }
  }

  try {
    const subscription = await razorpay.subscriptions.create({
      plan_id: providerPlanId,
      total_count: totalCount,
      customer_notify: true,
      notes: {
        user_id: userId,
        plan_id: plan.id
      }
    });

    const { error: saveError } = await admin.from("subscriptions").insert({
      user_id: userId,
      plan_id: plan.id,
      provider_subscription_id: subscription.id,
      status: subscription.status
    });

    if (saveError) {
      const { data: concurrentSubscription } = await admin
        .from("subscriptions")
        .select("user_id")
        .eq("provider_subscription_id", subscription.id)
        .maybeSingle();

      if (concurrentSubscription?.user_id === userId) {
        return NextResponse.json({
          keyId,
          subscriptionId: subscription.id,
          planName: plan.name,
          planPrice: plan.price
        });
      }

      try {
        await razorpay.subscriptions.cancel(subscription.id);
      } catch (cancelError) {
        console.error("Could not cancel an unrecorded Razorpay subscription:", cancelError);
      }
      console.error("Could not save Razorpay subscription:", saveError);
      return jsonError("Could not safely save your subscription. Please contact customer care.", 500);
    }

    return NextResponse.json({
      keyId,
      subscriptionId: subscription.id,
      planName: plan.name,
      planPrice: plan.price
    });
  } catch (error) {
    console.error("Razorpay subscription creation failed:", error);
    return jsonError("Razorpay could not create a subscription. Please try again later.", 502);
  }
}
