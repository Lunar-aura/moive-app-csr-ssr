# Movie Explorer — CSR vs SSR

Same app, two rendering strategies, built with Next.js 14 (App Router) and
the TMDB API.

- [`/csr`](./csr) — Client-Side Rendering version (`useEffect` + `useState`)
- [`/ssr`](./ssr) — Server-Side Rendering version (async Server Components, direct fetch)
- [`/docs/comparison.md`](./docs/comparison.md) — write-up answering the CSR vs SSR questions
- [`/docs/demo-script.md`](./docs/demo-script.md) — talking points for the 5-minute demo video

Each app has its own `README.md` with setup instructions and a `.env.local.example`.
Both need a free TMDB API key from https://www.themoviedb.org/settings/api.

## Quick start
```bash
# CSR
cd csr && npm install && cp .env.local.example .env.local && npm run dev

# SSR (in a second terminal, different port if running both at once)
cd ssr && npm install && cp .env.local.example .env.local && npm run dev -- -p 3001
```
