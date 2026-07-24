# Movie Explorer — CSR (Client-Side Rendering)

A Next.js 14 (App Router) movie browser that fetches everything **in the browser**
using `useEffect` + `useState`. The server sends an (almost) empty shell; the
data shows up after JavaScript runs.

## Features
- Home page listing popular movies (TMDB `/movie/popular`)
- Search by title (TMDB `/search/movie`)
- Movie details page (poster, title, overview, release date, rating, runtime, genres)
- Loading spinner + error state with retry
- Responsive grid (2 cols on mobile → 5 cols on desktop)

## How rendering works here
- Every page in `app/` starts with `"use client"`.
- Data fetching lives inside `useEffect(() => { ... }, [deps])`.
- On first render, state is empty/`loading = true`, so the user briefly sees
  a spinner. Open DevTools → Network and you'll see the initial HTML document
  has no movie data in it — it's fetched afterwards via `fetch()` calls made
  by the browser.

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
  layout.js            root layout + header
  page.js              home page (client component, useEffect fetch)
  movie/[id]/page.js   details page (client component, useEffect fetch)
components/
  MovieCard.js, SearchBar.js, Loading.js, ErrorMessage.js
lib/
  tmdb.js              browser-side fetch helpers (uses NEXT_PUBLIC_ key)
```
