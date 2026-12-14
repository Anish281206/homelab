"use client";

import { useState } from "react";
import { createSupabaseBrowserClient, isSupabaseConfigured } from "../../lib/supabase/browser";

function authCallbackUrl(nextPath) {
  const callback = new URL("/auth/callback", window.location.origin);
  callback.searchParams.set("next", nextPath);
  return callback.toString();
}

export default function LoginPage({ nextPath, setupRequired, initialError }) {
  const [mode, setMode] = useState("login");
  const [method, setMethod] = useState("email");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(initialError || "");
  const [error, setError] = useState("");

  function getClient() {
    if (!isSupabaseConfigured()) {
      throw new Error("Authentication is not configured yet. Add the Supabase project URL and publishable key.");
    }
    return createSupabaseBrowserClient();
  }

  async function submitEmail(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setBusy(true);
    setMessage("");
    setError("");

    try {
      const supabase = getClient();
      const result = mode === "signup"
        ? await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: authCallbackUrl(nextPath),
            data: { full_name: String(formData.get("full_name") || "").trim() }
          }
        })
        : await supabase.auth.signInWithPassword({ email, password });

      if (result.error) throw result.error;
      if (mode === "signup" && !result.data.session) {
        setMessage("Check your email to confirm your account, then sign in.");
        return;
      }

      window.location.assign(nextPath);
    } catch (requestError) {
      setError(requestError.message || "Authentication failed. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function requestPhoneCode(event) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    setError("");

    try {
      const { error: requestError } = await getClient().auth.signInWithOtp({
        phone,
        options: { shouldCreateUser: true }
      });
      if (requestError) throw requestError;
      setOtpSent(true);
      setMessage("A verification code has been sent to your phone.");
    } catch (requestError) {
      setError(requestError.message || "Could not send a verification code.");
    } finally {
      setBusy(false);
    }
  }

  async function verifyPhoneCode(event) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    setError("");

    try {
      const { error: verifyError } = await getClient().auth.verifyOtp({
        phone,
        token: otp,
        type: "sms"
      });
      if (verifyError) throw verifyError;
      window.location.assign(nextPath);
    } catch (requestError) {
      setError(requestError.message || "That verification code could not be verified.");
    } finally {
      setBusy(false);
    }
  }

  async function signInWithGoogle() {
    setBusy(true);
    setMessage("");
    setError("");

    try {
      const { error: oauthError } = await getClient().auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: authCallbackUrl(nextPath) }
      });
      if (oauthError) throw oauthError;
    } catch (requestError) {
      setError(requestError.message || "Google sign-in could not be started.");
      setBusy(false);
    }
  }

  const callbackMessage = setupRequired
    ? "Supabase is not configured. Add the environment variables and apply the database migration before enabling sign-in."
    : message;

  return (
    <main id="main">
      <section className="section-tight">
        <div className="container">
          <div className="auth-modal is-open" role="region" aria-labelledby="authTitle">
            <div className="auth-card">
              <header>
                <span className="eyebrow" style={{ justifyContent: "center", display: "inline-flex" }}>Account access</span>
                <h1 id="authTitle">{mode === "signup" ? "Create your account" : "Welcome back"}</h1>
                <p>Sign in to manage your Home-LAB devices, plan, and support.</p>
              </header>

              <div className="auth-tabs" role="tablist" aria-label="Account action">
                <button className={`auth-tab${mode === "login" ? " is-active" : ""}`} type="button" onClick={() => { setMode("login"); setError(""); setMessage(""); }}>Sign in</button>
                <button className={`auth-tab${mode === "signup" ? " is-active" : ""}`} type="button" onClick={() => { setMode("signup"); setError(""); setMessage(""); }}>Sign up</button>
              </div>

              <div className="auth-method-tabs" role="tablist" aria-label="Authentication method">
                <button className={`auth-method${method === "email" ? " is-active" : ""}`} type="button" onClick={() => { setMethod("email"); setError(""); setMessage(""); }}>Email</button>
                <button className={`auth-method${method === "phone" ? " is-active" : ""}`} type="button" onClick={() => { setMethod("phone"); setError(""); setMessage(""); }}>Phone OTP</button>
              </div>

              {method === "email" ? (
                <form className="auth-form" onSubmit={submitEmail}>
                  {mode === "signup" && (
                    <div className="field">
                      <label htmlFor="full_name">Full name</label>
                      <input id="full_name" name="full_name" type="text" autoComplete="name" maxLength={120} required />
                    </div>
                  )}
                  <div className="field">
                    <label htmlFor="login_email">Email</label>
                    <input id="login_email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} />
                  </div>
                  <div className="field">
                    <label htmlFor="login_password">Password</label>
                    <input id="login_password" type="password" autoComplete={mode === "signup" ? "new-password" : "current-password"} minLength={8} required value={password} onChange={(event) => setPassword(event.target.value)} />
                  </div>
                  <button className="btn btn-primary btn-block" type="submit" disabled={busy}>{busy ? "Please wait…" : mode === "signup" ? "Create account" : "Sign in"}</button>
                </form>
              ) : (
                <form className="auth-form" onSubmit={otpSent ? verifyPhoneCode : requestPhoneCode}>
                  <div className="field">
                    <label htmlFor="login_phone">Phone number</label>
                    <input id="login_phone" type="tel" autoComplete="tel" placeholder="+14155552671" required value={phone} onChange={(event) => setPhone(event.target.value)} disabled={otpSent} />
                  </div>
                  {otpSent && (
                    <div className="field">
                      <label htmlFor="phone_otp">Verification code</label>
                      <input id="phone_otp" type="text" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{4,10}" required value={otp} onChange={(event) => setOtp(event.target.value)} />
                    </div>
                  )}
                  <button className="btn btn-primary btn-block" type="submit" disabled={busy}>{busy ? "Please wait…" : otpSent ? "Verify and sign in" : "Send verification code"}</button>
                  {otpSent && <button className="btn btn-ghost btn-block" type="button" onClick={() => { setOtpSent(false); setOtp(""); setMessage(""); }}>Use a different number</button>}
                </form>
              )}

              <div className="auth-divider">or</div>
              <button className="social-btn google" type="button" disabled={busy} onClick={signInWithGoogle}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.56c2.08-1.92 3.28-4.74 3.28-8.1Z" /><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.65l-3.56-2.77c-.98.66-2.23 1.06-3.72 1.06-2.86 0-5.29-1.93-6.16-4.53H2.16v2.84A11 11 0 0 0 12 23Z" /><path fill="#FBBC05" d="M5.84 14.11A6.6 6.6 0 0 1 5.5 12c0-.73.12-1.44.34-2.11V7.05H2.16A11 11 0 0 0 1 12c0 1.78.43 3.47 1.16 4.95l3.68-2.84Z" /><path fill="#EA4335" d="M12 5.36c1.62 0 3.06.56 4.2 1.64l3.15-3.15C17.45 2.04 14.97 1 12 1a11 11 0 0 0-9.84 6.05l3.68 2.84C6.71 7.29 9.14 5.36 12 5.36Z" /></svg>
                Continue with Google
              </button>

              {(callbackMessage || error) && (
                <p className={error ? "auth-message is-error" : "auth-message"} role={error ? "alert" : "status"}>
                  {error || callbackMessage}
                </p>
              )}
              <p className="auth-footer">By continuing, you agree to Home-LAB’s terms and privacy policy.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
