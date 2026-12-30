# React Movie Watchlist

A movie watchlist app built with React components and hooks. Browse movies, filter them by genre, and add or remove them from your watchlist.

## Features

- Movie cards showing title, genre, year and rating
- Movies fetched with Axios inside `useEffect`, with a loading spinner
- Add to and remove from the watchlist
- Duplicate prevention: the button changes to a disabled "Added"
- Genre filter: All, Action, Comedy, Drama, Sci-Fi, Horror
- "No movies found" message when a genre has no movies (try Horror)

## Run it locally

Requires Node.js 20 or later.

```bash
npm install
npm run dev
```

Open the address shown in the terminal, usually http://localhost:5173.

The movies load from a local file, so the spinner appears only briefly. To see it clearly, open the browser DevTools, set the Network tab to "Slow 3G" or "3G", and refresh.

## Project structure

```
public/
  movies.json          Movie data fetched by Axios
src/
  main.jsx             Entry point
  App.jsx              State, data fetching and filtering
  index.css            Styles
  components/
    MovieCard.jsx      One movie with its Add button
    Watchlist.jsx      Saved movies with Remove buttons
    GenreFilter.jsx    Genre buttons
    Spinner.jsx        Loading indicator
```

Ratings in `movies.json` are approximate sample data.
