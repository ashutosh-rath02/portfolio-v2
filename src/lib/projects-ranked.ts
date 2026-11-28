import { projectsData, type Project } from "../../content/projects";
import snapshot from "../../content/github-stats.json";

export type RankedProject = Project & {
  stars: number;
  forks: number;
  score: number;
};

type Stats = { stars: number; forks: number };
const fallback = snapshot as Record<string, Stats>;

function repoOf(p: Project): string | null {
  const m = p.github?.match(/github\.com\/([^/]+\/[^/]+)/);
  return m ? m[1] : null;
}

/** Live counts from GitHub, cached for 6 hours. Falls back to the snapshot. */
async function liveStats(repo: string): Promise<Stats> {
  try {
    const res = await fetch(`https://api.github.com/repos/${repo}`, {
      next: { revalidate: 21600 },
      headers: {
        Accept: "application/vnd.github+json",
        ...(process.env.GITHUB_TOKEN
          ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
          : {}),
      },
    });
    if (!res.ok) throw new Error(String(res.status));
    const d = await res.json();
    return { stars: d.stargazers_count ?? 0, forks: d.forks_count ?? 0 };
  } catch {
    return fallback[repo] ?? { stars: 0, forks: 0 };
  }
}

/** All projects with stars and forks, best first. */
export async function getRankedProjects(): Promise<RankedProject[]> {
  const ranked = await Promise.all(
    projectsData.map(async (p) => {
      const repo = repoOf(p);
      const { stars, forks } = repo
        ? await liveStats(repo)
        : { stars: 0, forks: 0 };
      return { ...p, stars, forks, score: stars + forks + (p.priority ?? 0) };
    })
  );
  return ranked.sort((a, b) => b.score - a.score);
}
