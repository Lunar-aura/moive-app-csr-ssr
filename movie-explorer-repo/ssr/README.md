# Movie Explorer — SSR (Server-Side Rendering)

A Next.js 14 (App Router) movie browser that fetches everything **on the
server**, inside `async` Server Components. No `useEffect`, no client-side
fetch — the HTML that reaches the browser already contains the movie data.

## Features
- Home page listing popular movies (TMDB `/movie/popular`)
- Search by title (TMDB `/search/movie`) via a GET form + `searchParams` — no client JS required
- Movie details page (poster, title, overview, release date, rating, runtime, genres)
- Loading state via Next.js's `loading.js` (Suspense, shown while the server awaits data)
- Error state via inline handling in each Server Component
- Responsive grid (2 cols on mobile → 5 cols on desktop)

## How rendering works here
- `app/page.js` and `app/movie/[id]/page.js` are `async function` Server
  Components — there is no `"use client"` directive on them.
- Data is fetched with a plain `await fetch(...)` directly inside the
  component, using `cache: "no-store"` so every request re-fetches from
  TMDB (true per-request SSR, not a static/ISR build).
- Search works by submitting a normal GET form to `/?q=...`. That's a
  full navigation, so the Server Component re-runs on the server with the
  new `searchParams` — no client state management needed.
- View-source (not just DevTools "Elements") on this app's pages and the
  movie titles/posters are already in the raw HTML the server sent.

## Setup
```bash
npm install
cp .env.local.example .env.local   # add your TMDB API key
npm run dev
```
Get a free API key at https://www.themoviedb.org/settings/api (the "API Key
(v3 auth)" value).

Open http://localhost:3000

## Project structure
```
app/
  layout.js                root layout + header
  page.js                  home page (async Server Component, direct fetch)
  loading.js                Suspense fallback while page.js awaits data
  movie/[id]/page.js       details page (async Server Component, direct fetch)
  movie/[id]/loading.js    Suspense fallback for details page
components/
  MovieCard.js, SearchBar.js (plain GET form), Loading.js, ErrorMessage.js
lib/
  tmdb.js                  server-only fetch helpers (uses TMDB_API_KEY, no NEXT_PUBLIC_ prefix)
```
