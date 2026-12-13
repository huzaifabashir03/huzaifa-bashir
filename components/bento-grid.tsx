import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    number: "01",
    kind: "hospital",
    github: null,
    demo: null,
    eyebrow: "Featured · Healthcare platform",
    title: "Hospital Management System",
    description:
      "A unified operational platform for patient records, appointments, clinical workflows, staff coordination, and administrative visibility.",
    features: [
      "Patient and appointment management",
      "Role-based access for clinical and admin teams",
      "Dashboards for operational and care workflows",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "REST APIs",
    ],
  },
  {
    number: "02",
    kind: "workspace",
    github: null,
    demo: null,
    eyebrow: "Internship project · Team leadership",
    title: "Multi-Tenant Project Management",
    description:
      "A collaborative project management platform developed during my internship, where I served as team leader and helped coordinate planning and delivery.",
    features: [
      "Tenant isolation and role-based access",
      "Coordinated team tasks and project delivery",
      "Activity feeds and delivery dashboards",
    ],
    technologies: ["Next.js", "NestJS", "PostgreSQL", "TypeORM"],
  },
  {
    number: "03",
    kind: "ai",
    github: "https://github.com/huzaifabashir03/AI-Resume-Analyzer",
    demo: "https://ai-resume-analyzer-frontend-plum.vercel.app/",
    eyebrow: "AI · Career tools",
    title: "AI Resume Analyzer & ATS Score Checker",
    description:
      "An AI-assisted tool that compares a resume with a job description and turns the gaps into actionable feedback.",
    features: [
      "ATS-style scoring and keyword gap analysis",
      "Resume PDF text extraction",
      "AI-generated suggestions for stronger resume bullets",
    ],
    technologies: [
      "React",
      "FastAPI",
      "Python",
      "Google Gemini",
      "PostgreSQL",
    ],
  },
] as const;

