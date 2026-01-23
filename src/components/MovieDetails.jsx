import { useEffect, useState } from "react";
import StarRating from "./starRating";
import { KEY } from "./App";
import { useKey } from "./useKey";

export function Loader() {
  return (
    <div className="flex flex-col items-center justify-center py-16 animate-pulse">
      <div className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mb-4"></div>
      <p className="text-gray-400">Loading...</p>
    </div>
  );
}

export function ErrorMessage({ message }) {
  return (
    <div className="p-6 rounded-xl bg-red-500/10 border border-red-500/30 text-center animate-scale-in">
      <span className="text-4xl mb-2 block">⛔</span>
      <p className="text-red-400 font-medium">{message}</p>
    </div>
  );
}

function MovieDetails({ selectedId, onCloseMovie, onAddWatched, watched }) {
  const [movie, setMovie] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [userRating, setUserRating] = useState("");
  const [trailerKey, setTrailerKey] = useState("");
  const [showTrailer, setShowTrailer] = useState(false);

  const isWatched = watched.map((movie) => movie.imdbID).includes(selectedId);
  const watchedUserRating = watched.find(
    (movie) => movie.imdbID === selectedId
  )?.userRating;

  const {
    Title: title,
    Year: year,
    Poster: poster,
    Runtime: runtime,
    imdbRating,
    Plot: plot,
    Released: released,
    Actors: actors,
    Director: director,
    Genre: genre,
  } = movie;

  useKey("Escape", onCloseMovie);

  useEffect(
    function () {
      async function getMovieDetails() {
        setIsLoading(true);
        try {
          const res = await fetch(
            `https://www.omdbapi.com/?apikey=${KEY}&i=${selectedId}`
          );
          const data = await res.json();
          setMovie(data);
        } catch (error) {
          console.error("Failed to fetch movie details", error);
        } finally {
          setIsLoading(false);
        }
      }
      getMovieDetails();
    },
    [selectedId]
  );

  useEffect(
    function () {
      async function fetchTrailer() {
        if (!title) return;
        try {
          const YOUTUBE_API_KEY = "AIzaSyBFN_kKWLRxJ8VJiTFC5KqQYvNzJxL7vVw";
          const res = await fetch(
            `https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=1&q=${encodeURIComponent(
              title + " official trailer"
            )}&type=video&key=${YOUTUBE_API_KEY}`
          );
          const data = await res.json();
          if (data.items && data.items.length > 0) {
            setTrailerKey(data.items[0].id.videoId);
          }
        } catch (err) {
          console.error("Failed to fetch trailer", err);
        }
      }
      fetchTrailer();
    },
    [title]
  );

  useEffect(
    function () {
      if (!title) return;
      document.title = `Movie | ${title}`;
      return function () {
        document.title = "CineTrack";
      };
    },
    [title]
  );

  function handleAdd() {
    const newWatchedMovie = {
      imdbID: selectedId,
      title,
      year,
      poster,
      imdbRating: Number(imdbRating),
      runtime: Number(runtime.split(" ").at(0)),
      userRating,
    };
    onAddWatched(newWatchedMovie);
    onCloseMovie();
  }

  if (isLoading) return <Loader />;

  return (
    <div className="space-y-6 animate-fade-in max-h-[600px] overflow-y-auto">
      {/* Movie Header */}
      <div className="relative rounded-xl overflow-hidden">
        <div className="flex flex-col sm:flex-row gap-4 p-6 bg-gradient-to-r from-purple-900/50 to-pink-900/50">
          <button
            onClick={onCloseMovie}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center hover:bg-black/70 transition-all z-10"
          >
            ←
          </button>
          <img
            src={poster !== "N/A" ? poster : "https://via.placeholder.com/300x450?text=No+Poster"}
            alt={`${title} poster`}
            loading="lazy"
            className="w-full sm:w-48 rounded-lg shadow-2xl"
          />
          <div className="flex-1 space-y-3">
            <h2 className="text-3xl font-bold">{title}</h2>
            <div className="flex flex-wrap gap-3 text-sm">
              <span className="px-3 py-1 bg-white/10 rounded-full">📅 {released}</span>
              <span className="px-3 py-1 bg-white/10 rounded-full">⏱️ {runtime}</span>
            </div>
            <p className="text-purple-300">{genre}</p>
            <div className="flex items-center gap-2">
              <span className="text-2xl">⭐</span>
              <span className="text-xl font-bold">{imdbRating}</span>
              <span className="text-gray-400">IMDb</span>
            </div>
          </div>
        </div>
      </div>

      {/* Trailer Section */}
      {trailerKey && (
        <div className="space-y-3">
          <button
            onClick={() => setShowTrailer(!showTrailer)}
            className="w-full btn-primary flex items-center justify-center gap-2"
          >
            <span>{showTrailer ? "⏸️" : "▶️"}</span>
            <span>{showTrailer ? "Hide Trailer" : "Watch Trailer"}</span>
          </button>
          {showTrailer && (
            <div className="rounded-xl overflow-hidden shadow-2xl animate-scale-in">
              <iframe
                width="100%"
                height="315"
                src={`https://www.youtube.com/embed/${trailerKey}`}
                title="Movie Trailer"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
                className="w-full"
              ></iframe>
            </div>
          )}
        </div>
      )}

      {/* Rating Section */}
      <div className="p-6 rounded-xl bg-white/5 border border-white/10 space-y-4">
        {!isWatched ? (
          <>
            <p className="text-center text-gray-400 mb-2">Rate this movie</p>
            <StarRating maxRating={10} size={32} onSetRating={setUserRating} />
            {userRating > 0 && (
              <button onClick={handleAdd} className="w-full btn-primary">
                + Add to Watchlist
              </button>
            )}
          </>
        ) : (
          <p className="text-center py-4">
            <span className="text-purple-400 font-bold text-lg">
              You rated this movie {watchedUserRating} ⭐
            </span>
          </p>
        )}
      </div>

      {/* Movie Info */}
      <div className="space-y-4">
        <div className="p-4 rounded-xl bg-white/5">
          <p className="text-gray-300 italic">{plot}</p>
        </div>
        <div className="p-4 rounded-xl bg-white/5">
          <p className="text-sm text-gray-400 mb-1">Starring</p>
          <p className="font-medium">{actors}</p>
        </div>
        <div className="p-4 rounded-xl bg-white/5">
          <p className="text-sm text-gray-400 mb-1">Directed by</p>
          <p className="font-medium">{director}</p>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
