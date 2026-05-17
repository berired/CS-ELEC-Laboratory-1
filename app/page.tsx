import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 font-sans">
      <main className="flex flex-col items-center gap-6 text-center">
        <h1 className="text-4xl font-bold">Welcome to My Next.js App!</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          This is the homepage customized by David Wagan.
        </p>
        <nav>
          <Link
            href="/about"
            className="inline-block px-6 py-3 rounded-full bg-black text-white dark:bg-white dark:text-black font-medium hover:opacity-80 transition-opacity"
          >
            Go to About Page
          </Link>
        </nav>
      </main>
    </div>
  );
}
