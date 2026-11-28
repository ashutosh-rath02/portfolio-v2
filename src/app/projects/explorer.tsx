"use client";
import { useState } from "react";
import ProjectItem from "@/components/ProjectItem";
import type { RankedProject } from "@/lib/projects-ranked";

type Sort = "top" | "stars";

export default function ProjectsExplorer({
  projects,
}: {
  projects: RankedProject[];
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const [sort, setSort] = useState<Sort>("top");

  const counts = new Map<string, number>();
  projects.forEach((p) =>
    p.tech.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1))
  );
  const filters = Array.from(counts.entries())
    .filter(([, n]) => n > 1)
    .sort((a, b) => b[1] - a[1])
    .map(([t]) => t);

  const visible = projects
    .filter((p) => !selected || p.tech.includes(selected))
    .sort((a, b) =>
      sort === "stars"
        ? b.stars - a.stars || b.forks - a.forks || b.score - a.score
        : b.score - a.score
    );

  const stars = projects.reduce((n, p) => n + p.stars, 0);
  const forks = projects.reduce((n, p) => n + p.forks, 0);

  const pill = (active: boolean) =>
    `rounded-full border px-3 py-1 text-sm transition-colors ${
      active
        ? "border-brand bg-brand text-background"
        : "text-muted-foreground hover:border-brand hover:text-brand"
    }`;

  return (
    <div className="mt-12 w-full">
      <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
        Projects
      </h1>
      <p className="mt-2 text-muted-foreground">
        {projects.length} projects · {stars} stars · {forks} forks on GitHub
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        <span className="mr-1 text-sm text-muted-foreground">Sort</span>
        <button className={pill(sort === "top")} onClick={() => setSort("top")}>
          Top picks
        </button>
        <button
          className={pill(sort === "stars")}
          onClick={() => setSort("stars")}
        >
          Most starred
        </button>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="mr-1 text-sm text-muted-foreground">Tech</span>
        {[null, ...filters].map((tech) => (
          <button
            key={tech ?? "all"}
            onClick={() => setSelected(tech)}
            className={pill(selected === tech)}
          >
            {tech ?? "All"}
          </button>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
        {visible.map((project, i) => (
          <ProjectItem
            key={project.title}
            project={project}
            badge={i === 0 && !selected ? "Most starred" : undefined}
          />
        ))}
      </div>
    </div>
  );
}
