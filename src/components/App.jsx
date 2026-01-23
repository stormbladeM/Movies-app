import { useState } from "react";
import "../App.css";
import NavBar from "./Nav";
import { NumResult } from "./Nav";
import MainBar from "./MainBar";
import Box from "./Box";
import MovieList from "./Movielist";
import MovieDetails from "./MovieDetails";
import WatchedMovieSummary from "./WatchedMovieSummary";
import { MovieWatchedList } from "./watchedMovie";
import { Loader } from "./MovieDetails";
import { ErrorMessage } from "./MovieDetails";
import { useMovies } from "./useMovies";
import { useLocalStorageState } from "./useLocalStorageState";
import { useDebounce } from "./useDebounce";
import TrendingMovies from "./TrendingMovies";
import WatchedMovieFilter from "./WatchedMovieFilter";

export const KEY = "674f4322";

export default function App() {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [sortBy, setSortBy] = useState("dateAdded");
  const [filterRating, setFilterRating] = useState(0);
  const [showTrending, setShowTrending] = useState(false);

  // Debounce search query for better performance
  const debouncedQuery = useDebounce(query, 500);

  const { movies, isLoading, error } = useMovies(debouncedQuery);
  const [watched, setWatched] = useLocalStorageState([], "watched");

  function handleSelectedMovie(id) {
    setSelectedId((selectedId) => (id === selectedId ? null : id));
    setShowTrending(false);
  }

  function handleCloseMovie() {
    setSelectedId(null);
  }

  function handleAddWatched(movie) {
    const movieWithDate = { ...movie, dateAdded: new Date().toISOString() };
    setWatched((watched) => [...watched, movieWithDate]);
  }

  function handleDelete(id) {
    setWatched((watched) => watched.filter((movie) => movie.imdbID !== id));
  }

  function handleShowTrending() {
    setShowTrending(true);
    setSelectedId(null);
  }

  // Filter and sort watched movies
  const filteredWatched = watched
    .filter((movie) => movie.userRating >= filterRating)
    .sort((a, b) => {
      switch (sortBy) {
        case "dateAdded":
          return new Date(b.dateAdded) - new Date(a.dateAdded);
        case "title":
          return a.Title.localeCompare(b.Title);
        case "rating":
          return b.userRating - a.userRating;
        case "imdbRating":
          return b.imdbRating - a.imdbRating;
        case "runtime":
          return b.runtime - a.runtime;
        default:
          return 0;
      }
    });

  // Export watched list
  function handleExportWatchlist() {
    const dataStr = JSON.stringify(watched, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `my-watchlist-${new Date().toISOString().split("T")[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      <NavBar setQuery={setQuery} query={query} onShowTrending={handleShowTrending}>
        <NumResult movies={movies} />
      </NavBar>
      <MainBar>
        <Box>
          {showTrending ? (
            <TrendingMovies onSelectMovie={handleSelectedMovie} />
          ) : (
            <>
              {!isLoading && !error && (
                <MovieList movies={movies} selectedMovie={handleSelectedMovie} />
              )}
              {isLoading && <Loader />}
              {error && <ErrorMessage message={error} />}
            </>
          )}
        </Box>
        <Box>
          {selectedId ? (
            <MovieDetails
              selectedId={selectedId}
              onCloseMovie={handleCloseMovie}
              onAddWatched={handleAddWatched}
              watched={watched}
            />
          ) : (
            <>
              <WatchedMovieFilter
                sortBy={sortBy}
                setSortBy={setSortBy}
                filterRating={filterRating}
                setFilterRating={setFilterRating}
                onExport={handleExportWatchlist}
                watchedCount={watched.length}
              />
              <WatchedMovieSummary watched={filteredWatched} />
              <MovieWatchedList watched={filteredWatched} onDelete={handleDelete} />
            </>
          )}
        </Box>
      </MainBar>
    </>
  );
}
