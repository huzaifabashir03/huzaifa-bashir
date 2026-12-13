import { BriefcaseBusiness, LockKeyhole } from "lucide-react";

export function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-24 mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8"
    >
      <div className="mb-8 flex items-end justify-between border-b border-black/10 pb-6">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#3155f5]">
            02 / Experience
          </p>
          <h2 className="font-display mt-4 text-4xl leading-[1.02] sm:text-5xl">
            Where I have shipped.
          </h2>
        </div>
        <BriefcaseBusiness className="hidden h-7 w-7 text-[#3155f5] sm:block" />
      </div>

      <article className="group relative overflow-hidden border border-black/15 bg-[#171714] text-white">
        <div className="absolute right-0 top-0 h-32 w-32 translate-x-8 -translate-y-8 rounded-full border border-white/10" />
        <div className="grid lg:grid-cols-[0.65fr_1.35fr]">
          <div className="border-b border-white/10 p-6 sm:p-8 lg:border-b-0 lg:border-r">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#d5ff3f]">
              Full Stack Engineer
            </p>
            <h3 className="font-display mt-5 text-3xl leading-tight sm:text-4xl">
              Macro Solution Tools LTD
            </h3>
            <p className="mt-4 text-sm leading-6 text-white/55">
              Building production software across responsive interfaces,
              application services, and data-backed workflows.
            </p>
          </div>

          <div className="grid gap-0 sm:grid-cols-3">
            {[
              [
                "01",
                "Product delivery",
                "Delivering maintainable features from interface to application services.",
              ],
              [
                "02",
                "Full-stack work",
                "Connecting responsive user experiences with structured APIs and data.",
              ],
              [
                "03",
                "Team impact",
                "Collaborating on practical workflows with a focus on quality and usability.",
              ],
            ].map(([number, title, copy]) => (
              <div
                key={number}
                className="border-t border-white/10 p-6 first:border-t-0 sm:border-l sm:border-t-0 sm:p-8"
              >
                <span className="font-mono text-[10px] text-white/35">
                  {number}
                </span>
                <h4 className="mt-10 text-sm font-semibold">{title}</h4>
                <p className="mt-3 text-sm leading-6 text-white/55">{copy}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="flex flex-wrap gap-2">
            {["Next.js", "TypeScript", "Node.js", "PostgreSQL"].map((item) => (
              <span
                key={item}
                className="border border-white/15 px-2.5 py-1 font-mono text-[10px] text-white/65"
              >
                {item}
              </span>
            ))}
          </div>
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#d5ff3f]">
            <LockKeyhole className="h-3.5 w-3.5" /> Confidential client work
          </span>
        </div>
      </article>
    </section>
  );
}
