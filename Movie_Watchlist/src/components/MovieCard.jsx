
import "./MovieCard.css";

function MovieCard({
  title,
  genre,
  year,
  rating,
  posterUrl,
  onAdd,
  isAdded
}) {
  return (
    <div className="movie-card">

      <div className="poster-container">
        <img
          src={posterUrl}
          alt={title}
          className="movie-poster"
        />
      </div>

      <div className="movie-info">

        <h3>{title}</h3>

        <span className="movie-genre">{genre}</span>

        <p>Release Year: {year}</p>

        <p className="movie-rating">
          ⭐ {rating}/10
        </p>

        <button
          onClick={onAdd}
          disabled={isAdded}
          className={isAdded ? "added-btn" : "add-btn"}
        >
          {isAdded ? "✓ Added" : "＋ Add to Watchlist"}
        </button>

      </div>
    </div>
  );
}

export default MovieCard;
