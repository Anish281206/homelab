import ProfileHero from "../_components/ProfileHero";
import ProfileDevice from "../_components/ProfileDevice";

export default function ProfilePage() {
  return (
    <main id="main">
      <section className="section-tight">
        <div className="container">
          <ProfileHero />
          <div className="profile-section">
            <div className="section-head">
              <h2>My Devices</h2>
              <a className="btn btn-ghost btn-sm" href="/book">Book a session</a>
            </div>
            <div className="devices-list"><ProfileDevice /></div>
          </div>
          <div className="profile-section">
            <div className="section-head">
              <h2>Current Plan</h2>
              <a className="btn btn-primary btn-sm" href="/plans">Change plan</a>
            </div>
            <div className="plan-card">
              <div className="plan-header">
                <span className="plan-badge">Pro</span>
                <h2 className="plan-name">Pro Plan</h2>
              </div>
              <div className="plan-details">
                <div className="plan-row"><span className="label">Status</span><span className="value">Demo</span></div>
                <div className="plan-row"><span className="label">Price</span><span className="value">$8 / month</span></div>
                <div className="plan-row"><span className="label">Devices</span><span className="value">Up to 5</span></div>
                <div className="plan-row"><span className="label">Storage</span><span className="value">1 TB</span></div>
                <div className="plan-row"><span className="label">Support</span><span className="value">Priority email</span></div>
              </div>
              <div className="plan-cta"><a className="btn btn-ghost" href="/plans">View all plans →</a></div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
