import { useState } from "react";
import NavBar from "./Nav";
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
import EmptyState from "./EmptyState";

export const KEY = "674f4322";

export default function App() {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [sortBy, setSortBy] = useState("dateAdded");
  const [filterRating, setFilterRating] = useState(0);
  const [showTrending, setShowTrending] = useState(true);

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
    setQuery("");
  }

  function handleSearch(searchQuery) {
    setQuery(searchQuery);
    if (searchQuery.length >= 3) {
      setShowTrending(false);
    }
  }

  const filteredWatched = watched
    .filter((movie) => movie.userRating >= filterRating)
    .sort((a, b) => {
      switch (sortBy) {
        case "dateAdded":
          return new Date(b.dateAdded) - new Date(a.dateAdded);
        case "title":
          return a.title.localeCompare(b.title);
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
    <div className="min-h-screen p-4 md:p-8">
      <NavBar 
        setQuery={handleSearch}
        query={query} 
        onShowTrending={handleShowTrending}
        movieCount={movies?.length || 0}
      />
      
      <MainBar>
        <Box title={showTrending ? "🔥 Trending" : "🎬 Search Results"}>
          {showTrending && !query ? (
            <TrendingMovies onSelectMovie={handleSelectedMovie} />
          ) : (
            <>
              {isLoading && <Loader />}
              {error && <ErrorMessage message={error} />}
              {!isLoading && !error && movies?.length > 0 && (
                <MovieList movies={movies} selectedMovie={handleSelectedMovie} />
              )}
              {!isLoading && !error && query.length >= 3 && movies?.length === 0 && (
                <EmptyState 
                  icon="🔍"
                  title="No movies found"
                  message={`No results for "${query}"`}
                />
              )}
              {!isLoading && !error && query.length > 0 && query.length < 3 && (
                <EmptyState 
                  icon="⌨️"
                  title="Keep typing..."
                  message="Enter at least 3 characters to search"
                />
              )}
            </>
          )}
        </Box>
        
        <Box title={selectedId ? "📽️ Movie Details" : "⭐ My Watchlist"}>
          {selectedId ? (
            <MovieDetails
              selectedId={selectedId}
              onCloseMovie={handleCloseMovie}
              onAddWatched={handleAddWatched}
              watched={watched}
            />
          ) : (
            <>
              {watched.length > 0 ? (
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
              ) : (
                <EmptyState 
                  icon="🎬"
                  title="Your watchlist is empty"
                  message="Start by searching for movies and adding them to your list!"
                />
              )}
            </>
          )}
        </Box>
      </MainBar>
    </div>
  );
}
