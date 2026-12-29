
import axios from 'axios';
import { useEffect, useState } from 'react';
import MovieCard from './components/MovieCard';
import Watchlist from './components/Watchlist';
import { ClipLoader } from 'react-spinners';
import './App.css';

function App() {
    const [movies, setMovies] = useState([]);
    const [watchlist, setWatchlist] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedGenre, setSelectedGenre] = useState('All');
    const filteredMovies =
    selectedGenre === 'All'
        ? movies
        : movies.filter((movie) => movie.genre === selectedGenre);

    // Add movie to watchlist
    function addToWatchlist(movie) {
        setWatchlist((prevWatchlist) => {

            const alreadyAdded = prevWatchlist.some(
                (item) => item.id === movie.id
            );

            if (alreadyAdded) {
                return prevWatchlist;
            }

            return [...prevWatchlist, movie];
        });
    }

    // Remove movie from watchlist
    function removeFromWatchlist(id) {
        setWatchlist((prevWatchlist) =>
            prevWatchlist.filter((movie) => movie.id !== id)
        );
    }
    function filterMovies(genre) {
        setSelectedGenre(genre);
    }

    // Fetch movies using Axios
    
    useEffect(() => {
        async function fetchMovies() {
            try {
                const response = await axios.get('./movies.json');
                setMovies(response.data);
            } catch (error) {
                console.log('Error fetching movies:', error);
            } finally {
                setLoading(false);
            }
        }

        fetchMovies();
    }, []);


   
    return (
        <div className="app-container">

            <header className="app-header">
                <h1>Movie Watchlist</h1>
                <p>Discover movies. Build your collection.</p>
            </header>

            <section className="movies-section">

                <h2>
                    {selectedGenre === 'All'
                        ? 'All Movies'
                        : `${selectedGenre} Movies`}
                </h2>

                <div className="genre-filters">
                    <button onClick={() => filterMovies('All')}>All</button>
                    <button onClick={() => filterMovies('Action')}>Action</button>
                    <button onClick={() => filterMovies('Comedy')}>Comedy</button>
                    <button onClick={() => filterMovies('Drama')}>Drama</button>
                    <button onClick={() => filterMovies('Horror')}>Horror</button>
                </div>

                {loading ? (
                    <div className="loading-container">
                        <ClipLoader
                            color="#8055e8"
                            size={50}
                            loading={loading}
                        />
                        <p>Loading movies...</p>
                    </div>
                ) : (
                    <div className="movies-grid">
                        {filteredMovies.length === 0 ? (
                            <p className="empty-message">No movies found</p>
                        ) : (
                            filteredMovies.map((movie) => (
                                <MovieCard
                                    key={movie.id}
                                    title={movie.title}
                                    genre={movie.genre}
                                    year={movie.year}
                                    rating={movie.rating}
                                    movie={movie}
                                    addToWatchlist={addToWatchlist}
                                    watchlist={watchlist}
                                />
                            ))
                        )}
                    </div>
                )}
            </section>

            <section className="watchlist-section">
                <Watchlist
                    watchlist={watchlist}
                    removeFromWatchlist={removeFromWatchlist}
                />
            </section>

        </div>
    );

}

export default App;