function HospitalPreview() {
  return (
    <div className="relative h-64 overflow-hidden border-b border-black/10 bg-[#dfe6df] p-4 sm:h-72 sm:p-6">
      <div className="absolute inset-0 project-grid opacity-25" />
      <div className="relative mx-auto h-full max-w-xl overflow-hidden border border-black/15 bg-[#f8faf8] shadow-[10px_10px_0_rgba(23,23,20,0.12)]">
        <div className="flex h-10 items-center justify-between border-b border-black/10 px-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#3155f5]" />
            <span className="font-mono text-[8px] font-bold uppercase tracking-[0.12em]">
              CareDesk
            </span>
          </div>
          <div className="h-5 w-5 rounded-full bg-[#171714]" />
        </div>
        <div className="grid h-[calc(100%-40px)] grid-cols-[54px_1fr]">
          <div className="border-r border-black/10 bg-white p-2">
            {["01", "02", "03", "04"].map((item, index) => (
              <div
                key={item}
                className={`mb-2 h-7 rounded-sm border border-black/10 ${index === 0 ? "bg-[#3155f5]" : "bg-[#edf1ed]"}`}
              />
            ))}
          </div>
          <div className="p-3 sm:p-4">
            <div className="flex items-end justify-between">
              <div>
                <p className="font-mono text-[7px] uppercase text-black/55">
                  Interface preview
                </p>
                <p className="mt-1 text-xs font-bold">Patient overview</p>
              </div>
              <span className="border border-black/10 px-2 py-1 font-mono text-[7px]">
                Add patient
              </span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {["Patient", "Schedule", "Report"].map((value, index) => (
                <div
                  key={value}
                  className="border border-black/10 bg-white p-2"
                >
                  <p className="font-mono text-[7px] text-black/55">
                    {["Profile", "Today", "Records"][index]}
                  </p>
                  <p className="mt-2 text-sm font-bold">{value}</p>
                </div>
              ))}
            </div>
            <div className="mt-3 border border-black/10 bg-white p-3">
              <p className="font-mono text-[7px] uppercase text-black/40">
                Appointments
              </p>
              {["A. Khan", "S. Malik", "R. Ahmed"].map((name, index) => (
                <div
                  key={name}
                  className="mt-2 flex items-center justify-between border-t border-black/5 pt-2 text-[8px]"
                >
                  <span>{name}</span>
                  <span className="text-black/40">
                    {["09:30", "10:15", "11:00"][index]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function WorkspacePreview() {
  return (
    <div className="relative h-64 overflow-hidden border-b border-black/10 bg-[#e6e4dc] p-5 sm:h-72">
      <div className="absolute left-8 top-8 h-36 w-36 rounded-full border border-[#3155f5]/20" />
      <div className="relative ml-auto h-full max-w-md rotate-[-2deg] border border-black/15 bg-[#fafaf7] p-4 shadow-[8px_8px_0_rgba(49,85,245,0.14)] transition-transform duration-500 group-hover:rotate-0">
        <div className="flex items-center justify-between border-b border-black/10 pb-3">
          <p className="text-xs font-bold">Sprint board</p>
          <span className="h-6 w-16 bg-[#3155f5]" />
        </div>
        <div className="grid grid-cols-3 gap-2 pt-3">
          {["Backlog", "In progress", "Review"].map((column, columnIndex) => (
            <div key={column} className="border border-black/10 bg-white p-2">
              <p className="font-mono text-[7px] text-black/45">{column}</p>
              {[0, 1].map((item) => (
                <div
                  key={item}
                  className={`mt-2 h-14 border border-black/10 p-2 ${item === 0 && columnIndex === 1 ? "border-l-2 border-l-[#3155f5]" : ""}`}
                >
                  <span className="block h-1.5 w-2/3 bg-black/15" />
                  <span className="mt-3 block h-1.5 w-1/2 bg-black/10" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AiResumePreview() {
  return (
    <div className="relative h-64 overflow-hidden border-b border-black/10 bg-[#e8e8f4] p-5 sm:h-72 sm:p-7">
      <div className="project-grid absolute inset-0 opacity-30" />
      <div className="relative mx-auto grid h-full max-w-lg grid-cols-[0.8fr_1.2fr] gap-3">
        <div className="border border-black/10 bg-[#f9f8f3] p-3 shadow-[6px_6px_0_rgba(49,85,245,0.12)]">
          <p className="font-mono text-[8px] uppercase tracking-wider text-black/45">
            Resume match
          </p>
          <div className="mx-auto mt-5 flex h-20 w-20 items-center justify-center rounded-full border-[6px] border-[#3155f5]/20 border-t-[#3155f5] text-xl font-semibold">
            82%
          </div>
          <p className="mt-4 text-center text-[9px] font-semibold">
            Strong alignment
          </p>
        </div>
        <div className="border border-black/10 bg-[#f9f8f3] p-3 shadow-[6px_6px_0_rgba(23,23,20,0.08)]">
          <p className="font-mono text-[8px] uppercase tracking-wider text-black/45">
            Improvement ideas
          </p>
          {["Relevant skills", "Experience keywords", "Bullet clarity"].map(
            (item, index) => (
              <div
                key={item}
                className="mt-3 border border-black/10 bg-white p-2"
              >
                <p className="text-[9px] font-semibold">{item}</p>
                <div
                  className={`mt-2 h-1.5 ${index === 0 ? "w-5/6" : index === 1 ? "w-2/3" : "w-3/4"} bg-[#3155f5]/30`}
                />
              </div>
            ),
          )}
        </div>
      </div>
    </div>
  );
}

export function BentoGrid() {
  return (
    <section
      id="projects"
      className="scroll-mt-24 mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8"
    >
      <div className="mb-10 flex flex-col justify-between gap-4 border-b border-black/10 pb-8 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#3155f5]">
            03 / Selected work
          </p>
          <h2 className="font-display mt-4 max-w-2xl text-4xl leading-[1.02] sm:text-6xl">
            Products built for real workflows.
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-6 text-black/55">
          Interfaces, application logic, and databases designed as one cohesive
          system rather than separate pieces.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {projects.map((project) => {
          const isFeatured = project.kind === "hospital";
          return (
            <article
              key={project.number}
              className={`group overflow-hidden border border-black/15 bg-[#f9f8f3] transition-transform duration-300 hover:-translate-y-1 ${isFeatured ? "lg:col-span-2" : ""}`}
            >
              {project.kind === "hospital" && <HospitalPreview />}
              {project.kind === "workspace" && <WorkspacePreview />}
              {project.kind === "ai" && <AiResumePreview />}

              <div
                className={`p-6 sm:p-8 ${isFeatured ? "lg:grid lg:grid-cols-[1fr_0.72fr] lg:gap-10" : ""}`}
              >
                <div>
                  <div className="mb-5 flex items-center justify-between font-mono text-[10px] text-black/40">
                    <span>{project.number}</span>
                    <span className="h-px w-16 bg-black/15" />
                  </div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#3155f5]">
                    {project.eyebrow}
                  </p>
                  <h3 className="font-display mt-3 max-w-2xl text-3xl leading-tight sm:text-4xl">
                    {project.title}
                  </h3>
                  <p className="mt-4 max-w-2xl text-sm leading-6 text-black/55">
                    {project.description}
                  </p>
                </div>

                <div className={`mt-7 ${isFeatured ? "lg:mt-12" : ""}`}>
                  <ul className="space-y-2 text-sm leading-6 text-black/70">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex gap-3">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#3155f5]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="border border-black/10 px-2.5 py-1 font-mono text-[10px] text-black/55"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                  {(project.demo || project.github) && (
                    <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-semibold text-[#3155f5] hover:text-[#2444cc]"
                        >
                          View live project
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-semibold text-[#3155f5] hover:text-[#2444cc]"
                        >
                          View source on GitHub
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
