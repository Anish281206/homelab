export default function PhotosArticle() {
  return (
    <main id="main">
  <section className="page-hero">
    <div className="container">
      <div className="article-header">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <a href="/index">Home</a><span>/</span><a href="/blog">Blog</a><span>/</span><span>Privacy</span>
        </nav>
        <span className="eyebrow">Privacy · Migration plan</span>
        <h1 className="page-title">Leaving iCloud or Google Photos without losing a decade of memories</h1>
        <p className="page-lede">The scariest part of self-hosting isn't the server. It's touching a photo library you've been building since 2012. This is the boring, verification-first way to move it.</p>
        <div className="article-meta">
          <span className="pill">Privacy</span><span className="dot" />
          <span>Oct 14, 2026</span><span className="dot" />
          <span>8 min read</span><span className="dot" />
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
          <li>Export first. Cancel last. Keep the old plan active for at least 30 days.</li>
          <li>Verify file counts, sizes, dates, and Live Photos before deleting anything.</li>
          <li>Import into Immich, switch your phone backup, then test a restore.</li>
          <li>Shared albums and “optimise storage” are the two most common sources of loss.</li>
        </ul>
      </div>
      <p>Cloud photo libraries are deceptively fragile. The app shows a beautiful grid, but the originals may live in a proprietary bundle, a shared album, or a device that's set to “optimise storage.” Moving to a home server is very doable — as long as you treat the migration like a data project, not a drag-and-drop.</p>
      <h2>Rule one: export first, cancel last</h2>
      <p>Do not cancel the subscription to “force” the migration. Keep both systems running in parallel until you have verified the new library and completed one successful restore. The overlap costs a few dollars; losing a decade of photos costs a lot more.</p>
      <h2>Step 1 — Request your archive</h2>
      <p><strong>From Apple:</strong> go to <em>Privacy &amp; Security → Data &amp; Privacy → Request a copy of your data</em>. Select Photos (and iCloud Drive if you keep documents there), choose the largest available size, and submit. Apple prepares a downloadable archive; a large library can take several days.</p>
      <p><strong>From Google:</strong> use <em>Google Takeout</em>, deselect everything except Photos (and Drive if needed), choose the original file format, and export in 50 GB chunks. Download the files promptly — Takeout links expire.</p>
      <div className="callout">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m9 18 6-6-6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        <p><strong>Download to a local disk first.</strong> Don't unzip the archive directly into your final library. Keep the original ZIPs untouched until the migration is verified — they're your fallback.</p>
      </div>
      <h2>Step 2 — Build a landing zone</h2>
      <p>Create a simple, obvious folder structure on an external SSD or the server's data disk:</p>
      <ul>
        <li><code>archive/apple-original/</code> — the untouched export, still zipped.</li>
        <li><code>import/apple/</code> — the extracted files to be imported.</li>
        <li><code>import/google/</code> — the same for Takeout if you used both.</li>
        <li><code>verified/</code> — anything already imported and checked.</li>
      </ul>
      <p>Keep a second copy of the original archives on a different physical drive. This is temporary insurance, not your long-term backup.</p>
      <h2>Step 3 — Verify before you import</h2>
      <p>Open the extracted folders on your computer and check the boring numbers:</p>
      <ul>
        <li><strong>Count:</strong> does the number of files roughly match the item count in the cloud app? Expect some variance for Live Photos and edits, but a 20% gap needs investigating.</li>
        <li><strong>Dates:</strong> sort by modification date. Are the years present? Timezone shifts can move files into the wrong day; Immich can correct metadata later.</li>
        <li><strong>Size:</strong> compare total gigabytes. If the export is much smaller than the cloud library, you may have selected “optimised” rather than originals.</li>
        <li><strong>Spot checks:</strong> open a handful of files from 2013, 2018, and last month. Check faces, locations, and that Live Photos have both a still and a video.</li>
      </ul>
      <h2>Step 4 — Import into Immich</h2>
      <p>Use the Immich web upload or the command-line import for large folders. Let the server finish generating thumbnails and running face detection before judging performance — the first index is CPU-heavy and can take hours.</p>
      <p>If you want Immich to read an existing folder in place, use an external library. That avoids duplicating hundreds of gigabytes, but it also means you must manage the folder structure yourself. For a first migration, a normal upload plus a clean storage template is simpler.</p>
      <div className="callout warn">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3 22 21H2L12 3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /><path d="M12 9v5M12 17.5v.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
        <p><strong>Don't delete the exports yet.</strong> Wait until the new library has been backed up, restored once, and browsed by the family. “It looked fine in the grid” is not verification.</p>
      </div>
      <h2>Step 5 — Switch phone backup</h2>
      <p>Install the Immich app on each phone, sign in, and enable background backup. On iOS, background uploads are opportunistic — keep the app open overnight on Wi-Fi for the first pass. On Android, grant the photo permissions and exclude any folders you don't want indexed.</p>
      <p>Then decide what happens to the old app. You can keep iCloud Photos or Google Photos for camera capture and use Immich as the archive, but that creates two libraries and double storage. Most families eventually move capture and backup to Immich, then downgrade the cloud plan.</p>
      <h2>Step 6 — Cancel after 30 days</h2>
      <p>After a month of successful backups, a verified restore, and a family test (“find the 2016 holiday photos”), downgrade or cancel the old plan. Check these first:</p>
      <ul>
        <li><strong>Shared albums:</strong> they may not be included in a personal export. Ask the other members to download their copies.</li>
        <li><strong>iCloud Shared Photo Library:</strong> a separate feature from shared albums; export it explicitly.</li>
        <li><strong>iCloud Drive:</strong> documents and device backups are not part of Photos. Move them separately.</li>
        <li><strong>Family members:</strong> every phone needs its own backup configured. One person's library is not the family's library.</li>
      </ul>
      <h2>What actually changes</h2>
      <p>Your photos stop being scanned by a third-party model for ad targeting or product features. The trade-off is that you become responsible for backups, disk health, and access. A well-built home-lab makes that responsibility boring: nightly copies, a health check, and a restore you've practised.</p>
      <p>You also stop paying for storage tiers. After the one-time migration, the recurring cost is a domain and a little electricity. The library doesn't get more expensive because you took more photos.</p>
      <div className="callout">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m9 18 6-6-6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        <p><strong>Want a second pair of eyes?</strong> We'll audit your export, size the storage, and migrate the first library with you on a call. <a href="/book">Book a free session</a> — bring your file counts.</p>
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
          <span>iCloud</span><span>Google Photos</span><span>Immich</span><span>Migration</span><span>Privacy</span>
        </div>
        <a className="btn-link" href="/compatibility">Check storage needs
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
            <p>The full build: Ubuntu, Docker, Immich, and a safe tunnel.</p>
            <span className="post-foot">Read guide
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
          </div>
        </article>
        <article className="post-card">
          <div className="post-visual pv-violet">
            <span className="pv-tag">AI</span>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" /><path d="m18.5 15 .9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9.9-2.1Z" fill="currentColor" opacity=".85" /></svg>
          </div>
          <div className="post-body">
            <div className="post-meta"><span>AI</span><span className="dot" /><span>7 min read</span></div>
            <h3><a href="/local-ai-without-api-bills">A private AI assistant without the $20/month bill</a></h3>
            <p>Hosted free models through an agent, or a fully local model.</p>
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
