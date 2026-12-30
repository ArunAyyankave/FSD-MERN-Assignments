import { useEffect, useState } from 'react';
import axios from 'axios';
import GenreFilter from './components/GenreFilter.jsx';
import MovieCard from './components/MovieCard.jsx';
import Spinner from './components/Spinner.jsx';
import Watchlist from './components/Watchlist.jsx';

// movies.json has no Horror movies, so that button shows the empty message.
const GENRES = ['All', 'Action', 'Comedy', 'Drama', 'Sci-Fi', 'Horror'];

function App() {
  const [movies, setMovies] = useState([]);
  const [watchlist, setWatchlist] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // The empty dependency array runs this once, when the app first loads.
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await axios.get('/movies.json');
        setMovies(response.data);
      } catch {
        setError('Could not load movies. Please refresh the page.');
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  const isInWatchlist = (id) => watchlist.some((movie) => movie.id === id);

  // Spread and filter both return new arrays, so state is never mutated.
  const addToWatchlist = (movie) => {
    if (isInWatchlist(movie.id)) return;
    setWatchlist((current) => [...current, movie]);
  };

  const removeFromWatchlist = (id) => {
    setWatchlist((current) => current.filter((movie) => movie.id !== id));
  };

  // Worked out from existing state on each render, so it needs no state of its own.
  const filteredMovies =
    selectedGenre === 'All'
      ? movies
      : movies.filter((movie) => movie.genre === selectedGenre);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Movie Watchlist</h1>
        <p>Browse movies and save the ones you want to watch.</p>
      </header>

      <div className="layout">
        <main>
          <GenreFilter
            genres={GENRES}
            selectedGenre={selectedGenre}
            onSelect={setSelectedGenre}
          />

          {loading && <Spinner />}

          {error && (
            <p className="message error" role="alert">
              {error}
            </p>
          )}

          {!loading && !error && filteredMovies.length === 0 && (
            <p className="message">No movies found</p>
          )}

          {!loading && !error && filteredMovies.length > 0 && (
            <div className="movie-grid">
              {filteredMovies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  title={movie.title}
                  genre={movie.genre}
                  year={movie.year}
                  rating={movie.rating}
                  isAdded={isInWatchlist(movie.id)}
                  onAdd={() => addToWatchlist(movie)}
                />
              ))}
            </div>
          )}
        </main>

        <Watchlist movies={watchlist} onRemove={removeFromWatchlist} />
      </div>
    </div>
  );
}

export default App;
