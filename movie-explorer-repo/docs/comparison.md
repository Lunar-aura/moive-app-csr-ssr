# CSR vs SSR — Movie Explorer Comparison

## 1. What is Client-Side Rendering (CSR)?
The server sends a minimal, mostly empty HTML shell plus a JavaScript bundle.
The browser downloads and runs that JavaScript, which then calls the API
(TMDB) and renders the UI. In this project, `app/page.js` is a `"use
client"` component that starts with empty state and populates it inside
`useEffect` after the component mounts. The user briefly sees a loading
spinner before content appears.

## 2. What is Server-Side Rendering (SSR)?
The server does the data fetching and rendering *before* responding. In
this project, `app/page.js` is an `async` Server Component with no
`"use client"` directive: it calls `await getPopularMovies()` directly on
the server, and Next.js returns fully-formed HTML with the movie titles,
posters, and ratings already in it. The browser never has to fetch TMDB
itself for the initial view.

## 3. Main differences

| | CSR | SSR |
|---|---|---|
| Where data is fetched | In the browser, via `useEffect` | On the server, via `await` in the component |
| What the server sends | Empty/near-empty HTML + JS bundle | Fully populated HTML |
| First paint | Fast shell, but no content yet | Slightly slower response, but content included |
| Time to see real content | After JS loads + API call resolves | Immediately on page load |
| View-source content | Empty `<div id="root">` | Movie titles/posters present |
| SEO crawlability | Poor by default (crawler may not run JS) | Good — content is in the raw HTML |
| Server load | Low (server just serves static files) | Higher (server does the fetching per request) |
| Client JS needed for search | Yes (state + fetch) | No — plain GET form + `searchParams` |

## 4. When to use CSR
- Dashboards and authenticated apps (behind login, not indexed by search engines)
- Highly interactive UIs where data changes constantly after load (chat, live tickers)
- When the API requires a browser-only credential (e.g., a user's OAuth token) that shouldn't touch your server
- When you want to keep the server extremely lightweight (e.g., a static host with no server runtime)

## 5. When to use SSR
- Public, content-driven pages that need to rank in search engines (blogs, product pages, our movie listing/details pages)
- Pages where fast "meaningful first paint" matters more than raw JS bundle size
- When the API key or credentials used to fetch data must stay secret (kept server-side, never shipped to the browser)
- When social sharing previews (Open Graph tags) need real content at request time

## 6. Which is better for SEO, and why?
**SSR is better for SEO.** Search engine crawlers primarily read the HTML a
server returns. With SSR, that HTML already contains the movie titles,
descriptions, and metadata — nothing extra needs to run for the content to
be indexable. With CSR, the initial HTML is essentially empty; a crawler
that doesn't execute JavaScript (or times out before it finishes) sees a
blank page. Google's crawler *can* run JS, but it does so on a delayed,
resource-limited second pass, and other crawlers (Bing, social media link
previews, etc.) often don't run JS at all. SSR removes that uncertainty
entirely — the content is guaranteed to be present in the very first
response.

## What we observed building both versions
- **CSR**: Network tab shows a request to `/` returning a near-empty
  document, then a separate `fetch` to TMDB firing after the page loads.
  View-source shows no movie data. A spinner is visible for a beat, even
  on a fast connection.
- **SSR**: Network tab shows the `/` request itself takes slightly longer
  (the server is waiting on TMDB), but the response body already contains
  every movie title and poster URL. View-source shows real content. There
  is no separate client-side TMDB request on initial load — search
  submissions cause a full page navigation (`/?q=...`) that re-runs the
  server fetch, rather than a client fetch.
