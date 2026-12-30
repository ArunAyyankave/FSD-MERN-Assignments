import { useEffect, useState } from "react";
import axios from "axios";

import MovieCard from "./components/MovieCard";
import Watchlist from "./components/Watchlist";
import GenreFilter from "./components/GenreFilter";
import Loader from "./components/Loader";

import "./App.css";

const App = () => {

    const [movies, setMovies] = useState([]);
    const [watchlist, setWatchlist] = useState([]);
    const [selectedGenre, setSelectedGenre] = useState("All");
    const [loading, setLoading] = useState(true);

    // Fetch movie data
    useEffect(() => {

        const fetchMovies = async () => {
            try {
                const response = await axios.get("/movies.json");
                setMovies(response.data);
            } catch (error) {
                console.log(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchMovies();

    }, []);

    // Add movie to watchlist
    const addToWatchlist = (movie) => {
        setWatchlist([...watchlist, movie]);
    };

    // Remove movie from watchlist
    const removeFromWatchlist = (id) => {
        const updatedWatchlist = watchlist.filter((movie) => movie.id !== id);
        setWatchlist(updatedWatchlist);
    };

    // Filter movies based on genre
    const filteredMovies = selectedGenre === "All"
        ? movies
        : movies.filter((movie) => movie.genre === selectedGenre);

    return (
        <div className="app">

            <h1>Movie Watchlist</h1>

            <GenreFilter
                selectedGenre={selectedGenre}
                setSelectedGenre={setSelectedGenre}
            />

            <h2>Available Movies</h2>

            {loading ? (
                <Loader />
            ) : filteredMovies.length === 0 ? (
                <p>No movies found</p>
            ) : (
                <div className="movie-list">
                    {filteredMovies.map((movie) => (
                        <MovieCard
                            key={movie.id}
                            movie={movie}
                            addToWatchlist={addToWatchlist}
                            watchlist={watchlist}
                        />
                    ))}
                </div>
            )}

            <Watchlist
                watchlist={watchlist}
                removeFromWatchlist={removeFromWatchlist}
            />

        </div>
    );
};

export default App;