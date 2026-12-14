import ProfileHero from "../_components/ProfileHero";
import ProfileDevice from "../_components/ProfileDevice";
import { getPlan } from "../../lib/plans";
import { loadActiveSubscription, loadDevices, loadProfile, requireUser } from "../../lib/auth";

export default async function ProfilePage() {
  const { supabase, userId, claims } = await requireUser("/profile");
  const [user, devices, subscription] = await Promise.all([
    loadProfile(supabase, userId, claims),
    loadDevices(supabase),
    loadActiveSubscription(supabase)
  ]);
  const plan = getPlan(subscription?.plan_id ?? "basic");

  return (
    <main id="main">
      <section className="section-tight">
        <div className="container">
          <ProfileHero user={user} fullName={user.fullName} avatarUrl={user.avatarUrl} avatarPath={user.avatarPath} />
          <div className="profile-section">
            <div className="section-head">
              <h2>My Devices</h2>
              <a className="btn btn-ghost btn-sm" href="/book">Book a session</a>
            </div>
            <div className="devices-list">
              {devices.length > 0
                ? devices.map((device) => <ProfileDevice device={device} key={device.id} />)
                : <div className="empty-box"><h3>No devices linked</h3><p>Book a session to add your first device to Home-LAB.</p></div>}
            </div>
          </div>
          <div className="profile-section">
            <div className="section-head">
              <h2>Current Plan</h2>
              <a className="btn btn-primary btn-sm" href="/plans">Change plan</a>
            </div>
            <div className="plan-card">
              <div className="plan-header">
                <span className="plan-badge">{plan.name}</span>
                <h2 className="plan-name">{plan.name} Plan</h2>
              </div>
              <div className="plan-details">
                <div className="plan-row"><span className="label">Status</span><span className="value">{subscription ? "Active" : "Default plan"}</span></div>
                <div className="plan-row"><span className="label">Price</span><span className="value">{plan.price} / month</span></div>
                {plan.features.map((feature) => <div className="plan-row" key={feature}><span className="label">Included</span><span className="value">{feature}</span></div>)}
              </div>
              <div className="plan-cta"><a className="btn btn-ghost" href="/plans">View all plans →</a></div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
