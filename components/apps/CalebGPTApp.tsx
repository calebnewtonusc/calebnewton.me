"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { profile } from "@/data/content";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const SUGGESTIONS = [
  "What are you working on?",
  "What was Everything Night?",
  "How did TTS go from dormant to 30+?",
  "What do you do for fun?",
  "How can I contact you?",
  "What are your career goals?",
];

// ── Lightweight markdown renderer ────────────────────────────────────────────
function renderInline(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) =>
    part.startsWith("**") && part.endsWith("**")
      ? <strong key={i} style={{ fontWeight: 600 }}>{part.slice(2, -2)}</strong>
      : part
  );
}

function renderMarkdown(text: string): React.ReactNode {
  const lines = text.split("\n");
  const elements: React.ReactNode[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (/^[\*\-] /.test(line)) {
      const bullets: string[] = [];
      while (i < lines.length && /^[\*\-] /.test(lines[i])) {
        bullets.push(lines[i].replace(/^[\*\-] /, ""));
        i++;
      }
      elements.push(
        <ul key={`ul-${i}`} style={{ margin: "4px 0", paddingLeft: 16, listStyleType: "disc" }}>
          {bullets.map((b, j) => <li key={j} style={{ marginBottom: 2 }}>{renderInline(b)}</li>)}
        </ul>
      );
    } else if (line.trim() === "") {
      if (elements.length > 0) elements.push(<div key={`sp-${i}`} style={{ height: 6 }} />);
      i++;
    } else {
      elements.push(<span key={`ln-${i}`}>{renderInline(line)}<br /></span>);
      i++;
    }
  }
  return <>{elements}</>;
}
// ─────────────────────────────────────────────────────────────────────────────

function TypingDots() {
  return (
    <div style={{ display: "flex", gap: 4, alignItems: "center", padding: "2px 0" }}>
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          animate={{ y: [-2, 2, -2] }}
          transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.18, ease: "easeInOut" }}
          style={{ width: 6, height: 6, borderRadius: "50%", background: "#8e8e93" }}
        />
      ))}
    </div>
  );
}

