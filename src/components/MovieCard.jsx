"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

// ── Genre data ────────────────────────────────────────────────────────────────
const GENRE_MAP = {
  28: "Action", 12: "Adventure", 16: "Animation", 35: "Comedy",
  80: "Crime", 99: "Documentary", 18: "Drama", 10751: "Family",
  14: "Fantasy", 27: "Horror", 10402: "Music", 9648: "Mystery",
  10749: "Romance", 878: "Sci-Fi", 10770: "TV Movie", 53: "Thriller",
  10752: "War", 37: "Western", 10759: "Action", 36: "History",
};
const GENRE_COLORS = {
  Action: "#ef4444", Adventure: "#f97316", Animation: "#10b981",
  Comedy: "#eab308", Crime: "#6b7280", Drama: "#ec4899",
  Family: "#06b6d4", Fantasy: "#8b5cf6", Horror: "#7c3aed",
  Mystery: "#0ea5e9", Romance: "#f43f5e", "Sci-Fi": "#6366f1",
  Thriller: "#78716c", War: "#92400e", Western: "#b45309", History: "#ca8a04",
};

// Fallback gradients when no poster is available
const FALLBACK_GRADIENTS = [
  "linear-gradient(145deg,#0d0d2b,#2d1b69)",
  "linear-gradient(145deg,#0a1628,#1d4ed8)",
  "linear-gradient(145deg,#1a0a0a,#dc2626)",
  "linear-gradient(145deg,#0f1a0a,#15803d)",
  "linear-gradient(145deg,#1a0a28,#6d28d9)",
  "linear-gradient(145deg,#1a1a0a,#d97706)",
];

// ── Icons ─────────────────────────────────────────────────────────────────────
const PlayIcon = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <polygon points="5 3 19 12 5 21 5 3" />
  </svg>
);
const PlusIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <path d="M12 5v14M5 12h14" />
  </svg>
);
const CheckIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);
const HeartIcon = ({ filled }) => (
  <svg width="12" height="12" viewBox="0 0 24 24"
    fill={filled ? "#ef4444" : "none"}
    stroke={filled ? "#ef4444" : "currentColor"} strokeWidth="2">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);
