"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

// ── Icons ─────────────────────────────────────────────────────────────────────
const PlayIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3" /></svg>
);
const TrailerIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
    <circle cx="12" cy="12" r="10" /><polygon points="10 8 16 12 10 16 10 8" fill="currentColor" stroke="none" />
  </svg>
);
const InfoIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
    <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);
const MuteIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <line x1="23" y1="9" x2="17" y2="15" /><line x1="17" y1="9" x2="23" y2="15" />
  </svg>
);
const UnmuteIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
  </svg>
);
const PlusIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);
const CheckIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);
const ThumbIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14z" />
    <path d="M7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
  </svg>
);
const StarIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="#FFD700"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
);
const CloseIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);
const ChevronDownIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <path d="m6 9 6 6 6-6" />
  </svg>
);

// Pulsing dot
const PulseDot = ({ delay = 0 }) => (
  <motion.span
    animate={{ opacity: [0.3, 1, 0.3] }}
    transition={{ repeat: Infinity, duration: 1.4, delay, ease: "easeInOut" }}
    style={{ display: "inline-block", width: 5, height: 5, borderRadius: "50%", background: "#e50914", margin: "0 2px" }}
  />
);

// ── Trailer Modal ─────────────────────────────────────────────────────────────
function TrailerModal({ trailerKey, onClose }) {
  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="trailer-overlay"
        onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      >
        <motion.div
          initial={{ scale: 0.88, opacity: 0, y: 30 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.92, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="trailer-container"
        >
          {/* Close btn */}
          <button
            onClick={onClose}
            style={{
              position: "absolute", top: 12, right: 12, zIndex: 10,
              width: 36, height: 36, borderRadius: 10,
              background: "rgba(0,0,0,0.75)", border: "1px solid rgba(255,255,255,0.15)",
              color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
              backdropFilter: "blur(10px)",
            }}
          >
            <CloseIcon />
          </button>

          <iframe
            src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1&rel=0&modestbranding=1&controls=1`}
            allow="autoplay; encrypted-media; fullscreen"
            allowFullScreen
            title="Movie Trailer"
          />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ── Main Hero ─────────────────────────────────────────────────────────────────
export default function Hero({ movie, trailerKey }) {
  const [muted, setMuted] = useState(true);
  const [liked, setLiked] = useState(false);
  const [added, setAdded] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [showOverview, setShowOverview] = useState(false);
  const [showTrailer, setShowTrailer] = useState(false);

  if (!movie) return null;

  const image = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : null;

  const score = movie.vote_average?.toFixed(1) || "N/A";
  const year = movie.release_date ? new Date(movie.release_date).getFullYear() : "";
  const match = Math.min(98, Math.round((movie.vote_average || 7) * 10));

  return (
    <>
      {/* Trailer Modal */}
      {showTrailer && trailerKey && (
        <TrailerModal trailerKey={trailerKey} onClose={() => setShowTrailer(false)} />
      )}

      <section style={{
        position: "relative",
        width: "100%",
        minHeight: "100svh",
        overflow: "hidden",
        background: "#0a0000",
        display: "flex",
        alignItems: "center",
      }}>
        {/* ── Background ── */}
        {image && (
          <>
            <motion.img
              src={image}
              alt={movie.title}
              onLoad={() => setImgLoaded(true)}
              initial={{ scale: 1.08, opacity: 0 }}
              animate={imgLoaded ? { scale: 1, opacity: 1 } : {}}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: "absolute", inset: 0,
                width: "100%", height: "100%",
                objectFit: "cover", objectPosition: "center top",
                zIndex: 0,
              }}
            />
            {/* Gradient layers */}
            <div style={{ position: "absolute", inset: 0, zIndex: 1, background: "linear-gradient(to right, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.6) 45%, rgba(0,0,0,0.1) 75%, rgba(0,0,0,0.45) 100%)" }} />
            <div style={{ position: "absolute", inset: 0, zIndex: 1, background: "linear-gradient(to top, rgba(20,20,20,1) 0%, rgba(0,0,0,0.5) 28%, transparent 55%)" }} />
            <div style={{ position: "absolute", inset: 0, zIndex: 1, background: "linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, transparent 18%)" }} />
            {/* Base dark tint */}
            <div style={{ position: "absolute", inset: 0, background: "rgba(10,10,12,0.3)" }} />

            {/* Bottom heavy gradient to blend with rows */}
            <div style={{
              position: "absolute", bottom: -2, left: 0, right: 0,
              height: "clamp(200px, 35vw, 400px)",
              background: "linear-gradient(to top, #141414 0%, rgba(20,20,20,0.98) 20%, rgba(20,20,20,0.6) 60%, transparent 100%)",
            }} />
          </>
        )}

        {/* ── Content ── */}
        <div style={{
          position: "relative", zIndex: 10,
          width: "100%", maxWidth: 1380,
          margin: "0 auto",
          padding: "clamp(90px,13vh,150px) clamp(18px,5vw,80px) clamp(70px,9vh,110px)",
        }}>

          {/* ── Live badge ── */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}
          >
            <span style={{
              display: "inline-flex", alignItems: "center", gap: 5,
              padding: "4px 10px", borderRadius: 20,
              background: "rgba(229,9,20,0.15)", border: "1px solid rgba(229,9,20,0.38)",
              fontSize: 10, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: "#ff6666",
            }}>
              <PulseDot /><PulseDot delay={0.2} /><PulseDot delay={0.4} />
              &nbsp;#{Math.floor(Math.random() * 3) + 1} Trending Today
            </span>
            <span style={{ width: 1, height: 16, background: "rgba(255,255,255,0.15)" }} />
            <span style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12, color: "rgba(255,255,255,0.5)", fontWeight: 600 }}>
              <StarIcon />{score} &nbsp;·&nbsp; {year}
            </span>
          </motion.div>

          {/* ── Title ── */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontSize: "clamp(36px, 7.5vw, 96px)",
              fontWeight: 900,
              fontFamily: "'Georgia', serif",
              letterSpacing: "-0.03em",
              lineHeight: 0.96,
              margin: "0 0 16px",
              background: "linear-gradient(160deg, #ffffff 0%, rgba(255,255,255,0.88) 40%, rgba(255,210,210,0.75) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              filter: "drop-shadow(0 4px 32px rgba(229,9,20,0.25))",
              maxWidth: "clamp(300px, 55vw, 700px)",
            }}
          >
            {movie.title || movie.name}
          </motion.h1>

          {/* ── Meta ── */}
          <motion.div
            initial={{ opacity: 0, y:16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.42, duration: 0.5 }}
            style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 8, marginBottom: 16 }}
          >
            <span style={{ fontSize: 14, fontWeight: 800, color: "#4ade80" }}>{match}% Match</span>
            <span style={{ width: 4, height: 4, borderRadius: "50%", background: "rgba(255,255,255,0.25)" }} />
            <span style={{ padding: "2px 7px", borderRadius: 4, border: "1.5px solid rgba(255,255,255,0.3)", fontSize: 10, fontWeight: 700, color: "rgba(255,255,255,0.65)" }}>HD</span>
            {movie.genre_ids?.slice(0, 3).map((id) => {
              const GENRE_MAP = { 28:"Action", 35:"Comedy", 27:"Horror", 878:"Sci-Fi", 18:"Drama", 16:"Animation", 53:"Thriller", 10749:"Romance", 80:"Crime", 99:"Documentary", 10751:"Family", 12:"Adventure", 36:"History" };
              const name = GENRE_MAP[id];
              return name ? (
                <span key={id} style={{
                  padding: "3px 10px", borderRadius: 20,
                  background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)",
                  fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.6)",
                }}>{name}</span>
              ) : null;
            })}
          </motion.div>

          {/* ── Overview ── */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.52, duration: 0.5 }}
            style={{ marginBottom: 28, maxWidth: "min(560px, 78vw)" }}
          >
            <p style={{
              fontSize: "clamp(13px, 1.5vw, 16px)",
              lineHeight: 1.7,
              color: "rgba(255,255,255,0.72)",
              margin: 0, fontWeight: 500,
              display: "-webkit-box",
              WebkitLineClamp: showOverview ? "unset" : 3,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}>
              {movie.overview}
            </p>
            {movie.overview?.length > 180 && (
              <button
                onClick={() => setShowOverview(v => !v)}
                style={{
                  marginTop: 6, background: "none", border: "none",
                  color: "rgba(255,255,255,0.35)", fontSize: 11, fontWeight: 700,
                  cursor: "pointer", display: "flex", alignItems: "center", gap: 3, padding: 0,
                  transition: "color 0.15s",
                }}
                onMouseEnter={e => e.currentTarget.style.color = "rgba(255,255,255,0.6)"}
                onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.35)"}
              >
                {showOverview ? "Show less" : "Read more"}
                <motion.span animate={{ rotate: showOverview ? 180 : 0 }} transition={{ duration: 0.25 }}>
                  <ChevronDownIcon />
                </motion.span>
              </button>
            )}
          </motion.div>

          {/* ── Buttons ── */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.62, duration: 0.5 }}
            style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 10, marginBottom: 32 }}
          >
            {/* Play */}
            <Link href={`/movie/${movie.id}`}>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  display: "flex", alignItems: "center", gap: 9,
                  padding: "clamp(11px,1.2vw,14px) clamp(22px,2.5vw,32px)",
                  borderRadius: 12, background: "#fff", border: "none",
                  color: "#0a0000", fontSize: "clamp(13px,1.3vw,15px)", fontWeight: 800,
                  cursor: "pointer", letterSpacing: "0.02em",
                  boxShadow: "0 6px 30px rgba(255,255,255,0.18)",
                }}
                onMouseEnter={e => e.currentTarget.style.boxShadow = "0 8px 40px rgba(255,255,255,0.32)"}
                onMouseLeave={e => e.currentTarget.style.boxShadow = "0 6px 30px rgba(255,255,255,0.18)"}
              >
                <PlayIcon /> Play Now
              </motion.button>
            </Link>

            {/* Trailer */}
            {trailerKey && (
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setShowTrailer(true)}
                style={{
                  display: "flex", alignItems: "center", gap: 8,
                  padding: "clamp(11px,1.2vw,14px) clamp(18px,2vw,26px)",
                  borderRadius: 12,
                  background: "rgba(229,9,20,0.15)",
                  border: "1px solid rgba(229,9,20,0.4)",
                  color: "#ff8888", fontSize: "clamp(13px,1.3vw,15px)", fontWeight: 700,
                  cursor: "pointer", letterSpacing: "0.02em",
                  backdropFilter: "blur(12px)",
                }}
                onMouseEnter={e => { e.currentTarget.style.background = "rgba(229,9,20,0.25)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "rgba(229,9,20,0.15)"; }}
              >
                <TrailerIcon /> Watch Trailer
              </motion.button>
            )}

            {/* More Info */}
            <Link href={`/movie/${movie.id}`}>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  display: "flex", alignItems: "center", gap: 8,
                  padding: "clamp(11px,1.2vw,14px) clamp(18px,2vw,26px)",
                  borderRadius: 12, background: "rgba(255,255,255,0.1)",
                  border: "1px solid rgba(255,255,255,0.18)",
                  color: "#fff", fontSize: "clamp(13px,1.3vw,15px)", fontWeight: 700,
                  cursor: "pointer", letterSpacing: "0.02em", backdropFilter: "blur(12px)",
                }}
                onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.16)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.1)"; }}
              >
                <InfoIcon /> More Info
              </motion.button>
            </Link>

            {/* Icon buttons */}
            {[
              { icon: added ? <CheckIcon /> : <PlusIcon />, title: added ? "Added" : "Add to List", active: added, onClick: () => setAdded(v => !v), activeColor: "#4ade80" },
              { icon: <ThumbIcon />, title: liked ? "Liked!" : "Like", active: liked, onClick: () => setLiked(v => !v), activeColor: "#e50914" },
              { icon: muted ? <MuteIcon /> : <UnmuteIcon />, title: muted ? "Unmute" : "Mute", active: false, onClick: () => setMuted(v => !v) },
            ].map((btn, i) => (
              <motion.button
                key={i}
                onClick={btn.onClick}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.92 }}
                title={btn.title}
                style={{
                  width: 46, height: 46, borderRadius: 12,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  background: btn.active ? `${btn.activeColor}20` : "rgba(255,255,255,0.08)",
                  border: `1.5px solid ${btn.active ? `${btn.activeColor}55` : "rgba(255,255,255,0.12)"}`,
                  color: btn.active ? btn.activeColor : "rgba(255,255,255,0.75)",
                  cursor: "pointer", backdropFilter: "blur(10px)",
                  boxShadow: btn.active ? `0 4px 18px ${btn.activeColor}30` : "none",
                  transition: "all 0.22s ease",
                }}
              >
                {btn.icon}
              </motion.button>
            ))}
          </motion.div>

          {/* ── Progress bar ── */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.75, duration: 0.5 }}
            style={{ maxWidth: "min(420px, 85vw)" }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase" }}>Continue Watching</span>
              <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", fontWeight: 700 }}>44% complete</span>
            </div>
            <div style={{ width: "100%", height: 3, borderRadius: 3, background: "rgba(255,255,255,0.1)", overflow: "hidden" }}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "44%" }}
                transition={{ delay: 1.1, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                style={{ height: "100%", borderRadius: 3, background: "linear-gradient(90deg, #e50914, #ff4444)", boxShadow: "0 0 10px rgba(229,9,20,0.7)" }}
              />
            </div>
          </motion.div>
        </div>

        {/* ── Scroll hint ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.6 }}
          style={{
            position: "absolute", bottom: 24, left: "50%", transform: "translateX(-50%)",
            display: "flex", flexDirection: "column", alignItems: "center", gap: 6, zIndex: 10,
          }}
        >
          <span style={{ fontSize: 9, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(255,255,255,0.2)", fontWeight: 700 }}>Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            style={{ width: 1, height: 28, background: "linear-gradient(180deg, rgba(255,255,255,0.25), transparent)", borderRadius: 1 }}
          />
        </motion.div>
      </section>
    </>
  );
}