export default function CalebGPTApp() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastPrompt, setLastPrompt] = useState<string | null>(null);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const send = async (text: string) => {
    if (!text.trim() || loading) return;
    const userMsg: Message = { role: "user", content: text.trim() };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);
    setError(null);
    setLastPrompt(text.trim());
    setShowSuggestions(false);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
        signal: AbortSignal.timeout(45_000),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.content) {
        setError(
          res.status === 429
            ? "That was a lot of questions at once. Give it a minute."
            : "CalebGPT could not answer just then.",
        );
        return;
      }
      setMessages([...newMessages, { role: "assistant", content: data.content }]);
    } catch {
      setError("Could not reach CalebGPT. Check your connection.");
    } finally {
      setLoading(false);
    }
  };

  const retry = () => {
    if (!lastPrompt) return;
    // Drop the user turn that failed so it is not sent twice
    setMessages((prev) =>
      prev.length && prev[prev.length - 1].role === "user"
        ? prev.slice(0, -1)
        : prev,
    );
    setError(null);
    void send(lastPrompt);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    send(input);
  };

  return (
    <div className="app-window" style={{ background: "var(--surface)", display: "flex", flexDirection: "column" }}>

      {/* ── Header ── */}
      <div style={{
        padding: "12px 16px 10px",
        borderBottom: "0.5px solid rgba(0,0,0,0.09)",
        display: "flex", alignItems: "center", justifyContent: "center",
        flexShrink: 0, background: "var(--surface)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 16, fontWeight: 600, color: "var(--label)", fontFamily: "-apple-system, sans-serif" }}>
            CalebGPT
          </span>
        </div>
      </div>

      {/* ── Messages ── */}
      <div
        className="ios-scroll"
        data-private // what visitors type is never recorded
        style={{ flex: 1, overflowY: "auto", padding: "16px 16px 8px", display: "flex", flexDirection: "column" }}
      >
        {/* Empty state */}
        {messages.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", marginTop: 28, marginBottom: 12 }}
          >
            <div style={{ width: 60, height: 60, borderRadius: 30, overflow: "hidden", marginBottom: 14, position: "relative" }}>
              <Image src={profile.photo} alt="Caleb" fill style={{ objectFit: "cover" }} />
            </div>
            <h2 style={{ fontSize: 19, fontWeight: 600, color: "var(--label)", marginBottom: 6, fontFamily: "-apple-system, sans-serif" }}>
              What do you want to know about Caleb?
            </h2>
            <p style={{ fontSize: 13, color: "var(--label-4)", fontFamily: "-apple-system, sans-serif", lineHeight: 1.5, maxWidth: 240 }}>
              Ask about his projects, experience, goals, or what he does for fun.
            </p>
          </motion.div>
        )}

        {/* Messages */}
        {messages.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 32 }}
            style={{ marginBottom: 18 }}
          >
            {msg.role === "user" ? (
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <div style={{
                  maxWidth: "75%", background: "var(--surface-sunken)",
                  borderRadius: "20px 20px 4px 20px",
                  padding: "10px 14px", fontSize: 15, color: "var(--label)",
                  lineHeight: 1.55, fontFamily: "-apple-system, sans-serif",
                }}>
                  {msg.content}
                </div>
              </div>
            ) : (
              <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                <div style={{ width: 28, height: 28, borderRadius: 14, overflow: "hidden", flexShrink: 0, position: "relative" }}>
                  <Image src={profile.photo} alt="Caleb" fill style={{ objectFit: "cover" }} />
                </div>
                <div style={{
                  flex: 1, fontSize: 15, color: "var(--label)", lineHeight: 1.65,
                  fontFamily: "-apple-system, sans-serif", paddingTop: 3,
                }}>
                  {renderMarkdown(msg.content)}
                </div>
              </div>
            )}
          </motion.div>
        ))}

        {/* Error state with retry */}
        {error && (
          <div
            role="alert"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 14px",
              marginBottom: 14,
              borderRadius: 14,
              background: "#fff2f2",
              border: "1px solid #ffd4d4",
            }}
          >
            <span style={{ fontSize: 13, color: "#8a1f1f", flex: 1 }}>
              {error}
            </span>
            <button
              type="button"
              onClick={retry}
              style={{
                border: "none",
                background: "#8a1f1f",
                color: "white",
                borderRadius: 10,
                padding: "6px 12px",
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
                fontFamily: "-apple-system, sans-serif",
              }}
            >
              Try again
            </button>
          </div>
        )}

        {/* Typing indicator */}
        <AnimatePresence>
          {loading && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 16 }}
            >
              <div style={{ width: 28, height: 28, borderRadius: 14, overflow: "hidden", flexShrink: 0, position: "relative" }}>
                <Image src={profile.photo} alt="Caleb" fill style={{ objectFit: "cover" }} />
              </div>
              <div style={{ padding: "10px 14px", borderRadius: "4px 18px 18px 18px", background: "var(--surface-sunken)", display: "inline-block" }}>
                <TypingDots />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div ref={bottomRef} />
      </div>

      {/* ── Suggestions ── */}
      <AnimatePresence>
        {showSuggestions && messages.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            style={{ padding: "0 16px 8px", display: "flex", overflowX: "auto", gap: 8, flexShrink: 0 }}
          >
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => send(s)}
                style={{
                  flexShrink: 0, padding: "8px 14px", borderRadius: 20,
                  border: "1px solid rgba(0,0,0,0.1)", background: "var(--surface)",
                  color: "var(--label)", fontSize: 13, fontWeight: 500,
                  cursor: "pointer", fontFamily: "-apple-system, sans-serif",
                  boxShadow: "0 1px 4px rgba(0,0,0,0.06)", whiteSpace: "nowrap",
                  transition: "all 0.15s",
                }}
              >
                {s}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Input bar ── */}
      <form
        onSubmit={handleSubmit}
        style={{
          padding: "8px 16px 12px", display: "flex", alignItems: "center",
          gap: 8, flexShrink: 0, borderTop: "0.5px solid rgba(0,0,0,0.08)", background: "var(--surface)",
        }}
      >
        <div style={{
          flex: 1, display: "flex", alignItems: "center",
          background: "var(--surface-sunken)", borderRadius: 26,
          padding: "0 6px 0 16px", border: "1px solid rgba(0,0,0,0.06)",
        }}>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Message CalebGPT..."
            disabled={loading}
            style={{
              flex: 1, background: "transparent", border: "none", outline: "none",
              fontSize: 15, color: "var(--label)", padding: "11px 0",
              fontFamily: "-apple-system, sans-serif",
            }}
          />
          <motion.button
            type="submit"
            disabled={!input.trim() || loading}
            whileTap={{ scale: 0.88 }}
            style={{
              width: 32, height: 32, borderRadius: "50%", border: "none",
              background: input.trim() && !loading ? "#1c1c1e" : "#e5e5ea",
              cursor: input.trim() && !loading ? "pointer" : "default",
              display: "flex", alignItems: "center", justifyContent: "center",
              flexShrink: 0, transition: "background 0.2s", margin: "3px",
            }}
          >
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M7 11.5V2.5M7 2.5L3 6.5M7 2.5L11 6.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.button>
        </div>
      </form>
    </div>
  );
}
