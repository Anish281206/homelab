export default function WhyPage() {
  return (
    <main id="main">
  <section className="page-hero">
    <div className="container">
      <div className="page-hero-inner">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a><span>/</span><span>Why Home-LAB?</span>
        </nav>
        <span className="eyebrow">The case for keeping it home</span>
        <h1 className="page-title">Own your data. Skip the monthly rent.</h1>
        <p className="page-lede">The cloud is convenient, but it's still someone else's computer. A home-lab puts the files, photos, and AI back on hardware you control — with no per-gigabyte invoice and no policy update that changes what happens to your memories.</p>
        <div className="page-hero-actions">
          <a className="btn btn-primary" href="/book">Book a free demo
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </a>
          <a className="btn btn-ghost" href="/compatibility">See if your hardware fits</a>
        </div>
      </div>
    </div>
  </section>
  {/* ================= PILLARS ================= */}
  <section className="section-tight">
    <div className="container">
      <div className="three-grid">
        <article className="use-card" data-reveal>
          <span className="icon-bubble" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none"><path d="M12 3 20 6v6c0 5-3.5 7.7-8 9-4.5-1.3-8-4-8-9V6l8-3Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" /><path d="m8.5 12 2.3 2.3 4.7-5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
          <h3>Privacy by default</h3>
          <p>Your photos, invoices, and family videos sit on a disk in your home — not in a data centre where they can be scanned, indexed, or used to train someone else's model.</p>
          <span className="replaces">Storage stays 100% local</span>
        </article>
        <article className="use-card" data-reveal style={{"--reveal-delay": '.06s'}}>
          <span className="icon-bubble" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /><circle cx={7} cy={7} r="1.4" fill="currentColor" /><circle cx={12} cy={12} r="1.4" fill="currentColor" /><circle cx={17} cy={17} r="1.4" fill="currentColor" /></svg>
          </span>
          <h3>Control that outlasts a pricing page</h3>
          <p>No vendor can lock you out, rename your plan, or remove a feature. Add a drive, add an app, or unplug the whole thing and take it with you.</p>
          <span className="replaces">Your accounts · your rules</span>
        </article>
        <article className="use-card" data-reveal style={{"--reveal-delay": '.12s'}}>
          <span className="icon-bubble" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none"><path d="M12 3v18M7 7.5h7.5a2.5 2.5 0 0 1 0 5H9a2.5 2.5 0 0 0 0 5h8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
          </span>
          <h3>One domain, not twelve subscriptions</h3>
          <p>The hardware is already yours. The software is open source. Your only recurring cost is a domain — typically $10–$15 a year — plus a few dollars of electricity.</p>
          <span className="replaces">$0/month platform fee</span>
        </article>
      </div>
    </div>
  </section>
  {/* ================= USE CASES ================= */}
  <section className="section" id="use-cases">
    <div className="container">
      <div className="section-head" data-reveal>
        <span className="eyebrow">Real-world use</span>
        <h2 className="section-title">What people actually do<br />with a home-lab.</h2>
        <p className="section-sub">Not a datacentre. Not a hobbyist's science project. A quiet box that replaces a handful of subscriptions and keeps the important things close.</p>
      </div>
      <div className="use-grid">
        <article className="use-card wide" data-reveal>
          <span className="icon-bubble" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none"><rect x={3} y={4} width={18} height={16} rx={3} stroke="currentColor" strokeWidth="1.4" /><circle cx="8.5" cy="9.5" r="1.6" stroke="currentColor" strokeWidth="1.3" /><path d="m4 17 4.5-4 3.5 3 3-2.5 5 4.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
          <h3>A family photo library that isn't a subscription</h3>
          <p>Immich gives you the iCloud Photos experience — timeline, albums, face search, automatic phone backup — on your own storage. Every phone in the house can back up over Wi-Fi, and the library grows without a storage tier upsell.</p>
          <span className="replaces">Replaces iCloud+ / Google One: $2.99–$9.99/mo</span>
        </article>
        <article className="use-card" data-reveal style={{"--reveal-delay": '.05s'}}>
          <span className="icon-bubble" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none"><rect x={3} y={5} width={18} height={14} rx="2.5" stroke="currentColor" strokeWidth="1.4" /><path d="m10 9 4 3-4 3V9Z" fill="currentColor" /></svg>
          </span>
          <h3>Your own streaming service</h3>
          <p>Jellyfin streams the films, shows, and home videos you already own to any TV, phone, or tablet. No licensing games, no “leaving this month” list.</p>
          <span className="replaces">For the library you already bought</span>
        </article>
        <article className="use-card" data-reveal style={{"--reveal-delay": '.1s'}}>
          <span className="icon-bubble" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none"><path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" /><path d="m18.5 15 .9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9.9-2.1Z" fill="currentColor" /></svg>
          </span>
          <h3>AI that answers to you</h3>
          <p>Ask Hermes to summarise a document, draft an email, or check on your services. It runs beside your files and uses free open-source models — no chatbot subscription.</p>
          <span className="replaces">Replaces a $20/mo AI plan</span>
        </article>
        <article className="use-card" data-reveal style={{"--reveal-delay": '.15s'}}>
          <span className="icon-bubble" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none"><rect x={3} y={7} width={18} height={13} rx="2.5" stroke="currentColor" strokeWidth="1.4" /><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3 12h18" stroke="currentColor" strokeWidth="1.3" /><path d="M10 12v2h4v-2" stroke="currentColor" strokeWidth="1.3" /></svg>
          </span>
          <h3>A small-business vault</h3>
          <p>Client files, invoices, and scans in one place, with per-folder access and nightly backups. Your data stays under your own contract, not a provider's terms.</p>
          <span className="replaces">For teams of 1–20</span>
        </article>
        <article className="use-card" data-reveal style={{"--reveal-delay": '.2s'}}>
          <span className="icon-bubble" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none"><path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-8Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" /></svg>
          </span>
          <h3>A home that keeps working</h3>
          <p>Home Assistant dashboards, sensors, and automations that run locally. The lights still respond when the vendor's cloud has a bad day.</p>
          <span className="replaces">Local automation · no cloud dependency</span>
        </article>
        <article className="use-card wide" data-reveal style={{"--reveal-delay": '.25s'}}>
          <span className="icon-bubble" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none"><path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 5l-4 14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
          <h3>A lab you can break without a cloud bill</h3>
          <p>Learn Docker, Kubernetes, and Linux on real hardware. Spin up a service, snapshot it, break it, restore it. It's the cheapest way to build infrastructure skills — and the most useful thing an old desktop can do.</p>
          <span className="replaces">A learning lab with no hourly compute</span>
        </article>
      </div>
    </div>
  </section>
  {/* ================= EXPLAINER ================= */}
  <section className="section" id="how">
    <div className="container">
      <div className="section-head" data-reveal>
        <span className="eyebrow">Under the hood</span>
        <h2 className="section-title">One box. Three moving parts.<br />No server degree required.</h2>
        <p className="section-sub">You don't need to understand the stack to use it. But it helps to know why it's private, why it's cheap, and why it keeps running.</p>
      </div>
      <div className="flow">
        <article className="flow-item" data-reveal>
          <h3>Your hardware</h3>
          <p>An old laptop, desktop, or mini PC gets a clean install of Ubuntu LTS Server. Your existing disk becomes the storage layer — no new cloud account.</p>
        </article>
        <article className="flow-item" data-reveal style={{"--reveal-delay": '.07s'}}>
          <h3>Containers, managed</h3>
          <p>Each app runs in its own container so one update can't take down the rest. Docker and Kubernetes handle restarts, isolation, and clean upgrades.</p>
        </article>
        <article className="flow-item" data-reveal style={{"--reveal-delay": '.14s'}}>
          <h3>A private front door</h3>
          <p>A Cloudflare Tunnel connects your domain to the dashboard. Traffic is encrypted, your home IP stays private, and no router ports are exposed.</p>
        </article>
      </div>
      <div className="flow-note" data-reveal>
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3v18M7 7.5h7.5a2.5 2.5 0 0 1 0 5H9a2.5 2.5 0 0 0 0 5h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
        <span>You never have to touch the terminal. We do. You get a dashboard, a backup schedule, and the engineer who built it on speed dial.</span>
      </div>
    </div>
  </section>
  {/* ================= CALCULATOR ================= */}
  <section className="section" id="calculator">
    <div className="container">
      <div className="section-head" data-reveal>
        <span className="eyebrow">Run the numbers</span>
        <h2 className="section-title">See what you'd stop paying.</h2>
        <p className="section-sub">Select the plans you currently pay for. This is a rough annual comparison — not a quote, and not a promise that every service maps one-to-one.</p>
      </div>
      <div className="calc" data-calc data-reveal>
        <div className="calc-options">
          <h3>What are you paying for today?</h3>
          <p>Typical consumer plan prices. Adjust your selections to match your household.</p>
          <label className="calc-row">
            <input type="checkbox" data-price="2.99" defaultChecked />
            <span className="calc-name">Cloud photo storage (200 GB)</span>
            <span className="calc-price">$2.99/mo</span>
          </label>
          <label className="calc-row">
            <input type="checkbox" data-price="11.99" defaultChecked />
            <span className="calc-name">Extra cloud drive (2 TB)</span>
            <span className="calc-price">$11.99/mo</span>
          </label>
          <label className="calc-row">
            <input type="checkbox" data-price="17.99" />
            <span className="calc-name">Streaming TV (standard)</span>
            <span className="calc-price">$17.99/mo</span>
          </label>
          <label className="calc-row">
            <input type="checkbox" data-price="11.99" />
            <span className="calc-name">Music streaming</span>
            <span className="calc-price">$11.99/mo</span>
          </label>
          <label className="calc-row">
            <input type="checkbox" data-price={20} defaultChecked />
            <span className="calc-name">AI chatbot subscription</span>
            <span className="calc-price">$20.00/mo</span>
          </label>
          <label className="calc-row">
            <input type="checkbox" data-price="2.99" />
            <span className="calc-name">Password manager</span>
            <span className="calc-price">$2.99/mo</span>
          </label>
          <p className="calc-hint">Streaming only counts if you already own the films and shows you watch. We don't help anyone pirate content — we help you keep what you've bought.</p>
        </div>
        <div className="calc-summary">
          <span className="calc-label">Estimated yearly savings</span>
          <output className="calc-big" data-calc-savings>$0</output>
          <p className="calc-note">after a ~$12/year domain</p>
          <div className="calc-breakdown">
            <div><span>Subscriptions today</span><strong data-calc-monthly>$0.00/mo</strong></div>
            <div><span>Home-LAB platform fee</span><strong>$0.00/mo</strong></div>
            <div><span>Total annual cost</span><strong data-calc-annual>$0/yr</strong></div>
          </div>
          <p className="calc-foot">One-time setup scope is agreed before we start. Hardware and electricity are excluded. Prices are illustrative.</p>
        </div>
      </div>
    </div>
  </section>
  {/* ================= FAQ ================= */}
  <section className="section" id="faq">
    <div className="container">
      <div className="section-head" data-reveal>
        <span className="eyebrow">Straight answers</span>
        <h2 className="section-title">The questions people actually ask.</h2>
      </div>
      <div className="faq" data-reveal>
        <details>
          <summary>Is my data really private if it's reachable from the internet?</summary>
          <p>Your files are stored on your hardware, not in a storage provider's cloud. Remote access goes through an encrypted Cloudflare Tunnel, so your home IP is hidden and no ports are opened on your router. Cloudflare terminates TLS at its edge; if you want an additional layer, we can enable end-to-end encrypted folders or keep sensitive services local-only.</p>
        </details>
        <details>
          <summary>What happens if my internet goes down?</summary>
          <p>Your home network keeps working. Files, media, and automations remain available on your local Wi-Fi. Only remote access pauses until the connection returns. Nothing is lost, and services restart automatically.</p>
        </details>
        <details>
          <summary>What if the old hardware dies?</summary>
          <p>That's what backups are for. We configure a nightly backup to a separate disk or NAS and document the restore process. For a small business, we can add an encrypted off-site copy. The goal is simple: any single disk can fail without losing the library.</p>
        </details>
        <details>
          <summary>Do I need to know Linux?</summary>
          <p>No. You get a browser dashboard for the apps you use. We handle the terminal, the containers, the updates, and the tunnel. If you're curious, we're happy to explain what's happening — but it's never required homework.</p>
        </details>
        <details>
          <summary>Can I stream Netflix or other paid services through this?</summary>
          <p>No. A home-lab streams media you own or have the right to use — your DVD rips, home videos, and purchased downloads. It doesn't bypass DRM or replace a streaming licence. Think of it as a private shelf, not a pirated storefront.</p>
        </details>
        <details>
          <summary>What does it actually cost?</summary>
          <p>The demo and hardware audit are free. You keep your existing hardware. Your recurring cost is a domain (~$10–$15/year) plus a small amount of electricity. Any one-time setup or migration scope is agreed in writing before we begin — no surprise monthly platform fee during early access.</p>
        </details>
        <details>
          <summary>Will you have access to my files?</summary>
          <p>Only if you explicitly grant it for a specific support task, and only for as long as that task takes. We prefer screen-sharing with you in control. We don't browse your library, and we don't keep copies.</p>
        </details>
      </div>
    </div>
  </section>
  {/* ================= CTA ================= */}
  <section className="section-tight">
    <div className="container">
      <div className="cta-panel" data-reveal>
        <span className="eyebrow">See it for yourself</span>
        <h2>Bring your questions.<br />We'll bring the terminal.</h2>
        <p>A 30-minute call, a real demo, and an honest answer about what your hardware can handle. If it isn't a fit, we'll tell you.</p>
        <div className="cta-actions">
          <a className="btn btn-primary btn-lg" href="/book">Book a free 1-on-1 demo
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </a>
          <a className="btn btn-ghost btn-lg" href="/compatibility">Check compatibility</a>
        </div>
        <p className="cta-note">No credit card · no obligation · no remote access on the first call</p>
      </div>
    </div>
  </section>
</main>

  );
}
