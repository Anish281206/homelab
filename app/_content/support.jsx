import SupportChat from "../_components/SupportChat";

export default function SupportPage() {
  return (
    <main id="main">
  <section className="section">
    <div className="container">
      <div className="support-head">
        <span className="eyebrow">Support preview</span>
        <h1>Need help?</h1>
        <p>This support interface is a scripted demo. Messages and callback requests do not reach a support team.</p>
      </div>
      <div className="support-grid">
        {/* Live chat */}
        <div className="chat-card" aria-label="Live chat support">
          <div className="chat-header">
            <div className="chat-avatar" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none"><path d="M18 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /><circle cx="8.5" cy={7} r={4} stroke="currentColor" strokeWidth="1.5" /><line x1={23} y1={11} x2={1} y2={11} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
            </div>
            <div>
              <h3>Demo assistant</h3>
            </div>
            <div className="chat-status">
              <span className="led" aria-hidden="true" />
              <span>Demo</span>
            </div>
          </div>
          <SupportChat />
        </div>
        {/* Call support */}
        <div className="call-card">
          <div className="call-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
          <h2>Call support</h2>
          <p>Phone support is not connected in this demo.</p>
          <div className="call-number">
            <span className="label">Demo number</span>
            <span className="number">Not connected</span>
          </div>
          <div className="call-actions">
            <button className="btn btn-primary" type="button" disabled>Call unavailable</button>
            <button className="btn btn-ghost" type="button" id="btnRequestCallback" disabled>Callback unavailable</button>
          </div>
          <p className="callback-note" id="callbackNote" hidden>
            Demo only: no callback request was sent.
          </p>
        </div>
      </div>
    </div>
  </section>
</main>

  );
}
