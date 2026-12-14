export default function BlogPage() {
  return (
    <main id="main">
  <section className="page-hero">
    <div className="container">
      <div className="page-hero-inner">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a><span>/</span><span>Knowledge base</span>
        </nav>
        <span className="eyebrow">The awareness engine</span>
        <h1 className="page-title">Guides for people who'd rather own their cloud.</h1>
        <p className="page-lede">No “just spin up a cluster” hand-waving. These are the walkthroughs, trade-offs, and migration plans we use with real households and small businesses.</p>
      </div>
    </div>
  </section>
  <section className="section-tight">
    <div className="container">
      {/* Featured */}
      <article className="featured-post" data-post-card data-category="guides" data-search="laptop upcycle immich docker ubuntu media photo video backup tunnel guide" data-reveal>
        <div className="featured-content">
          <div className="post-meta">
            <span className="pill" style={{padding: '.22rem .5rem', border: '1px solid rgba(110,242,193,.24)', borderRadius: 4, color: 'var(--neon)', textTransform: 'uppercase'}}>Featured guide</span>
            <span className="dot" /><span>Guides</span><span className="dot" /><span>9 min read</span>
          </div>
          <h2><a href="/blog/upcycle-idle-laptop-media-vault">How to upcycle an idle laptop into a family media vault</a></h2>
          <p>Turn a 2018 laptop into a private photo and video server for the whole family — Ubuntu Server, Docker, Immich, and a tunnel that doesn't expose your home network. The complete, honest walkthrough.</p>
          <span className="post-foot">Read the full guide
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
        </div>
        <div className="featured-visual" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none"><rect x="2.5" y={4} width={19} height={13} rx="2.2" stroke="currentColor" strokeWidth="1.1" /><path d="M1 20h22M8 17h8" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" /><circle cx={8} cy="8.5" r="1.3" stroke="currentColor" strokeWidth="1.1" /><path d="m3.5 14 4.5-4 3.2 3 3-2.5 5.3 4.5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
      </article>
      <div className="filter-bar">
        <div className="filter-chips" role="group" aria-label="Filter articles by topic">
          <button className="chip-filter is-active" type="button" data-blog-filter="all" aria-pressed="true">All</button>
          <button className="chip-filter" type="button" data-blog-filter="guides" aria-pressed="false">Guides</button>
          <button className="chip-filter" type="button" data-blog-filter="privacy" aria-pressed="false">Privacy</button>
          <button className="chip-filter" type="button" data-blog-filter="ai" aria-pressed="false">AI</button>
          <button className="chip-filter" type="button" data-blog-filter="hardware" aria-pressed="false">Hardware</button>
        </div>
        <div className="search-box">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx={11} cy={11} r="6.5" stroke="currentColor" strokeWidth="1.6" /><path d="m16 16 4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
          <label className="sr-only" htmlFor="post-search">Search articles</label>
          <input id="post-search" type="search" placeholder="Search guides…" data-blog-search />
        </div>
      </div>
      <p className="results-count" aria-live="polite"><span data-blog-count>5 articles</span></p>
      <div className="post-grid" data-post-grid>
        <article className="post-card" data-post-card data-category="privacy" data-search="icloud google photos migration export privacy memories storage">
          <div className="post-visual pv-cyan">
            <span className="pv-tag">Privacy</span>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3 20 6v6c0 5-3.5 7.7-8 9-4.5-1.3-8-4-8-9V6l8-3Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" /><path d="m8.5 12 2.3 2.3 4.7-5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            <span className="pv-num">02</span>
          </div>
          <div className="post-body">
            <div className="post-meta"><span>Privacy</span><span className="dot" /><span>8 min read</span></div>
            <h3><a href="/blog/replace-icloud-google-photos">Leaving iCloud or Google Photos without losing a decade of memories</a></h3>
            <p>Export, verify, import, then cancel. A careful migration plan for the library you can't afford to lose.</p>
            <span className="post-foot">Read article
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
          </div>
        </article>
        <article className="post-card" data-post-card data-category="ai" data-search="local ai hermes openrouter models privacy offline chatbot subscription">
          <div className="post-visual pv-violet">
            <span className="pv-tag">AI</span>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" /><path d="m18.5 15 .9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9.9-2.1Z" fill="currentColor" opacity=".85" /></svg>
            <span className="pv-num">03</span>
          </div>
          <div className="post-body">
            <div className="post-meta"><span>AI</span><span className="dot" /><span>7 min read</span></div>
            <h3><a href="/blog/local-ai-without-api-bills">A private AI assistant without the $20/month bill</a></h3>
            <p>Free hosted models through a local agent, or a fully offline model on bigger hardware. The honest trade-offs.</p>
            <span className="post-foot">Read article
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
          </div>
        </article>
        <article className="post-card" data-post-card data-category="hardware" data-search="hardware buying guide specs ram ssd cpu nuc laptop power">
          <div className="post-visual pv-amber">
            <span className="pv-tag">Hardware</span>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x={4} y={4} width={16} height={16} rx={2} stroke="currentColor" strokeWidth="1.3" /><path d="M9 9h6v6H9V9Z" stroke="currentColor" strokeWidth="1.3" /><path d="M4 9H2M4 15H2M20 9h2M20 15h2M9 4V2M15 4V2M9 22v-2M15 22v-2" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" /></svg>
            <span className="pv-num">04</span>
          </div>
          <div className="post-body">
            <div className="post-meta"><span>Hardware</span><span className="dot" /><span>6 min read</span></div>
            <h3><a href="/blog/hardware-buying-guide">What hardware do you actually need for a home-lab?</a></h3>
            <p>Forget the homelab Reddit threads. Here's the real minimum, the sensible target, and where money is wasted.</p>
            <span className="post-foot">Read article
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
          </div>
        </article>
        <article className="post-card" data-post-card data-category="guides" data-search="proxmox ubuntu kubernetes foundation containers management guide">
          <div className="post-visual">
            <span className="pv-tag">Guides</span>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 6.5 12 3l8 3.5v5c0 5-3.5 8-8 9.5-4.5-1.5-8-4.5-8-9.5v-5Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" /><path d="M8 10h8M8 13h5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /></svg>
            <span className="pv-num">05</span>
          </div>
          <div className="post-body">
            <div className="post-meta"><span>Guides</span><span className="dot" /><span>7 min read</span></div>
            <h3><a href="/blog/proxmox-vs-ubuntu">Proxmox or plain Ubuntu? Choosing your foundation</a></h3>
            <p>One is simpler. One is more flexible. Here's how we decide for a family vault versus a managed multi-service host.</p>
            <span className="post-foot">Read article
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
          </div>
        </article>
      </div>
      <div className="empty-state" data-blog-empty hidden>
        <p>No guides match that search yet. Try a different term, or <a href="/book" style={{color: 'var(--neon)', textDecoration: 'underline', textUnderlineOffset: 3}}>ask us directly</a>.</p>
      </div>
      <div className="newsletter-band">
        <div>
          <span className="eyebrow">The monthly build log</span>
          <h2>One useful email. No growth-hacking.</h2>
          <p>New walkthroughs, honest hardware notes, and what we're learning from customer setups.</p>
        </div>
        <div>
          <form data-newsletter noValidate>
            <label className="sr-only" htmlFor="blog-newsletter-email">Email address</label>
            <input id="blog-newsletter-email" name="email" type="email" placeholder="you@home.com" required autoComplete="email" />
            <button className="btn btn-primary" type="submit">Join the log</button>
          </form>
          <p className="note" data-newsletter-note>No spam. Unsubscribe anytime.</p>
        </div>
      </div>
    </div>
  </section>
</main>

  );
}
