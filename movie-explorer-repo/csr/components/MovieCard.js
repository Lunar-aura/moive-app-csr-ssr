import { posterUrl } from "@/lib/tmdb";

export default function MovieCard({ movie, hrefBase = "/movie" }) {
  const poster = posterUrl(movie.poster_path, "w342");
  const year = movie.release_date ? movie.release_date.slice(0, 4) : "—";

  return (
    <a
      href={`${hrefBase}/${movie.id}`}
      className="group block rounded-lg overflow-hidden bg-panel border border-white/5 hover:border-accent/50 transition-colors"
    >
      <div className="aspect-[2/3] bg-white/5">
        {poster ? (
          <img
            src={poster}
            alt={movie.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-white/30 text-xs p-2 text-center">
            No poster available
          </div>
        )}
      </div>
      <div className="p-3">
        <h3 className="text-sm font-medium leading-snug line-clamp-2">{movie.title}</h3>
        <div className="flex items-center justify-between mt-1 text-xs text-white/50">
          <span>{year}</span>
          <span className="flex items-center gap-1 text-accent">
            ★ {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}
          </span>
        </div>
      </div>
    </a>
  );
}
