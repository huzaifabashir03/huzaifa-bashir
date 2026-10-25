import { ArrowUpRight, MapPin } from "lucide-react";
import Image from "next/image";

export function Hero() {
  return (
    <section className="hero-ambient relative isolate overflow-hidden border-b border-zinc-800/80">
      <div className="hero-grid pointer-events-none absolute inset-0 -z-10" />
      <div className="mx-auto grid min-h-screen max-w-7xl items-center gap-16 px-6 py-24 lg:min-h-[780px] lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:py-32">
        <div>
          <div className="mb-8 flex flex-wrap items-center gap-4">
            <div className="relative h-24 w-24 shrink-0 rounded-full p-0.5 shadow-lg shadow-emerald-500/10">
              <div className="absolute inset-0 rounded-full bg-emerald-400/20 blur-md" />
              <Image
                src="/profile.png"
                width={96}
                height={96}
                sizes="96px"
                quality={95}
                priority
                alt="Huzaifa Bashir - Full Stack Engineer"
                className="relative h-24 w-24 rounded-full border-2 border-slate-700/60 object-cover"
              />
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-3 py-1.5 font-mono text-xs text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Available for work
            </div>
          </div>

          <p className="mb-5 font-mono text-sm uppercase tracking-[0.2em] text-sky-300">
            Hello, I&apos;m Huzaifa Bashir
          </p>
          <h1 className="max-w-4xl text-5xl font-semibold leading-[1.05] tracking-tight text-zinc-50 sm:text-5xl lg:text-7xl">
            I build dependable products for the web.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-400 sm:text-xl">
            A full-stack engineer focused on thoughtful interfaces and resilient
            systems with <span className="text-zinc-200">Next.js</span>,{" "}
            <span className="text-zinc-200">NestJS</span>, and{" "}
            <span className="text-zinc-200">PostgreSQL</span>.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-md bg-emerald-400 px-5 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-300"
            >
              See selected work
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md border border-zinc-700 px-5 py-3 text-sm font-semibold text-zinc-200 transition-colors hover:border-sky-300/60 hover:text-sky-200"
            >
              Let&apos;s talk
            </a>
          </div>

          <div className="mt-12 flex items-center gap-2 font-mono text-xs text-zinc-500">
            <MapPin className="h-4 w-4 text-sky-400" />
            <span>Pakistan · Working worldwide</span>
          </div>
        </div>

        <div className="relative hidden lg:block">
          <div className="absolute -inset-8 rounded-full bg-sky-400/5 blur-3xl" />
          <div className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/80 p-4 shadow-2xl shadow-black/30 backdrop-blur-sm transition-all duration-300 hover:border-emerald-500/30 hover:shadow-emerald-950/30 sm:p-6">
            <div className="pointer-events-none absolute -inset-16 -z-10 bg-emerald-400/10 opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-100" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-slate-700/60 bg-slate-950">
              <Image
                src="/profile.png"
                width={720}
                height={900}
                sizes="(min-width: 1280px) 34vw, 40vw"
                priority
                quality={95}
                alt="Huzaifa Bashir - Full Stack Engineer"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-slate-950/35 via-transparent to-slate-950/95" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-emerald-300">
                  Full Stack Engineer
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  Huzaifa Bashir
                </h2>
                <p className="mt-2 text-sm text-slate-300">
                  Next.js, NestJS &amp; PostgreSQL Specialist
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {["Next.js", "NestJS", "PostgreSQL"].map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-slate-600/80 bg-slate-950/70 px-2.5 py-1 font-mono text-[11px] text-slate-200"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
