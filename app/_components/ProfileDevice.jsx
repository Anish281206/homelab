export default function ProfileDevice() {
  return (
    <div className="device-card">
      <div className="device-avatar">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="1.4" /><path d="M1.5 19h21M8 16h8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /><path d="m8 12 2.5-3 2 2L16 7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </div>
      <div className="device-info">
        <div className="device-name">Living-room laptop</div>
        <div className="device-specs">Intel i5-8250U · 8 GB RAM · 256 GB SSD</div>
      </div>
      <div className="device-status">Online</div>
    </div>
  );
}
