import { tmdb } from "@/lib/api";
import Link from "next/link";

export default async function MovieDetailPage({ params }) {
  const { id } = await params;
  let movie = null;
  let trailerKey = null;
  let cast = [];

  try {
    movie = await tmdb.detail(id);
    // Extract trailer
    const trailer = movie?.videos?.results?.find(
      v => v.site === "YouTube" && v.type === "Trailer"
    ) || movie?.videos?.results?.find(v => v.site === "YouTube");
    trailerKey = trailer?.key || null;
    cast = movie?.credits?.cast?.slice(0, 8) || [];
  } catch {}

  if (!movie || movie.status_message) {
    return (
      <div style={{
        minHeight: "100vh", background: "#141414", display: "flex",
        flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16,
      }}>
        <div style={{ fontSize: 64 }}>🎬</div>
        <h1 style={{ color: "#fff", fontSize: 24, fontWeight: 800 }}>Movie not found</h1>
        <Link href="/" style={{
          padding: "10px 22px", borderRadius: 10, background: "#e50914",
          color: "#fff", fontWeight: 700, fontSize: 14,
        }}>← Back to Home</Link>
      </div>
    );
  }

  const backdrop = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}` : null;
  const poster = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : null;
  const year = movie.release_date ? new Date(movie.release_date).getFullYear() : "";
  const runtime = movie.runtime ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m` : "";
  const score = movie.vote_average?.toFixed(1) || "N/A";

  return (
    <div style={{ minHeight: "100vh", background: "#141414", color: "#fff", fontFamily: "system-ui, sans-serif" }}>

      {/* ── Back Button ── */}
      <div style={{ position: "fixed", top: 20, left: 24, zIndex: 100 }}>
        <Link href="/" style={{
          display: "inline-flex", alignItems: "center", gap: 7,
          padding: "9px 16px", borderRadius: 10,
          background: "rgba(0,0,0,0.75)", backdropFilter: "blur(14px)",
          border: "1px solid rgba(255,255,255,0.12)",
          color: "#fff", fontSize: 13, fontWeight: 700, textDecoration: "none",
          transition: "all 0.18s",
        }}>
          ← Back
        </Link>
      </div>

      {/* ── Backdrop ── */}
      {backdrop && (
        <div style={{ position: "relative", width: "100%", height: "clamp(300px, 55vh, 600px)", overflow: "hidden" }}>
          <img src={backdrop} alt={movie.title} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, #141414 0%, rgba(20,20,20,0.5) 40%, transparent 70%)" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(20,20,20,0.6) 0%, transparent 60%)" }} />
        </div>
      )}

      {/* ── Main content ── */}
      <div style={{
        maxWidth: 1200, margin: "0 auto",
        padding: "clamp(20px, 4vw, 48px)",
        marginTop: backdrop ? "-clamp(100px, 15vw, 160px)" : "80px",
        position: "relative", zIndex: 2,
        display: "grid",
        gridTemplateColumns: "clamp(160px, 22vw, 280px) 1fr",
        gap: "clamp(20px, 3vw, 48px)",
        alignItems: "start",
      }}>
        {/* Poster */}
        {poster && (
          <div style={{ borderRadius: 18, overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,0.8)", flexShrink: 0 }}>
            <img src={poster} alt={movie.title} style={{ width: "100%", display: "block" }} />
          </div>
        )}

        {/* Info */}
        <div>
          {/* Title */}
          <h1 style={{
            fontSize: "clamp(24px, 5vw, 52px)", fontWeight: 900,
            letterSpacing: "-0.03em", lineHeight: 1.05, margin: "0 0 12px",
            fontFamily: "'Georgia', serif",
          }}>
            {movie.title}
          </h1>

          {/* Meta row */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 16, alignItems: "center" }}>
            <span style={{ fontSize: 18, fontWeight: 900, color: "#4ade80" }}>⭐ {score}</span>
            <span style={{ color: "rgba(255,255,255,0.4)" }}>·</span>
            {year && <span style={{ color: "rgba(255,255,255,0.6)", fontWeight: 600 }}>{year}</span>}
            {runtime && <span style={{ color: "rgba(255,255,255,0.6)", fontWeight: 600 }}>{runtime}</span>}
            {movie.original_language && (
              <span style={{
                padding: "2px 8px", borderRadius: 6,
                border: "1px solid rgba(255,255,255,0.2)",
                fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.55)",
                textTransform: "uppercase",
              }}>{movie.original_language}</span>
            )}
          </div>

          {/* Genres */}
          <div style={{ display: "flex", gap: 7, flexWrap: "wrap", marginBottom: 20 }}>
            {movie.genres?.map(g => (
              <span key={g.id} style={{
                padding: "4px 12px", borderRadius: 20,
                background: "rgba(229,9,20,0.12)", border: "1px solid rgba(229,9,20,0.3)",
                fontSize: 12, fontWeight: 700, color: "#ff8888",
              }}>{g.name}</span>
            ))}
          </div>

          {/* Overview */}
          <p style={{ fontSize: "clamp(13px, 1.6vw, 16px)", lineHeight: 1.75, color: "rgba(255,255,255,0.72)", marginBottom: 28 }}>
            {movie.overview}
          </p>

          {/* CTA Buttons */}
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 32 }}>
            <button style={{
              display: "flex", alignItems: "center", gap: 8,
              padding: "13px 28px", borderRadius: 12, background: "#fff", border: "none",
              color: "#141414", fontSize: 15, fontWeight: 800, cursor: "pointer",
            }}>
              ▶ Play
            </button>

            {trailerKey && (
              <a
                href={`https://www.youtube.com/watch?v=${trailerKey}`}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: "inline-flex", alignItems: "center", gap: 8,
                  padding: "13px 24px", borderRadius: 12,
                  background: "rgba(229,9,20,0.15)", border: "1px solid rgba(229,9,20,0.4)",
                  color: "#ff8888", fontSize: 15, fontWeight: 700,
                  textDecoration: "none",
                }}
              >
                🎬 Watch Trailer
              </a>
            )}
          </div>

          {/* Stats */}
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            {[
              { label: "Status", value: movie.status },
              { label: "Budget", value: movie.budget ? `$${(movie.budget / 1e6).toFixed(0)}M` : "N/A" },
              { label: "Revenue", value: movie.revenue ? `$${(movie.revenue / 1e6).toFixed(0)}M` : "N/A" },
              { label: "Votes", value: movie.vote_count?.toLocaleString() },
            ].map(s => (
              <div key={s.label} style={{
                minWidth: 100, padding: "12px 16px", borderRadius: 12,
                background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.07)",
              }}>
                <div style={{ fontSize: 10, color: "rgba(255,255,255,0.3)", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 4 }}>{s.label}</div>
                <div style={{ fontSize: 14, fontWeight: 800, color: "#fff" }}>{s.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Cast ── */}
      {cast.length > 0 && (
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 clamp(20px, 4vw, 48px) 60px" }}>
          <h2 style={{ fontSize: "clamp(18px, 2.5vw, 24px)", fontWeight: 800, marginBottom: 18 }}>Cast</h2>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            {cast.map(actor => (
              <div key={actor.id} style={{
                width: "clamp(80px, 10vw, 110px)", textAlign: "center",
              }}>
                <div style={{
                  width: "100%", aspectRatio: "1", borderRadius: 12, overflow: "hidden",
                  background: "rgba(255,255,255,0.06)", marginBottom: 6,
                }}>
                  {actor.profile_path ? (
                    <img src={`https://image.tmdb.org/t/p/w200${actor.profile_path}`} alt={actor.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  ) : (
                    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>👤</div>
                  )}
                </div>
                <div style={{ fontSize: "clamp(9px, 1.3vw, 11px)", fontWeight: 700, color: "#fff", lineHeight: 1.3 }}>{actor.name}</div>
                <div style={{ fontSize: "clamp(8px, 1.1vw, 10px)", color: "rgba(255,255,255,0.38)", marginTop: 2 }}>{actor.character}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
