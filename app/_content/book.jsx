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
      <div className="form-card" data-reveal style={{"--reveal-delay": '.08s'}}>
        <form data-lead-form data-success="bookingSuccess">
          <h2>Reserve your session</h2>
          <p>Demo preview only: this form does not send or store your request.</p>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="name">Your name</label>
              <input id="name" name="name" type="text" placeholder="Alex Rivera" required autoComplete="name" />
            </div>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" placeholder="alex@example.com" required autoComplete="email" />
            </div>
            <div className="field">
              <label htmlFor="device">Your device</label>
              <select id="device" name="device" required>
                <option value="" disabled>Choose one</option>
                <option value="laptop">Old laptop</option>
                <option value="desktop">Desktop tower</option>
                <option value="mini">Mini PC / NUC</option>
                <option value="mac">Intel Mac / Apple Silicon</option>
                <option value="pi">Raspberry Pi</option>
                <option value="unsure">Not sure yet</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="goal">Main goal</label>
              <select id="goal" name="goal" required>
                <option value="" disabled>Choose one</option>
                <option value="files">Private files &amp; photos</option>
                <option value="media">Media streaming</option>
                <option value="ai">Private AI assistant</option>
                <option value="business">Small-business vault</option>
                <option value="multiple">Several of these</option>
                <option value="unsure">Help me decide</option>
              </select>
            </div>
            <div className="field full">
              <label htmlFor="time">Best time to talk</label>
              <select id="time" name="time" required>
                <option value="" disabled>Choose a window</option>
                <option value="weekday-morning">Weekday morning</option>
                <option value="weekday-afternoon">Weekday afternoon</option>
                <option value="weekday-evening">Weekday evening</option>
                <option value="weekend">Weekend</option>
                <option value="flexible">I'm flexible</option>
              </select>
            </div>
            <div className="field full">
              <label htmlFor="notes">Anything we should know? <span style={{color: 'var(--faint)'}}>(optional)</span></label>
              <textarea id="notes" name="notes" placeholder="e.g. 2019 Dell Inspiron, 12 GB RAM, 512 GB SSD. I mainly want to stop paying for iCloud and ChatGPT." defaultValue={""} />
            </div>
          </div>
          <div className="submit-row">
            <button className="btn btn-primary" type="submit">Preview form submission
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <p className="privacy-note">No information is sent from this demo form.</p>
          </div>
        </form>
        <div className="form-success" id="bookingSuccess" hidden>
          <div className="success-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none"><path d="m4 12.5 5 5L20 6.5" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
          <h2>Demo complete.</h2>
          <p>No booking request was sent. Connect a booking service before using this page with customers.</p>
          <p>Contact details need to be configured before launch.</p>
          <a className="btn btn-primary mt-1" href="/">Return to Home-LAB</a>
        </div>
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
