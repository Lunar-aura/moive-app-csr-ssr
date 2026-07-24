// These functions only ever run on the SERVER: they're called directly
// from async Server Components (app/page.js, app/movie/[id]/page.js),
// never from a "use client" component. That's why the key does NOT
// need the NEXT_PUBLIC_ prefix -- it's never sent to the browser.

const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = process.env.TMDB_API_KEY;

async function tmdbFetch(path) {
  const url = `${BASE_URL}${path}${path.includes("?") ? "&" : "?"}api_key=${API_KEY}`;

  // cache: "no-store" forces Next.js to hit TMDB on every request instead
  // of statically generating the page at build time. This is what makes
  // this a genuine SSR page rather than SSG/ISR.
  const res = await fetch(url, { cache: "no-store" });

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
