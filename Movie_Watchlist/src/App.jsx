
import { useState, useEffect } from "react";
import axios from "axios";
import MovieCard from "./Components/MovieCard.jsx";
import Watchlist from "./Components/Watchlist.jsx";
import "./App.css";

function App() {

  // 1. State variables

  const [movies, setMovies] = useState([]);
  const [watchlist, setWatchlist] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // 2. Fetch movies using Axios and useEffect

  useEffect(() => {

    const fetchMovies = async () => {
      try {
        const response = await axios.get("/movies.json");

        setMovies(response.data);

      } catch (error) {
        console.error("Error fetching movies:", error);
        setError("Unable to load movies. Please try again.");

      } finally {
        setLoading(false);
      }
    };

    fetchMovies();

  }, []);

  // 3. Add movie to watchlist

  const addToWatchlist = (movie) => {

    const alreadyAdded = watchlist.some(
      (item) => item.id === movie.id
    );

    if (!alreadyAdded) {
      setWatchlist((prevWatchlist) => [
        ...prevWatchlist,
        movie
      ]);
    }
  };

  // 4. Remove movie from watchlist

  const removeFromWatchlist = (movieId) => {

    setWatchlist((prevWatchlist) =>
      prevWatchlist.filter(
        (movie) => movie.id !== movieId
      )
    );
  };

  // 5. Genre filtering

  const filteredMovies =
    selectedGenre === "All"
      ? movies
      : movies.filter(
          (movie) => movie.genre === selectedGenre
        );

  // 6. Genre buttons

  const genres = [
    "All",
    "Action",
    "Comedy",
    "Drama",
    "Sci-Fi"
  ];

  // 7. Check whether movie is already added

  const isMovieAdded = (movieId) => {
    return watchlist.some(
      (movie) => movie.id === movieId
    );
  };

  return (
    <div className="app">

      {/* Header */}

      <header className="app-header">

        <h1>🎬 Movie Watchlist</h1>

        <p>Discover movies. Save your favourites.</p>

      </header>

      <main className="container">

        {/* Movie Collection */}

        <section className="movies-section">

          <div className="section-heading">

            <div>
              <h2>Explore Movies</h2>
              <p>Find your next favourite movie.</p>
            </div>

            <span className="movie-count">
              {movies.length} Movies
            </span>

          </div>

          {/* Genre Filters */}

          <div className="genre-filters">

            {genres.map((genre) => (

              <button
                key={genre}
                className={
                  selectedGenre === genre
                    ? "genre-btn active"
                    : "genre-btn"
                }
                onClick={() => setSelectedGenre(genre)}
              >
                {genre}
              </button>

            ))}

          </div>

          {/* Loading State */}

          {loading ? (

            <div className="loading-container">
              <div className="spinner"></div>
              <p>Loading movies...</p>
            </div>

          ) : error ? (

            <p className="error-message">{error}</p>

          ) : filteredMovies.length === 0 ? (

            <p className="no-movies">
              No movies found.
            </p>

          ) : (

            <div className="movie-grid">

              {filteredMovies.map((movie) => (

                <MovieCard
                  key={movie.id}
                  title={movie.title}
                  genre={movie.genre}
                  year={movie.year}
                  rating={movie.rating}
                  posterUrl={movie.posterUrl}
                  onAdd={() => addToWatchlist(movie)}
                  isAdded={isMovieAdded(movie.id)}
                />

              ))}

            </div>

          )}

        </section>

        {/* Watchlist */}

        <Watchlist
          movies={watchlist}
          onRemove={removeFromWatchlist}
        />

      </main>

      <footer className="app-footer">
        <p>Movie Watchlist App | React Assignment No. 4</p>
      </footer>

    </div>
  );
}

export default App;
