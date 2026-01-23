import { useEffect, useState } from "react";
import { KEY } from "./App";
import Movies from "./Movies";
import { Loader, ErrorMessage } from "./MovieDetails";

// Popular movie IDs for trending section
const TRENDING_IDS = [
  "tt15398776", // Oppenheimer
  "tt1517268",  // Barbie
  "tt6166392",  // Dune
  "tt10872600", // Spider-Man: No Way Home
  "tt9362722",  // Spider-Man: Across the Spider-Verse
  "tt1745960",  // Top Gun: Maverick
  "tt9419884",  // Doctor Strange 2
  "tt10298810", // The Flash
];

function TrendingMovies({ onSelectMovie }) {
  const [trending, setTrending] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchTrending() {
      try {
        setIsLoading(true);
        setError("");
        
        // Fetch random 6 trending movies
        const randomIds = TRENDING_IDS.sort(() => Math.random() - 0.5).slice(0, 6);
        const promises = randomIds.map(id =>
          fetch(`https://www.omdbapi.com/?apikey=${KEY}&i=${id}`)
            .then(res => res.json())
        );
        
        const results = await Promise.all(promises);
        const movies = results.filter(movie => movie.Response !== "False");
        setTrending(movies);
      } catch (err) {
        setError("Failed to load trending movies");
      } finally {
        setIsLoading(false);
      }
    }

    fetchTrending();
  }, []);

  if (isLoading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <ul className="list list-movies">
      <h2 className="trending-title">🔥 Trending Now</h2>
      {trending.map((movie) => (
        <Movies movie={movie} key={movie.imdbID} selectedMovie={onSelectMovie} />
      ))}
    </ul>
  );
}

export default TrendingMovies;
