function Movies({ movie, selectedMovie }) {
  return (
    <li key={movie.imdbID} onClick={() => selectedMovie(movie.imdbID)}>
      <img src={movie.Poster} alt={`${movie.Title} poster`} loading="lazy" />
      <h3>{movie.Title}</h3>
      <div>
        <p>
          <span>🗓</span>
          <span>{movie.Year}</span>
        </p>
      </div>
    </li>
  );
}
export default Movies;
