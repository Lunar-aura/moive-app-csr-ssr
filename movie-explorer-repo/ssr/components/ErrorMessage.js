export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="max-w-md mx-auto text-center py-24">
      <p className="text-red-400 font-medium mb-2">Something went wrong</p>
      <p className="text-white/50 text-sm mb-4">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-4 py-2 rounded-md bg-accent text-black text-sm font-semibold hover:opacity-90"
        >
          Try again
        </button>
      )}
    </div>
  );
}
