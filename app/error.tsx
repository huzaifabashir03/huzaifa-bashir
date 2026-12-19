"use client";

import { useEffect } from "react";
import { RefreshCw } from "lucide-react";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Portfolio route error");
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-950 px-6 text-center text-zinc-100">
      <div className="max-w-lg">
        <p className="font-mono text-sm text-rose-300">
          500 / Unexpected error
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
          Something went off script.
        </h1>
        <p className="mt-5 text-base leading-7 text-zinc-400">
          The page could not finish loading. Try the request again, or return to
          the portfolio home.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center gap-2 rounded-md bg-emerald-400 px-5 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-300"
          >
            Try again
            <RefreshCw className="h-4 w-4" />
          </button>
          <a
            href="/"
            className="rounded-md border border-zinc-700 px-5 py-3 text-sm font-semibold text-zinc-200 transition-colors hover:border-zinc-500 hover:text-white"
          >
            Return home
          </a>
        </div>
      </div>
    </main>
  );
}
