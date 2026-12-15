import { random } from "./random";

const turn = Math.PI * 2;
const { sin, cos } = Math;
function draw(c: HTMLCanvasElement) {
  const index = Number(c.dataset.index);
  const shape = index % 6;
  const seed = Number(c.dataset.seed);
  const rand = random(seed);
  const hue = [204, 22, 267, 159, 336, 43, 184, 238, 14][index % 9] + rand() * 15;
  const ctx = c.getContext("2d")!;
  const W = (c.width = 800),
    H = (c.height = 320);
  const glow = ctx.createRadialGradient(400, 165, 0, 400, 165, 460);
  glow.addColorStop(0, `hsl(${hue},58%,27%)`);
  glow.addColorStop(1, `hsl(${hue + 16},52%,8%)`);
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);
  ctx.translate(400, 160);
  ctx.rotate(-0.22 + rand() * 0.4);
  ctx.globalCompositeOperation = "lighter";
  const phase = rand() * turn,
    k = 2 + Math.floor(rand() * 3);
  for (let i = 0; i < 98; i++) {
    const t = i / 97,
      a = t * turn;
    ctx.beginPath();
    if (shape === 0) {
      ctx.ellipse(0, 0, 248, 59 + (1 + cos(a * k)) * 22, a * 0.5, 0, turn);
    } else if (shape === 1) {
      ctx.ellipse(370 * t - 185, 47 * sin(a + phase), 65, 136, 1.35 * t - 0.66, 0, turn);
    } else if (shape === 2) {
      ctx.ellipse(114 * cos(a), 61 * sin(a), 124, 42, a * 1.5, 0, turn);
    } else if (shape === 3) {
      for (let j = 0; j <= 180; j++) {
        const x = j / 180;
        ctx.lineTo(
          x * 960 - 480,
          (t - 0.5) * 236 + 67 * sin(8 * x + 3 * t + phase) + 26 * cos(19 * x + 5 * t),
        );
      }
    } else if (shape === 4) {
      ctx.roundRect(-120, -120, 240, 240, 18 + t * 22);
      ctx.rotate(0.017);
      ctx.scale(0.992, 0.992);
    } else {
      for (let j = 0; j <= 180; j++) {
        const x = (j / 180) * turn;
        const r = 143 + 56 * cos(k * x + a + phase);
        ctx.lineTo(1.42 * r * cos(x), 0.84 * r * sin(x) + 26 * sin(a));
      }
    }
    ctx.strokeStyle = `hsla(${hue + 48 * t - 24},88%,${64 + 20 * sin(a + phase)}%,.52)`;
    ctx.lineWidth = 1.18;
    ctx.stroke();
  }
  ctx.resetTransform();
  ctx.globalCompositeOperation = "source-over";
  for (let i = 0; i < 16500; i++) {
    ctx.fillStyle = rand() < 0.5 ? "#ffffff20" : "#0002";
    ctx.fillRect(rand() * W, rand() * H, 1.3, 1.3);
  }
}

const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      draw(entry.target as HTMLCanvasElement);
      observer.unobserve(entry.target);
    }
  },
  { rootMargin: "240px" },
);
customElements.define(
  "project-print",
  class extends HTMLElement {
    connectedCallback() {
      observer.observe(this.querySelector("canvas")!);
    }
    disconnectedCallback() {
      observer.unobserve(this.querySelector("canvas")!);
    }
  },
);
