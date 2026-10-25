const primaryStack = [
  "Next.js · App Router",
  "NestJS",
  "PostgreSQL",
  "TypeScript",
];

const ecosystemStack = [
  "Node.js",
  "Express",
  "MongoDB",
  "Tailwind CSS",
  "Docker",
  "Supabase",
  "TypeORM / Prisma",
  "Git",
];

function StackPill({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-zinc-700/80 bg-zinc-900/80 px-3.5 py-2 font-mono text-xs text-zinc-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-400/50 hover:bg-emerald-400/5 hover:text-emerald-200">
      <span className="mr-2 h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
      {label}
    </span>
  );
}

export function TechStack() {
  return (
    <section
      id="skills"
      className="scroll-mt-24 mx-auto w-full max-w-7xl px-6 lg:px-8"
    >
      <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
        <div>
          <p className="font-mono text-sm text-sky-300">01 / The toolkit</p>
          <h2 className="mt-4 max-w-md text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
            A focused stack for ambitious products.
          </h2>
          <p className="mt-5 max-w-md text-base leading-7 text-zinc-400">
            I choose boring, proven foundations where they matter and modern
            tools where they create a better product experience.
          </p>
        </div>

        <div className="space-y-8 border-l border-zinc-800 pl-6 sm:pl-8">
          <div>
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-emerald-300">
              Primary stack
            </p>
            <div className="flex flex-wrap gap-2.5">
              {primaryStack.map((technology) => (
                <StackPill key={technology} label={technology} />
              ))}
            </div>
          </div>

          <div>
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">
              Secondary / ecosystem
            </p>
            <div className="flex flex-wrap gap-2.5">
              {ecosystemStack.map((technology) => (
                <StackPill key={technology} label={technology} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
