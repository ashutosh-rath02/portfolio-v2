import Link from "next/link";
import { getRankedProjects } from "@/lib/projects-ranked";
import ProjectItem from "./ProjectItem";
import SectionHeading from "./SectionHeading";

async function Projects() {
  const ranked = await getRankedProjects();
  const top = ranked.slice(0, 6);
  const stars = ranked.reduce((n, p) => n + p.stars, 0);
  const forks = ranked.reduce((n, p) => n + p.forks, 0);

  return (
    <section className="mt-24 w-full">
      <SectionHeading
        title="Top projects"
        subtitle={`Ranked by GitHub stars and forks, then by impact. ${stars} stars and ${forks} forks across my open-source work.`}
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {top.map((project, i) => (
          <ProjectItem
            key={project.title}
            project={project}
            badge={i === 0 ? "Most starred" : undefined}
          />
        ))}
      </div>
      <div className="mt-8">
        <Link
          href="/projects"
          className="text-sm font-medium text-brand underline-offset-4 hover:underline"
        >
          View all {ranked.length} projects →
        </Link>
      </div>
    </section>
  );
}

export default Projects;
