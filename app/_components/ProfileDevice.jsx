export default function ProfileDevice({ device }) {
  const online = device.status?.toLowerCase() === "online";

  return (
    <div className="device-card">
      <div className="device-avatar">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="1.4" /><path d="M1.5 19h21M8 16h8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /><path d="m8 12 2.5-3 2 2L16 7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </div>
      <div className="device-info">
        <div className="device-name">{device.name}</div>
        <div className="device-specs">{device.specifications || "Specifications not added"}</div>
      </div>
      <div className={`device-status${online ? "" : " is-offline"}`}>{device.status || "Offline"}</div>
    </div>
  );
}
