export default function Loading({ label = "Loading movies…" }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-white/60">
      <div className="h-10 w-10 rounded-full border-2 border-white/20 border-t-accent animate-spin mb-4" />
      <p className="text-sm">{label}</p>
    </div>
  );
}
