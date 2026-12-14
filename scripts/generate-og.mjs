import { mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "playwright";
import { linkGroups, linkSlug } from "../src/data/links.ts";

const root = join(import.meta.dirname, "..");
const items = linkGroups.flatMap(({ items }) => items);

function font(name) {
  const file = join(
    root,
    "node_modules",
    "@fontsource-variable",
    name,
    "files",
    `${name}-latin-wght-normal.woff2`,
  );
  return `data:font/woff2;base64,${readFileSync(file, "base64")}`;
}

const grotesk = font("space-grotesk");
const mono = font("jetbrains-mono");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function page({ profile = false, kicker, title, titleSize = 118, perk = "", blurb = "", footer }) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
    @font-face { font-family: "Space Grotesk"; src: url("${grotesk}") format("woff2"); font-weight: 300 700; }
    @font-face { font-family: "JetBrains Mono"; src: url("${mono}") format("woff2"); font-weight: 100 800; }
    * { margin: 0; box-sizing: border-box; }
    body {
      width: 1200px; height: 630px; overflow: hidden;
      background: #080c11; color: #f2f6f5;
      font-family: "Space Grotesk", sans-serif;
      background-image: radial-gradient(720px 420px at 96% 15%, rgba(136,245,219,.20), transparent 65%);
      padding: 64px 72px; display: flex; flex-direction: column;
    }
    body::before {
      content: ""; position: absolute; right: 76px; top: 79px; width: 275px; height: 275px;
      border-radius: 50%; background: linear-gradient(#ecfff9,#88f5db,#277975);
      mask-image: linear-gradient(black 23%,transparent 95%), repeating-linear-gradient(transparent 0 3px,black 3px 6px);
    }
    body:not(.profile)::before { display: none; }
    .kicker,.mid,.foot { position: relative; }
    .kicker { font-family: "JetBrains Mono", monospace; font-size: 27px; color: #8c9ca9; display: flex; align-items: center; gap: 14px; }
    .dot { width: 15px; height: 15px; border-radius: 50%; background: #88f5db; box-shadow: 0 0 18px 3px rgba(136,245,219,.75); flex: none; }
    .kicker b { color: #a1adb9; font-weight: 500; }
    .mid { flex: 1; display: flex; flex-direction: column; justify-content: center; gap: 30px; }
    h1 { font-size: ${titleSize}px; font-weight: 650; letter-spacing: -0.055em; line-height: 1.02; }
    .perk {
      align-self: flex-start; font-family: "JetBrains Mono", monospace; font-size: 31px;
      color: #88f5db; background: rgba(136,245,219,.12);
      border: 1.5px solid rgba(136,245,219,.45); border-radius: 999px; padding: 13px 30px;
    }
    .blurb { font-size: 37px; line-height: 1.38; color: #a1adb9; max-width: 1020px;
      display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
    .foot { font-family: "JetBrains Mono", monospace; font-size: 25px; color: #8c9ca9; display: flex; justify-content: space-between; }
    .foot .name { color: #a1adb9; }
  </style></head><body class="${profile ? "profile" : ""}">
    <div class="kicker"><span class="dot"></span><span>${kicker}</span></div>
    <div class="mid">
      <h1>${title}</h1>
      ${perk ? `<div class="perk">${esc(perk)}</div>` : ""}
      ${blurb ? `<div class="blurb">${esc(blurb)}</div>` : ""}
    </div>
    <div class="foot"><span class="name">${footer}</span><span>tannerwj.com</span></div>
  </body></html>`;
}

const jobs = [
  {
    out: join(root, "public", "og.png"),
    html: page({
      profile: true,
      kicker: "<b>tannerwj</b>.com",
      title: `Tanner<br>Johnson<span style="color:#88f5db">.</span>`,
      titleSize: 132,
      blurb: "Principal engineer in Utah",
      footer: "Security · Architecture · AI orchestration",
    }),
  },
  {
    out: join(root, "public", "og", "links.png"),
    html: page({
      kicker: "<b>tannerwj.com</b>/links",
      title: "Stuff I actually<br>recommend",
      titleSize: 100,
      blurb: "Referral links for the services I use — in most cases they come with a perk for you too.",
      footer: "Tanner Johnson · Links",
    }),
  },
  ...items.map((item) => ({
    out: join(root, "public", "og", `${linkSlug(item.name)}.png`),
    html: page({
      kicker: "<b>tannerwj.com</b>/links",
      title: esc(item.name),
      titleSize: item.name.length > 14 ? 92 : 118,
      perk: item.perk,
      blurb: item.blurb,
      footer: "Tanner Johnson recommends",
    }),
  })),
];

mkdirSync(join(root, "public", "og"), { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || undefined,
  args: ["--force-color-profile=srgb"],
});

try {
  const pg = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  for (const job of jobs) {
    await pg.setContent(job.html);
    await pg.evaluate(() => document.fonts.ready);
    await pg.screenshot({ path: job.out });
  }
  console.log(`Generated ${jobs.length} share images.`);
} finally {
  await browser.close();
}
