export default function UpcycleArticle() {
  return (
    <main id="main">
  <section className="page-hero">
    <div className="container">
      <div className="article-header">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <a href="/index">Home</a><span>/</span><a href="/blog">Blog</a><span>/</span><span>Guides</span>
        </nav>
        <span className="eyebrow">Guides · The full walkthrough</span>
        <h1 className="page-title">How to upcycle an idle laptop into a family media vault</h1>
        <p className="page-lede">A 2018 laptop with a tired battery is still a capable server. Here's how to turn one into a private photo and video library the whole family can use — without exposing your home network.</p>
        <div className="article-meta">
          <span className="pill">Guides</span><span className="dot" />
          <span>Oct 28, 2026</span><span className="dot" />
          <span>9 min read</span><span className="dot" />
          <span>Home-LAB Engineering</span>
        </div>
      </div>
    </div>
  </section>
  <div className="container">
    <article className="article-body">
      <div className="key-takeaways">
        <h2>TL;DR</h2>
        <ul>
          <li>You need a 64-bit laptop, 8 GB RAM, an SSD, and a second disk for backups.</li>
          <li>Ubuntu Server LTS + Docker + Immich is the whole stack. No paid software.</li>
          <li>Cloudflare Tunnel gives you remote access without opening router ports.</li>
          <li>The migration is the risky part, not the install. Keep the old cloud active for 30 days.</li>
        </ul>
      </div>
      <p>The laptop is six years old. The battery lasts forty minutes, the fan sounds like a small aircraft, and the resale value is roughly a takeaway coffee. It also has a quad-core CPU, 8 GB of RAM, and a 256 GB SSD — more than enough to run a private photo cloud for a family of four.</p>
      <p>This guide is the setup we run for customers who want to stop paying for cloud photo storage but don't want to hand their memories to a mystery script from a forum. It's deliberately conservative: boring software, pinned versions, and a backup you've actually tested.</p>
      <h2>What you'll end up with</h2>
      <ul>
        <li>A private web dashboard at a domain you own, for example <code>photos.yourname.com</code>.</li>
        <li>Automatic photo and video backup from every phone in the house, over Wi-Fi.</li>
        <li>A timeline, albums, face grouping, and search that feels close to iCloud or Google Photos.</li>
        <li>Remote access from anywhere, with no ports opened on your router.</li>
        <li>A nightly backup to a second disk, plus a documented restore process.</li>
      </ul>
      <h2>What you need</h2>
      <ul>
        <li><strong>A 64-bit laptop</strong> from roughly 2015 or later. 8 GB of RAM is the comfortable target; 4 GB works for a smaller library.</li>
        <li><strong>An SSD.</strong> If the laptop still has a spinning disk, replace it before you start. A 512 GB SATA SSD costs about $40.</li>
        <li><strong>A second disk for backups.</strong> An external USB drive is fine. It must not live inside the laptop.</li>
        <li><strong>Ethernet if possible.</strong> Wi-Fi works, but a cable is faster and more reliable for the initial import.</li>
        <li><strong>A domain.</strong> About $10–$15 a year. You'll point a subdomain at the tunnel later.</li>
        <li><strong>A Cloudflare account</strong> on the free plan. No credit card required.</li>
      </ul>
      <div className="callout warn">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3 22 21H2L12 3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /><path d="M12 9v5M12 17.5v.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
        <p><strong>Before anything else:</strong> back up the laptop's current contents. Installing a new operating system wipes the disk. If the machine holds the only copy of something, copy it twice before you begin.</p>
      </div>
      <h2>Step 1 — Prepare the machine</h2>
      <p>Download the Ubuntu Server LTS ISO and write it to a USB stick with Rufus (Windows) or Balena Etcher (macOS). Boot from the stick, choose the default install, and use the whole disk. Set a strong password and enable the OpenSSH server when prompted — you'll want to administer it from your main computer.</p>
      <p>After the first boot, update everything and give the machine a fixed address on your router so the dashboard doesn't move:</p>
      <div className="code-block">
        <pre><code>sudo apt update &amp;&amp; sudo apt upgrade -y{"\n"}sudo apt install -y docker.io docker-compose-v2 rsync curl{"\n"}sudo usermod -aG docker $USER{"\n"}sudo systemctl enable --now docker</code></pre>
      </div>
      <p>Log out and back in so the group change applies. Confirm Docker is alive with <code>docker run hello-world</code>.</p>
      <h2>Step 2 — Create the Immich stack</h2>
      <p>Immich needs four containers: the server, a machine-learning worker, PostgreSQL, and Redis. Create a folder and an environment file first. Keep the upload location on the SSD, not an SD card or a network share.</p>
      <div className="code-block">
        <pre><code>mkdir -p ~/homelab/immich &amp;&amp; cd ~/homelab/immich{"\n"}mkdir -p ~/homelab/immich/library{"\n"}nano .env</code></pre>
      </div>
      <p>A minimal <code>.env</code> looks like this. Use a long random password for the database, and never commit this file to a public repository.</p>
      <div className="code-block">
        <pre><code>UPLOAD_LOCATION=/home/YOUR_USER/homelab/immich/library{"\n"}DB_PASSWORD=replace-with-a-long-random-string{"\n"}TZ=Europe/London</code></pre>
      </div>
      <p>Now create <code>docker-compose.yml</code>. Version numbers are pinned so an unattended update can't surprise you mid-week:</p>
      <div className="code-block">
        <pre><code>services:{"\n"}{"  "}immich-server:{"\n"}{"    "}image: ghcr.io/immich-app/immich-server:v1.119.0{"\n"}{"    "}restart: unless-stopped{"\n"}{"    "}env_file: .env{"\n"}{"    "}ports:{"\n"}{"      "}- "2283:2283"{"\n"}{"    "}volumes:{"\n"}{"      "}- ${"{"}UPLOAD_LOCATION{"}"}:/usr/src/app/upload{"\n"}{"    "}depends_on:{"\n"}{"      "}- redis{"\n"}{"      "}- database{"\n"}{"\n"}{"  "}immich-machine-learning:{"\n"}{"    "}image: ghcr.io/immich-app/immich-machine-learning:v1.119.0{"\n"}{"    "}restart: unless-stopped{"\n"}{"    "}env_file: .env{"\n"}{"    "}volumes:{"\n"}{"      "}- model-cache:/cache{"\n"}{"\n"}{"  "}redis:{"\n"}{"    "}image: redis:6.2-alpine{"\n"}{"    "}restart: unless-stopped{"\n"}{"\n"}{"  "}database:{"\n"}{"    "}image: ghcr.io/immich-app/postgres:14-vectorchord{"\n"}{"    "}restart: unless-stopped{"\n"}{"    "}environment:{"\n"}{"      "}POSTGRES_PASSWORD: ${"{"}DB_PASSWORD{"}"}{"\n"}{"      "}POSTGRES_DB: immich{"\n"}{"    "}volumes:{"\n"}{"      "}- pgdata:/var/lib/postgresql/data{"\n"}{"\n"}volumes:{"\n"}{"  "}pgdata:{"\n"}{"  "}model-cache:</code></pre>
      </div>
      <p>Start it and follow the logs until the server reports that it is listening:</p>
      <div className="code-block">
        <pre><code>docker compose up -d{"\n"}docker compose logs -f immich-server</code></pre>
      </div>
      <p>Open <code>http://YOUR-LAPTOP-IP:2283</code> from another device on your network. Create the admin account, then add the rest of the family. At this point the server is local-only, which is exactly where you want to be before exposing anything.</p>
      <h2>Step 3 — Put it online safely</h2>
      <p>Do not forward port 2283 on your router. Instead, install <code>cloudflared</code> and create a named tunnel. Cloudflare connects outbound from your laptop, so there is no inbound hole in your firewall.</p>
      <div className="code-block">
        <pre><code>curl -L https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-amd64.deb -o cloudflared.deb{"\n"}sudo dpkg -i cloudflared.deb{"\n"}cloudflared tunnel login{"\n"}cloudflared tunnel create homelab{"\n"}cloudflared tunnel route dns homelab photos.yourname.com</code></pre>
      </div>
      <p>Point the tunnel's config at your local Immich port, install it as a service, and add a Cloudflare Access policy so only your family's email addresses can reach the login page:</p>
      <div className="code-block">
        <pre><code>sudo mkdir -p /etc/cloudflared{"\n"}sudo nano /etc/cloudflared/config.yml{"\n"}sudo cloudflared service install{"\n"}sudo systemctl enable --now cloudflared</code></pre>
      </div>
      <div className="code-block">
        <pre><code>tunnel: YOUR-TUNNEL-ID{"\n"}credentials-file: /root/.cloudflared/YOUR-TUNNEL-ID.json{"\n"}{"\n"}ingress:{"\n"}{"  "}- hostname: photos.yourname.com{"\n"}{"    "}service: http://localhost:2283{"\n"}{"  "}- service: http_status:404</code></pre>
      </div>
      <p>Test from a phone on mobile data. If the login page loads and the tunnel status is healthy, the hard part is over. Turn on Cloudflare Access before you upload anything sensitive — Immich also has its own login, but defence in depth is free.</p>
      <h2>Step 4 — Import the family archive</h2>
      <p>Copy the archive onto the laptop over Ethernet, then use Immich's upload folder or the command-line import. If your photos are still in iCloud or Google Photos, read our <a href="/replace-icloud-google-photos">migration guide</a> first — export and verification order matters.</p>
      <p>Install the Immich app on each phone, sign in, and enable background backup. Restrict it to Wi-Fi if your mobile plan is metered. The first upload is slow; after that it's incremental. Keep the phones charging overnight for the first pass.</p>
      <h2>Step 5 — Backups, or it didn't happen</h2>
      <p>A single SSD is not a backup. Attach the external drive and run a nightly copy with <code>rsync</code>, or use <code>restic</code> if you want encrypted, versioned snapshots. Then do the only test that matters: restore a single folder to a different location and open a photo.</p>
      <div className="code-block">
        <pre><code># Simple nightly mirror to an external drive mounted at /mnt/backup{"\n"}rsync -a --delete ~/homelab/immich/library/ /mnt/backup/immich-library/{"\n"}rsync -a ~/homelab/immich/.env /mnt/backup/config/</code></pre>
      </div>
      <p>Add the command to <code>crontab -e</code> and check the log for a week. For a small business, add an encrypted off-site copy so a theft or fire isn't a total loss.</p>
      <h2>Laptop-specific tips</h2>
      <ul>
        <li><strong>Disable sleep on lid close.</strong> Edit <code>/etc/systemd/logind.conf</code> and set <code>HandleLidSwitch=ignore</code>.</li>
        <li><strong>Check the battery.</strong> A swollen pack is a fire risk. Remove it and run on mains if you're unsure.</li>
        <li><strong>Keep it ventilated.</strong> A laptop on a shelf with the lid closed will cook. Stand it on its side or use a cooling pad.</li>
        <li><strong>Enable power-on after AC loss.</strong> If the BIOS supports it, the server comes back by itself after an outage.</li>
      </ul>
      <h2>What it costs</h2>
      <p>Domain: roughly $12 a year. Electricity: a laptop idling at 10–15 W costs a few dollars a month at typical rates. Software: $0. Cloud storage: $0. The laptop was already yours.</p>
      <div className="callout">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m9 18 6-6-6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        <p><strong>Rather not do this on a video call with your family?</strong> We build the stack, migrate the first library, and hand over a dashboard with backups running. <a href="/book">Book a free audit</a> and we'll tell you if your laptop is a fit.</p>
      </div>
      <div className="article-author">
        <span className="author-avatar" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none"><path d="M4 10.2 12 4l8 6.2V19a1 1 0 0 1-1 1h-4.6v-5.4H9.6V20H5a1 1 0 0 1-1-1v-8.8Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /><circle cx={12} cy="10.8" r="1.6" fill="currentColor" /></svg>
        </span>
        <div>
          <strong>Home-LAB Engineering</strong>
          <span>We build and manage private clouds on hardware people already own.</span>
        </div>
      </div>
      <div className="article-footer">
        <div className="tags">
          <span>Ubuntu</span><span>Docker</span><span>Immich</span><span>Cloudflare Tunnel</span><span>Backups</span>
        </div>
        <a className="btn-link" href="/book">Plan my setup
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </a>
      </div>
    </article>
  </div>
  <section className="section-tight related">
    <div className="container">
      <div className="section-head">
        <span className="eyebrow">Keep reading</span>
        <h2 className="section-title">Next in the knowledge base.</h2>
      </div>
      <div className="post-grid">
        <article className="post-card">
          <div className="post-visual pv-cyan">
            <span className="pv-tag">Privacy</span>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3 20 6v6c0 5-3.5 7.7-8 9-4.5-1.3-8-4-8-9V6l8-3Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" /><path d="m8.5 12 2.3 2.3 4.7-5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
          <div className="post-body">
            <div className="post-meta"><span>Privacy</span><span className="dot" /><span>8 min read</span></div>
            <h3><a href="/replace-icloud-google-photos">Leaving iCloud or Google Photos safely</a></h3>
            <p>Export, verify, import, then cancel — in that order.</p>
            <span className="post-foot">Read article
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
          </div>
        </article>
        <article className="post-card">
          <div className="post-visual pv-amber">
            <span className="pv-tag">Hardware</span>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x={4} y={4} width={16} height={16} rx={2} stroke="currentColor" strokeWidth="1.3" /><path d="M9 9h6v6H9V9Z" stroke="currentColor" strokeWidth="1.3" /><path d="M4 9H2M4 15H2M20 9h2M20 15h2M9 4V2M15 4V2M9 22v-2M15 22v-2" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" /></svg>
          </div>
          <div className="post-body">
            <div className="post-meta"><span>Hardware</span><span className="dot" /><span>6 min read</span></div>
            <h3><a href="/hardware-buying-guide">What hardware do you actually need?</a></h3>
            <p>The real minimum, the sensible target, and where money is wasted.</p>
            <span className="post-foot">Read article
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
          </div>
        </article>
      </div>
    </div>
  </section>
</main>

  );
}
