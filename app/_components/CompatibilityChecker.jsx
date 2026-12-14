"use client";

import { useEffect, useState } from "react";

const presets = {
  laptop: { device: "laptop", arch: "x86", ram: "8", storage: "256", usecases: ["files", "media", "ai"] },
  nuc: { device: "mini", arch: "x86", ram: "16", storage: "512", usecases: ["files", "media", "ai", "home"] },
  desktop: { device: "desktop", arch: "x86", ram: "16", storage: "1024", usecases: ["files", "media", "ai", "business"] },
  mac: { device: "laptop", arch: "x86", ram: "8", storage: "256", usecases: ["files", "ai"] },
  pi: { device: "sbc", arch: "arm", ram: "4", storage: "64", usecases: ["files", "ai", "home"] },
  unsure: { device: "other", arch: "unknown", ram: "8", storage: "256", usecases: ["files", "ai"] }
};

const deviceLabels = {
  laptop: "laptop",
  desktop: "desktop",
  mini: "mini PC",
  sbc: "single-board computer",
  other: "device"
};

const deviceNotes = {
  laptop: "Laptop tip: disable sleep-on-lid-close, keep it ventilated, and don't leave a swollen battery running 24/7. We check battery health during the audit.",
  desktop: 'Desktop tip: enable "restore on AC power loss" in the BIOS and check idle power draw. An old tower is often the most upgradeable home server you own.',
  mini: "Mini PC tip: excellent always-on choice. Use an SSD, clean the fan once a year, and it will quietly outlive most cloud subscriptions.",
  sbc: "Board tip: boot from an SSD over USB 3 (not an SD card) so the database survives power cuts. 4 GB is enough for light duties, not local AI.",
  other: "We'll confirm the CPU architecture, storage interface, and network options during the free audit."
};

const workloads = {
  files: { label: "Private files & photos (File Browser + Immich)", short: "Files & photos", ram: 4, disk: 64 },
  media: { label: "Private media streaming (Jellyfin)", short: "Media streaming", ram: 4, disk: 128 },
  ai: { label: "AI assistant (Hermes + free hosted models)", short: "Private AI assistant", ram: 4, disk: 16 },
  localai: { label: "Offline local AI models", short: "Local AI models", ram: 16, disk: 64 },
  home: { label: "Home automation (Home Assistant)", short: "Home automation", ram: 4, disk: 32 },
  business: { label: "Small-business file vault", short: "Business file vault", ram: 8, disk: 256 }
};

