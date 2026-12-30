import React from 'react'

function MovieCard({ title, genre, year, rating, isAdded, onAdd }) {
  return (
    <article className="movie-card">
      <h3>{title}</h3>
      <p><strong>Genre:</strong> {genre}</p>
      <p><strong>Year:</strong> {year}</p>
      <p><strong>Rating:</strong> {rating} / 10</p>
      <button
        className={isAdded ? 'btn-added' : 'btn-add'}
        onClick={onAdd}
        disabled={isAdded}
      >
        {isAdded ? 'Added to Watchlist' : 'Add to Watchlist'}
      </button>
    </article>
  )
}

export default MovieCard