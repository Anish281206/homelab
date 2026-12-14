export default function HomePage() {
  return (
    <main id="main">
  {/* ================= HERO ================= */}
  <section className="hero">
    <div className="hero-orb" aria-hidden="true" />
    <div className="container hero-grid">
      <div className="hero-copy">
        <span className="badge"><span className="pulse-dot" aria-hidden="true" /> Free 1:1 demos · founding households</span>
        <h1 className="hero-title">Turn your old hardware into a secure personal cloud. <span className="grad">Zero monthly fees.</span></h1>
        <p className="hero-sub">Stop paying tech giants for storage. Repurpose your idle PCs or laptops to host private files, media servers, and personal AI models — safely inside your own home.</p>
        <div className="hero-cta">
          <a className="btn btn-primary btn-lg" href="/book">
            Book a free 1-on-1 demo &amp; setup strategy
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </a>
          <a className="btn btn-ghost btn-lg" href="/compatibility">Check your device</a>
        </div>
        <div className="hero-micro">
          <span><svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m3 8.5 3 3 7-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg> 30-minute call</span>
          <span><svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m3 8.5 3 3 7-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg> No subscription</span>
          <span><svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m3 8.5 3 3 7-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg> Open source only</span>
        </div>
        <div className="hero-stats">
          <div className="hero-stat"><strong>$0/mo</strong><span>Platform fees</span></div>
          <div className="hero-stat"><strong>100%</strong><span>Local storage</span></div>
          <div className="hero-stat"><strong>1:1</strong><span>Engineer-led</span></div>
        </div>
      </div>
      <div className="hero-visual" role="group" aria-label="Old laptop connected to a private home cloud, with a live setup preview">
        <div className="device-card glass">
          <div className="device-top">
            <span className="pulse-dot" aria-hidden="true" />
            Idle hardware
            <span className="status-tag">ready</span>
          </div>
          <div className="device-art">
            <svg viewBox="0 0 220 132" role="img" aria-label="A laptop running Ubuntu Server">
              <rect x={40} y={10} width={140} height={92} rx={8} fill="rgba(255,255,255,.02)" stroke="currentColor" strokeWidth="1.4" />
              <rect x={49} y={19} width={122} height={74} rx={4} fill="#050a0e" stroke="rgba(255,255,255,.1)" strokeWidth={1} />
              <path d="M22 102h176l-12 13H34l-12-13Z" fill="rgba(255,255,255,.03)" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
              <path d="M95 106h30" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              <g className="screen-line" fontFamily="monospace" fontSize="5.4">
                <text x={57} y={32} fill="#5f6d80">homelab@ubuntu:~$</text>
                <text x={57} y={41} fill="#e9eef7">docker compose up -d</text>
                <text x={57} y={53} fill="#8ea0b5">✔ immich_server</text>
                <text x={57} y={61} fill="#8ea0b5">✔ immich_machine_learning</text>
                <text x={57} y={69} fill="#8ea0b5">✔ postgres · redis</text>
                <text x={57} y={81} fill="#6ef2c1" className="screen-glow">● live at cloud.yourname.com</text>
              </g>
              <circle cx={110} cy={117} r="1.4" fill="#6ef2c1" />
            </svg>
          </div>
          <div className="device-meta">
            <span>2018 laptop</span>
            <span>8 GB RAM</span>
            <span>256 GB SSD</span>
          </div>
          <div className="device-link" aria-hidden="true">
            <svg viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
        </div>
        <div className="cloud-card glass">
          <div className="cloud-top">
            <span className="pulse-dot" aria-hidden="true" />
            Private cloud
            <span className="status-tag">online</span>
          </div>
          <div className="cloud-head">
            <div className="lock-badge" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none"><rect x={4} y={10} width={16} height={11} rx="2.5" stroke="currentColor" strokeWidth="1.5" /><path d="M8 10V7a4 4 0 1 1 8 0v3" stroke="currentColor" strokeWidth="1.5" /><circle cx={12} cy="15.5" r="1.4" fill="currentColor" /></svg>
            </div>
            <div>
              <h3>Your private home cloud</h3>
              <p>cloud.yourname.com</p>
            </div>
          </div>
          <div className="app-chips">
            <span><i />Photos</span>
            <span><i />Files</span>
            <span><i />AI</span>
            <span><i />Media</span>
          </div>
          <div className="cloud-foot"><span>Access</span><strong>family only</strong></div>
        </div>
        <div className="terminal" data-terminal>
          <div className="term-head">
            <div className="term-dots" aria-hidden="true"><i /><i /><i /></div>
            <span className="term-title">homelab — live setup preview</span>
            <button className="term-copy" type="button" data-term-copy>Copy</button>
          </div>
          <div className="term-tabs" role="tablist" aria-label="Setup preview">
            <button className="term-tab is-active" type="button" role="tab" aria-selected="true" aria-controls="pane-bash" id="tab-bash">bash</button>
            <button className="term-tab" type="button" role="tab" aria-selected="false" aria-controls="pane-compose" id="tab-compose">docker-compose.yml</button>
            <button className="term-run" type="button" data-term-run>▶ Run setup</button>
          </div>
          <div className="term-pane" id="pane-bash" role="tabpanel" aria-labelledby="tab-bash" data-pane="bash">
            <pre className="term-body" id="term-bash"><code><span className="line" style={{"--i": 0}}><span className="prompt">anish@homelab</span><span className="dim">:</span><span className="path">~</span><span className="dim">$</span> mkdir -p ~/homelab/immich &amp;&amp; cd ~/homelab/immich</span><span className="line" style={{"--i": 1}}><span className="prompt">anish@homelab</span><span className="dim">:</span><span className="path">immich</span><span className="dim">$</span> cp .env.example .env{"   "}<span className="comment"># upload path + DB password</span></span><span className="line" style={{"--i": 2}}><span className="prompt">anish@homelab</span><span className="dim">:</span><span className="path">immich</span><span className="dim">$</span> docker compose pull</span><span className="line" style={{"--i": 3}}><span className="prompt">anish@homelab</span><span className="dim">:</span><span className="path">immich</span><span className="dim">$</span> docker compose up -d</span><span className="line out" style={{"--i": 4}}> ✔ Network immich_default{"       "}Created</span><span className="line out" style={{"--i": 5}}> ✔ Container immich_redis{"       "}Healthy</span><span className="line out" style={{"--i": 6}}> ✔ Container immich_postgres{"    "}Healthy</span><span className="line out" style={{"--i": 7}}> ✔ Container immich_server{"      "}Started</span><span className="line out" style={{"--i": 8}}> ✔ Container immich_ml{"          "}Started</span><span className="line ok" style={{"--i": 9}}> Immich is live → https://immich.yourname.com</span><span className="line dim" style={{"--i": 10}}> Home-LAB managed · backups 02:00 · updates pinned</span><span className="line" style={{"--i": 11}}><span className="prompt">anish@homelab</span><span className="dim">:</span><span className="path">immich</span><span className="dim">$</span> <span className="caret" aria-hidden="true" /></span></code></pre>
          </div>
          <div className="term-pane" id="pane-compose" role="tabpanel" aria-labelledby="tab-compose" data-pane="compose" hidden>
            <pre className="term-body" id="term-compose"><code><span className="y-comment"># docker-compose.yml · pinned by Home-LAB</span>{"\n"}<span className="y-key">services</span>:{"\n"}{"  "}<span className="y-key">immich-server</span>:{"\n"}{"    "}<span className="y-key">image</span>: <span className="y-str">ghcr.io/immich-app/immich-server:v1.119</span>{"\n"}{"    "}<span className="y-key">restart</span>: <span className="y-val">unless-stopped</span>{"\n"}{"    "}<span className="y-key">env_file</span>: <span className="y-val">.env</span>{"\n"}{"    "}<span className="y-key">ports</span>: [<span className="y-str">"2283:2283"</span>]{"\n"}{"    "}<span className="y-key">depends_on</span>: [<span className="y-val">redis</span>, <span className="y-val">database</span>]{"\n"}{"\n"}{"  "}<span className="y-key">immich-machine-learning</span>:{"\n"}{"    "}<span className="y-key">image</span>: <span className="y-str">ghcr.io/immich-app/immich-machine-learning:v1.119</span>{"\n"}{"    "}<span className="y-key">restart</span>: <span className="y-val">unless-stopped</span>{"\n"}{"    "}<span className="y-key">env_file</span>: <span className="y-val">.env</span>{"\n"}{"\n"}{"  "}<span className="y-key">database</span>:{"\n"}{"    "}<span className="y-key">image</span>: <span className="y-str">ghcr.io/immich-app/postgres:14-vectorchord</span>{"\n"}{"    "}<span className="y-key">environment</span>: {"{"} <span className="y-key">POSTGRES_PASSWORD</span>: <span className="y-val">${"{"}DB_PASSWORD{"}"}</span> {"}"}{"\n"}{"\n"}{"  "}<span className="y-key">redis</span>:{"\n"}{"    "}<span className="y-key">image</span>: <span className="y-str">redis:6.2-alpine</span>{"\n"}{"    "}<span className="y-key">restart</span>: <span className="y-val">unless-stopped</span></code></pre>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* ================= TECH STRIP ================= */}
  <div className="trust">
    <span className="trust-label">Built on the tools you already trust</span>
    <div className="marquee" aria-hidden="true">
      <div className="trust-track">
        <span className="trust-item">Ubuntu LTS</span>
        <span className="trust-item">Docker</span>
        <span className="trust-item">Cloudflare Tunnel</span>
        <span className="trust-item">Proxmox</span>
        <span className="trust-item">Kubernetes</span>
        <span className="trust-item">Immich</span>
        <span className="trust-item">File Browser</span>
        <span className="trust-item">Hermes Agent</span>
        <span className="trust-item">OpenRouter</span>
        <span className="trust-item">Jellyfin</span>
      </div>
      <div className="trust-track">
        <span className="trust-item">Ubuntu LTS</span>
        <span className="trust-item">Docker</span>
        <span className="trust-item">Cloudflare Tunnel</span>
        <span className="trust-item">Proxmox</span>
        <span className="trust-item">Kubernetes</span>
        <span className="trust-item">Immich</span>
        <span className="trust-item">File Browser</span>
        <span className="trust-item">Hermes Agent</span>
        <span className="trust-item">OpenRouter</span>
        <span className="trust-item">Jellyfin</span>
      </div>
    </div>
  </div>
  {/* ================= COST CONTRAST ================= */}
  <section className="section" id="savings">
    <div className="container">
      <div className="section-head" data-reveal>
        <span className="eyebrow">The math</span>
        <h2 className="section-title">You're not buying storage.<br />You're renting someone else's server.</h2>
        <p className="section-sub">A monthly cloud plan feels small until you add it up. Your hardware can do the same job — with no per-gigabyte markup and no third party reading the fine print.</p>
      </div>
      <div className="compare-panel" data-reveal>
        <div className="compare-scroll">
          <table className="compare-table">
            <thead>
              <tr>
                <th scope="col">Metric</th>
                <th scope="col">Public cloud subscriptions <span>rented infrastructure</span></th>
                <th scope="col">Your managed Home-LAB <span>hardware you already own</span></th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Monthly storage cost</th>
                <td className="col-bad"><span className="cell-tag bad">⚠ Ongoing</span><br />$10–$30/mo, forever — and prices rise</td>
                <td className="col-good"><span className="cell-tag good">✓ Included</span><br /><strong>$0/mo</strong> — just your annual domain (~$12)</td>
              </tr>
              <tr>
                <th scope="row">Data privacy</th>
                <td className="col-bad"><span className="cell-tag bad">⚠ Third party</span><br />Files scanned, indexed, and used to train ad models</td>
                <td className="col-good"><span className="cell-tag good">✓ Local</span><br /><strong>100% local storage</strong> in your own custody</td>
              </tr>
              <tr>
                <th scope="row">Where your files live</th>
                <td className="col-bad"><span className="cell-tag bad">⚠ Rented racks</span><br />A provider's data centre, under their policy</td>
                <td className="col-good"><span className="cell-tag good">✓ Your shelf</span><br />On your encrypted disk, in your home</td>
              </tr>
              <tr>
                <th scope="row">Bonus features</th>
                <td className="col-bad"><span className="cell-tag bad">⚠ Uploads only</span><br />Upgrade tiers for photos, AI, and more space</td>
                <td className="col-good"><span className="cell-tag good">✓ Full stack</span><br />Private media, AI agents, and automations</td>
              </tr>
              <tr>
                <th scope="row">Who owns it</th>
                <td className="col-bad"><span className="cell-tag bad">⚠ Export on exit</span><br />Your library is only as portable as their export tool</td>
                <td className="col-good"><span className="cell-tag good">✓ You do</span><br />Yours from day one. Take the disk and walk.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="compare-foot">
          <p><strong>A typical household saves $300–$500 a year</strong> by moving storage, AI, and their own media library in-house.</p>
          <span className="saving">$0 / month</span>
        </div>
      </div>
      <p className="compare-note">Assumes you already own compatible hardware. A domain is typically $10–$15/year. Electricity for a laptop-class server is roughly $1–$3/month at average rates. No platform subscription, no per-seat pricing.</p>
    </div>
  </section>
  {/* ================= BENTO ================= */}
  <section className="section" id="what-you-get">
    <div className="container">
      <div className="section-head" data-reveal>
        <span className="eyebrow">What you get</span>
        <h2 className="section-title">A private cloud, translated<br />into things that actually matter.</h2>
        <p className="section-sub">Under the hood it's Ubuntu, containers, and a tunnel. On your screen it's a dashboard your family can use without a manual.</p>
      </div>
      <div className="bento">
        <article className="bento-card b-a" data-reveal>
          <div className="card-top">
            <span className="card-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none"><path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H10l2 2h6.5A2.5 2.5 0 0 1 21 9.5v7A2.5 2.5 0 0 1 18.5 19h-13A2.5 2.5 0 0 1 3 16.5v-9Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /><path d="M3 10h18" stroke="currentColor" strokeWidth="1.2" opacity=".5" /></svg>
            </span>
            <span className="tech-tag">File Browser · Immich</span>
          </div>
          <h3>Your personal Dropbox.</h3>
          <p>Every family photo, invoice, and scanned document in one private dashboard. Browse from any phone or browser, share a folder with a link, and know exactly which shelf the file is sitting on. No 200 GB tiers, no “storage full” emails.</p>
          <div className="file-ui" aria-hidden="true">
            <div className="file-row">
              <span className="file-ic"><svg viewBox="0 0 16 16" fill="none"><rect x={2} y={3} width={12} height={10} rx={2} stroke="currentColor" strokeWidth="1.2" /><circle cx={6} cy={7} r="1.2" stroke="currentColor" strokeWidth="1.1" /><path d="m3 12 3.5-3 2.5 2 2-1.5L14 12" stroke="currentColor" strokeWidth="1.1" /></svg></span>
              <span className="file-name">family-2026</span>
              <span className="file-size">18.4 GB</span>
            </div>
            <div className="file-row">
              <span className="file-ic"><svg viewBox="0 0 16 16" fill="none"><path d="M3 2h7l3 3v9H3V2Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" /><path d="M10 2v3h3" stroke="currentColor" strokeWidth="1.2" /></svg></span>
              <span className="file-name">tax-return-2025.pdf</span>
              <span className="file-size">2.1 MB</span>
            </div>
            <div className="file-row">
              <span className="file-ic"><svg viewBox="0 0 16 16" fill="none"><path d="M2.5 5h11v8h-11V5Z" stroke="currentColor" strokeWidth="1.2" /><path d="m2.5 6 5.5 3.5L13.5 6" stroke="currentColor" strokeWidth="1.2" /></svg></span>
              <span className="file-name">client-contracts</span>
              <span className="file-size">shared</span>
            </div>
            <div className="file-upload"><span /></div>
            <div className="file-meta"><span>Synced 12 seconds ago</span><span>1.2 TB free</span></div>
          </div>
          <div className="bento-foot">Your disk · your encryption keys</div>
        </article>
        <article className="bento-card b-b" data-reveal style={{"--reveal-delay": '.05s'}}>
          <div className="card-top">
            <span className="card-icon cyan" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none"><circle cx={12} cy={12} r={9} stroke="currentColor" strokeWidth="1.4" /><ellipse cx={12} cy={12} rx={4} ry={9} stroke="currentColor" strokeWidth="1.2" /><path d="M3.5 9h17M3.5 15h17" stroke="currentColor" strokeWidth="1.2" /></svg>
            </span>
            <span className="tech-tag">Cloudflare Tunnel</span>
          </div>
          <h3>Safe, global access.</h3>
          <p>Reach your dashboard from a hotel, an office, or another country through an encrypted tunnel. Your home IP stays hidden, and no ports are opened on your router.</p>
          <div className="globe-wrap" aria-hidden="true">
            <svg className="globe" viewBox="0 0 120 120" fill="none">
              <circle cx={60} cy={60} r={44} stroke="currentColor" strokeWidth="1.2" opacity=".55" />
              <ellipse cx={60} cy={60} rx={20} ry={44} stroke="currentColor" strokeWidth={1} opacity=".4" />
              <ellipse cx={60} cy={60} rx={38} ry={17} stroke="currentColor" strokeWidth={1} opacity=".4" />
              <path d="M18 60h84M24 38h72M24 82h72" stroke="currentColor" strokeWidth=".9" opacity=".22" />
              <circle className="ping-dot" cx={76} cy={42} r={3} />
              <circle cx={76} cy={42} r={7} stroke="currentColor" strokeWidth={1} opacity=".5" />
              <circle cx={45} cy={74} r="2.2" fill="currentColor" opacity=".7" />
            </svg>
            <div className="globe-lines">
              <span><i /> family phone · Paris</span>
              <span><i /> laptop · office</span>
              <span className="tunnel-pill">● tunnel healthy · 42 ms</span>
            </div>
          </div>
          <div className="bento-foot">No open ports · no exposed home IP</div>
        </article>
        <article className="bento-card b-c" data-reveal style={{"--reveal-delay": '.1s'}}>
          <div className="card-top">
            <span className="card-icon violet" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none"><path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" /><path d="m18.5 15 .9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9.9-2.1Z" fill="currentColor" opacity=".8" /></svg>
            </span>
            <span className="tech-tag">Hermes · OpenRouter</span>
          </div>
          <h3>Your private AI assistant.</h3>
          <p>Ask questions, summarise documents, and automate server chores. Hermes runs in its own container with free open-source models — no $20/mo chatbot subscription.</p>
          <div className="chat-mini" aria-hidden="true">
            <div className="chat-bubble me">Summarise my tax folder</div>
            <div className="chat-bubble">Found 12 PDFs. Drafting a summary…</div>
            <div className="chat-typing"><i /><i /><i /></div>
          </div>
          <div className="bento-foot">Local agent · free models</div>
        </article>
        <article className="bento-card b-d" data-reveal style={{"--reveal-delay": '.15s'}}>
          <div className="card-top">
            <span className="card-icon amber" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none"><rect x={3} y={4} width={18} height={6} rx={2} stroke="currentColor" strokeWidth="1.4" /><rect x={3} y={14} width={18} height={6} rx={2} stroke="currentColor" strokeWidth="1.4" /><path d="M7 7h.01M7 17h.01" stroke="currentColor" strokeWidth={2} strokeLinecap="round" /></svg>
            </span>
            <span className="tech-tag">Proxmox · Kubernetes</span>
          </div>
          <h3>Zero-maintenance infrastructure.</h3>
          <p>We handle containers, updates, and stability behind the scenes. If a service falls over, it restarts itself before you notice.</p>
          <div className="status-mini" aria-hidden="true">
            <div className="status-row"><span className="status-led" /> immich-server <em>healthy</em></div>
            <div className="status-row"><span className="status-led" /> cloudflared <em>connected</em></div>
            <div className="status-row"><span className="status-led" /> nightly-backup <em>02:00</em></div>
          </div>
          <div className="bento-foot">Managed · monitored · updated</div>
        </article>
      </div>
    </div>
  </section>
  {/* ================= HOW IT WORKS ================= */}
  <section className="section" id="how-it-works">
    <div className="container">
      <div className="section-head" data-reveal>
        <span className="eyebrow">How it works</span>
        <h2 className="section-title">From dusty laptop to live cloud<br />in one guided call.</h2>
        <p className="section-sub">No jargon, no homework. You bring the machine and a cup of coffee; we bring the engineer, the plan, and the commands.</p>
      </div>
      <div className="steps">
        <article className="step" data-reveal>
          <span className="step-num">STEP 01</span>
          <h3>Reserve your session</h3>
          <p>Pick a slot and hop on a live video call with a home-lab implementation engineer. Tell us what you want to stop paying for.</p>
          <span className="step-time">
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx={8} cy={8} r={6} stroke="currentColor" strokeWidth="1.2" /><path d="M8 4.5V8l2.5 1.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" /></svg>
            30 minutes · free
          </span>
        </article>
        <article className="step" data-reveal style={{"--reveal-delay": '.08s'}}>
          <span className="step-num">STEP 02</span>
          <h3>Hardware audit</h3>
          <p>We inspect your old machine (Ubuntu LTS compatible), check the CPU and disk, and outline exactly which apps it can run smoothly.</p>
          <span className="step-time">
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2 12 6 8l3 3 5-6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /><path d="M10 5h4v4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
            Live · on the call
          </span>
        </article>
        <article className="step" data-reveal style={{"--reveal-delay": '.16s'}}>
          <span className="step-num">STEP 03</span>
          <h3>Hand-guided onboarding</h3>
          <p>We configure your dashboard, wire up domain routing, migrate a first folder of files, and launch your secure personal cloud.</p>
          <span className="step-time">
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m3 8.5 3 3 7-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            Done with you, not to you
          </span>
        </article>
      </div>
      <div className="how-cta" data-reveal>
        <a className="btn btn-primary" href="/book">Book your free session
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </a>
        <p>No credit card. No remote access on the first call. Just a plan.</p>
      </div>
    </div>
  </section>
  {/* ================= COMPATIBILITY TEASER ================= */}
  <section className="section-tight">
    <div className="container">
      <div className="compat-band" data-reveal>
        <div>
          <span className="eyebrow">Compatibility</span>
          <h2>That old laptop in the drawer?<br />It's probably powerful enough.</h2>
          <p>Most 64-bit machines from the last decade can run a Home-LAB. Pick what you have and get an instant, honest answer — no terminal required.</p>
        </div>
        <form className="quick-check" action="/compatibility" method="get">
          <label htmlFor="quick-device">What's collecting dust?</label>
          <select id="quick-device" name="device">
            <option value="laptop">An old laptop (2015–2020)</option>
            <option value="desktop">An idle Windows desktop</option>
            <option value="nuc">An Intel NUC or mini PC</option>
            <option value="mac">An old Intel MacBook / Mac Mini</option>
            <option value="pi">A Raspberry Pi 4 / 5</option>
            <option value="unsure">I'm not sure — help me check</option>
          </select>
          <button className="btn btn-primary" type="submit">Check compatibility
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <p className="hint">Instant result · no email required</p>
        </form>
      </div>
    </div>
  </section>
  {/* ================= BLOG TEASER ================= */}
  <section className="section" id="blog">
    <div className="container">
      <div className="section-head" data-reveal>
        <span className="eyebrow">From the knowledge base</span>
        <h2 className="section-title">Learn the plumbing.<br />Keep the savings.</h2>
        <p className="section-sub">Practical guides for turning old hardware into useful infrastructure — written for humans, not sysadmins.</p>
      </div>
      <div className="post-grid">
        <article className="post-card" data-reveal>
          <div className="post-visual">
            <span className="pv-tag">Guide</span>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x={3} y={4} width={18} height={12} rx={2} stroke="currentColor" strokeWidth="1.3" /><path d="M1.5 19h21M8 16h8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /><path d="m8 12 2.5-3 2 2L16 7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
            <span className="pv-num">01</span>
          </div>
          <div className="post-body">
            <div className="post-meta"><span>Guides</span><span className="dot" /><span>9 min read</span></div>
            <h3><a href="/blog/upcycle-idle-laptop-media-vault">How to upcycle an idle laptop into a family media vault</a></h3>
            <p>The full walkthrough: Ubuntu Server, Docker, Immich, and a safe route to the internet.</p>
            <span className="post-foot">Read the guide
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
          </div>
        </article>
        <article className="post-card" data-reveal style={{"--reveal-delay": '.08s'}}>
          <div className="post-visual pv-cyan">
            <span className="pv-tag">Privacy</span>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3 20 6v6c0 5-3.5 7.7-8 9-4.5-1.3-8-4-8-9V6l8-3Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" /><path d="m8.5 12 2.3 2.3 4.7-5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            <span className="pv-num">02</span>
          </div>
          <div className="post-body">
            <div className="post-meta"><span>Privacy</span><span className="dot" /><span>8 min read</span></div>
            <h3><a href="/blog/replace-icloud-google-photos">Leaving iCloud or Google Photos without losing a decade of memories</a></h3>
            <p>A careful migration plan: export, verify, import, and only then cancel the subscription.</p>
            <span className="post-foot">Read the guide
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
          </div>
        </article>
        <article className="post-card" data-reveal style={{"--reveal-delay": '.16s'}}>
          <div className="post-visual pv-violet">
            <span className="pv-tag">AI</span>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" /><path d="m18.5 15 .9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9.9-2.1Z" fill="currentColor" opacity=".85" /></svg>
            <span className="pv-num">03</span>
          </div>
          <div className="post-body">
            <div className="post-meta"><span>AI</span><span className="dot" /><span>7 min read</span></div>
            <h3><a href="/blog/local-ai-without-api-bills">A private AI assistant without the $20/month bill</a></h3>
            <p>Two honest paths — free hosted models through an agent, or a fully local model on bigger hardware.</p>
            <span className="post-foot">Read the guide
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
          </div>
        </article>
      </div>
      <div className="flex-wrap mt-2" data-reveal>
        <a className="btn btn-ghost" href="/blog">Browse the full knowledge base
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </a>
      </div>
    </div>
  </section>
  {/* ================= FINAL CTA ================= */}
  <section className="section-tight">
    <div className="container">
      <div className="cta-panel" data-reveal>
        <span className="eyebrow">Your hardware called</span>
        <h2>Don't let good hardware go to waste.</h2>
        <p>Join the self-hosting movement. Let our engineers build your private dashboard live — on the machine you already own.</p>
        <div className="cta-actions">
          <a className="btn btn-primary btn-lg" href="/book">Schedule your 1-on-1 consultation
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </a>
          <a className="btn btn-ghost btn-lg" href="/compatibility">Check my device first</a>
        </div>
        <p className="cta-note">Free · 30 minutes · no obligation · no remote access on the first call</p>
      </div>
    </div>
  </section>
</main>

  );
}
