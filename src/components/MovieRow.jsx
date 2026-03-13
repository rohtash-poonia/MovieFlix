"use client";

import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MovieCard from "./MovieCard";

// ── Icons ─────────────────────────────────────────────────────────────────────
const ChevronLeft = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round">
    <path d="m15 18-6-6 6-6" />
  </svg>
);
const ChevronRight = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round">
    <path d="m9 18 6-6-6-6" />
  </svg>
);
const FireIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="#ef4444">
    <path d="M12 2C8 7 6 10 8 14c-2-1-3-3-3-5C3 14 5 19 12 22c7-3 9-8 7-13-1 2-3 3-5 3 2-3 1-7-2-10z" />
  </svg>
);
const SparkleIcon = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6L12 2z" />
  </svg>
);

// ── Badge configs ──────────────────────────────────────────────────────────────
const BADGE_MAP = {
  "Trending Now":         { icon: <FireIcon />,    label: "Trending",  color: "#ef4444", bg: "rgba(239,68,68,0.13)",  border: "rgba(239,68,68,0.3)" },
  "Top Rated":            { icon: <SparkleIcon />, label: "Top Rated", color: "#f59e0b", bg: "rgba(245,158,11,0.12)", border: "rgba(245,158,11,0.3)" },
  "Now Playing":          { icon: "🎬",            label: "Live",      color: "#22d3ee", bg: "rgba(34,211,238,0.1)",  border: "rgba(34,211,238,0.28)" },
  "Popular on MovieFlix": { icon: <FireIcon />,    label: "Popular",   color: "#e50914", bg: "rgba(229,9,20,0.12)",   border: "rgba(229,9,20,0.3)" },
  "Action & Adventure":   { icon: "💥",            label: "Action",    color: "#ef4444", bg: "rgba(239,68,68,0.1)",   border: "rgba(239,68,68,0.25)" },
  "Sci-Fi Universe":      { icon: "🚀",            label: "Sci-Fi",    color: "#8b5cf6", bg: "rgba(139,92,246,0.1)",  border: "rgba(139,92,246,0.25)" },
  "Comedy Hits":          { icon: "😂",            label: "Comedy",    color: "#eab308", bg: "rgba(234,179,8,0.1)",   border: "rgba(234,179,8,0.25)" },
  "Horror & Thriller":    { icon: "👻",            label: "Horror",    color: "#a855f7", bg: "rgba(168,85,247,0.1)",  border: "rgba(168,85,247,0.28)" },
  "Animation":            { icon: "🎨",            label: "Animated",  color: "#10b981", bg: "rgba(16,185,129,0.1)",  border: "rgba(16,185,129,0.25)" },
  "Coming Soon":          { icon: "⏳",            label: "Soon",      color: "#f97316", bg: "rgba(249,115,22,0.1)",  border: "rgba(249,115,22,0.25)" },
  "New Releases":         { icon: <SparkleIcon />, label: "New",       color: "#8b5cf6", bg: "rgba(139,92,246,0.1)",  border: "rgba(139,92,246,0.25)" },
};
const DEFAULT_BADGE = { icon: "🎬", label: "Movies", color: "#a3a3a3", bg: "rgba(255,255,255,0.05)", border: "rgba(255,255,255,0.1)" };

// ── Arrow button ──────────────────────────────────────────────────────────────
function Arrow({ dir, onClick, visible }) {
  const [hover, setHover] = useState(false);
  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.75 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.75 }}
          transition={{ duration: 0.16 }}
          onClick={onClick}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          style={{
            position: "absolute",
            [dir === "left" ? "left" : "right"]: 6,
            top: "50%", transform: "translateY(-60%)",   /* offset upward because cards extend */
            zIndex: 20,
            width: 44, height: 44, borderRadius: 12,
            display: "flex", alignItems: "center", justifyContent: "center",
            background: hover ? "rgba(229,9,20,0.9)" : "rgba(10,10,10,0.82)",
            border: `1.5px solid ${hover ? "rgba(229,9,20,0.7)" : "rgba(255,255,255,0.1)"}`,
            color: "#fff", cursor: "pointer",
            backdropFilter: "blur(14px)",
            boxShadow: hover ? "0 6px 28px rgba(229,9,20,0.55)" : "0 3px 16px rgba(0,0,0,0.7)",
            transition: "all 0.18s ease",
          }}
        >
          {dir === "left" ? <ChevronLeft /> : <ChevronRight />}
        </motion.button>
      )}
    </AnimatePresence>
  );
}

// ── Skeleton card ─────────────────────────────────────────────────────────────
function SkeletonCard() {
  return (
    <div style={{
      width: "clamp(130px, 14vw, 185px)",
      flexShrink: 0, borderRadius: 14,
      aspectRatio: "2/3",
    }} className="skeleton" />
  );
}

