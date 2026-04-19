const MoviePoster = ({ posterUrl, title }) => {
  if (posterUrl) {
    return <img className="movie-poster" src={posterUrl} alt={title} loading="lazy" />;
  }

  return (
    <div className="movie-poster movie-poster--placeholder" aria-label="Poster unavailable">
      No poster
    </div>
  );
};

const MovieCard = ({ movie }) => {
  const rating = typeof movie.averageRating === "number" ? movie.averageRating.toFixed(1) : "—";

  return (
    <article className="movie-card">
      <div className="movie-card__media">
        <MoviePoster posterUrl={movie.posterUrl} title={movie.title} />
      </div>
      <div className="movie-card__body">
        <h3 className="movie-title" title={movie.title}>
          {movie.title}
        </h3>
        <div className="movie-meta">
          <span className="movie-year">{movie.releaseYear ?? "—"}</span>
          <span className="movie-sep">•</span>
          <span className="movie-rating">Rating {rating}</span>
        </div>
        {Array.isArray(movie.genres) && movie.genres.length > 0 ? (
          <p className="movie-genres">{movie.genres.join(", ")}</p>
        ) : null}
      </div>
    </article>
  );
};

export default MovieCard;

