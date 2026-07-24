// All calls here run in the BROWSER (this file is only ever imported
// from "use client" components). That's why the API key must be
// exposed with the NEXT_PUBLIC_ prefix -- Next.js only ships env vars
// with that prefix to client-side code.

const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;

async function tmdbFetch(path) {
  const url = `${BASE_URL}${path}${path.includes("?") ? "&" : "?"}api_key=${API_KEY}`;
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error(
      res.status === 401
        ? "Invalid or missing TMDB API key."
        : `TMDB request failed (${res.status})`
    );
  }

  return res.json();
}

export function getPopularMovies(page = 1) {
  return tmdbFetch(`/movie/popular?page=${page}`);
}

export function searchMovies(query, page = 1) {
  return tmdbFetch(`/search/movie?query=${encodeURIComponent(query)}&page=${page}`);
}

export function getMovieDetails(id) {
  return tmdbFetch(`/movie/${id}`);
}

export function posterUrl(path, size = "w500") {
  return path ? `https://image.tmdb.org/t/p/${size}${path}` : null;
}
