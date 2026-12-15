import type { APIRoute } from "astro";
import { socials } from "../data/links";
import { edgeProjects, featuredProjects, projects, type Project } from "../data/projects";

const oneLine = (p: Project) => {
  const first = p.description.split(/(?<=[.!?])\s/)[0];
  return `- **${p.name}** — ${p.url} — ${first}`;
};

export const GET: APIRoute = () => {
  const clients = projects.filter((p) => p.category === "client");
  const more = projects.filter(
    (p) =>
      !featuredProjects.some((featured) => featured.url === p.url) &&
      !edgeProjects.includes(p) &&
      p.category !== "client",
  );

  const lines = [
    "# tannerwj.com",
    "",
    "> Tanner Johnson — Curious by Nature",
    "> Always learning, building, and expanding what I’m capable of.",
    "",
    "## About",
    "",
    "I’m Tanner. I live in Utah, and I’m endlessly curious. I value agency — the ability",
    "to take an idea, figure out what it takes, and make it happen. I love tracing",
    "how small changes ripple through complex systems, from a family calendar",
    "to the ways people and AI work together.",
    "",
    "- Home: https://tannerwj.com/",
    "- About: https://tannerwj.com/about",
    "- Links (link-in-bio): https://tannerwj.com/links",
    "",
    "## Projects",
    "",
    "Full filterable index: https://tannerwj.com/projects",
    "",
    "### Selected work",
    "",
    ...featuredProjects.map(oneLine),
    "",
    "### The Edge projects",
    "",
    ...edgeProjects.map(oneLine),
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
