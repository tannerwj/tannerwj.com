import { execFileSync } from "node:child_process";
import { projects } from "../src/data/projects.ts";
import { site } from "../src/data/site.ts";

const read = (cmd, ...args) =>
  JSON.parse(execFileSync(cmd, args, { encoding: "utf8", maxBuffer: 16 * 1024 * 1024 }));
const key = (name) =>
  name
    .normalize("NFD")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
const known = new Set([key(site.domain)]);
for (const { name, url } of projects) {
  const { hostname, pathname } = new URL(url);
  known.add(key(name));
  if (hostname === "github.com") known.add(key(pathname.split("/").pop()));
  else {
    known.add(key(hostname));
    known.add(key(hostname.replace(/^www\./, "").split(".")[0]));
  }
}

function pages(command, size) {
  const rows = [];
  for (let page = 1; ; page++) {
    const batch = read("cf", ...command, "--page", String(page), "--per-page", String(size));
    rows.push(...batch);
    if (batch.length < size) return rows;
  }
}

const candidates = [];
function review(source, name, date) {
  if (!known.has(key(name)) && !/(^|[.-])(beta|dev|staging|preview|test)([.-]|$)/i.test(name)) {
    candidates.push([date?.slice(0, 10) ?? "", source, name].join("\t"));
  }
}

const repos = read(
  "gh",
  "api",
  "--paginate",
  "--slurp",
  "users/tannerwj/repos?per_page=100&type=owner",
).flat();
for (const repo of repos) {
  if (!repo.private && !repo.fork && !repo.archived) review("GitHub", repo.name, repo.pushed_at);
}
for (const project of pages(["pages", "list"], 10)) {
  if (!project.domains.some((host) => known.has(key(host))))
    review("Pages", project.name, project.canonical_deployment?.created_on);
}
for (const worker of pages(["workers", "scripts", "search"], 100))
  review("Worker", worker.script_name, worker.modified_on);

console.log("Possible additions by last activity. Review visibility before publishing.");
console.log(candidates.sort().reverse().join("\n"));
