const Watchlist = ({ watchlist, removeFromWatchlist }) => {

    return (
        <div className="watchlist">
            <h2>My Watchlist</h2>

            {watchlist.length === 0 ? (
                <p>No movies added to watchlist yet.</p>
            ) : (
                watchlist.map((movie) => (
                    <div key={movie.id} className="watchlist-item">
                        <h3>{movie.title}</h3>
                        <p>{movie.year}</p>

                        <button onClick={() => removeFromWatchlist(movie.id)}>
                            Remove
                        </button>
                    </div>
                ))
            )}
        </div>
    );
};

export default Watchlist;