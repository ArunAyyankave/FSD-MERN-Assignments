
function Watchlist({ watchlist, removeFromWatchlist }) {

    return (
        <div className="watchlist-content">
            <h2>My Watchlist</h2>

            {watchlist.length === 0 ? (
                <p className="empty-message">
                    Your watchlist is empty. Add some movies!
                </p>
            ) : (
                <div className="watchlist-grid">
                    {watchlist.map((movie) => (
                        <div className="watchlist-card" key={movie.id}>
                            <h3>{movie.title}</h3>

                            <p>{movie.genre} | {movie.year}</p>
                            <p>{movie.rating}</p>

                            <button
                                className="remove-button"
                                onClick={() => removeFromWatchlist(movie.id)}
                            >
                                Remove
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Watchlist;
