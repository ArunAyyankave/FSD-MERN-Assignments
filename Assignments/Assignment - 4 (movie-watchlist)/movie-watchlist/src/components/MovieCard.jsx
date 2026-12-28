import '../css/MovieCard.css'

function MovieCard({ movie, added, onAdd }) {
  return (
    <div className="movie-card">
      <img src={movie.image} alt={movie.title} className="movie-poster" />
      <h3>{movie.title}</h3>
      <p className="details">{movie.genre} - {movie.year}</p>
      <p className="rating">★ {movie.rating}</p>
      <button className="add-btn" onClick={onAdd} disabled={added}>
        {added ? 'Added' : 'Add to Watchlist'}
      </button>
    </div>
  )
}

export default MovieCard
