
import "./Watchlist.css";

function Watchlist({ movies, onRemove }) {
  return (
    <section className="watchlist-section">

      <h2>My Watchlist</h2>

      {movies.length === 0 ? (
        <p className="empty-message">
          Your watchlist is empty. Add some movies!
        </p>
      ) : (

        <div className="watchlist-grid">

          {movies.map((movie) => (
            <div className="watchlist-card" key={movie.id}>

              <img
                src={movie.posterUrl}
                alt={movie.title}
              />

              <div className="watchlist-info">

                <h3>{movie.title}</h3>

                <p>{movie.genre} · {movie.year}</p>

                <p>⭐ {movie.rating}</p>

                <button
                  onClick={() => onRemove(movie.id)}
                  className="remove-btn"
                >
                  Remove
                </button>

              </div>
            </div>
          ))}

        </div>
      )}

    </section>
  );
}

export default Watchlist;
