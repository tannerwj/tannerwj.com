export const site = {
  name: "Tanner Johnson",
  domain: "tannerwj.com",
  url: "https://tannerwj.com",
  title: "Tanner Johnson — Curious by Nature",
  description:
    "I’m Tanner Johnson. I live in Utah and love figuring out how complex systems work, from the way families coordinate to how people and AI work together.",
  location: "Utah, USA",
  ogImage: "/og.png",
};

export const nav = [
  { href: "/projects/", label: "Projects" },
  { href: "/about/", label: "About" },
  { href: "/links/", label: "Links" },
];

export const shareOrigin = import.meta.env?.MODE === "beta" ? "https://beta.tannerwj.com" : site.url;
