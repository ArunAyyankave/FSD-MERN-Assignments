import React, { useState, useEffect } from 'react'
import axios from 'axios'
import MovieCard from './Moviecard'
import Watchlist from './Watchlist'
import './App.css'

function App() {
  const [movies, setMovies] = useState([])
  const [watchlist, setWatchlist] = useState([])
  const [selectedGenre, setSelectedGenre] = useState('All')
  const [loading, setLoading] = useState(true)

  const genres = ['All', ...new Set(movies.map((movie) => movie.genre))]

  useEffect(() => {
    axios
      .get('/movies.json')
      .then((res) => {
        setMovies(res.data)
        setLoading(false)
      })
      .catch((err) => {
        console.log('Error fetching movies:', err)
        setLoading(false)
      })
  }, [])

  function addToWatchlist(movie) {
    const exists = watchlist.some((item) => item.id === movie.id)
    if (!exists) {
      setWatchlist([...watchlist, movie])
    }
  }

  function removeFromWatchlist(id) {
    const updatedList = watchlist.filter((movie) => movie.id !== id)
    setWatchlist(updatedList)
  }

  const filteredMovies =
    selectedGenre === 'All'
      ? movies
      : movies.filter((movie) => movie.genre === selectedGenre)

  return (
    <div className="container">
      <header className="page-header">
        <h1>MovieFlix</h1>
        <p>Browse movies, filter by genre, and add your favorites to your watchlist.</p>
        <p className="movie-total">{movies.length} movies available</p>
      </header>

      <main>
        <div className="section-heading">
          <h2>Movies</h2>
          <div className="filter-bar">
            <label htmlFor="genre-filter">Filter by genre:</label>
            <select
              id="genre-filter"
              className="genre-select"
              value={selectedGenre}
              onChange={(event) => setSelectedGenre(event.target.value)}
            >
              {genres.map((genre) => (
                <option key={genre} value={genre}>
                  {genre}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="content">
          <section className="movies-area" aria-label="Movies">
            {loading ? (
              <div className="loader-box">
                <div className="spinner"></div>
                <p>Loading movies...</p>
              </div>
            ) : filteredMovies.length === 0 ? (
              <p className="no-movies">No movies found.</p>
            ) : (
              <div className="movie-list">
                {filteredMovies.map((movie) => {
                  const alreadyAdded = watchlist.some((item) => item.id === movie.id)
                  return (
                    <MovieCard
                      key={movie.id}
                      title={movie.title}
                      genre={movie.genre}
                      year={movie.year}
                      rating={movie.rating}
                      isAdded={alreadyAdded}
                      onAdd={() => addToWatchlist(movie)}
                    />
                  )
                })}
              </div>
            )}
          </section>

          <Watchlist watchlist={watchlist} onRemove={removeFromWatchlist} />
        </div>
      </main>
    </div>
  )
}

export default App