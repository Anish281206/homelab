import CalBookingEmbed from "../_components/CalBookingEmbed";

export default function BookPage() {
  return (
    <main id="main">
  <section className="page-hero">
    <div className="container">
      <div className="page-hero-inner">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a><span>/</span><span>Book a demo</span>
        </nav>
        <span className="eyebrow">Free 30-minute session</span>
        <h1 className="page-title">See your own private cloud,<br />built live.</h1>
        <p className="page-lede">Hop on a call with a home-lab engineer. We'll demo a working setup, audit the device you already own, and leave you with a clear plan — whether or not you work with us.</p>
      </div>
    </div>
  </section>
  <section className="section-tight">
    <div className="container booking-grid">
      <div className="booking-copy" data-reveal>
        <h2>What happens on the call</h2>
        <p>No slide deck. No pressure. Just a browser window, a terminal, and honest answers about your hardware.</p>
        <div className="booking-points">
          <div className="booking-point">
            <span className="booking-point-num">01</span>
            <div>
              <h3>You tell us what costs too much</h3>
              <p>Storage, streaming, AI, or all three. We'll map each one to a realistic local replacement.</p>
            </div>
          </div>
          <div className="booking-point">
            <span className="booking-point-num">02</span>
            <div>
              <h3>We demo a real home-lab</h3>
              <p>Photos, files, a media library, and the AI assistant — running live, not a mockup.</p>
            </div>
          </div>
          <div className="booking-point">
            <span className="booking-point-num">03</span>
            <div>
              <h3>We audit your hardware</h3>
              <p>CPU, RAM, disk, and network. You get a fit verdict and a short list of upgrades, if any.</p>
            </div>
          </div>
          <div className="booking-point">
            <span className="booking-point-num">04</span>
            <div>
              <h3>You leave with a plan</h3>
              <p>Apps, backups, domain routing, and next steps. Take it and build it yourself, or let us do it.</p>
            </div>
          </div>
        </div>
        <div className="booking-trust">
          <span><svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m3 8.5 3 3 7-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg> No credit card</span>
          <span><svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m3 8.5 3 3 7-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg> No remote access</span>
          <span><svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m3 8.5 3 3 7-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg> No sales script</span>
        </div>
      </div>
      <div className="form-card cal-booking-card" data-reveal style={{"--reveal-delay": '.08s'}}>
        <h2>Reserve your session</h2>
        <p>Choose an available time with a Home-LAB engineer.</p>
        <CalBookingEmbed calLink={process.env.NEXT_PUBLIC_CAL_LINK} />
      </div>
    </div>
  </section>
  <section className="section-tight">
    <div className="container">
      <div className="compat-band" data-reveal>
        <div>
          <span className="eyebrow">Not ready for a call?</span>
          <h2>Check the hardware first.</h2>
          <p>The compatibility checker gives you an instant verdict on RAM, storage, CPU architecture, and the services that fit. It takes about thirty seconds.</p>
        </div>
        <div className="quick-check">
          <a className="btn btn-ghost btn-block" href="/compatibility" style={{marginBottom: '.6rem'}}>Open the compatibility checker
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </a>
          <a className="btn btn-primary btn-block" href="/blog">Read a guide instead</a>
          <p className="hint">No email · no signup · instant result</p>
        </div>
      </div>
    </div>
  </section>
</main>

  );
}
