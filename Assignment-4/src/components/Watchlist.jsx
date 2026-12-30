function Watchlist({ movies, onRemove }) {
  return (
    <aside className="watchlist">
      <h2>My Watchlist ({movies.length})</h2>

      {movies.length === 0 ? (
        <p className="watchlist-empty">Your watchlist is empty.</p>
      ) : (
        <ul>
          {movies.map((movie) => (
            <li key={movie.id}>
              <div>
                <strong>{movie.title}</strong>
                <span>
                  {movie.genre}, {movie.year}
                </span>
              </div>
              <button
                className="remove-button"
                onClick={() => onRemove(movie.id)}
                aria-label={`Remove ${movie.title}`}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}

export default Watchlist;
