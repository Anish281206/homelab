import CompatibilityChecker from "../_components/CompatibilityChecker";

export default function CompatibilityPage() {
  return (
    <main id="main">
  <section className="page-hero">
    <div className="container">
      <div className="page-hero-inner">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a><span>/</span><span>Compatibility</span>
        </nav>
        <span className="eyebrow">Hardware checker</span>
        <h1 className="page-title">That old device?<br />Let's see what it can do.</h1>
        <p className="page-lede">Most 64-bit computers from the last decade are more than enough. Pick your device and use case — we'll give you a straight answer, including the parts that need an upgrade.</p>
      </div>
    </div>
  </section>
  <section className="section-tight"><div className="container"><CompatibilityChecker /></div></section>
  {/* ================= TIERS ================= */}
  <section className="section" id="tiers">
    <div className="container">
      <div className="section-head" data-reveal>
        <span className="eyebrow">The short version</span>
        <h2 className="section-title">Three tiers of “good enough.”</h2>
        <p className="section-sub">You don't need a rack, a GPU, or a dedicated server room. Here's the honest hardware ladder, based on what our customers actually run.</p>
      </div>
      <div className="tier-grid">
        <article className="tier" data-reveal>
          <span className="tier-label">Starter</span>
          <h3>The spare laptop</h3>
          <p className="tier-spec">4 GB RAM · 64 GB SSD · 64-bit</p>
          <ul>
            <li>Private files and a small photo library</li>
            <li>Hermes AI assistant with free models</li>
            <li>Home Assistant and light automations</li>
            <li>One or two users, no 4K transcoding</li>
          </ul>
          <p className="tier-foot">Best for testing the waters with hardware you already have.</p>
        </article>
        <article className="tier featured" data-reveal style={{"--reveal-delay": '.07s'}}>
          <span className="tier-label">Recommended</span>
          <h3>The family cloud</h3>
          <p className="tier-spec">8 GB RAM · 256 GB SSD · quad-core</p>
          <ul>
            <li>Everything in Starter, plus:</li>
            <li>Immich photo backup for every phone</li>
            <li>Jellyfin media streaming</li>
            <li>A small business file vault</li>
            <li>Comfortable for a household of four</li>
          </ul>
          <p className="tier-foot">The sweet spot for most homes and one-person businesses.</p>
        </article>
        <article className="tier" data-reveal style={{"--reveal-delay": '.14s'}}>
          <span className="tier-label">Enthusiast</span>
          <h3>The quiet powerhouse</h3>
          <p className="tier-spec">16 GB+ RAM · 512 GB–1 TB SSD</p>
          <ul>
            <li>Everything above, plus:</li>
            <li>Local AI models (7B class, quantized)</li>
            <li>Multiple services under Kubernetes</li>
            <li>Photo search at library scale</li>
            <li>GPU optional for transcoding and AI</li>
          </ul>
          <p className="tier-foot">For power users, larger families, and growing businesses.</p>
        </article>
      </div>
    </div>
  </section>
  {/* ================= HARDWARE TABLE ================= */}
  <section className="section" id="supported">
    <div className="container">
      <div className="section-head" data-reveal>
        <span className="eyebrow">Supported hardware</span>
        <h2 className="section-title">Shop your closet first.</h2>
        <p className="section-sub">These are the devices we see most often. “Good” means it runs the core stack comfortably; “Starter” means it works with realistic expectations.</p>
      </div>
      <div className="table-wrap" data-reveal>
        <table className="data-table">
          <thead>
            <tr>
              <th scope="col">Device</th>
              <th scope="col">Typical specs</th>
              <th scope="col">Verdict</th>
              <th scope="col">Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>2015–2019 MacBook Air / Pro (Intel)</strong></td>
              <td>8 GB · 256 GB SSD</td>
              <td><span className="verdict-pill yes">Excellent</span></td>
              <td>Great screen-off server. Check battery health and disable lid sleep.</td>
            </tr>
            <tr>
              <td><strong>Intel NUC (8th gen or newer)</strong></td>
              <td>8–16 GB · 256–512 GB</td>
              <td><span className="verdict-pill yes">Excellent</span></td>
              <td>Quiet, low power, ideal always-on shape. Add an SSD if it has an HDD.</td>
            </tr>
            <tr>
              <td><strong>Windows desktop (i5 / Ryzen 5, 2016+)</strong></td>
              <td>8–16 GB · 1 TB</td>
              <td><span className="verdict-pill yes">Excellent</span></td>
              <td>Most upgradeable option. Check idle power draw; enable AC power restore.</td>
            </tr>
            <tr>
              <td><strong>Older gaming PC (GTX 1050+)</strong></td>
              <td>16 GB · 1 TB SSD</td>
              <td><span className="verdict-pill yes">Excellent</span></td>
              <td>GPU helps with Jellyfin transcoding and small local AI models.</td>
            </tr>
            <tr>
              <td><strong>Raspberry Pi 5</strong></td>
              <td>8 GB · NVMe SSD</td>
              <td><span className="verdict-pill yes">Good</span></td>
              <td>ARM64 is well supported. Use NVMe or USB SSD, never an SD card for data.</td>
            </tr>
            <tr>
              <td><strong>Raspberry Pi 4</strong></td>
              <td>4–8 GB · USB SSD</td>
              <td><span className="verdict-pill mid">Starter</span></td>
              <td>Fine for files, photos, and automation. Media transcoding and local AI will struggle.</td>
            </tr>
            <tr>
              <td><strong>Synology / QNAP NAS</strong></td>
              <td>2–8 GB · multi-bay</td>
              <td><span className="verdict-pill yes">Good</span></td>
              <td>Already a server. We can add containers or pair it with a small compute node.</td>
            </tr>
            <tr>
              <td><strong>Raspberry Pi 3 / Zero</strong></td>
              <td>1 GB · SD card</td>
              <td><span className="verdict-pill no">Not for this</span></td>
              <td>Too little memory for the modern stack. Better as a sensor or thin client.</td>
            </tr>
            <tr>
              <td><strong>32-bit netbook (Atom / old Pentium)</strong></td>
              <td>2 GB · HDD</td>
              <td><span className="verdict-pill no">Not supported</span></td>
              <td>Ubuntu Server LTS is 64-bit only. Reuse as a firewall, terminal, or backup target.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="section-note">Don't see your device? Send us the model number or run <code>lscpu</code> — we'll check it on the free call.</p>
    </div>
  </section>
  {/* ================= APP MATRIX ================= */}
  <section className="section" id="apps">
    <div className="container">
      <div className="section-head" data-reveal>
        <span className="eyebrow">What runs</span>
        <h2 className="section-title">Apps, and what they need.</h2>
        <p className="section-sub">Sizes are realistic minimums for a comfortable experience — not the absolute floor where a container technically boots.</p>
      </div>
      <div className="table-wrap" data-reveal>
        <table className="data-table">
          <thead>
            <tr>
              <th scope="col">Service</th>
              <th scope="col">Minimum RAM</th>
              <th scope="col">CPU support</th>
              <th scope="col">Storage</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>File Browser</strong> — private file dashboard</td>
              <td>1 GB</td>
              <td>x86-64 / ARM64</td>
              <td>10 GB + your files</td>
            </tr>
            <tr>
              <td><strong>Immich</strong> — photo &amp; video library</td>
              <td>4 GB</td>
              <td>x86-64 / ARM64</td>
              <td>100 GB+ recommended</td>
            </tr>
            <tr>
              <td><strong>Jellyfin</strong> — private media streaming</td>
              <td>4 GB</td>
              <td>x86-64 / ARM64</td>
              <td>Media library + 20 GB</td>
            </tr>
            <tr>
              <td><strong>Nextcloud</strong> — documents &amp; collaboration</td>
              <td>4 GB</td>
              <td>x86-64 / ARM64</td>
              <td>20 GB + your files</td>
            </tr>
            <tr>
              <td><strong>Hermes Agent</strong> — AI assistant (free hosted models)</td>
              <td>2 GB</td>
              <td>Any 64-bit Docker host</td>
              <td>5 GB</td>
            </tr>
            <tr>
              <td><strong>Local AI model</strong> — fully offline inference</td>
              <td>16 GB (32 GB comfortable)</td>
              <td>x86-64 / ARM64; GPU optional</td>
              <td>20–40 GB</td>
            </tr>
            <tr>
              <td><strong>Home Assistant</strong> — local automation</td>
              <td>2 GB</td>
              <td>x86-64 / ARM64</td>
              <td>10 GB</td>
            </tr>
            <tr>
              <td><strong>Uptime Kuma</strong> — service monitoring</td>
              <td>512 MB</td>
              <td>x86-64 / ARM64</td>
              <td>1 GB</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="section-note">Running several services together? Add their RAM minimums, then leave 2 GB for the operating system. We size the stack during the audit.</p>
    </div>
  </section>
  {/* ================= CAVEATS ================= */}
  <section className="section" id="caveats">
    <div className="container">
      <div className="section-head" data-reveal>
        <span className="eyebrow">Before you plug in</span>
        <h2 className="section-title">The four things we check first.</h2>
        <p className="section-sub">A home-lab lives longer when the boring details are right. These are the avoidable failures we see most often.</p>
      </div>
      <div className="use-grid">
        <article className="use-card" data-reveal>
          <span className="icon-bubble" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none"><rect x={4} y={4} width={16} height={16} rx={2} stroke="currentColor" strokeWidth="1.4" /><path d="M9 9h6v6H9V9Z" stroke="currentColor" strokeWidth="1.4" /><path d="M4 9h-2M4 15H2M22 9h-2M22 15h-2M9 4V2M15 4V2M9 22v-2M15 22v-2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" /></svg>
          </span>
          <h3>64-bit, or it's a no</h3>
          <p>Ubuntu Server LTS doesn't run on 32-bit CPUs. Check the model number before spending an afternoon on an install that can't finish.</p>
          <span className="replaces">Confirm with lscpu</span>
        </article>
        <article className="use-card" data-reveal style={{"--reveal-delay": '.05s'}}>
          <span className="icon-bubble" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none"><rect x={4} y={3} width={16} height={18} rx="2.5" stroke="currentColor" strokeWidth="1.4" /><path d="M8 7h8M8 11h8M8 15h5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" /></svg>
          </span>
          <h3>An SSD changes everything</h3>
          <p>Containers and databases hate slow spinning disks and SD cards. A $30–$50 SSD is the single best upgrade for an old machine.</p>
          <span className="replaces">256 GB SATA SSD ≈ $35</span>
        </article>
        <article className="use-card" data-reveal style={{"--reveal-delay": '.1s'}}>
          <span className="icon-bubble" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none"><path d="M4 8h13a3 3 0 0 1 0 6H7a3 3 0 0 0 0 6h13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /><path d="M4 5v6M20 13v6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
          </span>
          <h3>Laptop batteries age badly</h3>
          <p>A swollen battery is a fire risk. We inspect it, remove it if needed, and run the laptop on mains with lid-close sleep disabled.</p>
          <span className="replaces">Cooling + safe power</span>
        </article>
        <article className="use-card" data-reveal style={{"--reveal-delay": '.15s'}}>
          <span className="icon-bubble" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none"><path d="M12 3v13M7 11l5 5 5-5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /><path d="M4 17v3h16v-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
          <h3>Backups are non-negotiable</h3>
          <p>One disk is not a backup. We set up a nightly copy to a second drive or NAS, test a restore, and write down how to do it without us.</p>
          <span className="replaces">3-2-1, simplified</span>
        </article>
      </div>
    </div>
  </section>
  {/* ================= CTA ================= */}
  <section className="section-tight">
    <div className="container">
      <div className="cta-panel" data-reveal>
        <span className="eyebrow">Still not sure?</span>
        <h2>That's exactly what the call is for.</h2>
        <p>Tell us the model number, or just describe the sticker on the bottom. We'll confirm the specs and map a realistic setup — even if the answer is “not this one.”</p>
        <div className="cta-actions">
          <a className="btn btn-primary btn-lg" href="/book">Book a free hardware audit
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </a>
          <a className="btn btn-ghost btn-lg" href="/blog">Read the hardware guides</a>
        </div>
        <p className="cta-note">30 minutes · free · no remote access on the first call</p>
      </div>
    </div>
  </section>
</main>

  );
}
