function GenreFilter({ genres, selectedGenre, onSelect }) {
  return (
    <div className="genre-filter" role="group" aria-label="Filter by genre">
      {genres.map((genre) => (
        <button
          key={genre}
          className={genre === selectedGenre ? 'active' : ''}
          aria-pressed={genre === selectedGenre}
          onClick={() => onSelect(genre)}
        >
          {genre}
        </button>
      ))}
    </div>
  );
}

export default GenreFilter;
