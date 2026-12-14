export const site = {
  name: "Tanner Johnson",
  domain: "tannerwj.com",
  url: "https://tannerwj.com",
  title: "Tanner Johnson — Principal Engineer",
  description:
    "Tanner Johnson is a principal engineer in Utah, focused on large-scale security, architecture, and AI orchestration.",
  role: "Principal Engineer",
  location: "Utah, USA",
  ogImage: "/og.png",
};

export const nav = [
  { href: "/projects/", label: "Projects" },
  { href: "/about/", label: "About" },
  { href: "/links/", label: "Links" },
];

export const shareOrigin = import.meta.env?.MODE === "beta" ? "https://beta.tannerwj.com" : site.url;
