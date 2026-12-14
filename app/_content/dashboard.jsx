export default function DashboardPage() {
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
      {/* Active device summary card */}
      <div className="device-summary" id="deviceSummary">
        <div className="device-header">
          <div className="device-avatar">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x={3} y={4} width={18} height={12} rx={2} stroke="currentColor" strokeWidth="1.4" /><path d="M1.5 19h21M8 16h8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /><path d="m8 12 2.5-3 2 2L16 7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
          <div>
            <div className="device-name" id="deviceName">Living-room laptop</div>
            <div className="device-meta" id="deviceSpecs">Intel i5-8250U · 8 GB RAM · 256 GB SSD</div>
          </div>
          <div className="device-status">
            <span className="status-led" aria-hidden="true" />
            <span id="deviceStatus">Online</span>
          </div>
        </div>
        <div className="metrics-grid">
          <div className="metric">
            <span className="metric-label">Storage used</span>
            <div className="storage-bar">
              <div className="storage-bar-track">
                <div className="storage-bar-fill" id="storageFill" style={{ width: "27%" }} />
              </div>
              <div className="storage-numbers">
                <span id="storageUsed">68</span> / <span id="storageTotal">256</span> GB
              </div>
            </div>
            <span className="metric-value" id="storagePct">27%</span>
          </div>
          <div className="metric">
            <span className="metric-label">Temperature</span>
            <span className="metric-value" id="deviceTemp">54</span>
            <span className="metric-unit">°C</span>
          </div>
          <div className="metric">
            <span className="metric-label">Plan</span>
            <span className="metric-value" id="devicePlan">Pro</span>
          </div>
        </div>
        <div className="device-actions">
          <a className="btn btn-ghost" href="/profile">Manage device</a>
          <a className="btn btn-primary" href="/plans">Upgrade plan</a>
        </div>
      </div>
      {/* Empty state */}
      <div className="empty-dashboard" id="emptyDashboard" hidden>
        <div className="empty-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none"><path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
        <h2>No devices found.</h2>
        <p>Book a session to add devices to your Home-LAB dashboard.</p>
        <a className="btn btn-primary btn-lg" href="/book">Book a session</a>
      </div>
    </div>
  </section>
</main>

  );
}
