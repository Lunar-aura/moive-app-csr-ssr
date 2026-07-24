import Loading from "@/components/Loading";

// Next.js automatically wraps the page in a Suspense boundary and shows
// this file while the async Server Component in page.js is awaiting its
// data. Note there's no useEffect involved -- this is a framework-level
// loading state for server rendering/streaming, not client-fetched state.
export default function HomeLoading() {
  return <Loading label="Rendering movies on the server…" />;
}
