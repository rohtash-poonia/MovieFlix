"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ── Inline SVG Icons ──────────────────────────────────────────────────────────
const Icons = {
  Search: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
    </svg>
  ),
  X: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <path d="M18 6 6 18M6 6l12 12"/>
    </svg>
  ),
  Bell: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>
    </svg>
  ),
  Chevron: ({ open }) => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
      style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.25s cubic-bezier(0.4,0,0.2,1)" }}>
      <path d="m6 9 6 6 6-6"/>
    </svg>
  ),
  Menu: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
      <path d="M4 6h16M4 12h16M4 18h10"/>
    </svg>
  ),
  Play: ({ size = 11 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <polygon points="5 3 19 12 5 21 5 3"/>
    </svg>
  ),
  Star: () => (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="#f59e0b">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
    </svg>
  ),
  Flame: () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="#ef4444">
      <path d="M12 2C8 7 6 10 8 14c-2-1-3-3-3-5C3 14 5 19 12 22c7-3 9-8 7-13-1 2-3 3-5 3 2-3 1-7-2-10z"/>
    </svg>
  ),
  Ticket: () => (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/>
      <path d="M13 5v2M13 17v2M13 11v2"/>
    </svg>
  ),
};

// ── Data ─────────────────────────────────────────────────────────────────────
const NAV_LINKS = [
  { label: "Home", icon: "🏠" },
  { label: "Movies", icon: "🎬", hasDropdown: true },
  { label: "Series", icon: "📺" },
  { label: "My List", icon: "📋", badge: "4" },
  { label: "New & Hot", icon: "🔥", isNew: true },
];

const GENRES = [
  { label: "Action", emoji: "💥", count: "2.4k", color: "#ef4444" },
  { label: "Thriller", emoji: "😱", count: "1.8k", color: "#f97316" },
  { label: "Sci-Fi", emoji: "🚀", count: "1.2k", color: "#8b5cf6" },
  { label: "Romance", emoji: "❤️", count: "980", color: "#ec4899" },
  { label: "Horror", emoji: "👻", count: "756", color: "#6b21a8" },
  { label: "Comedy", emoji: "😂", count: "1.5k", color: "#eab308" },
  { label: "Drama", emoji: "🎭", count: "2.1k", color: "#0ea5e9" },
  { label: "Crime", emoji: "🔍", count: "889", color: "#64748b" },
  { label: "Animation", emoji: "🎨", count: "432", color: "#10b981" },
  { label: "Documentary", emoji: "🌍", count: "643", color: "#22d3ee" },
];

const TRENDING = [
  { title: "Oppenheimer", year: "2023", rating: "8.3", type: "Movie", genre: "Drama" },
  { title: "The Bear", year: "2024", rating: "8.7", type: "Series", genre: "Drama" },
  { title: "Dune: Part Two", year: "2024", rating: "8.5", type: "Movie", genre: "Sci-Fi" },
  { title: "Shogun", year: "2024", rating: "9.0", type: "Series", genre: "Action" },
  { title: "Inside Out 2", year: "2024", rating: "7.8", type: "Movie", genre: "Animation" },
  { title: "Alien: Romulus", year: "2024", rating: "7.3", type: "Movie", genre: "Sci-Fi" },
];

const NOTIFS = [
  { id: 1, text: "New episode of The Bear dropped!", time: "2m ago", unread: true, emoji: "🐻", sub: "Season 3 · Episode 8" },
  { id: 2, text: "Dune 3 officially confirmed", time: "1h ago", unread: true, emoji: "🏜️", sub: "Production starts 2025" },
  { id: 3, text: "12 new matches in your list", time: "3h ago", unread: false, emoji: "📋", sub: "Based on your watchlist" },
  { id: 4, text: "Shogun finale drops tomorrow", time: "5h ago", unread: false, emoji: "⚔️", sub: "Set a reminder?" },
];

// ── Glassmorphism Button ─────────────────────────────────────────────────────
const GlassBtn = ({ children, onClick, active, style = {}, ...rest }) => {
  const [hover, setHover] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: "flex", alignItems: "center", justifyContent: "center",
        width: 38, height: 38, borderRadius: 10,
        background: active || hover ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.05)",
        border: `1px solid ${active ? "rgba(229,9,20,0.4)" : hover ? "rgba(255,255,255,0.14)" : "rgba(255,255,255,0.07)"}`,
        color: hover || active ? "#fff" : "rgba(255,255,255,0.7)",
        cursor: "pointer",
        transition: "all 0.2s cubic-bezier(0.4,0,0.2,1)",
        position: "relative",
        flexShrink: 0,
        ...style,
      }}
      {...rest}
    >
      {children}
    </button>
  );
};

