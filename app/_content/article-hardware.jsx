export default function HardwareArticle() {
  return (
    <main id="main">
  <section className="page-hero">
    <div className="container">
      <div className="article-header">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <a href="/index">Home</a><span>/</span><a href="/blog">Blog</a><span>/</span><span>Hardware</span>
        </nav>
        <span className="eyebrow">Hardware · Buying guide</span>
        <h1 className="page-title">What hardware do you actually need for a home-lab?</h1>
        <p className="page-lede">The internet will happily sell you a 32-core rack before you've backed up a single photo. You don't need that. Here's the real ladder, and where the money is genuinely worth spending.</p>
        <div className="article-meta">
          <span className="pill">Hardware</span><span className="dot" />
          <span>Sep 12, 2026</span><span className="dot" />
          <span>6 min read</span><span className="dot" />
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
          <li>A 64-bit CPU is non-negotiable; 8 GB of RAM is the comfortable target.</li>
          <li>An SSD matters more than core count. A $40 drive transforms an old machine.</li>
          <li>Budget a second disk for backups before you buy anything else.</li>
          <li>Shop your closet first. Most households already own enough hardware.</li>
        </ul>
      </div>
      <p>Home-lab hardware advice online is optimised for people who enjoy hardware. If you want a private cloud that stores your photos and runs a small AI assistant, the requirements are far more modest — and the failure modes are usually boring: a dying spinning disk, a laptop with no ventilation, or no backup at all.</p>
      <h2>The short answer</h2>
      <p><strong>Any 64-bit computer with 8 GB of RAM and a 256 GB SSD will run a useful home-lab.</strong> Add a second disk for backups, connect it by Ethernet if you can, and you're done. A 2016 desktop or 2018 laptop is a perfectly reasonable starting point.</p>
      <h2>The specs that matter</h2>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th scope="col">Spec</th>
              <th scope="col">Minimum</th>
              <th scope="col">Comfortable</th>
              <th scope="col">Headroom</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>CPU</strong></td>
              <td>64-bit dual-core</td>
              <td>Quad-core Intel / AMD</td>
              <td>6–8 cores, or Apple Silicon via a VM</td>
            </tr>
            <tr>
              <td><strong>RAM</strong></td>
              <td>4 GB</td>
              <td>8 GB</td>
              <td>16–32 GB</td>
            </tr>
            <tr>
              <td><strong>System disk</strong></td>
              <td>64 GB SSD</td>
              <td>256 GB SSD</td>
              <td>512 GB–1 TB NVMe</td>
            </tr>
            <tr>
              <td><strong>Backup disk</strong></td>
              <td>Equal to your library</td>
              <td>2× your library</td>
              <td>Plus an encrypted off-site copy</td>
            </tr>
            <tr>
              <td><strong>Network</strong></td>
              <td>Wi-Fi</td>
              <td>Gigabit Ethernet</td>
              <td>2.5 GbE for heavy media work</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h2>CPU: architecture beats core count</h2>
      <p>Ubuntu Server LTS is 64-bit only. That single fact rules out a lot of ancient netbooks and Atom machines. Check with <code>lscpu</code> before planning anything. Beyond that, a four-core chip from 2016 is plenty for files, photos, and a media server; you're more likely to run out of RAM than CPU.</p>
      <p>ARM64 works well for most of the stack, including Immich and Jellyfin. A few machine-learning containers lag behind on ARM images, which is why a Raspberry Pi is a great starter box but not our first choice for local AI.</p>
      <h2>RAM: where the stack lives</h2>
      <p>Each container has a floor. File Browser is happy with 1 GB; Immich and Jellyfin want around 4 GB each; a local 7B model wants 8 GB or more on top of the operating system. Add the services you plan to run, leave 2 GB for Ubuntu, and round up. You can't easily add RAM to a laptop with soldered memory, so buy the 16 GB version if the price difference is small.</p>
      <h2>Storage: SSD now, backup always</h2>
      <p>A spinning disk will work, but container databases and photo thumbnails make it feel ancient. A SATA SSD is the best value upgrade in this entire guide. For the library, capacity matters more than speed; for the system and databases, speed matters more than capacity.</p>
      <p>Then add the disk nobody wants to buy: the backup. A single USB drive is a start, but it should not live inside the same machine. For anything irreplaceable, keep an encrypted copy somewhere else.</p>
      <h2>Where money is wasted</h2>
      <ul>
        <li><strong>A brand-new server</strong> when a working desktop is in the cupboard.</li>
        <li><strong>32 cores</strong> for a photo library and two containers.</li>
        <li><strong>RGB, glass panels, and a full tower</strong> for a machine that lives under a desk.</li>
        <li><strong>10-gigabit networking</strong> before you've maxed out gigabit.</li>
        <li><strong>A GPU</strong> unless you need media transcoding or local AI — and even then, a used mid-range card is usually enough.</li>
        <li><strong>A rack</strong> before you have more than one machine.</li>
      </ul>
      <h2>Which shape?</h2>
      <ul>
        <li><strong>Old laptop:</strong> built-in screen and battery (a natural UPS), low power, but thermal limits and aging batteries. Best for a first setup.</li>
        <li><strong>Desktop tower:</strong> most upgradeable, cheapest per gigabyte, but larger and often louder. Great if it has room for two drives.</li>
        <li><strong>Mini PC / NUC:</strong> the best always-on shape — quiet, efficient, small. Less internal storage; use one large SSD.</li>
        <li><strong>Raspberry Pi:</strong> tiny and cheap, but 4 GB is a real ceiling. Use an SSD, not an SD card, for anything you care about.</li>
      </ul>
      <h2>Shop your closet: a 10-minute checklist</h2>
      <ol>
        <li>Find every 64-bit laptop, desktop, or mini PC in the house.</li>
        <li>Check RAM and disk. 8 GB / 256 GB SSD is the target.</li>
        <li>Remove the bottom panel and look at the drive. An SSD swap is often one screwdriver away.</li>
        <li>Check the battery for swelling. If it's swollen, stop using it until it's removed.</li>
        <li>Note the idle power draw with a cheap plug meter. A laptop at 12 W costs far less to run than an old tower at 90 W.</li>
        <li>Pick the machine with the best combination of RAM, SSD, and quiet cooling — not the newest one.</li>
      </ol>
      <div className="callout">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m9 18 6-6-6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        <p><strong>Not sure what you've got?</strong> The <a href="/compatibility">compatibility checker</a> turns your specs into a fit verdict in about thirty seconds — no signup, no email.</p>
      </div>
      <h2>The upgrade order</h2>
      <p>If you're spending money, spend it in this order: <strong>SSD → backup disk → RAM → Ethernet → GPU.</strong> Everything after the first two is optional for a typical household. A faster CPU rarely changes the experience; a failing disk changes everything.</p>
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
          <span>Hardware</span><span>RAM</span><span>SSD</span><span>Buying guide</span><span>Power</span>
        </div>
        <a className="btn-link" href="/book">Audit my hardware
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
          <div className="post-visual">
            <span className="pv-tag">Guides</span>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="2.5" y={4} width={19} height={13} rx="2.2" stroke="currentColor" strokeWidth="1.2" /><path d="M1 20h22M8 17h8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" /><path d="m8 12 2.5-3 2 2L16 7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
          <div className="post-body">
            <div className="post-meta"><span>Guides</span><span className="dot" /><span>9 min read</span></div>
            <h3><a href="/upcycle-idle-laptop-media-vault">Upcycle an idle laptop into a media vault</a></h3>
            <p>The complete build, from Ubuntu install to backups.</p>
            <span className="post-foot">Read guide
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
          </div>
        </article>
        <article className="post-card">
          <div className="post-visual">
            <span className="pv-tag">Guides</span>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 6.5 12 3l8 3.5v5c0 5-3.5 8-8 9.5-4.5-1.5-8-4.5-8-9.5v-5Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" /><path d="M8 10h8M8 13h5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /></svg>
          </div>
          <div className="post-body">
            <div className="post-meta"><span>Guides</span><span className="dot" /><span>7 min read</span></div>
            <h3><a href="/proxmox-vs-ubuntu">Proxmox or plain Ubuntu?</a></h3>
            <p>Choosing a foundation without over-engineering day one.</p>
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