function getResult({ device, arch, ram: ramValue, storage: storageValue, usecases }) {
  const ram = Number(ramValue);
  const storage = Number(storageValue);
  const keys = usecases.length ? usecases : ["files"];
  const deviceLabel = deviceLabels[device] || "device";
  const archInfo = {
    x86: "64-bit Intel/AMD is the best-supported path for Ubuntu LTS, Docker, and every app in our stack.",
    arm: "ARM64 is supported for most of the stack. A few AI and machine-learning containers may not have ARM images yet.",
    apple: "Apple Silicon is not a standard Ubuntu LTS target. We would keep macOS, run Linux in a VM, or advise on Asahi. Book a call before buying anything.",
    "x86-32": "Ubuntu Server LTS is 64-bit only. This device cannot run the standard Home-LAB stack, but it can still be reused as a thin client, firewall, or backup target.",
    unknown: "We need to confirm the CPU is 64-bit. Run `lscpu` on the machine, or send us the model number and we'll check."
  }[arch];

  let score = 24;
  if (ram >= 4) score += 18;
  if (ram >= 8) score += 18;
  if (ram >= 16) score += 16;
  if (ram >= 32) score += 8;
  if (storage >= 64) score += 6;
  if (storage >= 128) score += 8;
  if (storage >= 256) score += 8;
  if (storage >= 512) score += 6;
  if (storage >= 1024) score += 4;
  score += arch === "x86" ? 10 : arch === "arm" ? 7 : arch === "apple" ? 4 : arch === "x86-32" ? -18 : 2;
  score = Math.max(8, Math.min(97, score));

  const fits = [];
  const tight = [];
  keys.forEach((key) => {
    const workload = workloads[key];
    if (!workload) return;
    const reasons = [];
    if (ram < workload.ram) reasons.push(`${workload.ram} GB RAM`);
    if (storage < workload.disk) reasons.push(`${workload.disk} GB storage`);
    if (arch === "x86-32") reasons.push("64-bit CPU");
    if (reasons.length) tight.push({ workload, reasons });
    else fits.push(workload);
  });

  let level = "good";
  let badge = "Good fit";
  let verdict = `Yes — this ${deviceLabel} can run a Home-LAB.`;
  let copy = `${ram} GB RAM and ${storage} GB of storage is enough for the selected services.`;
  if (arch === "x86-32") {
    level = "no";
    badge = "Not supported";
    verdict = "This device can't run the standard stack.";
    copy = "The hardware may still have a second life — just not as a Docker host running Ubuntu Server LTS.";
    score = Math.min(score, 18);
  } else if (arch === "apple" || arch === "unknown") {
    level = "review";
    badge = "Quick review needed";
    verdict = "Likely workable — let's confirm one detail.";
    copy = "The specs are promising. The CPU architecture needs a quick check before we promise a managed Ubuntu setup.";
  } else if (tight.length) {
    level = "warn";
    badge = "Workable with a caveat";
    verdict = "You're close — one small upgrade unlocks the rest.";
    copy = fits.length
      ? `${fits.length} of ${keys.length} selected services already fit. The rest need a little more headroom.`
      : "None of the selected services fit comfortably yet, but the hardware may still be a good starting point.";
    score = Math.min(score, 68);
  } else if (score >= 80) {
    badge = "Excellent fit";
    verdict = `Excellent — this ${deviceLabel} is ideal.`;
  } else if (score >= 62) {
    badge = "Great fit";
    verdict = `Great — this ${deviceLabel} has plenty of headroom.`;
  } else {
    level = "warn";
    badge = "Starter fit";
    verdict = "Good enough to start — lean, but useful.";
    copy = "It will comfortably handle files and automations. Media streaming or local AI may need an upgrade later.";
  }

  const tier = ram >= 16 && storage >= 512
    ? "Enthusiast path — multi-service host, local AI models, and room to grow."
    : ram >= 8
      ? "Recommended path — Immich, Jellyfin, Hermes, and Home Assistant side by side."
      : "Starter path — private files, the AI assistant, and light automations.";
  let note = archInfo;
  if (arch !== "x86-32" && storage < 128) note += " A 256 GB SSD is a ~$30–50 upgrade that transforms the experience.";
  if (keys.includes("localai") && ram < 16) note += " Local model inference starts at 16 GB RAM. Hermes with free hosted models will still run comfortably.";
  note += ` ${deviceNotes[device] || ""}`;
  return { level, badge, verdict, copy, score, fits, tight, tier, note, deviceLabel };
}

const useCaseOptions = [
  ["files", "Files & photos"],
  ["media", "Media streaming"],
  ["ai", "AI assistant"],
  ["localai", "Local AI models"],
  ["home", "Home automation"],
  ["business", "Business vault"]
];

