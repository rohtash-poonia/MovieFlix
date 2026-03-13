// TMDB API helpers
const BASE = "https://api.themoviedb.org/3";
const KEY = "8265bd1679663a7ea12ac168da84d2e8"; // Public demo key

export const IMG_BASE = "https://image.tmdb.org/t/p";

export const tmdb = {
  // Trending movies this week
  trending: () =>
    fetch(`${BASE}/trending/movie/week?api_key=${KEY}&language=en-US`)
      .then(r => r.json()),

  // Movies by category
  popular: () =>
    fetch(`${BASE}/movie/popular?api_key=${KEY}&language=en-US&page=1`)
      .then(r => r.json()),

  topRated: () =>
    fetch(`${BASE}/movie/top_rated?api_key=${KEY}&language=en-US&page=1`)
      .then(r => r.json()),

  nowPlaying: () =>
    fetch(`${BASE}/movie/now_playing?api_key=${KEY}&language=en-US&page=1`)
      .then(r => r.json()),

  upcoming: () =>
    fetch(`${BASE}/movie/upcoming?api_key=${KEY}&language=en-US&page=1`)
      .then(r => r.json()),

  // Genre-specific
  byGenre: (genreId) =>
    fetch(`${BASE}/discover/movie?api_key=${KEY}&with_genres=${genreId}&sort_by=popularity.desc&language=en-US`)
      .then(r => r.json()),

  // Get trailer key for a movie
  videos: (movieId) =>
    fetch(`${BASE}/movie/${movieId}/videos?api_key=${KEY}&language=en-US`)
      .then(r => r.json()),

  // Movie detail
  detail: (movieId) =>
    fetch(`${BASE}/movie/${movieId}?api_key=${KEY}&language=en-US&append_to_response=videos,credits`)
      .then(r => r.json()),
};

// Genre IDs reference
export const GENRE_IDS = {
  Action: 28,
  Comedy: 35,
  Horror: 27,
  ScieFi: 878,
  Drama: 18,
  Animation: 16,
  Thriller: 53,
  Romance: 10749,
  Crime: 80,
  Documentary: 99,
};

// Get the YouTube trailer key from videos array
export function getTrailerKey(videos) {
  if (!videos?.results) return null;
  const trailer = videos.results.find(
    v => v.site === "YouTube" && v.type === "Trailer"
  ) || videos.results.find(
    v => v.site === "YouTube"
  );
  return trailer?.key || null;
}
