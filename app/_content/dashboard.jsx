import DashboardDevice from "../_components/DashboardDevice";
import { getPlan } from "../../lib/plans";
import { loadActivePlanId, loadDevices, requireUser } from "../../lib/auth";

export default async function DashboardPage() {
  const { supabase } = await requireUser("/dashboard");
  const [devices, planId] = await Promise.all([
    loadDevices(supabase),
    loadActivePlanId(supabase)
  ]);
  const planName = getPlan(planId)?.name ?? "Basic";
  return (
    <main id="main">
  <section className="section">
    <div className="container">
      <div className="dashboard-head">
        <div>
          <span className="eyebrow">Your Home-LAB</span>
          <h1 className="dashboard-title">Dashboard</h1>
          <p className="dashboard-sub">Monitor your linked device, storage, and plan status.</p>
        </div>
        <a className="btn btn-primary" href="/book">Book a session</a>
      </div>
      {devices.length > 0 ? (
        <div className="dashboard-devices">
          {devices.map((device) => <DashboardDevice device={device} planName={planName} key={device.id} />)}
        </div>
      ) : (
      <div className="empty-dashboard">
        <div className="empty-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none"><path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
        <h2>No devices found.</h2>
        <p>No devices found. Book a session to add devices.</p>
        <a className="btn btn-primary btn-lg" href="/book">Book a session</a>
      </div>
      )}
    </div>
  </section>
</main>

  );
}
