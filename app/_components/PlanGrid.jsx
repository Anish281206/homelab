import { plans } from "../../lib/plans";

export default function PlanGrid({ currentPlan }) {
  return plans.map((plan) => {
    const current = plan.id === currentPlan;
    return (
      <article className={`tier-card${current ? " is-current current-marker" : ""}`} key={plan.id}>
        <div className="tier-header">
          {plan.popular && <span className="tier-popular">Most popular</span>}
          <h2 className="tier-name">{plan.name}</h2>
          <div className="tier-price">{plan.price}<span>/mo</span></div>
          <p className="tier-desc">{plan.description}</p>
        </div>
        <ul className="tier-features">
          {plan.features.map((feature) => (
            <li className="tier-feature" key={feature}>
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              {feature}
            </li>
          ))}
        </ul>
        <div className="tier-foot">
          {current
            ? <button className="btn btn-ghost btn-block" type="button" disabled>Current Plan</button>
            : currentPlan !== "basic"
              ? plan.id === "basic"
                ? <a className="btn btn-ghost btn-block" href="/support">Contact customer care to change plans</a>
                : <a className="btn btn-primary btn-block" href={`/payment?plan=${plan.id}`}>Change plan at renewal</a>
              : <a className="btn btn-primary btn-block" href={`/payment?plan=${plan.id}`}>Choose Plan</a>}
        </div>
      </article>
    );
  });
}
