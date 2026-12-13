import { ArrowDownToLine, ArrowUpRight, MapPin } from "lucide-react";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-black/10">
      <div className="mx-auto grid min-h-[calc(100vh-57px)] max-w-7xl items-center gap-10 px-5 py-12 sm:px-6 lg:min-h-[720px] lg:grid-cols-[1.2fr_0.8fr] lg:px-8 lg:py-16">
        <div>
          <div className="mb-8 flex flex-wrap items-center gap-4">
            <div className="relative h-24 w-24 shrink-0 rounded-full p-0.5 shadow-lg shadow-emerald-500/10">
              <div className="absolute inset-0 rounded-full bg-emerald-400/20 blur-md" />
              <Image
                src="/huzaifa-bashir-full-stack-engineer.png"
                width={96}
                height={96}
                sizes="96px"
                quality={95}
                alt="Huzaifa Bashir - Full Stack Engineer"
                className="relative h-24 w-24 rounded-full border-2 border-slate-700/60 object-cover"
              />
            </div>
            <div className="inline-flex items-center gap-2 border border-black/15 bg-white/40 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-black/70">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-lime-500" />
              </span>
              Full Stack Engineer
            </div>
          </div>

          <p className="mb-5 font-mono text-xs uppercase tracking-[0.18em] text-[#3155f5]">
            Full Stack Engineer · Full-stack web development
          </p>
          <h1 className="font-display max-w-4xl text-5xl leading-[0.98] tracking-tight text-[#171714] sm:text-6xl lg:text-[88px]">
            Huzaifa Bashir
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-7 text-black/60 sm:text-lg">
            I build reliable web applications and APIs from system design
            through deployment. My work spans frontend and backend engineering,
            with a focus on clear architecture, sound data models, maintainable
            code, performance, and dependable releases. I choose technologies
            to suit each product, including{" "}
            <span className="font-semibold text-black">Next.js</span>,{" "}
            <span className="font-semibold text-black">React</span>,{" "}
            <span className="font-semibold text-black">TypeScript</span>,{" "}
            <span className="font-semibold text-black">Node.js</span>,{" "}
            <span className="font-semibold text-black">PostgreSQL</span>,{" "}
            <span className="font-semibold text-black">Python</span>, and{" "}
            <span className="font-semibold text-black">PHP</span>.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-3 bg-[#3155f5] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#2444cc]"
            >
              See selected work
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border-b border-black px-1 py-3 text-sm font-semibold text-black transition-colors hover:border-[#3155f5] hover:text-[#3155f5]"
            >
              Let&apos;s talk
            </a>
            <a
              href="/huzaifa-bashir-resume.pdf"
              download
              className="inline-flex items-center gap-2 border-b border-black px-1 py-3 text-sm font-semibold text-black transition-colors hover:border-[#3155f5] hover:text-[#3155f5]"
            >
              Download resume
              <ArrowDownToLine className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-10 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-black/50">
            <MapPin className="h-4 w-4 text-[#3155f5]" />
            <span>Pakistan · Working worldwide</span>
          </div>
        </div>

        <div className="relative hidden lg:block">
          <div className="group relative border border-black/10 bg-[#f3f1ea] p-3 shadow-[14px_14px_0_rgba(49,85,245,0.12)]">
            <div className="portrait-backdrop relative aspect-[4/5] overflow-hidden">
              <Image
                src="/huzaifa-bashir-portfolio.png"
                width={400}
                height={400}
                sizes="(min-width: 1280px) 34vw, 40vw"
                quality={95}
                priority={true}
                alt="Huzaifa Bashir - Full Stack Engineer"
                className="h-full w-full object-contain object-bottom transition-transform duration-700 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#d5ff3f]">
                  Full Stack Engineer
                </p>
                <h2 className="font-display mt-2 text-3xl tracking-tight text-white">
                  Huzaifa Bashir
                </h2>
                <p className="mt-2 text-sm text-white/70">
                  Flexible full-stack engineering
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {[
                    "Next.js",
                    "TypeScript",
                    "Python",
                    "PHP",
                    "PostgreSQL",
                  ].map((technology) => (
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