const StarIcon = () => (
  <svg width="9" height="9" viewBox="0 0 24 24" fill="#f59e0b">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

// ── MovieCard ─────────────────────────────────────────────────────────────────
export default function MovieCard({ movie, index = 0 }) {
  const [hovered, setHovered] = useState(false);
  const [added, setAdded] = useState(false);
  const [liked, setLiked] = useState(false);
  const [imgError, setImgError] = useState(false);

  if (!movie) return null;

  const posterUrl = movie.poster_path && !imgError
    ? `https://image.tmdb.org/t/p/w342${movie.poster_path}`
    : null;

  const genre = GENRE_MAP[(movie.genre_ids || [])[0]] || "Movie";
  const genreColor = GENRE_COLORS[genre] || "#6366f1";
  const year = movie.release_date?.slice(0, 4) || "";
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : "—";
  const fallback = FALLBACK_GRADIENTS[index % FALLBACK_GRADIENTS.length];

  return (
    <Link href={`/movie/${movie.id}`} style={{ textDecoration: "none", color: "inherit", display: "block", width: "100%" }}>
      <motion.div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        whileHover={{ y: -6, scale: 1.03 }}
        transition={{ type: "spring", stiffness: 320, damping: 24 }}
        style={{
          width: "100%",
          borderRadius: 14,
          overflow: "visible",
          cursor: "pointer",
          position: "relative",
        }}
      >
        {/* ── Card Shell ── */}
        <div style={{
          borderRadius: 14,
          overflow: "hidden",
          position: "relative",
          background: "#1a1a2e",
          boxShadow: hovered
            ? `0 20px 50px rgba(0,0,0,0.7), 0 0 0 1.5px ${genreColor}44`
            : "0 6px 22px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.05)",
          transition: "box-shadow 0.3s ease",
        }}>

          {/* ── Poster ── */}
          <div style={{ position: "relative", aspectRatio: "2/3", overflow: "hidden" }}>

            {posterUrl ? (
              <motion.img
                src={posterUrl}
                alt={movie.title || movie.name}
                onError={() => setImgError(true)}
                animate={{ scale: hovered ? 1.07 : 1 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            ) : (
              /* Beautiful no-poster fallback */
              <div style={{
                width: "100%", height: "100%", background: fallback,
                display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center", gap: 10, padding: 16,
              }}>
                <div style={{
                  width: 56, height: 56, borderRadius: "50%",
                  border: `2.5px solid ${genreColor}55`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  background: `${genreColor}18`,
                }}>
                  <PlayIcon size={20} />
                </div>
                <div style={{
                  textAlign: "center",
                  fontSize: "clamp(10px, 1.5vw, 13px)",
                  fontWeight: 800, color: "rgba(255,255,255,0.85)",
                  lineHeight: 1.3, letterSpacing: "-0.01em",
                }}>
                  {movie.title || movie.name}
                </div>
                <div style={{
                  fontSize: "clamp(8px, 1.1vw, 10px)", fontWeight: 700,
                  color: genreColor, textTransform: "uppercase", letterSpacing: "0.08em",
                }}>
                  {genre} · {year}
                </div>
              </div>
            )}

            {/* Bottom gradient */}
            <div style={{
              position: "absolute", bottom: 0, left: 0, right: 0,
              height: "60%",
              background: "linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.6) 50%, transparent 100%)",
              pointerEvents: "none",
            }} />

            {/* Genre tag — top left */}
            <div style={{
              position: "absolute", top: 8, left: 8, zIndex: 4,
              padding: "2px 8px", borderRadius: 20,
              background: `${genreColor}28`,
              border: `1px solid ${genreColor}55`,
              backdropFilter: "blur(8px)",
              fontSize: "clamp(6px, 0.9vw, 9px)", fontWeight: 800,
              color: genreColor, letterSpacing: "0.08em", textTransform: "uppercase",
            }}>
              {genre}
            </div>

            {/* Heart — top right, visible on hover */}
            <motion.button
              animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.6 }}
              transition={{ duration: 0.18 }}
              onClick={e => { e.preventDefault(); setLiked(v => !v); }}
              style={{
                position: "absolute", top: 8, right: 8, zIndex: 4,
                width: 28, height: 28, borderRadius: "50%",
                background: "rgba(0,0,0,0.65)", backdropFilter: "blur(10px)",
                border: "1px solid rgba(255,255,255,0.12)",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: liked ? "#ef4444" : "rgba(255,255,255,0.75)",
                cursor: "pointer",
              }}
            >
              <HeartIcon filled={liked} />
            </motion.button>

            {/* ── Bottom info (always visible) ── */}
            <div style={{
              position: "absolute", bottom: 0, left: 0, right: 0,
              padding: "10px 10px 8px", zIndex: 3,
            }}>
              {/* Title */}
              <div style={{
                fontSize: "clamp(10px, 1.4vw, 13px)", fontWeight: 800,
                color: "#fff", lineHeight: 1.25, letterSpacing: "-0.015em",
                marginBottom: 4,
                display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical",
                overflow: "hidden",
                textShadow: "0 1px 6px rgba(0,0,0,0.9)",
              }}>
                {movie.title || movie.name}
              </div>

              {/* Rating + Year */}
              <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 3 }}>
                  <StarIcon />
                  <span style={{ fontSize: "clamp(8px, 1.1vw, 10px)", fontWeight: 700, color: "#f59e0b" }}>
                    {rating}
                  </span>
                </div>
                {year && (
                  <>
                    <span style={{ width: 3, height: 3, borderRadius: "50%", background: "rgba(255,255,255,0.3)" }} />
                    <span style={{ fontSize: "clamp(8px, 1.1vw, 10px)", color: "rgba(255,255,255,0.5)", fontWeight: 600 }}>
                      {year}
                    </span>
                  </>
                )}
              </div>

              {/* ── Hover CTA ── */}
              <AnimatePresence>
                {hovered && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.18 }}
                    style={{ display: "flex", gap: 5, marginTop: 8 }}
                  >
                    <motion.button
                      whileTap={{ scale: 0.94 }}
                      onClick={e => e.preventDefault()}
                      style={{
                        flex: 1, height: 28, borderRadius: 8,
                        background: "#fff", border: "none",
                        display: "flex", alignItems: "center", justifyContent: "center", gap: 4,
                        fontSize: "clamp(8px, 1.2vw, 11px)", fontWeight: 800, color: "#111",
                        cursor: "pointer",
                      }}
                    >
                      <PlayIcon size={10} /> Play
                    </motion.button>
                    <motion.button
                      whileTap={{ scale: 0.92 }}
                      onClick={e => { e.preventDefault(); setAdded(v => !v); }}
                      style={{
                        width: 28, height: 28, borderRadius: 8,
                        background: added ? `${genreColor}28` : "rgba(255,255,255,0.14)",
                        border: `1px solid ${added ? genreColor + "55" : "rgba(255,255,255,0.18)"}`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        color: added ? genreColor : "rgba(255,255,255,0.85)",
                        cursor: "pointer",
                      }}
                    >
                      {added ? <CheckIcon /> : <PlusIcon />}
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Glow under card */}
        <motion.div
          animate={{ opacity: hovered ? 0.5 : 0 }}
          transition={{ duration: 0.3 }}
          style={{
            position: "absolute", bottom: -16, left: "15%", right: "15%",
            height: 40, borderRadius: "50%",
            background: genreColor,
            filter: "blur(22px)", zIndex: -1, pointerEvents: "none",
          }}
        />
      </motion.div>
    </Link>
  );
}