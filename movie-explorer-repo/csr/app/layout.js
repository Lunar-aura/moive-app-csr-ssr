import "./globals.css";

export const metadata = {
  title: "Movie Explorer (CSR)",
  description: "Movie Explorer built with Client-Side Rendering",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="border-b border-white/10 sticky top-0 bg-ink/90 backdrop-blur z-10">
          <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
            <a href="/" className="font-bold text-lg tracking-tight">
              🎬 Movie Explorer <span className="text-accent">· CSR</span>
            </a>
            <span className="text-xs text-white/40 hidden sm:block">
              Rendered in the browser via useEffect
            </span>
          </div>
        </header>
        <main className="max-w-5xl mx-auto px-4 py-6">{children}</main>
      </body>
    </html>
  );
}
