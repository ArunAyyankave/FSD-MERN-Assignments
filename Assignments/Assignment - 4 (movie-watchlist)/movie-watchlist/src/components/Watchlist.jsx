import '../css/Watchlist.css'

function Watchlist({ movies, onRemove }) {
  return (
    <div className="watchlist">
      <h2>My Watchlist ({movies.length})</h2>

      {movies.length === 0 ? (
        <p className="empty">Your watchlist is empty.</p>
      ) : (
        <ul>
          {movies.map((movie) => (
            <li key={movie.id}>
              <div>
                <strong>{movie.title}</strong>
                <span>{movie.genre} - {movie.year} - ★ {movie.rating}</span>
              </div>
              <button onClick={() => onRemove(movie.id)}>Remove</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Watchlist
