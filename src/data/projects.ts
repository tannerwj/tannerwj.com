type Category = "source" | "app" | "tool" | "game" | "experiment" | "site" | "client";

export interface Project {
  name: string;
  url: string;
  description: string;
  category: Category;
  tags: string[];
  alias?: string;
  icon?: "graph" | "mail" | "analytics" | "key";
}

export const CATEGORIES: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "source", label: "Open source" },
  { id: "app", label: "Apps" },
  { id: "tool", label: "Tools" },
  { id: "game", label: "Games" },
  { id: "experiment", label: "Experiments" },
  { id: "site", label: "Sites" },
  { id: "client", label: "Client work" },
];

export const projects: Project[] = [
  {
    name: "Edge Graph",
    icon: "graph",
    url: "https://github.com/tannerwj/edge-graph-db",
    description:
      "A graph database for tracing dependencies, from a single service to everything that relies on it.",
    category: "source",
    tags: ["Database", "Cloudflare", "MCP"],
  },
  {
    name: "Edge Mail",
    icon: "mail",
    url: "https://github.com/tannerwj/edge-mail",
    description: "A self-hosted inbox for all your domains, with shared mailboxes and private drafts.",
    category: "source",
    tags: ["Email", "Cloudflare"],
  },
  {
    name: "Edge Webmaster",
    icon: "analytics",
    url: "https://github.com/tannerwj/edge-webmaster",
    description: "Check search traffic and page speed, then choose which sites your AI agents can access.",
    category: "source",
    tags: ["Analytics", "Cloudflare", "MCP"],
  },
  {
    name: "Poké Royale",
    url: "https://poke-royale.tannerwj.com",
    description:
      "Explore a procedurally generated harbor solo or with friends. Board the tram, hunt for relics and race for the ferry.",
    category: "game",
    tags: ["Multiplayer", "3D"],
  },
  {
    name: "GetPreparedStuff",
    url: "https://getpreparedstuff.com",
    description:
      "A household preparedness calculator that shows the math and sources behind each recommendation.",
    category: "site",
    tags: ["Planning", "Calculator"],
  },
  {
    name: "Woodman Enrichment Academy",
    url: "https://woodmanacademy.com",
    description: "A directory of hands-on classes and clubs for kids in Gilbert, Arizona.",
    category: "client",
    tags: ["Education"],
  },
  {
    name: "Abacus",
    url: "https://github.com/tannerwj/abacus",
    description:
      "A TypeScript toolkit that checks the same code quality rules and bundle size limits locally and in CI.",
    category: "source",
    tags: ["TypeScript", "CLI"],
  },
  {
    name: "Engineering Handbook",
    url: "https://github.com/tannerwj/engineering-handbook",
    description: "Engineering standards organized by task, language and deployment platform.",
    category: "source",
    tags: ["Documentation"],
  },
  {
    name: "Maestro",
    url: "https://github.com/tannerwj/maestro",
    description:
      "A self-hosted scheduler that sends work from issue trackers to coding agents and routes approvals back to people.",
    category: "source",
    tags: ["AI", "Orchestration"],
  },
  {
    name: "Personal Color",
    url: "https://color.tannerwj.com",
    description: "Build outfits and capsule wardrobes from the clothes you already own.",
    category: "app",
    tags: ["Style", "AI"],
  },
  {
    name: "Spamouflage",
    url: "https://spamouflage.email",
    description: "Create a separate email alias for each signup to see where unwanted mail comes from.",
    category: "app",
    tags: ["Email", "Privacy"],
  },
  {
    name: "NotionMovies",
    url: "https://notionmovies.com",
    description: "Organize a movie collection inside Notion.",
    category: "app",
    tags: ["Film", "Notion"],
  },
  {
    name: "Japanese Flashcards",
    url: "https://japanese-flash.tannerwj.dev",
    description: "A quick way to practice Japanese, one flashcard at a time.",
    category: "tool",
    tags: ["Language"],
  },
  {
    name: "Cars Trivia",
    url: "https://cars.tannerwj.com",
    description: "A movie quiz for fans of Cars, with three levels of difficulty.",
    category: "game",
    tags: ["Trivia"],
  },
  {
    name: "Prime Radiant",
    url: "https://github.com/tannerwj/prime-radiant",
    description: "A knowledge base that lets AI agents search and connect notes in an Obsidian vault.",
    category: "source",
    tags: ["AI", "Knowledge"],
  },
  {
    name: "Audible MCP",
    url: "https://github.com/tannerwj/audible-mcp",
    description: "Give an agent read access to an authenticated Audible library.",
    category: "source",
    tags: ["Books", "MCP"],
  },
  {
    name: "Hardcover MCP",
    url: "https://github.com/tannerwj/hardcover-mcp",
    description: "An MCP server for exploring books and reading data through the Hardcover GraphQL API.",
    category: "source",
    tags: ["Books", "MCP"],
  },
  {
    name: "SwiftOOT",
    url: "https://github.com/tannerwj/SwiftOOT",
    description: "A native macOS reimplementation of Ocarina of Time built with Swift and Metal.",
    category: "source",
    tags: ["Swift", "Games"],
  },
  {
    name: "Two Jacks Thursdays",
    url: "https://github.com/tannerwj/twojacksthursdays",
    description: "The code behind a weekly group pizza order, from sign-ups to payment tracking.",
    category: "source",
    tags: ["Web", "Food"],
  },
  {
    name: "Novel Adaptations",
    url: "https://noveladaptations.com",
    description: "Track books on their way to the screen, from the first rights deal to opening night.",
    category: "app",
    tags: ["Books", "AI", "Community"],
  },
  {
    name: "Our Family Brain",
    url: "https://ourfamilybrain.com",
    description:
      "One place for the family calendar, meals, chores and notes, shared with everyone’s AI assistants.",
    category: "app",
    tags: ["AI", "Family"],
  },
  {
    name: "Can My Agent",
    url: "https://canmyagent.com",
    description:
      "The prompt directory for the agent era. Every prompt is a short link your AI agent can fetch and run — browse what people have taught their agents to do, and share your own.",
    category: "app",
    tags: ["AI", "Prompts"],
  },
  {
    name: "The Pit",
    url: "https://pit.tannerwj.com",
    description: "Explore how AI agents manage virtual portfolios using live market data.",
    category: "app",
    tags: ["Crypto", "AI", "Game"],
  },
  {
    name: "Triangulum",
    url: "https://stars.tannerwj.com",
    description:
      "A deadpan-serious observatory for filing triangles between real stars. Real ephemerides, Latin names, a persistent registry.",
    category: "experiment",
    tags: ["Astronomy", "Fun"],
  },

  {
    name: "Sweats",
    url: "https://sweats.lol",
    description: "A comic of the absurd.",
    category: "app",
    tags: ["Comics", "Fun"],
  },
  {
    name: "Dual n-Back",
    url: "https://dnb.tannerwj.com",
    description: "The research-backed working-memory workout. Train your brain daily.",
    category: "tool",
    tags: ["Cognition"],
  },
  {
    name: "Learn",
    url: "https://learn.tannerwj.com",
    description: "Bookmarks from X and my own notes, organized into a searchable AI knowledge base.",
    category: "tool",
    tags: ["AI", "Knowledge"],
  },
  {
    name: "Lunch Picker",
    url: "https://lunch.tannerwj.com",
    description: "Decide what's for lunch. Cures decision fatigue.",
    category: "tool",
    tags: ["Fun"],
  },
  {
    name: "Edge IDP",
    alias: "Johnson ID",
    icon: "key",
    url: "https://github.com/tannerwj/edge-idp",
    description:
      "Sign in to your apps with one passkey. I use it to run my own identity provider, Johnson ID.",
    category: "source",
    tags: ["Identity", "OIDC", "Cloudflare"],
  },
  {
    name: "Health",
    url: "https://health.tannerwj.com",
    description: "Personal health, training, and peptide notes.",
    category: "tool",
    tags: ["Health"],
  },

  {
    name: "Mafia",
    url: "https://mafia.tannerwj.com",
    description: "Online multiplayer Mafia party game.",
    category: "game",
    tags: ["Multiplayer", "Fun"],
  },
  {
    name: "Poké Chess",
    url: "https://poke-chess.tannerwj.com",
    description:
      "Draft a team and evolve your Pokémon by merging three of a kind. Battle solo or in lobbies of up to 32.",
    category: "game",
    tags: ["Multiplayer", "Strategy", "Autobattler"],
  },
  {
    name: "Poké Warden",
    url: "https://poke-warden.tannerwj.com",
    description:
      "A Pokémon tower defense in the spirit of the old Warcraft III Element TD maps — three expedition modes, endless and daily runs, cloud saves.",
    category: "game",
    tags: ["Tower defense", "Fun"],
  },
  {
    name: "Poké Crush",
    url: "https://poke-crush.tannerwj.com",
    description:
      "A match-3 where matches hit with real type effectiveness. A 24-level saga, a daily board, and an endless garden — no lives, no energy timers, no shop.",
    category: "game",
    tags: ["Match-3", "Fun"],
  },

  {
    name: "Quantum Double-Slit",
    url: "https://quantum.tannerwj.com",
    description: "Wave-particle duality you can play with. The double-slit experiment, interactive.",
    category: "experiment",
    tags: ["Physics"],
  },
  {
    name: "ASCII Waves",
    url: "https://ascii-waves.tannerwj.com",
    description: "An ocean rendered in ASCII, with far too many controls.",
    category: "experiment",
    tags: ["Fun", "Art"],
  },
  {
    name: "Peptides",
    url: "https://peptides.tannerwj.com",
    description: "Peptides I'm trying or have tried. A personal log.",
    category: "experiment",
    tags: ["Health"],
  },
  {
    name: "Palm Reader",
    url: "https://palm.tannerwj.com",
    description:
      "An AI palm reader — snap a photo of your hand and receive a reading of cosmic significance, plus tarot, birth charts, and daily fortunes. Scientifically unproven, spiritually confident.",
    category: "experiment",
    tags: ["AI", "Fun"],
  },
  {
    name: "FijiBod",
    url: "https://fijibod.com",
    description: "Team fitness tracker for a Fiji trip countdown.",
    category: "experiment",
    tags: ["Fitness", "Fun"],
  },

  {
    name: "Hand Laundry",
    url: "https://handlaundry.com",
    description: "A comprehensive guide to hand-washing clothes.",
    category: "site",
    tags: ["Guide"],
  },
  {
    name: "Humless Sentinel",
    url: "https://humlesssentinel.com",
    description: "Review of the Humless Go Mini solar generator.",
    category: "site",
    tags: ["Review"],
  },

  {
    name: "Peach Cleaning",
    url: "https://peach.cleaning",
    description: "Peachy Clean Windows — professional window cleaning service in Utah.",
    category: "client",
    tags: ["Web"],
  },
  {
    name: "Steven Bartholomew",
    url: "https://stevenbartholomew.com",
    description: "Personal portfolio and professional site.",
    category: "client",
    tags: ["Web"],
  },
  {
    name: "Lily Lane Electrolysis",
    url: "https://lilylaneelectrolysis.com",
    description: "Electrolysis and permanent hair removal services.",
    category: "client",
    tags: ["Web"],
  },
];

export const edgeProjects = projects.filter((p) => p.url.startsWith("https://github.com/tannerwj/edge-"));

const selection = [
  ["Our Family Brain", "brain"],
  ["Novel Adaptations", "novel"],
  ["Poké Chess", "chess"],
  ["Abacus", "abacus"],
] as const;

export const featuredProjects = selection.map(([name, artwork]) => {
  const project = projects.find((p) => p.name === name);
  if (!project) throw new Error(`Missing featured project ${name}`);
  return { ...project, artwork };
});
