"use client";

import { motion } from "framer-motion";

export default function Loading() {
  return (
    <div style={{
      position: "fixed", inset: 0,
      background: "#141414", zIndex: 9999,
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      gap: 20
    }}>
      {/* ── Outer glowing ring ── */}
      <div style={{ position: "relative", width: 64, height: 64 }}>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
          style={{
            position: "absolute", inset: 0,
            borderRadius: "50%",
            border: "3px solid transparent",
            borderTopColor: "#e50914",
            borderRightColor: "rgba(229,9,20,0.3)",
          }}
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          style={{
            position: "absolute", inset: 8,
            borderRadius: "50%",
            border: "2px solid transparent",
            borderBottomColor: "#8b5cf6",
            borderLeftColor: "rgba(139,92,246,0.3)",
          }}
        />
        {/* Play icon in center */}
        <div style={{
          position: "absolute", inset: 0,
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "#fff"
        }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="5 3 19 12 5 21 5 3"/>
          </svg>
        </div>
      </div>

      <motion.div 
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        style={{ color: "rgba(255,255,255,0.7)", fontSize: 13, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase" }}
      >
        Loading
      </motion.div>
    </div>
  );
}
