import { getMovieDetails, posterUrl } from "@/lib/tmdb";
import ErrorMessage from "@/components/ErrorMessage";

export default async function MovieDetailsPage({ params }) {
  let movie = null;
  let error = null;

  try {
    movie = await getMovieDetails(params.id);
  } catch (err) {
    error = err.message;
  }

  if (error) return <ErrorMessage message={error} />;
  if (!movie) return null;

  const poster = posterUrl(movie.poster_path, "w500");

  return (
    <div>
      <a href="/" className="text-sm text-white/50 hover:text-white">
        ← Back to movies
      </a>

      <div className="mt-4 flex flex-col sm:flex-row gap-6">
        <div className="w-full sm:w-64 shrink-0 rounded-lg overflow-hidden bg-panel aspect-[2/3]">
          {poster ? (
            <img src={poster} alt={movie.title} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-white/30 text-xs">
              No poster available
            </div>
          )}
        </div>

        <div className="flex-1">
          <h1 className="text-2xl font-bold">{movie.title}</h1>
          <div className="flex items-center gap-4 mt-2 text-sm text-white/60">
            <span>{movie.release_date || "Release date unknown"}</span>
            <span className="flex items-center gap-1 text-accent">
              ★ {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"} / 10
            </span>
            {movie.runtime ? <span>{movie.runtime} min</span> : null}
          </div>

          {movie.genres?.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {movie.genres.map((g) => (
                <span
                  key={g.id}
                  className="text-xs px-2 py-1 rounded-full bg-white/5 border border-white/10"
                >
                  {g.name}
                </span>
              ))}
            </div>
          )}

          <p className="mt-4 text-white/80 leading-relaxed">
            {movie.overview || "No description available."}
          </p>
        </div>
      </div>
    </div>
  );
}
