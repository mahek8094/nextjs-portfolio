import Link from "next/link";

export default function HomePage() {
  return (
    <section className="space-y-6 py-8">
      <p className="text-xs uppercase tracking-widest text-emerald-400">
        Full Stack AI Developer
      </p>
      <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
        Building practical web apps with AI workflows.
      </h1>
      <p className="max-w-2xl text-base leading-relaxed text-slate-300">
        I work across React, Next.js, Node.js, SQL/Prisma, and applied AI features.
        My focus is shipping clean interfaces backed by reliable APIs and clear
        Server/Client boundaries.
      </p>
      <div className="pt-2">
        <Link
          href="/projects"
          className="inline-flex items-center rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-medium text-slate-950 hover:bg-emerald-400 transition-colors"
        >
          View Projects
        </Link>
      </div>
    </section>
  );
}