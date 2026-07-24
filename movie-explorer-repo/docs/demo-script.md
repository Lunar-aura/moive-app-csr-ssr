# 5-Minute Demo Script — CSR vs SSR

Use this as talking points while screen-recording. Total ≈5 minutes.

## 0:00–0:30 —Intro
"This is the same Movie Explorer app, built twice with Next.js — once with
Client-Side Rendering, once with Server-Side Rendering. I'll show what
each looks like from the network tab and view-source, then explain when
you'd pick one over the other."

## 0:30–2:00 — CSR walkthrough
1. Run `npm run dev` in `movie-explorer-csr`, open `localhost:3000`.
2. Do a hard refresh with Network tab open.
3. Point out: the `/` document response is small; a moment later, separate
   `fetch` requests to `api.themoviedb.org` appear.
4. Point out the brief spinner before the grid populates.
5. Right-click → View Page Source: show that the raw HTML has no movie
   titles in it — just an empty container.
6. Open a movie details page — same pattern: spinner, then a second
   `useEffect`-triggered fetch for that movie's details.

## 2:00–3:30 — SSR walkthrough
1. Run `npm run dev` in `movie-explorer-ssr`, open `localhost:3000`.
2. Hard refresh with Network tab open.
3. Point out: the `/` request itself takes a bit longer, but there's no
   separate client-side TMDB request afterwards.
4. View Page Source: show the movie titles/poster URLs are already present
   in the raw HTML.
5. Use the search box — point out the URL changes to `/?q=...` (a full
   navigation, not a client fetch) and the page still arrives fully
   rendered.
6. Open a movie details page — same: content is already in the HTML.

## 3:30–4:30 — Code comparison
- Show `app/page.js` side by side:
  - CSR: `"use client"`, `useState`, `useEffect`, spinner while `loading`.
  - SSR: `async function HomePage(...)`, direct `await getPopularMovies()`,
    no client directive, no hooks.
- Show `lib/tmdb.js` side by side: CSR uses `NEXT_PUBLIC_TMDB_API_KEY`
  (exposed to browser); SSR uses `TMDB_API_KEY` (server-only secret).

## 4:30–5:00 — Wrap-up
"CSR is a better fit for interactive, logged-in dashboards where SEO
doesn't matter. SSR is the better choice for public, content-heavy pages
like this movie catalog, because crawlers and link previews see fully
-rendered content immediately, and there's no loading flash for users."
