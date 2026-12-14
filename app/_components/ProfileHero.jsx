"use client";

import { useEffect, useRef, useState } from "react";

export default function ProfileHero() {
  const [avatar, setAvatar] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const fileInput = useRef(null);

  useEffect(() => {
    if (!avatar) return undefined;
    return () => URL.revokeObjectURL(avatar);
  }, [avatar]);

  function chooseFile(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!["image/jpeg", "image/png"].includes(file.type)) {
      window.alert("Please upload a JPG or PNG image.");
      return;
    }
    setAvatar(URL.createObjectURL(file));
    setMenuOpen(false);
  }

  return (
    <div className="profile-head">
      <div className="profile-pfp-wrap">
        <div className="profile-pfp">
          {avatar
            ? <img src={avatar} alt="Alex Rivera profile" />
            : <span className="pfp-initial">AR</span>}
        </div>
        <button
          className="profile-pfp-edit"
          type="button"
          aria-label="Edit profile picture"
          aria-haspopup="true"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <input ref={fileInput} type="file" accept="image/jpeg,image/png" aria-label="Choose a profile photo" onChange={chooseFile} hidden />
        <div className={`profile-pfp-actions${menuOpen ? " is-open" : ""}`}>
          <button type="button" onClick={() => fileInput.current?.click()}>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /><polyline points="17 8 12 3 7 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /><line x1="12" y1="3" x2="12" y2="15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
            Change photo
          </button>
          <button type="button" className="remove" onClick={() => { setAvatar(""); setMenuOpen(false); }}>
            Remove photo
          </button>
        </div>
      </div>
      <h1 className="profile-name">Alex Rivera</h1>
      <p className="profile-email">alex@example.com</p>
    </div>
  );
}