// ── Main MovieRow ─────────────────────────────────────────────────────────────
export default function MovieRow({ title = "Movies", movies = [] }) {
  const scrollRef = useRef(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);
  const [hoverRow, setHoverRow] = useState(false);

  const badge = BADGE_MAP[title] || DEFAULT_BADGE;

  const onScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 8);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }, []);

  const scroll = (dir) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === "right" ? el.clientWidth * 0.75 : -el.clientWidth * 0.75, behavior: "smooth" });
  };

  const onMouseDown = (e) => {
    const el = scrollRef.current;
    if (!el) return;
    const startX = e.pageX - el.offsetLeft;
    const startScroll = el.scrollLeft;
    el.style.cursor = "grabbing";
    const onMove = (ev) => { el.scrollLeft = startScroll - (ev.pageX - el.offsetLeft - startX); };
    const onUp = () => {
      el.style.cursor = "grab";
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  };

  const loading = !movies?.length;

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHoverRow(true)}
      onMouseLeave={() => setHoverRow(false)}
      style={{ padding: "clamp(18px, 3vw, 28px) 0", position: "relative" }}
    >
      {/* ── Header ── */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 clamp(14px, 4vw, 52px)",
        marginBottom: "clamp(10px, 1.4vw, 14px)",
        gap: 8, flexWrap: "wrap",
      }}>

        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          {/* Title */}
          <h2 style={{
            margin: 0, fontSize: "clamp(14px, 1.9vw, 21px)",
            fontWeight: 800, letterSpacing: "-0.025em",
            color: "#fff", lineHeight: 1.1,
          }}>
            {title}
          </h2>

          {/* Colored badge chip */}
          <span style={{
            display: "inline-flex", alignItems: "center", gap: 4,
            padding: "3px 9px", borderRadius: 20,
            background: badge.bg, border: `1px solid ${badge.border}`,
            fontSize: 9, fontWeight: 800, letterSpacing: "0.07em",
            textTransform: "uppercase", color: badge.color,
          }}>
            {typeof badge.icon === "string" ? badge.icon : badge.icon}
            &nbsp;{badge.label}
          </span>

          {!loading && (
            <span style={{ fontSize: 10, color: "rgba(255,255,255,0.2)", fontWeight: 600 }}>
              {movies.length} titles
            </span>
          )}
        </div>

        {/* See All */}
        <motion.button
          whileHover={{ x: 3 }}
          transition={{ type: "spring", stiffness: 360, damping: 22 }}
          style={{
            background: "none", border: "none", cursor: "pointer",
            display: "flex", alignItems: "center", gap: 4,
            fontSize: 11, fontWeight: 700, letterSpacing: "0.04em",
            color: "rgba(255,255,255,0.28)", padding: "4px 0",
            transition: "color 0.15s",
          }}
          onMouseEnter={e => e.currentTarget.style.color = "#e50914"}
          onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.28)"}
        >
          See All
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round"><path d="m9 18 6-6-6-6" /></svg>
        </motion.button>
      </div>

      {/* ── Scroll area ── */}
      <div style={{ position: "relative" }}>

        {/* L/R fades */}
        {["left", "right"].map(side => (
          <div key={side} style={{
            position: "absolute", [side]: 0, top: 0, bottom: 0,
            width: "clamp(28px, 4vw, 60px)", zIndex: 10, pointerEvents: "none",
            background: `linear-gradient(to ${side === "left" ? "right" : "left"}, #141414 0%, transparent 100%)`,
            opacity: side === "left" ? (canLeft ? 1 : 0) : (canRight ? 1 : 0),
            transition: "opacity 0.3s ease",
          }} />
        ))}

        {/* Arrows */}
        <Arrow dir="left" onClick={() => scroll("left")} visible={hoverRow && canLeft} />
        <Arrow dir="right" onClick={() => scroll("right")} visible={hoverRow && canRight} />

        {/* Cards */}
        <div
          ref={scrollRef}
          onScroll={onScroll}
          onMouseDown={onMouseDown}
          style={{
            display: "flex",
            gap: "clamp(8px, 1.2vw, 14px)",
            overflowX: "auto", overflowY: "visible",
            scrollbarWidth: "none",
            padding: "10px clamp(14px, 4vw, 52px) 24px",
            cursor: "grab",
          }}
        >
          {loading
            ? Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
            : movies.map((movie, i) => (
              <div
                key={movie.id || i}
                style={{
                  flexShrink: 0,
                  width: "clamp(130px, 14vw, 185px)",
                  position: "relative",
                }}
              >
                {/* Rank badge for top 3 */}
                {i < 3 && (
                  <div
                    aria-hidden
                    style={{
                      position: "absolute", top: -8, left: -6, zIndex: 5,
                      fontSize: "clamp(42px, 6.5vw, 66px)",
                      fontWeight: 900, fontFamily: "'Georgia', serif",
                      lineHeight: 1, userSelect: "none", pointerEvents: "none",
                      color: "transparent",
                      WebkitTextStroke: `2px ${i === 0 ? "#e50914" : i === 1 ? "#f59e0b" : "rgba(255,255,255,0.2)"}`,
                    }}
                  >
                    {i + 1}
                  </div>
                )}
                <div style={{ paddingLeft: i < 3 ? "clamp(14px, 2.2vw, 28px)" : 0, paddingTop: i < 3 ? 24 : 0 }}>
                  <MovieCard movie={movie} index={i} />
                </div>
              </div>
            ))
          }
        </div>

        {/* Progress dots */}
        <AnimatePresence>
          {hoverRow && !loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ display: "flex", justifyContent: "center", gap: 5, paddingTop: 4 }}
            >
              {Array.from({ length: Math.min(Math.ceil(movies.length / 5), 8) }).map((_, i) => (
                <div key={i} style={{
                  height: 3, borderRadius: 3,
                  width: i === 0 ? 20 : 5,
                  background: i === 0 ? "#e50914" : "rgba(255,255,255,0.15)",
                  transition: "all 0.3s ease",
                }} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}