"use client";

import { useState } from "react";

export default function Footer() {
  const [message, setMessage] = useState("No spam. Unsubscribe anytime.");

  function subscribe(event) {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    event.currentTarget.reset();
    setMessage("Demo only: nothing was submitted and you were not subscribed.");
  }

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a className="brand" href="/" aria-label="Home-LAB home">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none"><path d="M4 10.2 12 4l8 6.2V19a1 1 0 0 1-1 1h-4.6v-5.4H9.6V20H5a1 1 0 0 1-1-1v-8.8Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /><circle cx="12" cy="10.8" r="1.6" fill="currentColor" /></svg>
            </span>
            <span>HOME<span className="brand-slash">/</span>LAB</span>
          </a>
          <p>Your data, your hardware, your rules. We turn idle computers into secure private clouds — built on open source, managed by engineers.</p>
          <span className={`status-line${process.env.NEXT_PUBLIC_CAL_LINK ? "" : " is-unavailable"}`}><span className="status-dot" aria-hidden="true" />Booking calendar · {process.env.NEXT_PUBLIC_CAL_LINK ? "connected" : "not configured"}</span>
        </div>
        <div className="footer-col">
          <h3>Product</h3>
          <ul>
            <li><a href="/why-home-lab">Why Home-LAB?</a></li>
            <li><a href="/compatibility">Compatibility checker</a></li>
            <li><a href="/blog">Knowledge base</a></li>
            <li><a href="/book">Book a free demo</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h3>Open source</h3>
          <ul>
            <li><a href="https://ubuntu.com/download/server" target="_blank" rel="noopener noreferrer">Ubuntu Server LTS</a></li>
            <li><a href="https://immich.app" target="_blank" rel="noopener noreferrer">Immich</a></li>
            <li><a href="https://filebrowser.org" target="_blank" rel="noopener noreferrer">File Browser</a></li>
            <li><a href="https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/" target="_blank" rel="noopener noreferrer">Cloudflare Tunnel</a></li>
            <li><a href="https://www.proxmox.com" target="_blank" rel="noopener noreferrer">Proxmox</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h3>Build log</h3>
          <p style={{ color: "var(--muted)", fontSize: ".82rem", lineHeight: 1.6 }}>One short email a month: new guides, hardware notes, and what we're shipping.</p>
          <form className="newsletter" data-newsletter data-react-newsletter onSubmit={subscribe}>
            <label className="sr-only" htmlFor="footer-email">Email address</label>
            <input id="footer-email" name="email" type="email" placeholder="you@home.com" required autoComplete="email" />
            <button className="btn btn-primary" type="submit">Join</button>
          </form>
          <p className="newsletter-note" data-newsletter-note aria-live="polite">{message}</p>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Home-LAB. Built with open-source software.</span>
        <span className="footer-legal">
          <a href="mailto:hello@home-lab.dev">hello@home-lab.dev</a>
          <a href="/why-home-lab#faq">FAQ</a>
          <a href="/book">Book a demo</a>
        </span>
      </div>
    </footer>
  );
}
