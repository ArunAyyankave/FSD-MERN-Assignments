const GenreFilter = ({ selectedGenre, setSelectedGenre }) => {

    const genres = ["All", "Action", "Comedy", "Drama", "Horror", "Animation", "Sci-Fi", "Thriller"];

    return (
        <div className="genre-filter">
            <h2>Filter by Genre</h2>

            {genres.map((genre) => (
                <button
                    key={genre}
                    onClick={() => setSelectedGenre(genre)}
                    className={selectedGenre === genre ? "active" : ""}
                >
                    {genre}
                </button>
            ))}
        </div>
    );
};

export default GenreFilter;