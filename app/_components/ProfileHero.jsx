"use client";

import { useRef, useState } from "react";
import { createSupabaseBrowserClient } from "../../lib/supabase/browser";

function initialsFor(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("") || "HL";
}

export default function ProfileHero({ user, fullName: initialName, avatarUrl: initialAvatarUrl, avatarPath: initialAvatarPath }) {
  const [avatarUrl, setAvatarUrl] = useState(initialAvatarUrl);
  const [avatarPath, setAvatarPath] = useState(initialAvatarPath);
  const [menuOpen, setMenuOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const fileInput = useRef(null);
  const fullName = initialName || user.fullName;

  async function chooseFile(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    if (!["image/jpeg", "image/png"].includes(file.type)) {
      setError("Please upload a JPG or PNG image.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("Profile photos must be 5 MB or smaller.");
      return;
    }

    setBusy(true);
    setError("");
    setMessage("");
    try {
      const supabase = createSupabaseBrowserClient();
      const extension = file.type === "image/png" ? "png" : "jpg";
      const nextPath = `${user.id}/${crypto.randomUUID()}.${extension}`;
      const { error: uploadError } = await supabase.storage
        .from("avatars")
        .upload(nextPath, file, { contentType: file.type, upsert: false });

      if (uploadError) {
        setError(`Could not upload your profile photo: ${uploadError.message}`);
        return;
      }

      const { data: savedProfile, error: profileError } = await supabase
        .from("profiles")
        .update({ avatar_path: nextPath })
        .eq("id", user.id)
        .select("id")
        .maybeSingle();

      if (profileError || !savedProfile) {
        const { error: cleanupError } = await supabase.storage.from("avatars").remove([nextPath]);
        const saveMessage = profileError?.message || "No profile record was updated.";
        setError(
          cleanupError
            ? `Could not save your profile photo: ${saveMessage}. Temporary upload cleanup also failed: ${cleanupError.message}`
            : `Could not save your profile photo: ${saveMessage}`
        );
        return;
      }

      if (avatarPath) {
        const { error: removeError } = await supabase.storage.from("avatars").remove([avatarPath]);
        if (removeError) setError(`Photo updated, but the previous photo could not be removed: ${removeError.message}`);
      }

      const { data: signedImage, error: signedImageError } = await supabase.storage
        .from("avatars")
        .createSignedUrl(nextPath, 60 * 60);
      if (signedImageError) {
        setError(`Photo saved, but its preview could not be loaded: ${signedImageError.message}`);
        setAvatarUrl(null);
      } else {
        setAvatarUrl(signedImage.signedUrl);
      }

      setAvatarPath(nextPath);
      setMenuOpen(false);
      if (!signedImageError) setMessage("Profile photo updated.");
    } catch (requestError) {
      setError(`Could not update your profile photo: ${requestError.message || "Unexpected storage error."}`);
    } finally {
      setBusy(false);
    }
  }

  async function removePhoto() {
    if (!avatarPath) {
      setAvatarUrl(null);
      setMenuOpen(false);
      return;
    }

    setBusy(true);
    setError("");
    setMessage("");
    try {
      const supabase = createSupabaseBrowserClient();
      const { data: savedProfile, error: profileError } = await supabase
        .from("profiles")
        .update({ avatar_path: null })
        .eq("id", user.id)
        .select("id")
        .maybeSingle();

      if (profileError || !savedProfile) {
        setError(`Could not remove your profile photo: ${profileError?.message || "No profile record was updated."}`);
        return;
      }

      const { error: removeError } = await supabase.storage.from("avatars").remove([avatarPath]);
      setAvatarPath(null);
      setAvatarUrl(null);
      setMenuOpen(false);
      if (removeError) {
        setError(`Photo removed from your profile, but its stored file could not be deleted: ${removeError.message}`);
      } else {
        setMessage("Profile photo removed.");
      }
    } catch (requestError) {
      setError(`Could not remove your profile photo: ${requestError.message || "Unexpected storage error."}`);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="profile-head">
      <div className="profile-pfp-wrap">
        <div className="profile-pfp">
          {avatarUrl ? <img src={avatarUrl} alt={`${fullName} profile`} /> : <span className="pfp-initial">{initialsFor(fullName)}</span>}
        </div>
        <button
          className="profile-pfp-edit"
          type="button"
          aria-label="Edit profile picture"
          aria-haspopup="true"
          aria-expanded={menuOpen}
          disabled={busy}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <input ref={fileInput} type="file" accept="image/jpeg,image/png" aria-label="Choose a profile photo" onChange={chooseFile} hidden />
        <div className={`profile-pfp-actions${menuOpen ? " is-open" : ""}`}>
          <button type="button" disabled={busy} onClick={() => fileInput.current?.click()}>Change photo</button>
          <button type="button" className="remove" disabled={busy} onClick={removePhoto}>Remove photo</button>
        </div>
      </div>
      <h1 className="profile-name">{fullName}</h1>
      <p className="profile-email">{user.email}</p>
      {busy && <p className="profile-action-message" role="status">Saving profile photo…</p>}
      {message && <p className="profile-action-message" role="status">{message}</p>}
      {error && <p className="profile-action-message is-error" role="alert">{error}</p>}
    </div>
  );
}
