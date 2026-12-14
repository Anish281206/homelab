import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { createSupabaseAdminClient } from "../../../../lib/supabase/admin";

export const runtime = "nodejs";

const subscriptionEventStatuses = {
  "subscription.authenticated": "authenticated",
  "subscription.activated": "active",
  "subscription.charged": "active",
  "subscription.pending": "pending",
  "subscription.halted": "halted",
  "subscription.cancelled": "cancelled",
  "subscription.completed": "completed",
  "subscription.expired": "expired",
  "subscription.paused": "paused",
  "subscription.resumed": "active",
  "subscription.updated": null
};
const allowedStatuses = new Set([
  "created",
  "authenticated",
  "active",
  "pending",
  "halted",
  "cancelled",
  "completed",
  "expired",
  "paused"
]);

export async function POST(request) {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  const signature = request.headers.get("x-razorpay-signature");

  if (!secret || !signature) {
    return NextResponse.json({ error: "Webhook verification is not configured." }, { status: 503 });
  }

  const rawBody = await request.text();
  const expected = createHmac("sha256", secret).update(rawBody).digest();
  const received = /^[a-f\d]{64}$/i.test(signature) ? Buffer.from(signature, "hex") : Buffer.alloc(0);

  if (expected.length !== received.length || !timingSafeEqual(expected, received)) {
    return NextResponse.json({ error: "Invalid Razorpay webhook signature." }, { status: 401 });
  }

  let event;
  try {
    event = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid Razorpay webhook payload." }, { status: 400 });
  }

  const subscription = event?.payload?.subscription?.entity;
  const status = event?.event === "subscription.updated"
    ? subscription?.status
    : subscriptionEventStatuses[event?.event];
  if (!subscriptionEventStatuses.hasOwnProperty(event?.event)) {
    return NextResponse.json({ received: true, ignored: true });
  }
  if (!allowedStatuses.has(status)) {
    return NextResponse.json({ error: "Subscription webhook contains an unsupported status." }, { status: 400 });
  }
  const userId = subscription?.notes?.user_id;
  const subscriptionId = subscription?.id;
  const eventCreatedAt = Number(event.created_at);

  if (
    typeof subscriptionId !== "string" ||
    typeof userId !== "string" ||
    !Number.isInteger(eventCreatedAt) ||
    eventCreatedAt < 1 ||
    !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(userId) ||
    !["pro", "team"].includes(subscription?.notes?.plan_id)
  ) {
    return NextResponse.json({ error: "Subscription webhook is missing valid account metadata." }, { status: 400 });
  }

  let admin;
  try {
    admin = createSupabaseAdminClient();
  } catch {
    return NextResponse.json({ error: "Subscription storage is not configured." }, { status: 503 });
  }

  const proPlanId = process.env.RAZORPAY_PLAN_ID_PRO;
  const teamPlanId = process.env.RAZORPAY_PLAN_ID_TEAM;
  const planId = subscription.plan_id === proPlanId
    ? "pro"
    : subscription.plan_id === teamPlanId
      ? "team"
      : subscription.notes?.plan_id;
  if (!["pro", "team"].includes(planId)) {
    return NextResponse.json({ error: "Subscription webhook references an unconfigured plan." }, { status: 400 });
  }

  const { data: existingSubscription, error: existingError } = await admin
    .from("subscriptions")
    .select("scheduled_plan_id, status, provider_event_created_at")
    .eq("provider_subscription_id", subscriptionId)
    .maybeSingle();
  if (existingError) {
    console.error("Could not read subscription before applying webhook:", existingError);
    return NextResponse.json({ error: "Could not read subscription state." }, { status: 500 });
  }

  if (existingSubscription && eventCreatedAt < existingSubscription.provider_event_created_at) {
    return NextResponse.json({ received: true, ignored: true });
  }
  if (
    existingSubscription &&
    ["cancelled", "completed", "expired"].includes(existingSubscription.status) &&
    !["cancelled", "completed", "expired"].includes(status)
  ) {
    return NextResponse.json({ received: true, ignored: true });
  }
  if (
    existingSubscription?.status === "active" &&
    ["created", "authenticated"].includes(status)
  ) {
    return NextResponse.json({ received: true, ignored: true });
  }

  const appliedScheduledPlan = existingSubscription?.scheduled_plan_id === planId;
  const currentEnd = Number(subscription.current_end);
  const { error } = await admin
    .from("subscriptions")
    .upsert(
      {
        user_id: userId,
        plan_id: planId,
        provider_subscription_id: subscriptionId,
        status,
        provider_event_created_at: Math.max(
          eventCreatedAt,
          existingSubscription?.provider_event_created_at ?? 0
        ),
        scheduled_plan_id: appliedScheduledPlan ? null : undefined,
        scheduled_change_at: appliedScheduledPlan ? null : undefined,
        current_period_end: Number.isFinite(currentEnd) && currentEnd > 0
          ? new Date(currentEnd * 1000).toISOString()
          : null,
        updated_at: new Date().toISOString()
      },
      { onConflict: "provider_subscription_id" }
    );

  if (error) {
    console.error("Could not persist Razorpay subscription event:", error);
    return NextResponse.json({ error: "Could not persist subscription event." }, { status: 500 });
  }

  return NextResponse.json({ received: true });
}
