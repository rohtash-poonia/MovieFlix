"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ── Icons ─────────────────────────────────────────────────────────────────────
const Icons = {
  Play: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
  ),
  Mail: () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
  ),
  Check: () => (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M20 6 9 17l-5-5"/></svg>
  ),
  Arrow: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
  ),
  ChevronUp: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="m18 15-6-6-6 6"/></svg>
  ),
  Globe: () => (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>
  ),
  Star: () => (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="#f59e0b"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
  ),
  Shield: () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
  ),
  Zap: () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
  ),
  X: () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
  ),
  Facebook: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
  ),
  Twitter: () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M4 4l11.733 16H20L8.267 4zm0 16 6.535-6.535M20 4l-6.535 6.535"/></svg>
  ),
  Instagram: () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
  ),
  Youtube: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/></svg>
  ),
  Discord: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.002.022.015.043.032.056a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/></svg>
  ),
  TikTok: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V9.19a8.16 8.16 0 0 0 4.77 1.52V7.27a4.85 4.85 0 0 1-1-.58z"/></svg>
  ),
};

// ── Data ─────────────────────────────────────────────────────────────────────
const LINKS = {
  Company: [
    { label: "About Us", badge: null },
    { label: "Careers", badge: "12 Open" },
    { label: "Press & Media", badge: null },
    { label: "Investor Relations", badge: null },
    { label: "Blog", badge: "New" },
    { label: "Contact Us", badge: null },
  ],
  Explore: [
    { label: "Browse Movies", badge: null },
    { label: "TV Series", badge: null },
    { label: "Originals", badge: "Hot" },
    { label: "New Releases", badge: null },
    { label: "Top Rated", badge: null },
    { label: "Coming Soon", badge: null },
  ],
  Support: [
    { label: "Help Center", badge: null },
    { label: "Account Settings", badge: null },
    { label: "Billing & Plans", badge: null },
    { label: "Parental Controls", badge: null },
    { label: "Accessibility", badge: null },
    { label: "Report a Problem", badge: null },
  ],
  Legal: [
    { label: "Privacy Policy", badge: null },
    { label: "Terms of Service", badge: null },
    { label: "Cookie Settings", badge: null },
    { label: "Content Guidelines", badge: null },
    { label: "DMCA Policy", badge: null },
    { label: "Ad Choices", badge: null },
  ],
};

const SOCIALS = [
  { icon: <Icons.Facebook />, label: "Facebook", color: "#1877f2", followers: "2.4M" },
  { icon: <Icons.Twitter />, label: "X (Twitter)", color: "#fff", followers: "1.8M" },
  { icon: <Icons.Instagram />, label: "Instagram", color: "#e1306c", followers: "3.1M" },
  { icon: <Icons.Youtube />, label: "YouTube", color: "#ff0000", followers: "890K" },
  { icon: <Icons.Discord />, label: "Discord", color: "#5865f2", followers: "450K" },
  { icon: <Icons.TikTok />, label: "TikTok", color: "#fff", followers: "2.2M" },
];

const LANGUAGES = ["English", "हिन्दी", "Español", "Français", "Deutsch", "日本語", "한국어", "Português"];

const STATS = [
  { value: "150M+", label: "Subscribers" },
  { value: "18K+", label: "Titles" },
  { value: "190+", label: "Countries" },
  { value: "4.9★", label: "App Rating" },
];

const BADGES = [
  { icon: <Icons.Shield />, label: "SSL Secured" },
  { icon: <Icons.Zap />, label: "4K Ultra HD" },
  { icon: <Icons.Star />, label: "Award Winner" },
];

// ── Animated counter ──────────────────────────────────────────────────────────
const StatPill = ({ value, label }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    style={{
      textAlign: "center",
      padding: "14px 20px",
      borderRadius: 14,
      background: "rgba(255,255,255,0.04)",
      border: "1px solid rgba(255,255,255,0.07)",
      backdropFilter: "blur(12px)",
      flex: "1 1 80px",
      minWidth: 80,
    }}
  >
    <div style={{ fontSize: "clamp(18px,3vw,24px)", fontWeight: 900, color: "#fff", letterSpacing: "-0.03em", lineHeight: 1 }}>{value}</div>
    <div style={{ fontSize: "clamp(8px,1.2vw,10px)", color: "rgba(255,255,255,0.38)", marginTop: 4, textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 600 }}>{label}</div>
  </motion.div>
);

