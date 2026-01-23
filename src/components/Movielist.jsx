import Movies from "./Movies";

function MovieList({ movies, selectedMovie }) {
  return (
    <div className="grid grid-cols-1 gap-4 max-h-[600px] overflow-y-auto">
      {movies.map((movie) => (
        <Movies movie={movie} key={movie.imdbID} selectedMovie={selectedMovie} />
      ))}
    </div>
  );
}

export default MovieList;