// ── Main Navbar ───────────────────────────────────────────────────────────────
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState("Home");
  const [genreOpen, setGenreOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [notifications, setNotifications] = useState(NOTIFS);
  const inputRef = useRef(null);

  const unread = notifications.filter(n => n.unread).length;

  // Scroll detection
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Auto-focus search input
  useEffect(() => {
    if (searchOpen) setTimeout(() => inputRef.current?.focus(), 50);
  }, [searchOpen]);

  // Close dropdowns on outside click
  useEffect(() => {
    const handler = (e) => {
      if (!e.target.closest("[data-dd]")) {
        setGenreOpen(false); setNotifOpen(false); setProfileOpen(false);
      }
      if (!e.target.closest("[data-search-area]")) {
        setSearchOpen(false); setSearchQuery("");
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Keyboard: ESC closes search
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") { setSearchOpen(false); setSearchQuery(""); }
      if (e.key === "/" && !searchOpen && e.target.tagName !== "INPUT") {
        e.preventDefault(); setSearchOpen(true);
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [searchOpen]);

  const closeAll = useCallback(() => {
    setGenreOpen(false); setNotifOpen(false); setProfileOpen(false);
  }, []);

  const filtered = TRENDING.filter(t =>
    !searchQuery || t.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      {/* ─────────────── NAVBAR ─────────────── */}
      <motion.nav
        initial={{ y: -72 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
          height: 64,
          background: scrolled
            ? "rgba(6,0,0,0.96)"
            : "linear-gradient(180deg, rgba(0,0,0,0.82) 0%, transparent 100%)",
          backdropFilter: scrolled ? "blur(20px) saturate(1.6)" : "blur(0px)",
          borderBottom: scrolled ? "1px solid rgba(255,255,255,0.05)" : "1px solid transparent",
          boxShadow: scrolled ? "0 8px 32px rgba(0,0,0,0.7)" : "none",
          transition: "background 0.4s ease, backdrop-filter 0.4s ease, box-shadow 0.4s ease, border-color 0.4s ease",
        }}
      >
        {/* Top red accent line */}
        <motion.div
          animate={{ opacity: scrolled ? 1 : 0, scaleX: scrolled ? 1 : 0 }}
          transition={{ duration: 0.35 }}
          style={{
            position: "absolute", top: 0, left: 0, right: 0, height: 2,
            background: "linear-gradient(90deg, transparent 0%, #e50914 20%, #ff3333 50%, #e50914 80%, transparent 100%)",
            transformOrigin: "center",
          }}
        />

        <div style={{
          maxWidth: 1380, margin: "0 auto",
          padding: "0 clamp(14px, 3.5vw, 40px)",
          height: "100%",
          display: "flex", alignItems: "center", gap: 0,
        }}>

          {/* ── LOGO ── */}
          <motion.div
            style={{ marginRight: 28, flexShrink: 0, cursor: "pointer", userSelect: "none" }}
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
          >
            <div style={{
              fontSize: "clamp(18px,2.5vw,23px)", fontWeight: 900,
              fontFamily: "'Georgia', serif",
              letterSpacing: "-0.01em",
              lineHeight: 1,
              display: "flex", alignItems: "center", gap: 6,
            }}>
              <span style={{
                background: "linear-gradient(135deg, #ff2222 0%, #e50914 45%, #ff6060 100%)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                filter: "drop-shadow(0 0 14px rgba(229,9,20,0.7))",
              }}>
                MOVIE
              </span>
              <span style={{
                background: "linear-gradient(135deg, #ffffff 0%, rgba(255,255,255,0.75) 100%)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                FLIX
              </span>
            </div>
            <div style={{
              fontSize: 7, letterSpacing: "0.28em", color: "rgba(255,255,255,0.28)",
              textTransform: "uppercase", marginTop: 2, fontFamily: "monospace",
            }}>
              ▶ STREAM EVERYTHING
            </div>
          </motion.div>

          {/* ── DESKTOP NAV LINKS ── */}
          <div style={{
            display: "flex", alignItems: "center", gap: 2, flex: 1,
          }}
            className="mf-desktop-links"
          >
            {NAV_LINKS.map((link, i) => (
              <div key={link.label} style={{ position: "relative" }} data-dd={link.hasDropdown ? "" : undefined}>
                <motion.button
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i + 0.2, duration: 0.38, ease: "easeOut" }}
                  onClick={() => {
                    setActiveLink(link.label);
                    if (link.hasDropdown) {
                      setGenreOpen(v => !v);
                      setNotifOpen(false); setProfileOpen(false);
                    } else {
                      setGenreOpen(false);
                    }
                  }}
                  style={{
                    display: "flex", alignItems: "center", gap: 5,
                    padding: "6px 11px", borderRadius: 8,
                    fontSize: 13, fontWeight: activeLink === link.label ? 700 : 500,
                    color: activeLink === link.label ? "#fff" : "rgba(255,255,255,0.68)",
                    background: (link.hasDropdown && genreOpen) || activeLink === link.label
                      ? "rgba(255,255,255,0.08)" : "transparent",
                    border: "none", cursor: "pointer",
                    transition: "all 0.18s ease",
                    whiteSpace: "nowrap", letterSpacing: "0.01em",
                    position: "relative",
                  }}
                  onMouseEnter={e => {
                    if (activeLink !== link.label) {
                      e.currentTarget.style.color = "#fff";
                      e.currentTarget.style.background = "rgba(255,255,255,0.06)";
                    }
                  }}
                  onMouseLeave={e => {
                    if (activeLink !== link.label) {
                      e.currentTarget.style.color = "rgba(255,255,255,0.68)";
                      e.currentTarget.style.background = (link.hasDropdown && genreOpen) ? "rgba(255,255,255,0.08)" : "transparent";
                    }
                  }}
                >
                  {link.label}
                  {link.badge && (
                    <span style={{
                      fontSize: 9, padding: "1px 5px", borderRadius: 10,
                      background: "rgba(229,9,20,0.75)", color: "#fff", fontWeight: 800,
                    }}>{link.badge}</span>
                  )}
                  {link.isNew && (
                    <span style={{
                      fontSize: 8, padding: "1px 5px", borderRadius: 4,
                      background: "linear-gradient(135deg,#ef4444,#e50914)",
                      color: "#fff", fontWeight: 800, letterSpacing: "0.06em",
                    }}>NEW</span>
                  )}
                  {link.hasDropdown && <Icons.Chevron open={genreOpen} />}
                </motion.button>

                {/* Active underline indicator */}
                {activeLink === link.label && (
                  <motion.div
                    layoutId="activeUnderline"
                    style={{
                      position: "absolute", bottom: -1, left: "50%",
                      transform: "translateX(-50%)",
                      height: 2, width: 22, borderRadius: 2,
                      background: "linear-gradient(90deg, #e50914, #ff4444)",
                      boxShadow: "0 0 8px rgba(229,9,20,0.8)",
                    }}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}

                {/* ─── GENRE DROPDOWN ─── */}
                {link.hasDropdown && (
                  <AnimatePresence>
                    {genreOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        style={{
                          position: "absolute", top: "calc(100% + 14px)", left: "-24px",
                          width: 340,
                          background: "rgba(9,0,0,0.97)",
                          border: "1px solid rgba(229,9,20,0.18)",
                          borderRadius: 18, padding: "14px 14px 12px",
                          boxShadow: "0 28px 70px rgba(0,0,0,0.85), 0 0 0 1px rgba(255,255,255,0.04), inset 0 1px 0 rgba(255,255,255,0.06)",
                          backdropFilter: "blur(28px)",
                          zIndex: 200,
                        }}
                      >
                        {/* Arrow */}
                        <div style={{
                          position: "absolute", top: -5, left: 44,
                          width: 10, height: 10, background: "rgba(9,0,0,0.97)",
                          border: "1px solid rgba(229,9,20,0.18)",
                          borderBottom: "none", borderRight: "none",
                          transform: "rotate(45deg)",
                        }} />

                        <div style={{ fontSize: 9, color: "rgba(255,255,255,0.3)", letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700, marginBottom: 10, paddingLeft: 2 }}>Browse Genres</div>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 5 }}>
                          {GENRES.map(g => (
                            <GenreItem key={g.label} genre={g} />
                          ))}
                        </div>
                        <div style={{ marginTop: 10, paddingTop: 10, borderTop: "1px solid rgba(255,255,255,0.06)", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
                          <QuickAction icon={<Icons.Flame />} label="Trending Now" accent />
                          <QuickAction icon="🎲" label="Random Pick" />
                          <QuickAction icon={<Icons.Ticket />} label="New Releases" />
                          <QuickAction icon="⭐" label="Top Rated" />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </div>

          {/* ── RIGHT SIDE CONTROLS ── */}
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginLeft: "auto" }}>

            {/* ─── SEARCH ─── */}
            <div data-search-area style={{ position: "relative" }}>
              <AnimatePresence mode="wait">
                {searchOpen ? (
                  <motion.div
                    key="open"
                    initial={{ width: 38, opacity: 0 }}
                    animate={{ width: "clamp(190px,22vw,300px)", opacity: 1 }}
                    exit={{ width: 38, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      display: "flex", alignItems: "center", gap: 8,
                      height: 38, padding: "0 12px",
                      background: "rgba(255,255,255,0.07)",
                      border: "1px solid rgba(229,9,20,0.45)",
                      borderRadius: 10,
                      boxShadow: "0 0 0 3px rgba(229,9,20,0.1)",
                      overflow: "hidden",
                    }}
                  >
                    <span style={{ color: "rgba(255,255,255,0.4)", flexShrink: 0 }}><Icons.Search /></span>
                    <input
                      ref={inputRef}
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      placeholder="Title, genre, actor…"
                      style={{
                        flex: 1, background: "none", border: "none",
                        color: "#fff", fontSize: 13, fontWeight: 500,
                        outline: "none", minWidth: 0,
                      }}
                    />
                    {searchQuery ? (
                      <button onClick={() => setSearchQuery("")} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.4)", cursor: "pointer", display: "flex", alignItems: "center", padding: 2, flexShrink: 0 }}>
                        <Icons.X size={12} />
                      </button>
                    ) : (
                      <span style={{ fontSize: 9, fontFamily: "monospace", color: "rgba(255,255,255,0.22)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 4, padding: "1px 4px", flexShrink: 0, whiteSpace: "nowrap" }}>ESC</span>
                    )}
                  </motion.div>
                ) : (
                  <motion.div key="closed" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <GlassBtn
                      onClick={() => { setSearchOpen(true); closeAll(); }}
                      title="Search (press /)"
                    >
                      <Icons.Search />
                    </GlassBtn>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Search Results */}
              <AnimatePresence>
                {searchOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    style={{
                      position: "absolute", top: "calc(100% + 8px)", right: 0,
                      width: "clamp(260px, 28vw, 340px)",
                      background: "rgba(8,0,0,0.98)",
                      border: "1px solid rgba(255,255,255,0.07)",
                      borderRadius: 16, overflow: "hidden",
                      boxShadow: "0 24px 64px rgba(0,0,0,0.9), inset 0 1px 0 rgba(255,255,255,0.04)",
                      backdropFilter: "blur(28px)",
                      zIndex: 300,
                    }}
                  >
                    <div style={{ padding: "10px 14px 6px", display: "flex", alignItems: "center", gap: 6, fontSize: 9, color: "rgba(255,255,255,0.28)", letterSpacing: "0.16em", textTransform: "uppercase", fontWeight: 700 }}>
                      <Icons.Flame /> {searchQuery ? "Results" : "Trending Now"}
                    </div>

                    {filtered.length === 0 ? (
                      <div style={{ padding: "22px 14px", textAlign: "center", fontSize: 12, color: "rgba(255,255,255,0.3)" }}>
                        No results for "{searchQuery}"
                      </div>
                    ) : (
                      filtered.slice(0, 6).map((r, i) => (
                        <SearchResultRow key={r.title} item={r} i={i} total={Math.min(filtered.length, 6)} />
                      ))
                    )}

                    {!searchQuery && (
                      <div style={{ padding: "8px 14px 12px", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                        <div style={{ fontSize: 9, color: "rgba(255,255,255,0.22)", letterSpacing: "0.14em", textTransform: "uppercase", fontWeight: 700, marginBottom: 7 }}>Quick Genres</div>
                        <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                          {["Action", "Sci-Fi", "Horror", "Comedy", "Thriller"].map(g => (
                            <span key={g} onClick={() => setSearchQuery(g)} style={{
                              padding: "3px 9px", borderRadius: 20, cursor: "pointer",
                              background: "rgba(255,255,255,0.05)",
                              border: "1px solid rgba(255,255,255,0.08)",
                              fontSize: 10, fontWeight: 600, color: "rgba(255,255,255,0.55)",
                              transition: "all 0.15s",
                            }}
                              onMouseEnter={e => { e.currentTarget.style.background = "rgba(229,9,20,0.15)"; e.currentTarget.style.color = "#fff"; }}
                              onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.color = "rgba(255,255,255,0.55)"; }}
                            >{g}</span>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* ─── NOTIFICATIONS ─── */}
            <div data-dd style={{ position: "relative" }}>
              <GlassBtn
                active={notifOpen}
                onClick={() => { setNotifOpen(v => !v); setProfileOpen(false); setSearchOpen(false); setSearchQuery(""); }}
                title="Notifications"
                style={{ position: "relative" }}
              >
                <Icons.Bell />
                {unread > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 20 }}
                    style={{
                      position: "absolute", top: 7, right: 7,
                      width: 7, height: 7, borderRadius: "50%",
                      background: "#e50914",
                      border: "1.5px solid rgba(6,0,0,0.9)",
                      boxShadow: "0 0 6px rgba(229,9,20,0.8)",
                    }}
                  />
                )}
              </GlassBtn>

              <AnimatePresence>
                {notifOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      position: "absolute", top: "calc(100% + 8px)", right: 0,
                      width: 308,
                      background: "rgba(8,0,0,0.98)",
                      border: "1px solid rgba(255,255,255,0.07)",
                      borderRadius: 18, overflow: "hidden",
                      boxShadow: "0 24px 64px rgba(0,0,0,0.9), inset 0 1px 0 rgba(255,255,255,0.04)",
                      backdropFilter: "blur(28px)",
                      zIndex: 300,
                    }}
                  >
                    <div style={{
                      padding: "13px 15px", display: "flex", alignItems: "center",
                      justifyContent: "space-between",
                      borderBottom: "1px solid rgba(255,255,255,0.06)",
                    }}>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: "-0.01em" }}>Notifications</div>
                        {unread > 0 && <div style={{ fontSize: 10, color: "#e50914", fontWeight: 600, marginTop: 1 }}>{unread} unread</div>}
                      </div>
                      {unread > 0 && (
                        <button
                          onClick={() => setNotifications(n => n.map(x => ({ ...x, unread: false })))}
                          style={{ fontSize: 10, color: "rgba(229,9,20,0.85)", fontWeight: 700, background: "none", border: "none", cursor: "pointer", padding: "4px 8px", borderRadius: 6, transition: "all 0.15s" }}
                          onMouseEnter={e => { e.currentTarget.style.background = "rgba(229,9,20,0.1)"; e.currentTarget.style.color = "#e50914"; }}
                          onMouseLeave={e => { e.currentTarget.style.background = "none"; e.currentTarget.style.color = "rgba(229,9,20,0.85)"; }}
                        >
                          Mark all read
                        </button>
                      )}
                    </div>

                    {notifications.map((n, i) => (
                      <NotifRow key={n.id} notif={n} isLast={i === notifications.length - 1} />
                    ))}

                    <div style={{ padding: "9px 15px 12px", borderTop: "1px solid rgba(255,255,255,0.05)", textAlign: "center" }}>
                      <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", cursor: "pointer", fontWeight: 600, letterSpacing: "0.02em" }}
                        onMouseEnter={e => e.currentTarget.style.color = "rgba(255,255,255,0.6)"}
                        onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.3)"}
                      >View all activity →</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* ─── PROFILE ─── */}
            <div data-dd style={{ position: "relative" }}>
              <button
                onClick={() => { setProfileOpen(v => !v); setNotifOpen(false); setSearchOpen(false); setSearchQuery(""); }}
                style={{
                  display: "flex", alignItems: "center", gap: 7,
                  height: 38, padding: "0 10px 0 5px", borderRadius: 10,
                  background: profileOpen ? "rgba(255,255,255,0.09)" : "rgba(255,255,255,0.05)",
                  border: `1px solid ${profileOpen ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.07)"}`,
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={e => { if (!profileOpen) { e.currentTarget.style.background = "rgba(255,255,255,0.08)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)"; } }}
                onMouseLeave={e => { if (!profileOpen) { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; } }}
              >
                {/* Avatar */}
                <div style={{
                  width: 28, height: 28, borderRadius: 8, flexShrink: 0,
                  background: "linear-gradient(135deg, #e50914 0%, #7f0000 100%)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 12, fontWeight: 900, color: "#fff",
                  boxShadow: "0 2px 10px rgba(229,9,20,0.45)",
                }}>
                  R
                </div>
                <span className="mf-profile-name" style={{ fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,0.82)", whiteSpace: "nowrap" }}>Rohtash</span>
                <Icons.Chevron open={profileOpen} />
              </button>

              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      position: "absolute", top: "calc(100% + 8px)", right: 0,
                      width: 228,
                      background: "rgba(8,0,0,0.98)",
                      border: "1px solid rgba(255,255,255,0.07)",
                      borderRadius: 18, overflow: "hidden",
                      boxShadow: "0 24px 64px rgba(0,0,0,0.9), inset 0 1px 0 rgba(255,255,255,0.04)",
                      backdropFilter: "blur(28px)",
                      zIndex: 300,
                    }}
                  >
                    {/* Header */}
                    <div style={{ padding: "14px 15px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{ width: 40, height: 40, borderRadius: 10, background: "linear-gradient(135deg,#e50914,#7f0000)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 900, color: "#fff", boxShadow: "0 4px 14px rgba(229,9,20,0.5)", flexShrink: 0 }}>R</div>
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: "-0.01em" }}>Rohtash Poonia</div>
                          <div style={{ fontSize: 10, color: "rgba(255,255,255,0.32)", marginTop: 1 }}>rohtashpoonia2274@gmail.com</div>
                        </div>
                      </div>
                      <div style={{ marginTop: 10, padding: "7px 10px", borderRadius: 10, background: "linear-gradient(135deg,rgba(229,9,20,0.18),rgba(229,9,20,0.08))", border: "1px solid rgba(229,9,20,0.25)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, fontWeight: 700, color: "#ff6666" }}>
                          💎 Premium Plan
                        </div>
                        <span style={{ fontSize: 9, color: "rgba(255,150,150,0.7)", fontFamily: "monospace" }}>Active</span>
                      </div>
                    </div>

                    {/* Menu Items */}
                    {[
                      { icon: "📋", label: "My Watchlist", badge: "12" },
                      { icon: "🕐", label: "Continue Watching" },
                      { icon: "💬", label: "Reviews & Ratings" },
                      { icon: "👥", label: "Switch Profile" },
                      { icon: "⚙️", label: "Settings" },
                      { icon: "💎", label: "Manage Plan", highlight: true },
                    ].map((item, i, arr) => (
                      <ProfileMenuItem key={item.label} item={item} isLast={i === arr.length - 1} />
                    ))}

                    <div style={{ padding: "8px 12px 12px", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                      <button
                        style={{ width: "100%", padding: "9px 12px", borderRadius: 10, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.4)", fontSize: 12, fontWeight: 700, cursor: "pointer", transition: "all 0.18s", letterSpacing: "0.02em" }}
                        onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.07)"; e.currentTarget.style.color = "rgba(255,255,255,0.65)"; }}
                        onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.04)"; e.currentTarget.style.color = "rgba(255,255,255,0.4)"; }}
                      >
                        Sign Out
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* ─── MOBILE HAMBURGER ─── */}
            <button
              className="mf-hamburger"
              onClick={() => setMobileOpen(v => !v)}
              style={{
                display: "none",
                width: 38, height: 38, borderRadius: 10,
                alignItems: "center", justifyContent: "center",
                background: mobileOpen ? "rgba(229,9,20,0.14)" : "rgba(255,255,255,0.05)",
                border: `1px solid ${mobileOpen ? "rgba(229,9,20,0.35)" : "rgba(255,255,255,0.07)"}`,
                color: "#fff", cursor: "pointer", transition: "all 0.2s",
              }}
            >
              {mobileOpen ? <Icons.X size={18} /> : <Icons.Menu />}
            </button>
          </div>
        </div>

        {/* ─── MOBILE MENU ─── */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              style={{
                overflow: "hidden",
                background: "rgba(6,0,0,0.98)",
                borderTop: "1px solid rgba(255,255,255,0.05)",
              }}
            >
              <div style={{ padding: "10px 16px 16px", display: "flex", flexDirection: "column", gap: 4 }}>
                {/* Mobile search */}
                <div style={{ display: "flex", alignItems: "center", gap: 8, height: 40, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 10, padding: "0 12px", marginBottom: 6 }}>
                  <span style={{ color: "rgba(255,255,255,0.35)", flexShrink: 0 }}><Icons.Search /></span>
                  <input placeholder="Search movies, series…" style={{ flex: 1, background: "none", border: "none", color: "#fff", fontSize: 13, outline: "none" }} />
                </div>

                {NAV_LINKS.map((link, i) => (
                  <motion.button
                    key={link.label}
                    initial={{ x: -12, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.045, duration: 0.25 }}
                    onClick={() => { setActiveLink(link.label); setMobileOpen(false); }}
                    style={{
                      padding: "11px 14px", borderRadius: 10, textAlign: "left",
                      fontSize: 14, fontWeight: activeLink === link.label ? 700 : 500,
                      color: activeLink === link.label ? "#fff" : "rgba(255,255,255,0.62)",
                      background: activeLink === link.label ? "rgba(229,9,20,0.1)" : "transparent",
                      border: activeLink === link.label ? "1px solid rgba(229,9,20,0.22)" : "1px solid transparent",
                      cursor: "pointer", transition: "all 0.18s",
                      display: "flex", alignItems: "center", justifyContent: "space-between",
                    }}
                  >
                    <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      {link.icon} {link.label}
                    </span>
                    {activeLink === link.label && (
                      <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#e50914", boxShadow: "0 0 6px rgba(229,9,20,0.8)" }} />
                    )}
                  </motion.button>
                ))}

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 7, marginTop: 6, paddingTop: 10, borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                  {[
                    { icon: "🔔", label: "Notifications", badge: unread },
                    { icon: "👤", label: "Profile", accent: true },
                    { icon: "🎲", label: "Random Pick" },
                    { icon: "💎", label: "Upgrade", accent: true },
                  ].map(item => (
                    <button key={item.label} style={{
                      padding: "10px", borderRadius: 10, fontSize: 12, fontWeight: 600,
                      background: item.accent ? "rgba(229,9,20,0.1)" : "rgba(255,255,255,0.05)",
                      border: item.accent ? "1px solid rgba(229,9,20,0.22)" : "1px solid rgba(255,255,255,0.07)",
                      color: item.accent ? "#ff6666" : "rgba(255,255,255,0.62)",
                      cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 5,
                    }}>
                      {item.icon} {item.label}
                      {item.badge > 0 && <span style={{ fontSize: 9, padding: "1px 5px", borderRadius: 10, background: "rgba(229,9,20,0.7)", color: "#fff", fontWeight: 800 }}>{item.badge}</span>}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* ─── Responsive Styles ─── */}
      <style>{`
        @media (max-width: 820px) {
          .mf-desktop-links { display: none !important; }
          .mf-hamburger { display: flex !important; }
        }
        @media (max-width: 540px) {
          .mf-profile-name { display: none !important; }
        }
      `}</style>

      {/* Demo hero below navbar */}
      <div style={{
        minHeight: "100vh",
        background: "linear-gradient(180deg, #0a0000 0%, #1a0a0a 40%, #0d0d0d 100%)",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        gap: 20, paddingTop: 64, paddingBlock: "clamp(40px, 12vw, 200px)",
      }}>
        <div style={{
          position: "absolute", inset: 0, zIndex: 0,
          background: "radial-gradient(ellipse 70% 50% at 50% 30%, rgba(229,9,20,0.12) 0%, transparent 65%)",
          pointerEvents: "none",
        }} />
        <div style={{ textAlign: "center", position: "relative", zIndex: 1, padding: "0 20px" }}>
          <div style={{ fontSize: "clamp(36px,8vw,80px)", fontWeight: 900, fontFamily: "Georgia, serif", letterSpacing: "-0.03em", lineHeight: 1.05, marginBottom: 16 }}>
            <span style={{ background: "linear-gradient(135deg,#ff2222,#e50914,#ff6060)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>MOVIE</span>
            <span style={{ color: "#fff" }}>FLIX</span>
          </div>
          <p style={{ fontSize: "clamp(13px,2vw,17px)", color: "rgba(255,255,255,0.45)", maxWidth: 460, margin: "0 auto 28px", lineHeight: 1.7 }}>
            Unlimited movies, series & originals.<br/>Stream anything, anywhere.
          </p>
          <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
            <button style={{ padding: "13px 28px", borderRadius: 12, background: "linear-gradient(135deg,#e50914,#b20710)", border: "none", color: "#fff", fontSize: 14, fontWeight: 800, cursor: "pointer", display: "flex", alignItems: "center", gap: 7, letterSpacing: "0.02em", boxShadow: "0 6px 28px rgba(229,9,20,0.5)" }}>
              <Icons.Play size={13} /> Start Watching
            </button>
            <button style={{ padding: "13px 28px", borderRadius: 12, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)", color: "#fff", fontSize: 14, fontWeight: 700, cursor: "pointer", letterSpacing: "0.02em" }}>
              Browse Library
            </button>
          </div>
          <p style={{ marginTop: 18, fontSize: 11, color: "rgba(255,255,255,0.2)", letterSpacing: "0.05em" }}>
            {/* 💡 Try: scroll down to see navbar change • click Movies for genres • press / to search */}
          </p>
        </div>

        {/* Fake content to enable scroll */}
        {/* <div style={{ height: 400 }} /> */}
        {/* <div style={{ fontSize: 13, color: "rgba(255,255,255,0.15)", position: "relative", zIndex: 1 }}>↑ Scroll up to see navbar in default state</div>
        <div style={{ height: 200 }} /> */}
      </div>
    </>
  );
}

// ── Sub-components ────────────────────────────────────────────────────────────

function GenreItem({ genre }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "8px 11px", borderRadius: 10,
        background: hover ? `${genre.color}18` : "rgba(255,255,255,0.04)",
        border: `1px solid ${hover ? `${genre.color}40` : "rgba(255,255,255,0.06)"}`,
        color: hover ? "#fff" : "rgba(255,255,255,0.75)",
        fontSize: 12, fontWeight: 600, cursor: "pointer",
        transition: "all 0.18s ease",
      }}
    >
      <span>{genre.emoji} {genre.label}</span>
      <span style={{ fontSize: 9, color: hover ? "rgba(255,255,255,0.45)" : "rgba(255,255,255,0.25)", fontFamily: "monospace" }}>{genre.count}</span>
    </button>
  );
}

function QuickAction({ icon, label, accent }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        padding: "8px 10px", borderRadius: 10,
        background: accent ? (hover ? "rgba(229,9,20,0.2)" : "rgba(229,9,20,0.1)") : (hover ? "rgba(255,255,255,0.07)" : "rgba(255,255,255,0.04)"),
        border: `1px solid ${accent ? "rgba(229,9,20,0.28)" : "rgba(255,255,255,0.07)"}`,
        color: accent ? "#ff7777" : "rgba(255,255,255,0.6)",
        fontSize: 11, fontWeight: 700, cursor: "pointer",
        display: "flex", alignItems: "center", justifyContent: "center", gap: 5,
        transition: "all 0.18s ease",
      }}
    >
      {typeof icon === "string" ? icon : <span>{icon}</span>}
      {label}
    </button>
  );
}

function SearchResultRow({ item, i, total }) {
  const [hover, setHover] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: i * 0.035 }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: "flex", alignItems: "center", gap: 10,
        padding: "9px 14px",
        background: hover ? "rgba(255,255,255,0.05)" : "transparent",
        borderBottom: i < total - 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
        cursor: "pointer", transition: "background 0.14s",
      }}
    >
      <div style={{
        width: 32, height: 32, borderRadius: 7, flexShrink: 0,
        background: hover ? "rgba(229,9,20,0.25)" : "rgba(255,255,255,0.06)",
        border: `1px solid ${hover ? "rgba(229,9,20,0.35)" : "rgba(255,255,255,0.06)"}`,
        display: "flex", alignItems: "center", justifyContent: "center",
        color: hover ? "#e50914" : "rgba(255,255,255,0.4)",
        transition: "all 0.15s",
      }}>
        <Icons.Play size={10} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: hover ? "#fff" : "rgba(255,255,255,0.9)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.title}</div>
        <div style={{ fontSize: 10, color: "rgba(255,255,255,0.3)", marginTop: 1 }}>{item.year} · {item.type} · {item.genre}</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 3, fontSize: 11, fontWeight: 800, color: "#f59e0b", flexShrink: 0 }}>
        <Icons.Star /> {item.rating}
      </div>
    </motion.div>
  );
}

function NotifRow({ notif, isLast }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: "flex", alignItems: "flex-start", gap: 10,
        padding: "11px 15px",
        background: hover
          ? notif.unread ? "rgba(229,9,20,0.1)" : "rgba(255,255,255,0.04)"
          : notif.unread ? "rgba(229,9,20,0.06)" : "transparent",
        borderBottom: !isLast ? "1px solid rgba(255,255,255,0.04)" : "none",
        transition: "background 0.15s", cursor: "pointer", position: "relative",
      }}
    >
      {notif.unread && (
        <div style={{ position: "absolute", left: 6, top: "50%", transform: "translateY(-50%)", width: 4, height: 4, borderRadius: "50%", background: "#e50914", boxShadow: "0 0 5px rgba(229,9,20,0.8)" }} />
      )}
      <div style={{ width: 34, height: 34, borderRadius: 9, background: "rgba(255,255,255,0.06)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>{notif.emoji}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 12, fontWeight: notif.unread ? 700 : 500, color: notif.unread ? "#fff" : "rgba(255,255,255,0.6)", lineHeight: 1.45 }}>{notif.text}</div>
        <div style={{ fontSize: 10, color: "rgba(255,255,255,0.28)", marginTop: 2 }}>{notif.sub}</div>
        <div style={{ fontSize: 9, color: notif.unread ? "rgba(229,9,20,0.7)" : "rgba(255,255,255,0.22)", marginTop: 3, fontWeight: 600, letterSpacing: "0.03em" }}>{notif.time}</div>
      </div>
    </div>
  );
}

function ProfileMenuItem({ item, isLast }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: "flex", alignItems: "center", gap: 9,
        padding: "9px 13px",
        background: hover ? (item.highlight ? "rgba(229,9,20,0.08)" : "rgba(255,255,255,0.05)") : "transparent",
        borderBottom: !isLast ? "1px solid rgba(255,255,255,0.04)" : "none",
        cursor: "pointer", transition: "background 0.15s",
        color: item.highlight ? (hover ? "#e50914" : "rgba(229,9,20,0.8)") : hover ? "#fff" : "rgba(255,255,255,0.72)",
      }}
    >
      <span style={{ fontSize: 14, flexShrink: 0 }}>{item.icon}</span>
      <span style={{ fontSize: 12, fontWeight: 600, flex: 1, letterSpacing: "0.01em" }}>{item.label}</span>
      {item.badge && (
        <span style={{ fontSize: 9, padding: "1px 6px", borderRadius: 10, background: "rgba(229,9,20,0.18)", color: "#ff7777", fontWeight: 800 }}>{item.badge}</span>
      )}
    </div>
  );
}