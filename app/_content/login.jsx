export default function LoginPage() {
  return (
    <main id="main">
  <section className="section-tight">
    <div className="container">
      <div className="auth-modal is-open" role="region" aria-labelledby="authTitle">
        <div className="auth-card">
          <header>
            <span className="eyebrow" style={{justifyContent: 'center', display: 'inline-flex'}}>Account access</span>
            <h2 id="authTitle">Sign-in is unavailable</h2>
            <p>Home-LAB authentication has not been connected. This page does not accept or verify credentials.</p>
            <p role="note">Do not enter a password or verification code here. Connect a server-side identity provider before enabling sign-in.</p>
          </header>
          <a className="btn btn-primary btn-block" href="/">Return to Home-LAB</a>
        </div>
      </div>
    </div>
  </section>
</main>

  );
}
