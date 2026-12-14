import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import { extname, join, normalize } from "node:path";

const dist = join(import.meta.dirname, "..", "dist");

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
};

const headers = {};
let globalRule = false;
for (const line of readFileSync(join(dist, "_headers"), "utf8").split("\n")) {
  if (!line.trim() || line.trimStart().startsWith("#")) continue;
  if (!line.startsWith(" ")) {
    globalRule = line.trim() === "/*";
    continue;
  }
  const match = line.trim().match(/^([^:]+):\s*(.*)$/);
  if (globalRule && match) headers[match[1]] = match[2];
}

const redirects = new Map();
for (const line of readFileSync(join(dist, "_redirects"), "utf8").split("\n")) {
  const [from, to, status] = line.trim().split(/\s+/);
  if (!to || from.startsWith("#") || /[*:]/.test(from)) continue;
  redirects.set(from, { to, status: Number(status) || 301 });
}

function resolveFile(pathname) {
  const clean = normalize(decodeURIComponent(pathname)).replace(/^(\.\.[/\\])+/, "");
  const direct = join(dist, clean);
  if (existsSync(direct) && statSync(direct).isFile()) return direct;
  const index = join(dist, clean, "index.html");
  if (existsSync(index)) return index;
  return null;
}

export const server = createServer((req, res) => {
  const url = new URL(req.url || "/", "http://localhost");
  for (const [k, v] of Object.entries(headers)) res.setHeader(k, v);
  const rule = redirects.get(url.pathname);
  if (rule) {
    res.statusCode = rule.status;
    res.setHeader("Location", rule.to);
    res.end();
    return;
  }
  const file = resolveFile(url.pathname);
  if (file) {
    res.setHeader("Content-Type", TYPES[extname(file)] || "application/octet-stream");
    res.end(readFileSync(file));
  } else {
    res.statusCode = 404;
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    const notFound = join(dist, "404.html");
    res.end(existsSync(notFound) ? readFileSync(notFound) : "not found");
  }
});

if (import.meta.main) {
  const port = Number(process.env.PORT || 4321);
  server.listen(port, "127.0.0.1", () => {
    console.log(`Preview at http://127.0.0.1:${server.address().port}`);
  });
}
