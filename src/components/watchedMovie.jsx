function WatchedMovie({ movie, onDelete }) {
  return (
    <div className="group relative flex gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300">
      <img
        src={movie.poster !== "N/A" ? movie.poster : "https://via.placeholder.com/80x120?text=No+Poster"}
        alt={`${movie.title} poster`}
        className="w-16 h-24 object-cover rounded-lg shadow-lg"
      />
      <div className="flex-1 flex flex-col justify-center min-w-0">
        <h3 className="font-bold mb-2 line-clamp-1 group-hover:text-purple-400 transition-colors">
          {movie.title}
        </h3>
        <div className="flex flex-wrap gap-3 text-sm">
          <span className="flex items-center gap-1">
            <span>⭐</span>
            <span>{movie.imdbRating}</span>
          </span>
          <span className="flex items-center gap-1">
            <span>🌟</span>
            <span>{movie.userRating}</span>
          </span>
          <span className="flex items-center gap-1">
            <span>⏱️</span>
            <span>{movie.runtime} min</span>
          </span>
        </div>
      </div>
      <button
        onClick={() => onDelete(movie.imdbID)}
        className="w-8 h-8 rounded-full bg-red-500/20 hover:bg-red-500 text-red-400 hover:text-white flex items-center justify-center transition-all duration-300 opacity-0 group-hover:opacity-100"
      >
        ✕
      </button>
    </div>
  );
}

export function MovieWatchedList({ watched, onDelete }) {
  return (
    <div className="grid grid-cols-1 gap-3 max-h-[400px] overflow-y-auto">
      {watched.map((movie) => (
        <WatchedMovie movie={movie} key={movie.imdbID} onDelete={onDelete} />
      ))}
    </div>
  );
}

export default WatchedMovie;
