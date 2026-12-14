export default function DashboardDevice({ device, planName }) {
  const used = Math.max(0, Number(device.storage_used_gb) || 0);
  const total = Math.max(0, Number(device.storage_total_gb) || 0);
  const percent = total > 0 ? Math.min(100, Math.round((used / total) * 100)) : 0;
  const online = device.status?.toLowerCase() === "online";

  return (
    <article className="device-summary">
      <div className="device-header">
        <div className="device-avatar">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x={3} y={4} width={18} height={12} rx={2} stroke="currentColor" strokeWidth="1.4" /><path d="M1.5 19h21M8 16h8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /><path d="m8 12 2.5-3 2 2L16 7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
        <div>
          <div className="device-name">{device.name}</div>
          <div className="device-meta">{device.specifications || "Specifications not added"}</div>
        </div>
        <div className={`device-status${online ? "" : " is-offline"}`}>
          <span className="status-led" aria-hidden="true" />
          <span>{device.status || "Offline"}</span>
        </div>
      </div>
      <div className="metrics-grid">
        <div className="metric">
          <span className="metric-label">Storage used</span>
          <div className="storage-bar">
            <div className="storage-bar-track" role="progressbar" aria-label={`${device.name} storage used`} aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
              <div className="storage-bar-fill" style={{ width: `${percent}%` }} />
            </div>
            <div className="storage-numbers">{used} / {total} GB</div>
          </div>
          <span className="metric-value">{percent}%</span>
        </div>
        <div className="metric">
          <span className="metric-label">Temperature</span>
          <span className="metric-value">{device.temperature_c ?? "—"}</span>
          {device.temperature_c != null && <span className="metric-unit">°C</span>}
        </div>
        <div className="metric">
          <span className="metric-label">Plan</span>
          <span className="metric-value">{planName}</span>
        </div>
      </div>
      <div className="device-actions">
        <a className="btn btn-ghost" href="/profile">Manage device</a>
        <a className="btn btn-primary" href="/plans">Upgrade plan</a>
      </div>
    </article>
  );
}
