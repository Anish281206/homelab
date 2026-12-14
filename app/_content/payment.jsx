import RazorpayCheckout from "../_components/RazorpayCheckout";

export default function PaymentPage({ plan, user, activeSubscription, scheduledPlan }) {
  return (
    <main id="main">
      <section className="section-tight">
        <div className="container">
          <div className="payment-head">
            <span className="eyebrow">Subscription checkout</span>
            <h1>{activeSubscription ? `Change to ${plan.name}` : `Choose ${plan.name}`}</h1>
            <p>{plan.price} per month. {activeSubscription ? "Your updated plan will take effect at the end of the current billing cycle." : "Your payment mandate and recurring billing will be handled by Razorpay."}</p>
          </div>
          <div className="checkout-card">
            <div className="checkout-plan-summary">
              <span className="plan-badge">{plan.name}</span>
              <h2>{plan.price}<span>/ month</span></h2>
              <ul>{plan.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            </div>
            <RazorpayCheckout plan={plan} user={user} activeSubscription={activeSubscription} scheduledPlan={scheduledPlan} />
          </div>
          <p className="checkout-back"><a href="/plans">← Back to plans</a></p>
        </div>
      </section>
    </main>
  );
}
