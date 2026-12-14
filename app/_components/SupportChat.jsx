"use client";

import { useEffect, useRef, useState } from "react";

function replyFor(message) {
  const text = message.toLowerCase();
  if (text.includes("plan") || text.includes("subscription") || text.includes("billing")) {
    return "I can help with your plan. Visit the Plans page to view tiers, or your Profile page to see your current plan.";
  }
  if (text.includes("device") || text.includes("dashboard")) {
    return "Your device status lives on the Dashboard page. Let me know if it's showing offline or missing.";
  }
  if (text.includes("hello") || text.includes("hi")) {
    return "Hello! I'm Home-LAB's automated assistant. Ask me about your plan, devices, or billing.";
  }
  if (text.includes("thank")) return "You're welcome! Anything else I can help with?";
  return "I'm not sure about that. Try asking about your plan, devices, or billing. This automated assistant cannot access account diagnostics.";
}

function timeLabel() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function SupportChat() {
  const [messages, setMessages] = useState([{ owner: "system", text: "Welcome to the automated Home-LAB assistant. How can I help you today?", time: "Just now" }]);
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(false);
  const bodyRef = useRef(null);
  const timer = useRef(null);

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [messages, typing]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function sendMessage(event) {
    event.preventDefault();
    const text = draft.trim();
    if (!text || typing) return;
    setMessages((current) => [...current, { owner: "me", text, time: timeLabel() }]);
    setDraft("");
    setTyping(true);
    timer.current = window.setTimeout(() => {
      setTyping(false);
      setMessages((current) => [...current, { owner: "their", text: replyFor(text), time: timeLabel() }]);
    }, 900);
  }

  return (
    <>
      <div className="chat-body" ref={bodyRef} aria-live="polite">
        {messages.map((message, index) => (
          <div className={`chat-bubble ${message.owner}`} key={`${message.time}-${index}`}>
            {message.text}
            <div className="chat-time">{message.time}</div>
          </div>
        ))}
        {typing && <div className="chat-typing" aria-label="Assistant is typing"><i /><i /><i /></div>}
      </div>
      <form className="chat-footer" onSubmit={sendMessage}>
        <label className="sr-only" htmlFor="chatInput">Message to the Home-LAB support assistant</label>
        <input id="chatInput" type="text" placeholder="Type a message…" autoComplete="off" value={draft} onChange={(event) => setDraft(event.target.value)} />
        <button type="submit" disabled={!draft.trim() || typing}>Send</button>
      </form>
    </>
  );
}
