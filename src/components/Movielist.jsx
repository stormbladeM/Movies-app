import Movies from "./Movies";
export default function MovieList({ movies, selectedMovie }) {
  return (
    <ul className="list list-movies">
      {movies?.map((movie) => (
        <Movies
          movie={movie}
          key={movie.imdbID}
          selectedMovie={selectedMovie}
        />
      ))}
    </ul>
  );
}