// ── Social Button ─────────────────────────────────────────────────────────────
const SocialBtn = ({ social }) => {
  const [hov, setHov] = useState(false);
  return (
    <motion.button
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.93 }}
      title={`${social.followers} followers`}
      style={{
        width: 40, height: 40, borderRadius: 11,
        display: "flex", alignItems: "center", justifyContent: "center",
        background: hov ? `${social.color}22` : "rgba(255,255,255,0.06)",
        border: `1px solid ${hov ? social.color + "55" : "rgba(255,255,255,0.08)"}`,
        color: hov ? social.color : "rgba(255,255,255,0.6)",
        cursor: "pointer",
        transition: "all 0.2s ease",
        position: "relative",
      }}
    >
      {social.icon}
    </motion.button>
  );
};

// ── Link item ─────────────────────────────────────────────────────────────────
const FooterLink = ({ item }) => {
  const [hov, setHov] = useState(false);
  const isNew = item.badge === "New" || item.badge === "Hot";
  const isCount = item.badge && !isNew;
  return (
    <motion.a
      href="#"
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "flex", alignItems: "center", gap: 7,
        fontSize: "clamp(11px,1.5vw,13px)", fontWeight: 500,
        color: hov ? "#fff" : "rgba(255,255,255,0.45)",
        textDecoration: "none",
        transition: "color 0.18s ease",
        paddingBottom: 1,
      }}
    >
      <motion.span
        animate={{ x: hov ? 3 : 0 }}
        transition={{ duration: 0.18 }}
      >{item.label}</motion.span>
      {item.badge && (
        <span style={{
          fontSize: 8, padding: "1px 6px", borderRadius: 20, fontWeight: 800,
          letterSpacing: "0.06em",
          background: isNew
            ? (item.badge === "Hot" ? "rgba(239,68,68,0.25)" : "rgba(34,197,94,0.2)")
            : "rgba(255,255,255,0.08)",
          border: isNew
            ? (item.badge === "Hot" ? "1px solid rgba(239,68,68,0.4)" : "1px solid rgba(34,197,94,0.35)")
            : "1px solid rgba(255,255,255,0.1)",
          color: isNew
            ? (item.badge === "Hot" ? "#f87171" : "#86efac")
            : "rgba(255,255,255,0.5)",
        }}>{item.badge}</span>
      )}
    </motion.a>
  );
};

