import { useState, useEffect } from 'react'
import axios from 'axios'
import MovieCard from './components/MovieCard.jsx'
import Watchlist from './components/Watchlist.jsx'
import './css/App.css'

const genres = ['All', 'Action', 'Comedy', 'Drama', 'Thriller', 'Sci-Fi', 'Romance']

function App() {
  const [movies, setMovies] = useState([])
  const [watchlist, setWatchlist] = useState([])
  const [genre, setGenre] = useState('All')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchMovies() {
      try {
        const res = await axios.get('/movies.json')
        setMovies(res.data)
      } catch (err) {
        setError('Could not load movies.')
      } finally {
        setLoading(false)
      }
    }

    fetchMovies()
  }, [])

  const addMovie = (movie) => {
    const exists = watchlist.some((item) => item.id === movie.id)
    if (!exists) {
      setWatchlist([...watchlist, movie])
    }
  }

  const removeMovie = (id) => {
    setWatchlist(watchlist.filter((movie) => movie.id !== id))
  }

  const filteredMovies = movies.filter(
    (movie) => genre === 'All' || movie.genre === genre
  )

  return (
    <div className="app">
      <header>
        <h1>Movie Watchlist</h1>
        <p>Pick what to watch next.</p>
      </header>

      <div className="filters">
        {genres.map((g) => (
          <button
            key={g}
            className={genre === g ? 'filter active' : 'filter'}
            onClick={() => setGenre(g)}
          >
            {g}
          </button>
        ))}
      </div>

      <div className="layout">
        <main>
          {loading && <p className="message">Loading...</p>}
          {error && <p className="message error">{error}</p>}

          {!loading && !error && (
            filteredMovies.length === 0 ? (
              <p className="message">No movies found</p>
            ) : (
              <div className="movie-grid">
                {filteredMovies.map((movie) => (
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                    added={watchlist.some((item) => item.id === movie.id)}
                    onAdd={() => addMovie(movie)}
                  />
                ))}
              </div>
            )
          )}
        </main>

        <Watchlist movies={watchlist} onRemove={removeMovie} />
      </div>
    </div>
  )
}

export default App
