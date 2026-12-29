
function MovieCard({
    title,
    genre,
    year,
    rating,
    movie,
    addToWatchlist,
    watchlist
}) {

    const alreadyAdded = watchlist.some(
        (item) => item.id === movie.id
    );

    return (
        <div className="movie-card">
            <div className="movie-card-content">
                <span className="movie-genre">{genre}</span>

                <h3>{title}</h3>

                <p>Release Year: {year}</p>
                <p>Rating: {rating}</p>

                <button
                    className="add-button"
                    onClick={() => addToWatchlist(movie)}
                    disabled={alreadyAdded}
                >
                    {alreadyAdded ? 'Added' : 'Add to Watchlist'}
                </button>
            </div>
        </div>
    );
}

export default MovieCard;