export default function CompatibilityChecker() {
  const [device, setDevice] = useState("laptop");
  const [arch, setArch] = useState("x86");
  const [ram, setRam] = useState("8");
  const [storage, setStorage] = useState("256");
  const [usecases, setUsecases] = useState(["files", "media", "ai"]);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("device");
    if (requested && presets[requested]) {
      const preset = presets[requested];
      setDevice(preset.device);
      setArch(preset.arch);
      setRam(preset.ram);
      setStorage(preset.storage);
      setUsecases(preset.usecases);
      setChecked(true);
    }
  }, []);

  const applyPreset = (name) => {
    const preset = presets[name];
    if (!preset) return;
    setDevice(preset.device);
    setArch(preset.arch);
    setRam(preset.ram);
    setStorage(preset.storage);
    setUsecases(preset.usecases);
    setChecked(true);
  };

  const result = checked ? getResult({ device, arch, ram, storage, usecases }) : null;

  return (
    <div className="checker" id="checker">
      <div className="checker-form">
        <div className="presets">
          <span>Quick start</span>
          <button className="preset" type="button" onClick={() => applyPreset("laptop")}>2018 MacBook</button>
          <button className="preset" type="button" onClick={() => applyPreset("nuc")}>Intel NUC</button>
          <button className="preset" type="button" onClick={() => applyPreset("desktop")}>Idle desktop</button>
          <button className="preset" type="button" onClick={() => applyPreset("pi")}>Raspberry Pi</button>
        </div>
        <h2>Tell us what you have</h2>
        <p>No account, no email. The result is calculated in your browser.</p>
        <form onSubmit={(event) => { event.preventDefault(); setChecked(true); }}>
          <div className="field">
            <label htmlFor="deviceType">Device type</label>
            <select id="deviceType" value={device} onChange={(event) => setDevice(event.target.value)}>
              <option value="laptop">Old laptop</option><option value="desktop">Desktop tower</option>
              <option value="mini">Mini PC / NUC</option><option value="sbc">Single-board computer (Pi)</option>
              <option value="other">Something else</option>
            </select>
          </div>
          <div className="field-row">
            <div className="field">
              <label htmlFor="arch">CPU architecture</label>
              <select id="arch" value={arch} onChange={(event) => setArch(event.target.value)}>
                <option value="x86">64-bit Intel / AMD</option><option value="arm">64-bit ARM (Pi 4/5)</option>
                <option value="apple">Apple Silicon (M1+)</option><option value="x86-32">32-bit only</option>
                <option value="unknown">Not sure</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="ram">RAM</label>
              <select id="ram" value={ram} onChange={(event) => setRam(event.target.value)}>
                <option value="2">2 GB</option><option value="4">4 GB</option><option value="8">8 GB</option>
                <option value="16">16 GB</option><option value="32">32 GB or more</option>
              </select>
            </div>
          </div>
          <div className="field">
            <label htmlFor="storage">Primary storage</label>
            <select id="storage" value={storage} onChange={(event) => setStorage(event.target.value)}>
              <option value="64">64 GB (or SD card)</option><option value="128">128 GB SSD</option>
              <option value="256">256 GB SSD</option><option value="512">512 GB SSD</option>
              <option value="1024">1 TB SSD / HD</option><option value="2048">2 TB or more</option>
            </select>
          </div>
          <fieldset className="check-group">
            <legend>What do you want to run?</legend>
            <div className="check-pills">
              {useCaseOptions.map(([value, label]) => (
                <label className="check-pill" key={value}>
                  <input
                    type="checkbox"
                    checked={usecases.includes(value)}
                    onChange={(event) => setUsecases((current) => event.target.checked
                      ? [...current, value]
                      : current.filter((item) => item !== value))}
                  /> {label}
                </label>
              ))}
            </div>
          </fieldset>
          <button className="btn btn-primary btn-block" type="submit">
            Check my device
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <p className="field-hint" style={{ marginTop: ".65rem", textAlign: "center" }}>Privacy first: nothing is uploaded or stored.</p>
        </form>
      </div>
      <div className="checker-result" id="checkerResult" aria-live="polite">
        {result ? (
          <>
            <div className="result-head">
              <span className={`result-badge${result.level === "no" ? " no" : result.level === "warn" || result.level === "review" ? " warn" : ""}`}>{result.badge}</span>
              <div className="result-score">{result.score}<span>/100</span></div>
            </div>
            <h3 className="result-verdict">{result.verdict}</h3>
            <p className="result-copy">{result.copy}</p>
            <div className="meter" aria-hidden="true"><span data-meter style={{ width: `${result.score}%` }} /></div>
            <ul className="result-list">
              {result.fits.map((workload) => <li key={`fit-${workload.short}`}><svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m3 8.5 3 3 7-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg><span><strong>Runs:</strong> {workload.label}</span></li>)}
              {result.tight.map(({ workload, reasons }) => <li className="warn" key={`tight-${workload.short}`}><svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 5v4m0 2.5v.5M8 1.8 15 14H1L8 1.8Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" /></svg><span><strong>Needs attention:</strong> {workload.short} — add {reasons.join(" + ")}.</span></li>)}
              <li><svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2 5h12M2 11h12M5 2v12M11 2v12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" /></svg><span><strong>Suggested path:</strong> {result.tier}</span></li>
            </ul>
            <div className="result-note">{result.note}</div>
            <a className="btn btn-primary btn-block" href="/book">
              Book a free audit for this {result.deviceLabel}
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
          </>
        ) : (
          <div className="checker-placeholder">
            <div className="placeholder-ring" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M4 6h16v10H4V6ZM8 20h8M12 16v4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /><path d="m8 11 2.5-2.5L13 11l3-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
            <h3>Your result appears here</h3>
            <p>Pick a preset above, or fill in the fields, and we'll show what your device can comfortably run.</p>
          </div>
        )}
      </div>
    </div>
  );
}
