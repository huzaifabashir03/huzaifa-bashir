import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-950 px-6 text-center text-zinc-100">
      <div className="max-w-lg">
        <p className="font-mono text-sm text-emerald-300">404 / Not found</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
          This page is not in the build.
        </h1>
        <p className="mt-5 text-base leading-7 text-zinc-400">
          The address may be outdated, or the page may have moved somewhere more
          useful.
        </p>
        <a
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-md bg-emerald-400 px-5 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-300"
        >
          <ArrowLeft className="h-4 w-4" />
          Return home
        </a>
      </div>
    </main>
  );
}
