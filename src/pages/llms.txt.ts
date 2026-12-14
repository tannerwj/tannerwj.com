import type { APIRoute } from "astro";
import { socials } from "../data/links";
import { featuredProjects, projects, type Project } from "../data/projects";

const oneLine = (p: Project) => {
  const first = p.description.split(/(?<=[.!?])\s/)[0];
  return `- **${p.name}** — ${p.url} — ${first}`;
};

export const GET: APIRoute = () => {
  const clients = projects.filter((p) => p.category === "client");
  const more = projects.filter((p) => !p.featured && p.category !== "client");

  const lines = [
    "# tannerwj.com",
    "",
    "> Personal site of Tanner Johnson — principal engineer in Utah.",
    "> Focused on large-scale security, architecture, and AI orchestration.",
    "",
    "## About",
    "",
    "Tanner Johnson is a principal engineer in Utah focused on large-scale",
    "security, architecture, and AI orchestration. Side projects — apps,",
    "trading toys, games, comics, star charts — go from idea to live URL fast.",
    "",
    "- Home: https://tannerwj.com/",
    "- About: https://tannerwj.com/about",
    "- Links (link-in-bio): https://tannerwj.com/links",
    "",
    "## Projects",
    "",
    "Full filterable index: https://tannerwj.com/projects",
    "",
    "### Flagships",
    "",
    ...featuredProjects.map(oneLine),
    "",
    "### More",
    "",
    ...more.map(oneLine),
    "",
    "### Client work",
    "",
    clients.map((p) => `- ${p.url}`).join(" — "),
    "",
    "## Contact / socials",
    "",
    ...socials.map(({ name, url }) => `- ${name}: ${url}`),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
