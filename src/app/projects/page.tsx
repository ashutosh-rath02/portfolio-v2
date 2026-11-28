import { getRankedProjects } from "@/lib/projects-ranked";
import ProjectsExplorer from "./explorer";

export const metadata = { title: "Projects | Ashutosh Rath" };

export default async function AllProjects() {
  const projects = await getRankedProjects();
  return <ProjectsExplorer projects={projects} />;
}
