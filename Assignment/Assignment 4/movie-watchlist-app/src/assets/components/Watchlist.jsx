import React from 'react'

function Watchlist({ watchlist, onRemove }) {
  return (
    <aside className="watchlist-box" aria-labelledby="watchlist-title">
      <div className="watchlist-heading">
        <h2 id="watchlist-title">My Watchlist</h2>
        <span className="watchlist-count">{watchlist.length}</span>
      </div>

      {watchlist.length === 0 ? (
        <p className="empty-watchlist">No movies added yet.</p>
      ) : (
        <ul className="watchlist-items">
          {watchlist.map((movie) => (
            <li key={movie.id} className="watchlist-item">
              <div>
                <strong>{movie.title}</strong>
                <div className="small-info">
                  {movie.genre} | {movie.year} | Rating: {movie.rating} / 10
                </div>
              </div>
              <button
                className="btn-remove"
                aria-label={`Remove ${movie.title} from watchlist`}
                onClick={() => onRemove(movie.id)}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </aside>
  )
}

export default Watchlist