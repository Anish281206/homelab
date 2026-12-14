export default function NotFoundPage() {
  return (
    <main id="main">
  <section className="section-tight">
    <div className="container" style={{maxWidth: 760, textAlign: 'center', paddingBlock: 'clamp(5rem,14vh,10rem)'}}>
      <p className="eyebrow" style={{justifyContent: 'center'}}>404 · Page not found</p>
      <h1 className="section-title">This page isn’t in the lab.</h1>
      <p className="section-sub" style={{marginInline: 'auto'}}>The link may be old or the address may have a typo. Head back home or browse the compatibility guide.</p>
      <div style={{display: 'flex', justifyContent: 'center', gap: '.75rem', flexWrap: 'wrap', marginTop: '2rem'}}>
        <a className="btn btn-primary" href="/">Go to homepage</a>
        <a className="btn btn-ghost" href="/compatibility">Check compatibility</a>
      </div>
    </div>
  </section>
</main>

  );
}
