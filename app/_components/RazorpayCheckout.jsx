"use client";

import Script from "next/script";
import { useState } from "react";

export default function RazorpayCheckout({ plan, user, activeSubscription, scheduledPlan }) {
  const [scriptReady, setScriptReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function beginCheckout() {
    if (!scriptReady || !window.Razorpay) {
      setError("Razorpay Checkout is still loading. Please try again in a moment.");
      return;
    }

    setBusy(true);
    setError("");
    setSuccess("");

    try {
      const createResponse = await fetch("/api/payments/subscription", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ planId: plan.id })
      });
      const subscriptionData = await createResponse.json();
      if (!createResponse.ok) throw new Error(subscriptionData.error || "Could not start this subscription.");

      const checkout = new window.Razorpay({
        key: subscriptionData.keyId,
        subscription_id: subscriptionData.subscriptionId,
        name: "Home-LAB",
        description: `${subscriptionData.planName} Plan — ${subscriptionData.planPrice}/month`,
        prefill: {
          name: user.fullName,
          email: user.email
        },
        theme: { color: "#6ef2c1" },
        handler: async (paymentResponse) => {
          try {
            const verifyResponse = await fetch("/api/payments/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(paymentResponse)
            });
            const verification = await verifyResponse.json();
            if (!verifyResponse.ok) throw new Error(verification.error || "Payment verification failed.");
            setSuccess(verification.message);
          } catch (verificationError) {
            setError(verificationError.message || "Payment verification failed. Contact customer care.");
          } finally {
            setBusy(false);
          }
        },
        modal: {
          ondismiss: () => setBusy(false)
        }
      });

      checkout.on("payment.failed", (paymentFailure) => {
        setError(paymentFailure.error?.description || "Payment was not completed.");
        setBusy(false);
      });
      checkout.open();
    } catch (requestError) {
      setError(requestError.message || "Could not start checkout.");
      setBusy(false);
    }
  }

  async function schedulePlanChange() {
    setBusy(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch("/api/payments/change-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ planId: plan.id })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not schedule this plan change.");
      setSuccess(result.message);
    } catch (requestError) {
      setError(requestError.message || "Could not schedule this plan change.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {!activeSubscription && <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        strategy="afterInteractive"
        onReady={() => setScriptReady(true)}
        onError={() => setError("Razorpay Checkout could not be loaded. Please try again later.")}
      />}
      <div className="checkout-methods">
        <h2>{activeSubscription ? "Schedule plan change" : "Secure recurring checkout"}</h2>
        <p>{activeSubscription
          ? "Your existing subscription will keep its current benefits and billing until renewal. Razorpay will apply this plan at the end of that cycle."
          : "Razorpay collects and verifies payment details. Credit/debit cards and supported UPI mandate options (UPI ID or desktop QR where enabled for your plan and region) appear in its hosted checkout."}</p>
        {!activeSubscription && <p className="checkout-provider-note">Payment methods depend on your Razorpay account, plan currency, and region. No card or UPI details are collected on this website.</p>}
        {scheduledPlan && <p className="auth-message" role="status">A change to {scheduledPlan.name} is already scheduled for your next billing cycle.</p>}
        {error && <p className="auth-message is-error" role="alert">{error}</p>}
        {success && (
          <div className="checkout-success" role="status">
            <h3>{activeSubscription ? "Plan change scheduled" : "Authorization verified"}</h3>
            <p>{success}</p>
            <a className="btn btn-primary" href="/profile">View your account</a>
          </div>
        )}
        {!success && !scheduledPlan && (
          <button className="btn btn-primary btn-block" type="button" disabled={busy || (!activeSubscription && !scriptReady)} onClick={activeSubscription ? schedulePlanChange : beginCheckout}>
            {busy ? "Please wait…" : activeSubscription ? `Schedule ${plan.name} at renewal` : scriptReady ? `Continue with Razorpay · ${plan.price}/month` : "Loading secure checkout…"}
          </button>
        )}
      </div>
    </>
  );
}
