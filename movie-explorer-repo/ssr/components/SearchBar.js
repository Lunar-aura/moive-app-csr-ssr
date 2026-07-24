// No "use client" here on purpose. This is a plain HTML form that
// submits as a GET request to "/", which becomes a normal navigation:
// the browser requests /?q=batman, and the Server Component below
// re-runs on the server with that query string. No client-side state,
// no useEffect -- the URL itself drives what gets rendered.
export default function SearchBar({ defaultValue = "" }) {
  return (
    <form action="/" method="GET" className="flex gap-2 mb-6">
      <input
        type="text"
        name="q"
        defaultValue={defaultValue}
        placeholder="Search movies by title…"
        className="flex-1 rounded-md bg-panel border border-white/10 px-4 py-2 text-sm outline-none focus:border-accent"
      />
      <button
        type="submit"
        className="px-4 py-2 rounded-md bg-accent text-black text-sm font-semibold hover:opacity-90"
      >
        Search
      </button>
      {defaultValue && (
        <a
          href="/"
          className="px-4 py-2 rounded-md border border-white/10 text-sm text-white/70 hover:text-white flex items-center"
        >
          Clear
        </a>
      )}
    </form>
  );
}
