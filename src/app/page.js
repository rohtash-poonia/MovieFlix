import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MovieRow from "@/components/MovieRow";
import Footer from "@/components/Footer";
import { tmdb, GENRE_IDS } from "@/lib/api";

export default async function Home() {
  // Fetch all rows in parallel
  const [
    trendingData,
    popularData,
    topRatedData,
    nowPlayingData,
    upcomingData,
    actionData,
    comedyData,
    scifiData,
    horrorData,
    animeData,
  ] = await Promise.allSettled([
    tmdb.trending(),
    tmdb.popular(),
    tmdb.topRated(),
    tmdb.nowPlaying(),
    tmdb.upcoming(),
    tmdb.byGenre(GENRE_IDS.Action),
    tmdb.byGenre(GENRE_IDS.Comedy),
    tmdb.byGenre(GENRE_IDS.ScieFi),
    tmdb.byGenre(GENRE_IDS.Horror),
    tmdb.byGenre(GENRE_IDS.Animation),
  ]);

  const DUMMY_MOVIES = [
    { id: 1, title: "Dune: Part Two", vote_average: 8.8, vote_count: 4821, release_date: "2024-03-01", genre_ids: [878, 28], overview: "Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family.", poster_path: "/1pdfLvkbY9ohJlCjQH2JGjjc992.jpg", backdrop_path: "/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg" },
    { id: 2, title: "Oppenheimer", vote_average: 8.1, vote_count: 8243, release_date: "2023-07-19", genre_ids: [18, 36], overview: "The story of J. Robert Oppenheimer's role in the development of the atomic bomb during World War II.", poster_path: "/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg", backdrop_path: "/rLb2cwF3Pazuxaj0sRXQ037tGI1.jpg" },
    { id: 3, title: "Kung Fu Panda 4", vote_average: 7.1, vote_count: 1251, release_date: "2024-03-02", genre_ids: [16, 28, 10751], overview: "Po is gearing up to become the spiritual leader of his Valley of Peace, but also needs someone to take his place as Dragon Warrior.", poster_path: "/kDp1vUBnMpe8ak4rjgl3cLELqjU.jpg", backdrop_path: "/1XDDXPXGiI8id7MrUxK36ke7bVD.jpg" },
    { id: 4, title: "Godzilla x Kong", vote_average: 6.8, vote_count: 1100, release_date: "2024-03-27", genre_ids: [878, 28], overview: "Following their explosive showdown, Godzilla and Kong must reunite against a colossal undiscovered threat hidden within our world.", poster_path: "/tMefBSflR6PGQLvLuPEHZotffE0.jpg", backdrop_path: "/tpiqEVTLRz2Mq7eLq5DT8jSrp71.jpg" },
    { id: 5, title: "Poor Things", vote_average: 7.8, vote_count: 3102, release_date: "2023-12-07", genre_ids: [878, 10749, 35], overview: "Brought back to life by an unorthodox scientist, a young woman runs off with a debauched lawyer on a whirlwind adventure across the continents.", poster_path: "/kCGlIMHnOm8JPXq3rXM6c5wMxcT.jpg", backdrop_path: "/bQS43ZoX8p8dO68r20hApep9oQO.jpg" },
    { id: 6, title: "Deadpool & Wolverine", vote_average: 8.5, vote_count: 5500, release_date: "2024-07-24", genre_ids: [28, 35, 878], overview: "A listless Wade Wilson toils away in civilian life with his days as the morally flexible mercenary, Deadpool, behind him.", poster_path: "/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg", backdrop_path: "/yDHYTfA3R0jFYba16ZBRWUP1lNl.jpg" },
    { id: 7, title: "Inside Out 2", vote_average: 7.9, vote_count: 4200, release_date: "2024-06-11", genre_ids: [16, 10751, 12, 35], overview: "Teenager Riley's mind headquarters is undergoing a sudden demolition to make room for something entirely unexpected: new Emotions!", poster_path: "/vpnVM9B6NMmQpWeZvzRxHXlNAsU.jpg", backdrop_path: "/xg27NrFcsOxiPAj1d61qWwBv4O.jpg" },
    { id: 8, title: "Spider-Man: Across the Spider-Verse", vote_average: 8.4, vote_count: 6500, release_date: "2023-05-31", genre_ids: [16, 28, 12], overview: "After reuniting with Gwen Stacy, Brooklyn's full-time, friendly neighborhood Spider-Man is catapulted across the Multiverse.", poster_path: "/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg", backdrop_path: "/4HodYYKEIsGOdinkGi2Ucz6X9i0.jpg" }
  ];

  const get = (settled) => {
    const data = settled?.value?.results;
    return data?.length ? data : DUMMY_MOVIES;
  };

  const trending   = get(trendingData);
  const popular    = get(popularData);
  const topRated   = get(topRatedData);
  const nowPlaying = get(nowPlayingData);
  const upcoming   = get(upcomingData);
  const action     = get(actionData);
  const comedy     = get(comedyData);
  const scifi      = get(scifiData);
  const horror     = get(horrorData);
  const anime      = get(animeData);

  // Hero movie = first trending with a backdrop
  const heroMovie = trending.find(m => m.backdrop_path) || trending[0];

  // Fetch trailer for hero
  let heroTrailerKey = null;
  if (heroMovie?.id) {
    try {
      const videos = await tmdb.videos(heroMovie.id);
      const trailer = videos?.results?.find(v => v.site === "YouTube" && v.type === "Trailer")
        || videos?.results?.find(v => v.site === "YouTube");
      heroTrailerKey = trailer?.key || null;
    } catch {}
  }

  return (
    <>
      <Navbar />

      {/* ── HERO ── */}
      <Hero movie={heroMovie} trailerKey={heroTrailerKey} />

      {/* ── MOVIE ROWS ── */}
      <div className="movie-sections">
        <MovieRow title="Trending Now"      movies={trending}   />
        <MovieRow title="Now Playing"       movies={nowPlaying} />
        <MovieRow title="Top Rated"         movies={topRated}   />
        <MovieRow title="Popular on MovieFlix" movies={popular} />
        <MovieRow title="Action & Adventure" movies={action}    />
        <MovieRow title="Sci-Fi Universe"   movies={scifi}      />
        <MovieRow title="Comedy Hits"        movies={comedy}    />
        <MovieRow title="Horror & Thriller"  movies={horror}    />
        <MovieRow title="Animation"          movies={anime}     />
        <MovieRow title="Coming Soon"        movies={upcoming}  />
      </div>

      <Footer />
    </>
  );
}
