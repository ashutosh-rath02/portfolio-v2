import { IconGitFork, IconStar } from "@tabler/icons-react";
import type { RankedProject } from "@/lib/projects-ranked";

const linkClass =
  "text-sm font-medium text-brand underline-offset-4 hover:underline";

function Stat({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: number;
  label: string;
}) {
  return (
    <span
      title={`${value} ${label}`}
      className="inline-flex items-center gap-1 rounded-full border border-brand/40 bg-brand/10 px-2.5 py-1 text-sm font-semibold tabular-nums"
    >
      {icon}
      {value}
    </span>
  );
}

export default function ProjectItem({
  project,
  badge,
}: {
  project: RankedProject;
  badge?: string;
}) {
  const hasStats = project.stars > 0 || project.forks > 0;
  const popular = project.stars + project.forks >= 20;

  return (
    <article
      className={`group flex flex-col rounded-xl border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-brand/60 hover:shadow-lg hover:shadow-brand/5 ${
        popular ? "border-brand/50" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-brand">
            {project.category}
          </p>
          <h3 className="mt-1 text-lg font-semibold">{project.title}</h3>
        </div>
        {hasStats && (
          <div className="flex shrink-0 gap-1.5">
            {project.stars > 0 && (
              <Stat
                label="stars"
                value={project.stars}
                icon={<IconStar className="h-4 w-4 text-yellow-500" />}
              />
            )}
            {project.forks > 0 && (
              <Stat
                label="forks"
                value={project.forks}
                icon={<IconGitFork className="h-4 w-4" />}
              />
            )}
          </div>
        )}
      </div>
      {badge && (
        <span className="mt-2 w-fit rounded-md bg-brand px-2 py-0.5 text-xs font-semibold text-background">
          {badge}
        </span>
      )}
      <p className="mt-3 flex-grow text-sm leading-relaxed text-muted-foreground">
        {project.description}
      </p>
      <ul className="mt-4 flex flex-wrap gap-1.5">
        {project.tech.map((t) => (
          <li
            key={t}
            className="rounded-md border bg-transparent px-2 py-0.5 text-xs text-muted-foreground"
          >
            {t}
          </li>
        ))}
      </ul>
      {(project.url || project.github) && (
        <div className="mt-4 flex gap-4">
          {project.url && (
            <a
              className={linkClass}
              href={project.url}
              target="_blank"
              rel="noreferrer"
            >
              Live ↗
            </a>
          )}
          {project.github && (
            <a
              className={linkClass}
              href={project.github}
              target="_blank"
              rel="noreferrer"
            >
              Code ↗
            </a>
          )}
        </div>
      )}
    </article>
  );
}
