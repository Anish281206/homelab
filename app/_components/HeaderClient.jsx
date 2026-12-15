"use client";

import { useEffect, useRef, useState } from "react";
import { createSupabaseBrowserClient, isSupabaseConfigured } from "../../lib/supabase/browser";

const links = [
  ["/why-home-lab", "Why Home-LAB?"],
  ["/compatibility", "Compatibility"],
  ["/blog", "Blog"]
];

export default function HeaderClient({ initialUser }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [currentUser, setCurrentUser] = useState(initialUser ?? null);
  const [authError, setAuthError] = useState("");
  const [logoutError, setLogoutError] = useState("");
  const profileMenuRef = useRef(null);

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 8);
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setProfileOpen(false);
      }
    };
    const closeOnWideScreen = () => {
      if (window.innerWidth > 860) setMenuOpen(false);
    };
    const closeOnOutsideClick = (event) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutsideClick);
    window.addEventListener("resize", closeOnWideScreen);
    return () => {
      window.removeEventListener("scroll", updateScroll);
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      window.removeEventListener("resize", closeOnWideScreen);
    };
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured()) return undefined;

    const supabase = createSupabaseBrowserClient();
    let active = true;
    const toHeaderUser = (user) => {
      if (!user) return null;
      const fullName = String(user.user_metadata?.full_name || user.user_metadata?.name || user.email || "");
      return {
        email: user.email ?? "",
        fullName,
        initials: fullName.trim().slice(0, 2).toUpperCase() || "HL"
      };
    };
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (active) setCurrentUser(toHeaderUser(session?.user));
    });

    supabase.auth.getUser()
      .then(({ data, error }) => {
        if (!active) return;
        if (error) {
          setAuthError(`Could not load account status: ${error.message}`);
          return;
        }
        setCurrentUser(toHeaderUser(data.user));
      })
      .catch((error) => {
        if (active) setAuthError(`Could not load account status: ${error.message || "Authentication request failed."}`);
      });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  async function logOut() {
    setLogoutError("");
    if (!isSupabaseConfigured()) {
      setLogoutError("Sign-out is unavailable because authentication is not configured.");
      return;
    }

    try {
      const { error } = await createSupabaseBrowserClient().auth.signOut();
      if (error) {
        setLogoutError(`Could not sign out: ${error.message}`);
        return;
      }

      window.location.assign("/");
    } catch (error) {
      setLogoutError(`Could not sign out: ${error.message || "Unexpected authentication error."}`);
    }
  }

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="container header-inner">
        <a className="brand" href="/" aria-label="Home-LAB home">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M4 10.2 12 4l8 6.2V19a1 1 0 0 1-1 1h-4.6v-5.4H9.6V20H5a1 1 0 0 1-1-1v-8.8Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
              <circle cx="12" cy="10.8" r="1.6" fill="currentColor" />
            </svg>
          </span>
          <span>HOME<span className="brand-slash">/</span>LAB</span>
        </a>
        <nav className="nav" aria-label="Main navigation">
          {currentUser && <a href="/dashboard">Dashboard</a>}
          {links.map(([href, label]) => <a href={href} key={href}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <a className="btn btn-primary btn-sm" href="/book">Book a free demo</a>
          {currentUser ? (
            <div className="profile-menu" ref={profileMenuRef}>
              <button
                className="profile-trigger"
                type="button"
                aria-expanded={profileOpen}
                aria-haspopup="menu"
                onClick={() => setProfileOpen((open) => !open)}
              >
                <span className="profile-avatar"><span className="avatar-initial">{currentUser.initials}</span></span>
                <span>Account</span>
              </button>
              <div className={`profile-dropdown${profileOpen ? " is-open" : ""}`} role="menu">
                <a href="/dashboard" role="menuitem" onClick={() => setProfileOpen(false)}>Dashboard</a>
                <a href="/profile" role="menuitem" onClick={() => setProfileOpen(false)}>View Profile</a>
                <a href="/plans" role="menuitem" onClick={() => setProfileOpen(false)}>Upgrade Plan</a>
                <a href="/support" role="menuitem" onClick={() => setProfileOpen(false)}>Customer Care</a>
                <div className="divider" />
                <button className="logout" type="button" role="menuitem" onClick={logOut}>Log Out</button>
              </div>
              {logoutError && <p className="header-auth-error" role="alert">{logoutError}</p>}
            </div>
          ) : (
            <div className="header-login-status">
              <a className="auth-btn" href="/login">Login / Sign Up</a>
              {authError && <p className="header-auth-error" role="alert">{authError}</p>}
            </div>
          )}
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg className="icon-open" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
            <svg className="icon-close" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
          </button>
        </div>
      </div>
      <nav className="mobile-nav" id="mobile-nav" aria-label="Mobile navigation" hidden={!menuOpen}>
        {links.map(([href, label]) => <a href={href} key={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
        <a href="/book" className="btn btn-primary" onClick={() => setMenuOpen(false)}>Book a free demo</a>
        {currentUser ? (
          <>
            <a href="/dashboard" onClick={() => setMenuOpen(false)}>Dashboard</a>
            <a href="/profile" onClick={() => setMenuOpen(false)}>View Profile</a>
            <a href="/plans" onClick={() => setMenuOpen(false)}>Upgrade Plan</a>
            <a href="/support" onClick={() => setMenuOpen(false)}>Customer Care</a>
            <button className="btn btn-ghost" type="button" onClick={logOut}>Log Out</button>
            {logoutError && <p className="header-auth-error" role="alert">{logoutError}</p>}
          </>
        ) : (
          <a href="/login" className="btn btn-ghost" onClick={() => setMenuOpen(false)}>Login / Sign Up</a>
        )}
      </nav>
    </header>
  );
}
