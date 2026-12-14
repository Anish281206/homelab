import PlanGrid from "../_components/PlanGrid";

export default function PlansPage() {
  return (
    <main id="main">
  <section className="section">
    <div className="container">
      <div className="plans-head">
        <span className="eyebrow">Subscription tiers</span>
        <h1>Choose your plan</h1>
        <p>All plans include SSL tunneling and open-source apps. Upgrade anytime from your dashboard.</p>
        <p className="default-plan-note" id="defaultPlanNote" hidden>
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          No active plan — Basic Plan is set as your current plan by default.
        </p>
      </div>
      <div className="tier-grid"><PlanGrid /></div>
    </div>
  </section>
</main>

  );
}
