function Movies({ movie, selectedMovie }) {
  return (
    <div
      onClick={() => selectedMovie(movie.imdbID)}
      className="flex gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 cursor-pointer transition-all duration-300 hover:scale-[1.02] group"
    >
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/100x150?text=No+Poster"}
        alt={`${movie.Title} poster`}
        loading="lazy"
        className="w-20 h-28 object-cover rounded-lg shadow-lg group-hover:shadow-purple-500/50 transition-shadow"
      />
      <div className="flex-1 flex flex-col justify-center">
        <h3 className="font-bold text-lg mb-1 line-clamp-2 group-hover:text-purple-400 transition-colors">
          {movie.Title}
        </h3>
        <p className="text-gray-400 flex items-center gap-2">
          <span>📅</span>
          <span>{movie.Year}</span>
        </p>
      </div>
    </div>
  );
}

export default Movies;
