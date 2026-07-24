import SearchBar from "@/components/SearchBar";
import MovieCard from "@/components/MovieCard";
import ErrorMessage from "@/components/ErrorMessage";
import { getPopularMovies, searchMovies } from "@/lib/tmdb";

// This is an async Server Component. There is no useState/useEffect
// anywhere in this file: the function runs ON THE SERVER, awaits the
// TMDB response, and returns fully-populated JSX. Next.js renders that
// to HTML and sends the finished page to the browser -- view-source
// on this page and the movie titles are already there, before any
// client JavaScript has run.
export default async function HomePage({ searchParams }) {
  const query = (searchParams?.q || "").trim();

  let movies = [];
  let error = null;

  try {
    const data = query ? await searchMovies(query) : await getPopularMovies();
    movies = data.results || [];
  } catch (err) {
    error = err.message;
  }

  return (
    <div>
      <SearchBar defaultValue={query} />

      <h1 className="text-sm text-white/50 mb-4">
        {query ? `Results for "${query}"` : "Popular movies"}
      </h1>

      {error && <ErrorMessage message={error} />}

      {!error && movies.length === 0 && (
        <p className="text-center text-white/50 py-24">No movies found.</p>
      )}

      {!error && movies.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}
