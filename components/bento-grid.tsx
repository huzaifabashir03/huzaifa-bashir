import { ArrowUpRight, Github } from "lucide-react";

const projects = [
  {
    number: "01",
    size: "lg:col-span-2 lg:row-span-2",
    accent: "from-emerald-400/15 via-transparent to-transparent",
    eyebrow: "Flagship · Platform engineering",
    title: "Multi-Tenant Project Management & Collaboration Platform",
    description:
      "A shared workspace for teams to plan work, coordinate delivery, and keep context close to every decision.",
    features: [
      "Tenant isolation with role-based access control",
      "NestJS API with TypeORM and PostgreSQL",
      "Next.js workspace, realtime activity, and dashboards",
    ],
    technologies: ["Next.js", "NestJS", "PostgreSQL", "TypeORM", "RBAC"],
  },
  {
    number: "02",
    size: "lg:col-span-1",
    accent: "from-sky-400/15 via-transparent to-transparent",
    eyebrow: "Automation · Data pipeline",
    title: "Automated Job Scraper & Notification Pipeline",
    description:
      "A resilient pipeline that turns scattered job listings into timely, useful alerts.",
    features: [
      "FastAPI scraping service with BeautifulSoup",
      "Telegram notifications and Next.js review UI",
    ],
    technologies: ["Python", "FastAPI", "BeautifulSoup", "Telegram API"],
  },
  {
    number: "03",
    size: "lg:col-span-1",
    accent: "from-amber-400/15 via-transparent to-transparent",
    eyebrow: "Commerce · MERN application",
    title: "Modern E-Commerce Experience",
    description:
      "A polished shopping experience backed by a practical, end-to-end MERN architecture.",
    features: [
      "Express API for products, carts, and orders",
      "Responsive React storefront with Tailwind CSS",
    ],
    technologies: ["React", "Express", "MongoDB", "Tailwind CSS"],
  },
] as const;

function ProjectLink({
  href,
  label,
  github = false,
  external = false,
}: {
  href: string;
  label: string;
  github?: boolean;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      aria-label={
        external
          ? `${label} for ${label === "GitHub Repo" ? "this project" : "the project"}`
          : label
      }
      className="group inline-flex items-center gap-2 text-sm font-medium text-zinc-400 transition-colors hover:text-zinc-100"
    >
      {github ? (
        <Github className="h-4 w-4" />
      ) : (
        <ArrowUpRight className="h-4 w-4" />
      )}
      {label}
      {!github && (
        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      )}
    </a>
  );
}

export function BentoGrid() {
  return (
    <section
      id="projects"
      className="scroll-mt-24 mx-auto w-full max-w-7xl px-6 lg:px-8"
    >
      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-sm text-emerald-400">
            02 / Selected work
          </p>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
            Systems designed to move ideas forward.
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-6 text-zinc-500">
          From first schema to final interaction, these projects connect solid
          engineering with a clear product point of view.
        </p>
      </div>

      <div className="grid auto-rows-fr gap-4 lg:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.number}
            className={`group relative isolate flex min-h-[25rem] flex-col justify-between overflow-hidden border border-slate-800 bg-zinc-950 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-zinc-700 hover:shadow-2xl hover:shadow-black/30 sm:p-8 ${project.size}`}
          >
            <div
              className={`absolute inset-0 -z-10 bg-gradient-to-br opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${project.accent}`}
            />
            <div>
              <div className="mb-10 flex items-center justify-between font-mono text-xs text-zinc-600">
                <span>{project.number}</span>
                <span className="h-px w-16 bg-zinc-800 transition-colors group-hover:bg-zinc-600" />
              </div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500">
                {project.eyebrow}
              </p>
              <h3 className="mt-4 max-w-2xl text-2xl font-semibold leading-tight text-zinc-100 sm:text-3xl">
                {project.title}
              </h3>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-zinc-400">
                {project.description}
              </p>
              <ul className="mt-6 space-y-2 text-sm leading-6 text-zinc-300">
                {project.features.map((feature) => (
                  <li key={feature} className="flex gap-3">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-400" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10">
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded border border-zinc-800 bg-zinc-900/80 px-2.5 py-1 font-mono text-[11px] text-zinc-400"
                  >
                    {technology}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-zinc-800/80 pt-5">
                <ProjectLink href="#contact" label="Live Demo" />
                <ProjectLink
                  href="https://github.com/huzaifabashir03"
                  label="GitHub Repo"
                  github
                  external
                />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
