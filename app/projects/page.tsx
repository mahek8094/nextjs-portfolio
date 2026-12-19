import LikeCounter from "@/app/components/LikeCounter";

type ProjectItem = {
  id: string;
  title: string;
  summary: string;
  stack: string[];
};

const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "devvault",
    title: "DevVault",
    summary: "Bookmark and snippet manager with structured tagging and PostgreSQL/Prisma persistence.",
    stack: ["Next.js", "Prisma", "PostgreSQL"],
  },
  {
    id: "mediassist",
    title: "MediAssist",
    summary: "Guided health Q&A interface with BMI calculation and clean prompt routing.",
    stack: ["TypeScript", "API Routes", "Tailwind"],
  },
  {
    id: "tour-planner",
    title: "AI Tour Planner",
    summary: "Day-by-day travel itinerary builder focused on budget and route pacing.",
    stack: ["React", "Node.js", "LLM APIs"],
  },
];

export default function ProjectsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Featured Projects
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          Server-rendered project list with interactive client-side upvotes.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {FEATURED_PROJECTS.map((project) => (
          <article
            key={project.id}
            className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/70 p-5"
          >
            <div className="space-y-3">
              <h2 className="text-lg font-semibold text-white">{project.title}</h2>
              <p className="text-sm leading-relaxed text-slate-300">
                {project.summary}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded bg-slate-800 px-2 py-0.5 text-xs text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <LikeCounter />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}