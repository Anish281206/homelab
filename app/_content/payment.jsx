export default function PaymentPage() {
  return (
    <main id="main">
  <section className="section-tight">
    <div className="container">
      <div className="payment-head">
        <span className="eyebrow">Plan preview</span>
        <h1>Plan changes unavailable</h1>
        <p>No payment provider is connected, so purchases and plan changes cannot be made here.</p>
      </div>
      <div className="checkout-unavailable" role="status">
        <h2>Checkout is disabled</h2>
        <p>No card or UPI details are requested or accepted. Choose a plan preview to return to the plan list.</p>
        <a className="btn btn-ghost" href="/plans">Back to plan preview</a>
      </div>
    </div>
  </section>
</main>

  );
}
