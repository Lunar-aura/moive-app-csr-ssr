"use client";

export default function SearchBar({ value, onChange, onSubmit, onClear }) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      className="flex gap-2 mb-6"
    >
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search movies by title…"
        className="flex-1 rounded-md bg-panel border border-white/10 px-4 py-2 text-sm outline-none focus:border-accent"
      />
      <button
        type="submit"
        className="px-4 py-2 rounded-md bg-accent text-black text-sm font-semibold hover:opacity-90"
      >
        Search
      </button>
      {value && (
        <button
          type="button"
          onClick={onClear}
          className="px-4 py-2 rounded-md border border-white/10 text-sm text-white/70 hover:text-white"
        >
          Clear
        </button>
      )}
    </form>
  );
}
