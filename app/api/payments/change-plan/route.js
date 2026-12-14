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
  if (!isSupabaseConfigured()) return jsonError("Account sign-in is not configured.", 503);

  const userClient = await createSupabaseServerClient();
  const { data: claimsData, error: claimsError } = await userClient.auth.getClaims();
  const userId = claimsData?.claims?.sub;
  if (claimsError || !userId) return jsonError("Sign in to change your plan.", 401);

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
  if (!keyId || !keySecret || !providerPlanId) {
    return jsonError("Razorpay plan settings are not fully configured.", 503);
  }

  let admin;
  try {
    admin = createSupabaseAdminClient();
  } catch {
    return jsonError("Subscription storage is not configured.", 503);
  }

  const { data: current, error: currentError } = await admin
    .from("subscriptions")
    .select("id, plan_id, provider_subscription_id, scheduled_plan_id, current_period_end")
    .eq("user_id", userId)
    .eq("status", "active")
    .order("updated_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (currentError) {
    console.error("Could not load subscription to change plan:", currentError);
    return jsonError("Could not load your current subscription.", 500);
  }
  if (!current) return jsonError("No active subscription was found. Choose a plan to start a new subscription.", 409);
  if (current.plan_id === plan.id) return jsonError("This is already your current plan.", 409);
  if (current.scheduled_plan_id) {
    return jsonError("A plan change is already scheduled. Contact customer care to change that request.", 409);
  }

  const currentProviderPlanId = process.env[`RAZORPAY_PLAN_ID_${current.plan_id.toUpperCase()}`];
  if (!currentProviderPlanId) return jsonError("Your current Razorpay plan is not configured.", 503);

  const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });
  let scheduledPlanClaimed = false;

  try {
    const subscription = await razorpay.subscriptions.fetch(current.provider_subscription_id);
    if (subscription.status !== "active" || subscription.plan_id !== currentProviderPlanId) {
      return jsonError("Razorpay subscription details do not match the current account plan.", 409);
    }

    const remainingCount = Number(subscription.remaining_count);
    if (!Number.isInteger(remainingCount) || remainingCount < 1) {
      return jsonError("This subscription cannot be changed because it has no billing cycles remaining.", 409);
    }

    const { data: claim, error: claimError } = await admin
      .from("subscriptions")
      .update({
        scheduled_plan_id: plan.id,
        updated_at: new Date().toISOString()
      })
      .eq("id", current.id)
      .eq("user_id", userId)
      .is("scheduled_plan_id", null)
      .select("id")
      .maybeSingle();

    if (claimError) {
      console.error("Could not reserve subscription plan change:", claimError);
      return jsonError("Could not schedule this change. Please try again.", 500);
    }
    if (!claim) return jsonError("A plan change was scheduled in another request.", 409);
    scheduledPlanClaimed = true;

    const updated = await razorpay.subscriptions.update(current.provider_subscription_id, {
      plan_id: providerPlanId,
      remaining_count: remainingCount,
      schedule_change_at: "cycle_end",
      customer_notify: true
    });

    const scheduledAt = Number(updated.change_scheduled_at);
    const { error: saveError } = await admin
      .from("subscriptions")
      .update({
        scheduled_plan_id: plan.id,
        scheduled_change_at: Number.isFinite(scheduledAt) && scheduledAt > 0
          ? new Date(scheduledAt * 1000).toISOString()
          : current.current_period_end,
        updated_at: new Date().toISOString()
      })
      .eq("id", current.id)
      .eq("user_id", userId);

    if (saveError) {
      console.error("Razorpay scheduled the plan change but Supabase could not save it:", saveError);
      return jsonError("Razorpay scheduled this plan change, but account records could not be updated. Contact customer care.", 500);
    }

    return NextResponse.json({
      scheduled: true,
      message: `${plan.name} is scheduled to begin at the end of your current billing cycle.`
    });
  } catch (error) {
    console.error("Razorpay plan change failed:", error);
    if (scheduledPlanClaimed) {
      const { error: releaseError } = await admin
        .from("subscriptions")
        .update({
          scheduled_plan_id: null,
          scheduled_change_at: null,
          updated_at: new Date().toISOString()
        })
        .eq("id", current.id)
        .eq("user_id", userId)
        .eq("scheduled_plan_id", plan.id);
      if (releaseError) console.error("Could not release failed plan-change reservation:", releaseError);
    }
    return jsonError("Razorpay could not schedule this plan change. Please try again later.", 502);
  }
}
