const primaryStack = [
  ["01", "Next.js", "App Router, Server Components, and React"],
  ["02", "TypeScript", "Typed products across the full stack"],
  ["03", "PostgreSQL", "Reliable relational data and workflows"],
  ["04", "Node.js", "APIs, services, and real-time systems"],
];

const ecosystemStack = [
  "React",
  "NestJS",
  "Express",
  "REST & GraphQL",
  "Prisma / Drizzle",
  "MongoDB",
  "Docker",
  "Supabase",
  "Tailwind CSS",
  "Git",
  "Python",
  "PHP",
  "Performance Optimization",
  "LLM Integration",
  "RAG",
];

export function TechStack() {
  return (
    <section
      id="skills"
      className="scroll-mt-24 mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8"
    >
      <div className="grid border-y border-black/10 lg:grid-cols-[0.78fr_1.22fr]">
        <div className="py-10 pr-0 lg:border-r lg:border-black/10 lg:py-14 lg:pr-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#3155f5]">
            01 / The toolkit
          </p>
          <h2 className="font-display mt-5 max-w-md text-4xl leading-[1.02] tracking-tight sm:text-5xl">
            Built on tools that hold up.
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:pl-12">
          {primaryStack.map(([number, technology, description]) => (
            <div
              key={technology}
              className="flex min-h-32 flex-col justify-between border-t border-black/10 py-5 sm:border-l sm:border-t-0 sm:px-5 lg:min-h-44"
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-[10px] text-black/40">
                  {number}
                </span>
              </div>
              <div>
                <span className="block text-right text-lg font-semibold leading-tight sm:text-xl">
                  {technology}
                </span>
                <span className="mt-2 block max-w-44 text-right text-xs leading-5 text-black/45">
                  {description}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 py-5 font-mono text-[10px] uppercase tracking-[0.08em] text-black/50">
        {ecosystemStack.map((technology) => (
          <span key={technology} className="flex items-center gap-5">
            {technology}
            <span
              aria-hidden="true"
              className="h-1 w-1 rounded-full bg-[#3155f5]"
            />
          </span>
        ))}
      </div>
    </section>
  );
}
