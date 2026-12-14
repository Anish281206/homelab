"use client";

const plans = [
  {
    id: "basic",
    name: "Basic",
    price: "$0",
    description: "For getting started with a single device.",
    features: ["1 linked device", "100 GB storage", "Community support", "SSL tunnel"],
    popular: false
  },
  {
    id: "pro",
    name: "Pro",
    price: "$8",
    description: "For power users and growing home-labs.",
    features: ["5 linked devices", "1 TB storage", "Priority email support", "SSL tunnel + custom domain"],
    popular: true
  },
  {
    id: "team",
    name: "Team",
    price: "$20",
    description: "For families and shared households.",
    features: ["Unlimited devices", "4 TB storage", "Live chat + phone support", "Custom domain + backups"],
    popular: false
  }
];

export default function PlanGrid() {
  const currentPlan = "pro";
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
            : <a className="btn btn-primary btn-block" href={`/payment?plan=${plan.id}`}>Choose Plan</a>}
        </div>
      </article>
    );
  });
}
