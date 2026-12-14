import PlanGrid from "../_components/PlanGrid";
import { getPlan } from "../../lib/plans";
import { loadActiveSubscription, requireUser } from "../../lib/auth";

export default async function PlansPage() {
  const { supabase } = await requireUser("/plans");
  const subscription = await loadActiveSubscription(supabase);
  const currentPlan = subscription?.plan_id ?? "basic";
  const scheduledPlan = subscription?.scheduled_plan_id ? getPlan(subscription.scheduled_plan_id) : null;

  return (
    <main id="main">
  <section className="section">
    <div className="container">
      <div className="plans-head">
        <span className="eyebrow">Subscription tiers</span>
        <h1>Choose your plan</h1>
        <p>All plans include SSL tunneling and open-source apps. Upgrade anytime from your dashboard.</p>
        {currentPlan === "basic" && (
          <p className="default-plan-note">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            No active plan — Basic Plan is set as your current plan by default.
          </p>
        )}
        {scheduledPlan && (
          <p className="default-plan-note" role="status">
            A change to {scheduledPlan.name} is scheduled for your next billing cycle.
          </p>
        )}
      </div>
      <div className="tier-grid"><PlanGrid currentPlan={currentPlan} /></div>
    </div>
  </section>
</main>

  );
}
