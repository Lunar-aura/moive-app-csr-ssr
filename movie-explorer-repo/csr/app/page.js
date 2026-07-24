"use client";

import { useEffect, useState } from "react";
import SearchBar from "@/components/SearchBar";
import MovieCard from "@/components/MovieCard";
import Loading from "@/components/Loading";
import ErrorMessage from "@/components/ErrorMessage";
import { getPopularMovies, searchMovies } from "@/lib/tmdb";

export default function HomePage() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [query, setQuery] = useState("");
  const [activeQuery, setActiveQuery] = useState("");

  // This is the heart of the CSR approach: the component first renders
  // with an EMPTY movies array, then useEffect runs in the browser
  // after mount and kicks off the network request. Open devtools and
  // you'll see the HTML arrive first, then the cards pop in afterwards.
  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = activeQuery
          ? await searchMovies(activeQuery)
          : await getPopularMovies();

        if (!cancelled) {
          setMovies(data.results || []);
        }
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [activeQuery]);

  return (
    <div>
      <SearchBar
        value={query}
        onChange={setQuery}
        onSubmit={() => setActiveQuery(query.trim())}
        onClear={() => {
          setQuery("");
          setActiveQuery("");
        }}
      />

      <h1 className="text-sm text-white/50 mb-4">
        {activeQuery ? `Results for "${activeQuery}"` : "Popular movies"}
      </h1>

      {loading && <Loading label="Fetching movies in the browser…" />}

      {!loading && error && (
        <ErrorMessage message={error} onRetry={() => setActiveQuery((q) => q)} />
      )}

      {!loading && !error && movies.length === 0 && (
        <p className="text-center text-white/50 py-24">No movies found.</p>
      )}

      {!loading && !error && movies.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}