// ── Collapsible mobile section ────────────────────────────────────────────────
const MobileSection = ({ title, children }) => {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
      <button
        onClick={() => setOpen(v => !v)}
        style={{
          width: "100%", padding: "14px 0",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          background: "none", border: "none", cursor: "pointer",
          color: "#fff",
        }}
      >
        <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase", color: "rgba(255,255,255,0.7)" }}>{title}</span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.22 }}>
          <Icons.ChevronUp />
        </motion.span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: "hidden" }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 12, paddingBottom: 16 }}>
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ── Main Footer ───────────────────────────────────────────────────────────────
export default function Footer() {
  const [email, setEmail] = useState("");
  const [subState, setSubState] = useState("idle"); // idle | loading | done | error
  const [langOpen, setLangOpen] = useState(false);
  const [lang, setLang] = useState("English");
  const isMobile = typeof window !== "undefined" && window.innerWidth < 640;

  const handleSub = () => {
    if (!email.includes("@")) { setSubState("error"); setTimeout(() => setSubState("idle"), 2500); return; }
    setSubState("loading");
    setTimeout(() => { setSubState("done"); setEmail(""); }, 1400);
  };

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer style={{
      background: "linear-gradient(180deg, #080812 0%, #050510 100%)",
      borderTop: "1px solid rgba(255,255,255,0.06)",
      position: "relative", overflow: "hidden",
      fontFamily: "'Inter', system-ui, sans-serif",
    }}>

      {/* ── Ambient BG ── */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0 }}>
        <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: "80%", height: 1, background: "linear-gradient(90deg, transparent, rgba(229,9,20,0.4) 30%, rgba(229,9,20,0.4) 70%, transparent)" }} />
        <div style={{ position: "absolute", top: "-30%", left: "10%", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle, rgba(229,9,20,0.04) 0%, transparent 65%)", filter: "blur(40px)" }} />
        <div style={{ position: "absolute", top: "-20%", right: "5%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(139,92,246,0.04) 0%, transparent 65%)", filter: "blur(40px)" }} />
        {/* Noise texture */}
        <div style={{ position: "absolute", inset: 0, opacity: 0.025, backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")" }} />
      </div>

      {/* ══════════════════════════════════════════
          SECTION 1 — Stats bar
      ══════════════════════════════════════════ */}
      <div style={{
        maxWidth: 1320, margin: "0 auto",
        padding: "32px clamp(16px,4vw,48px) 28px",
        position: "relative", zIndex: 1,
      }}>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{
            display: "flex", flexWrap: "wrap", gap: 10,
            padding: "20px 24px",
            borderRadius: 18,
            background: "rgba(255,255,255,0.025)",
            border: "1px solid rgba(255,255,255,0.06)",
            backdropFilter: "blur(20px)",
            marginBottom: 40,
          }}
        >
          {STATS.map((s, i) => <StatPill key={s.label} {...s} />)}
          {/* Trust badges */}
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginLeft: "auto", flexWrap: "wrap" }}>
            {BADGES.map(b => (
              <div key={b.label} style={{
                display: "flex", alignItems: "center", gap: 5,
                padding: "6px 11px", borderRadius: 20,
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.07)",
                fontSize: 10, fontWeight: 700,
                color: "rgba(255,255,255,0.45)",
                letterSpacing: "0.04em",
              }}>
                <span style={{ color: "rgba(255,255,255,0.6)" }}>{b.icon}</span>
                {b.label}
              </div>
            ))}
          </div>
        </motion.div>

        {/* ══════════════════════════════════════════
            SECTION 2 — Brand + newsletter
        ══════════════════════════════════════════ */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "clamp(200px,30%,360px) 1fr",
          gap: "clamp(24px,4vw,60px)",
          marginBottom: 52,
          alignItems: "start",
        }}
          className="mf-footer-top"
        >
          {/* Brand side */}
          <div>
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              style={{ marginBottom: 14 }}
            >
              <div style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                fontSize: "clamp(22px,3vw,28px)", fontWeight: 900,
                letterSpacing: "-0.03em", lineHeight: 1,
              }}>
                <div style={{
                  width: 34, height: 34, borderRadius: 9,
                  background: "linear-gradient(135deg, #e50914, #7f0000)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  boxShadow: "0 4px 16px rgba(229,9,20,0.45)",
                }}>
                  <Icons.Play />
                </div>
                <span style={{
                  background: "linear-gradient(135deg,#ff2222,#e50914,#ff6060)",
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}>MOVIE</span>
                <span style={{ color: "#fff" }}>FLIX</span>
              </div>
              <div style={{ fontSize: 9, letterSpacing: "0.28em", color: "rgba(255,255,255,0.25)", marginTop: 4, textTransform: "uppercase", fontFamily: "monospace" }}>▶ STREAM EVERYTHING</div>
            </motion.div>

            <p style={{ fontSize: "clamp(11px,1.6vw,13px)", color: "rgba(255,255,255,0.42)", lineHeight: 1.75, marginBottom: 20, maxWidth: 300 }}>
              The world's leading streaming platform. Unlimited movies, series, and originals — ad-free, in 4K Ultra HD.
            </p>

            {/* App store badges */}
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 22 }}>
              {["App Store", "Google Play", "Smart TV"].map(p => (
                <motion.button
                  key={p}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    padding: "7px 13px", borderRadius: 9,
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.09)",
                    color: "rgba(255,255,255,0.65)", fontSize: 11, fontWeight: 700,
                    cursor: "pointer", letterSpacing: "0.02em",
                    transition: "all 0.18s",
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "#fff"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; e.currentTarget.style.color = "rgba(255,255,255,0.65)"; }}
                >
                  {p === "App Store" ? "🍎" : p === "Google Play" ? "▶" : "📺"} {p}
                </motion.button>
              ))}
            </div>

            {/* Socials */}
            <div>
              <div style={{ fontSize: 9, letterSpacing: "0.14em", color: "rgba(255,255,255,0.28)", textTransform: "uppercase", fontWeight: 700, marginBottom: 10 }}>Follow Us</div>
              <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
                {SOCIALS.map(s => <SocialBtn key={s.label} social={s} />)}
              </div>
            </div>
          </div>

          {/* Right: Links grid (desktop) + Newsletter */}
          <div>
            {/* Links grid — desktop only */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "clamp(12px,2vw,28px)",
              marginBottom: 36,
            }} className="mf-links-grid">
              {Object.entries(LINKS).map(([section, items]) => (
                <div key={section}>
                  <div style={{ fontSize: 9, fontWeight: 800, letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(255,255,255,0.28)", marginBottom: 14 }}>{section}</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {items.map(item => <FooterLink key={item.label} item={item} />)}
                  </div>
                </div>
              ))}
            </div>

            {/* Newsletter */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              style={{
                padding: "20px 22px",
                borderRadius: 16,
                background: "linear-gradient(135deg, rgba(229,9,20,0.1) 0%, rgba(139,92,246,0.06) 100%)",
                border: "1px solid rgba(229,9,20,0.2)",
                backdropFilter: "blur(16px)",
              }}
            >
              <div style={{ display: "flex", alignItems: "flex-start", gap: 14, flexWrap: "wrap" }}>
                <div style={{ flex: "1 1 200px" }}>
                  <div style={{ fontSize: "clamp(13px,1.8vw,15px)", fontWeight: 800, color: "#fff", marginBottom: 4, letterSpacing: "-0.01em" }}>
                    🎬 Stay in the Loop
                  </div>
                  <div style={{ fontSize: "clamp(10px,1.4vw,12px)", color: "rgba(255,255,255,0.45)", lineHeight: 1.6 }}>
                    New releases, exclusives & offers — straight to your inbox.
                  </div>
                </div>

                <div style={{ flex: "1 1 260px" }}>
                  <AnimatePresence mode="wait">
                    {subState === "done" ? (
                      <motion.div
                        key="done"
                        initial={{ opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        style={{
                          display: "flex", alignItems: "center", gap: 8,
                          padding: "11px 16px", borderRadius: 11,
                          background: "rgba(34,197,94,0.12)",
                          border: "1px solid rgba(34,197,94,0.3)",
                          color: "#86efac", fontSize: 13, fontWeight: 700,
                        }}
                      >
                        <Icons.Check /> You're subscribed!
                      </motion.div>
                    ) : (
                      <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <div style={{ display: "flex", gap: 7 }}>
                          <div style={{ flex: 1, position: "relative" }}>
                            <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,0.28)", pointerEvents: "none" }}>
                              <Icons.Mail />
                            </span>
                            <input
                              type="email"
                              value={email}
                              onChange={e => { setEmail(e.target.value); if (subState === "error") setSubState("idle"); }}
                              onKeyDown={e => e.key === "Enter" && handleSub()}
                              placeholder="your@email.com"
                              style={{
                                width: "100%", height: 42, padding: "0 12px 0 36px",
                                borderRadius: 10, fontSize: 13, fontWeight: 500,
                                background: "rgba(255,255,255,0.07)",
                                border: `1px solid ${subState === "error" ? "rgba(239,68,68,0.5)" : "rgba(255,255,255,0.1)"}`,
                                color: "#fff", outline: "none",
                                transition: "border-color 0.2s",
                              }}
                              onFocus={e => e.target.style.borderColor = "rgba(229,9,20,0.5)"}
                              onBlur={e => e.target.style.borderColor = subState === "error" ? "rgba(239,68,68,0.5)" : "rgba(255,255,255,0.1)"}
                            />
                          </div>
                          <motion.button
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.96 }}
                            onClick={handleSub}
                            disabled={subState === "loading"}
                            style={{
                              height: 42, padding: "0 18px", borderRadius: 10, border: "none",
                              background: subState === "loading"
                                ? "rgba(229,9,20,0.5)"
                                : "linear-gradient(135deg,#e50914,#b20710)",
                              color: "#fff", fontSize: 12, fontWeight: 800,
                              cursor: subState === "loading" ? "default" : "pointer",
                              boxShadow: "0 4px 16px rgba(229,9,20,0.38)",
                              letterSpacing: "0.02em", whiteSpace: "nowrap",
                              display: "flex", alignItems: "center", gap: 5,
                            }}
                          >
                            {subState === "loading" ? (
                              <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ repeat: Infinity, duration: 0.7, ease: "linear" }}
                                style={{ width: 13, height: 13, border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "#fff", borderRadius: "50%" }}
                              />
                            ) : (
                              <><Icons.Arrow /> Subscribe</>
                            )}
                          </motion.button>
                        </div>
                        {subState === "error" && (
                          <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} style={{ fontSize: 10, color: "#f87171", marginTop: 5, display: "flex", alignItems: "center", gap: 4 }}>
                            <Icons.X /> Please enter a valid email address
                          </motion.div>
                        )}
                        <div style={{ fontSize: 9, color: "rgba(255,255,255,0.22)", marginTop: 7, display: "flex", alignItems: "center", gap: 5, letterSpacing: "0.03em" }}>
                          <Icons.Shield /> No spam. Unsubscribe anytime. We respect your privacy.
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* ── Mobile: Collapsible link sections ── */}
        <div className="mf-mobile-links" style={{ display: "none", marginBottom: 28 }}>
          {Object.entries(LINKS).map(([section, items]) => (
            <MobileSection key={section} title={section}>
              {items.map(item => <FooterLink key={item.label} item={item} />)}
            </MobileSection>
          ))}
        </div>

        {/* ══════════════════════════════════════════
            SECTION 3 — Language + bottom bar
        ══════════════════════════════════════════ */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 24 }}>
          <div style={{
            display: "flex", alignItems: "center",
            justifyContent: "space-between", flexWrap: "wrap",
            gap: 16, marginBottom: 20,
          }}>
            {/* Language selector */}
            <div style={{ position: "relative" }} onMouseLeave={() => setLangOpen(false)}>
              <motion.button
                onMouseEnter={() => setLangOpen(true)}
                onClick={() => setLangOpen(v => !v)}
                style={{
                  display: "flex", alignItems: "center", gap: 7,
                  padding: "8px 14px", borderRadius: 10,
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.09)",
                  color: "rgba(255,255,255,0.6)", fontSize: 12, fontWeight: 600,
                  cursor: "pointer", transition: "all 0.18s",
                }}
                whileHover={{ borderColor: "rgba(255,255,255,0.18)", color: "#fff" }}
              >
                <Icons.Globe /> {lang}
                <motion.span animate={{ rotate: langOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
                  <Icons.ChevronUp />
                </motion.span>
              </motion.button>

              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.18 }}
                    style={{
                      position: "absolute", bottom: "calc(100% + 6px)", left: 0,
                      background: "rgba(8,8,18,0.97)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      borderRadius: 12, overflow: "hidden",
                      boxShadow: "0 -20px 50px rgba(0,0,0,0.8)",
                      backdropFilter: "blur(20px)", zIndex: 50,
                      minWidth: 160,
                    }}
                  >
                    {LANGUAGES.map((l, i) => (
                      <div
                        key={l}
                        onClick={() => { setLang(l); setLangOpen(false); }}
                        style={{
                          padding: "9px 14px",
                          fontSize: 12, fontWeight: l === lang ? 700 : 500,
                          color: l === lang ? "#fff" : "rgba(255,255,255,0.55)",
                          background: l === lang ? "rgba(229,9,20,0.12)" : "transparent",
                          borderBottom: i < LANGUAGES.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
                          cursor: "pointer", transition: "all 0.14s",
                          display: "flex", alignItems: "center", justifyContent: "space-between",
                        }}
                        onMouseEnter={e => { if (l !== lang) e.currentTarget.style.background = "rgba(255,255,255,0.05)"; }}
                        onMouseLeave={e => { if (l !== lang) e.currentTarget.style.background = "transparent"; }}
                      >
                        {l}
                        {l === lang && <span style={{ color: "#e50914", fontSize: 10 }}>✓</span>}
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Plans CTA */}
            <motion.button
              whileHover={{ y: -2, boxShadow: "0 8px 26px rgba(229,9,20,0.4)" }}
              whileTap={{ scale: 0.97 }}
              style={{
                padding: "9px 20px", borderRadius: 10,
                background: "linear-gradient(135deg,#e50914,#b20710)",
                border: "none", color: "#fff",
                fontSize: 12, fontWeight: 800, cursor: "pointer",
                display: "flex", alignItems: "center", gap: 7,
                letterSpacing: "0.02em",
                boxShadow: "0 4px 18px rgba(229,9,20,0.35)",
              }}
            >
              <Icons.Zap /> Try Premium — 30 Days Free
            </motion.button>

            {/* Back to top */}
            <motion.button
              onClick={scrollTop}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.92 }}
              style={{
                display: "flex", alignItems: "center", gap: 6,
                padding: "8px 13px", borderRadius: 10,
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.08)",
                color: "rgba(255,255,255,0.45)", fontSize: 11, fontWeight: 700,
                cursor: "pointer", transition: "all 0.18s", letterSpacing: "0.04em",
              }}
              onMouseEnter={e => { e.currentTarget.style.color = "#fff"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.16)"; }}
              onMouseLeave={e => { e.currentTarget.style.color = "rgba(255,255,255,0.45)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; }}
            >
              <Icons.ChevronUp /> Back to Top
            </motion.button>
          </div>

          {/* ── Bottom copyright strip ── */}
          <div style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            flexWrap: "wrap", gap: 12,
            paddingTop: 18, borderTop: "1px solid rgba(255,255,255,0.04)",
          }}>
            <div style={{ fontSize: "clamp(9px,1.3vw,11px)", color: "rgba(255,255,255,0.22)", fontFamily: "monospace", letterSpacing: "0.04em" }}>
              © {new Date().getFullYear()} MovieFlix Inc. All rights reserved.
            </div>

            {/* Legal mini links */}
            <div style={{ display: "flex", gap: "clamp(10px,2vw,22px)", flexWrap: "wrap" }}>
              {["Privacy", "Terms", "Cookies", "Accessibility"].map(l => (
                <a key={l} href="#" style={{ fontSize: "clamp(9px,1.2vw,11px)", color: "rgba(255,255,255,0.25)", textDecoration: "none", fontWeight: 500, transition: "color 0.15s", letterSpacing: "0.02em" }}
                  onMouseEnter={e => e.target.style.color = "rgba(255,255,255,0.6)"}
                  onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.25)"}
                >{l}</a>
              ))}
            </div>

            {/* Region */}
            <div style={{ fontSize: "clamp(9px,1.2vw,10px)", color: "rgba(255,255,255,0.18)", fontFamily: "monospace", letterSpacing: "0.06em" }}>
              🌍 GLOBAL · CDN ACTIVE
            </div>
          </div>
        </div>
      </div>

      {/* ── Responsive styles ── */}
      <style>{`
        @media (max-width: 860px) {
          .mf-footer-top { grid-template-columns: 1fr !important; }
          .mf-links-grid { display: none !important; }
          .mf-mobile-links { display: block !important; }
        }
        @media (max-width: 640px) {
          .mf-links-grid { grid-template-columns: repeat(2,1fr) !important; }
        }
      `}</style>
    </footer>
  );
}