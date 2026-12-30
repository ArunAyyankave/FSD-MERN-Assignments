function MovieCard({ title, genre, year, rating, isAdded, onAdd }) {
  return (
    <article className="movie-card">
      <div className="movie-card-top">
        <span className="genre-tag">{genre}</span>
        <span className="rating">★ {rating.toFixed(1)}</span>
      </div>
      <h2>{title}</h2>
      <p className="year">{year}</p>
      <button className="add-button" onClick={onAdd} disabled={isAdded}>
        {isAdded ? 'Added' : 'Add to Watchlist'}
      </button>
    </article>
  );
}

export default MovieCard;
