const scenes = ["Wasatch Range", "Desert dunes", "Salt flats"];
const tau = Math.PI * 2;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (n: number) => Math.max(0, Math.min(n, 1));
const bell = (n: number) => Math.exp(-n * n);
const smooth = (n: number) => n * n * (3 - 2 * n);

function random(seed: number) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}
const rng = random(997);
const lattice = Float32Array.from({ length: 65536 }, () => rng() - 0.5);
function noise(x: number, z: number) {
  const i = Math.floor(x),
    j = Math.floor(z);
  const u = smooth(x - i),
    v = smooth(z - j);
  const k = i + j * 256;
  return mix(
    mix(lattice[k & 65535], lattice[(k + 1) & 65535], u),
    mix(lattice[(k + 256) & 65535], lattice[(k + 257) & 65535], u),
    v,
  );
}
function rock(x: number, z: number) {
  let height = 0,
    amp = 1;
  for (let i = 0; i < 7; i++) {
    height += (Math.abs(noise(x, z)) - 0.16) * amp;
    const next = x * 1.94 - z * 0.69;
    z = x * 0.69 + z * 1.94;
    x = next;
    amp *= 0.53;
  }
  return height;
}
function surface(x: number, z: number, scene: number) {
  if (scene === 1) {
    const curl = x * 10 + z * 7 + Math.sin(z * 7 + x * 3);
    return (
      0.72 +
      z * 0.29 -
      0.34 * bell((z - 0.32) * 2.7) * (0.55 + 0.45 * Math.sin(curl)) -
      0.095 * Math.sin(x * 16 - z * 5) -
      0.055 * Math.cos(26 * x + 3 * z)
    );
  }
  if (scene === 2) {
    const cliff = 0.18 * bell((x - 0.44) * 7) + 0.24 * bell((x - 1) * 8);
    return (
      0.61 +
      z * 0.39 -
      cliff * bell(z * 14) +
      0.016 * noise(x * 33, z * 95) +
      Math.sin(x * 21 + z * 21) * 0.017 * z +
      0.14 * rock(8 * x, 4 * z) * bell(z * 10)
    );
  }
  const ridge = x + 0.085 * z + 0.055 * noise(x * 6, z * 4);
  const mass = Math.max(0, 1 - Math.abs(ridge - 0.636) * 3.6) ** 1.24;
  const fold = z + 0.08 * Math.sin(12 * x + 2) + 0.12 * noise(x * 10, z * 3);
  const left = bell((x - 0.39 - 0.13 * z) * 8);
  const right = bell((x - 0.93 - 0.12 * z) * 7);
  const peak = Math.max(0, 1 - Math.abs(ridge - 0.59) * 13);
  const summit =
    0.144 * peak * bell((z - 0.22) * 6) +
    0.43 * mass * bell((fold - 0.26) * 3.15) +
    0.205 * left * bell((z - 0.23) * 5) +
    0.285 * right * bell((z - 0.35) * 3);
  const wild = rock((x - 0.62) * (15 - 6 * z) + 5.6 + z * 0.38, 3.7 + z * 4.6);
  return (
    0.63 +
    z * 0.405 -
    summit +
    wild * (0.092 + 0.22 * summit) -
    0.034 * Math.sin(x * 25 + z * 6) -
    0.074 * Math.cos(10 * x - 7 * z) * z
  );
}

class Terrain extends HTMLElement {
  private observer?: ResizeObserver;
  private visibility?: IntersectionObserver;
  private theme?: MutationObserver;
  private cleanup?: AbortController;
  connectedCallback() {
    const signal = (this.cleanup = new AbortController()).signal;
    const terrain = this.querySelector<HTMLElement>(".terrain")!;
    const sky = this.querySelector<HTMLElement>(".sky")!;
    const [prev, next, play] = this.querySelectorAll("button");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let scene = 0,
      stopped = reduced.matches,
      visible = true;
    const paint = () => {
      const W = sky.clientWidth,
        H = sky.clientHeight;
      const scale = Math.min(2, Math.max(1.35, devicePixelRatio), 2400 / W);
      if (!W || !H) return;
      const light = document.documentElement.dataset.theme === "light";
      const stars = random(772);
      const base = light ? "#f5f5ed" : "#080c11";
      const tone = light
        ? ["13,95,94", "150,72,39", "52,74,128"][scene]
        : ["111,238,222", "255,170,112", "156,172,255"][scene];
      const ink = (alpha: number) => `rgba(${tone},${clamp(alpha)})`;
      const layers = Array.from({ length: 4 }, (_, layer) => {
        const sheet = document.createElement("canvas");
        sheet.width = W * scale;
        sheet.height = H * scale;
        sheet.style.setProperty("--depth", String(layer - 1.35));
        const c = sheet.getContext("2d")!;
        c.scale(scale, scale);
        if (!layer) {
          for (let j = 0; j < W * 0.87; j++) {
            const x = stars() * W,
              y = stars() * H * 0.75,
              r = stars() ** 5 * 1.52 + 0.35;
            c.fillStyle = ink(0.18 + stars() * 0.72);
            c.fillRect(x, y, r, r);
          }
          return sheet;
        }
        const cols = Math.min(1000, Math.ceil(W * 1.1)),
          rows = Math.min(220, Math.floor(H * 0.31));
        const begin = [0, 0, 1, Math.floor(rows * 0.54)][layer];
        const end = [0, 1, Math.floor(rows * 0.54), rows][layer];
        const dx = W / cols;
        let prevY = new Float32Array(cols + 1).fill(H);
        for (let row = begin; row < end; row++) {
          const z = row / rows;
          const heights = new Float32Array(cols + 1);
          const line = new Path2D();
          for (let i = 0; i <= cols; i++) {
            const x = i / cols;
            const y =
              layer === 1
                ? 0.548 - 0.085 * Math.sin(x * 13 - 2) + rock(x * 13, 9) * 0.139
                : surface(x, z, scene);
            heights[i] = H * y;
            line.lineTo(i * dx, heights[i]);
          }
          const fill = new Path2D(line);
          fill.lineTo(W, H * 1.25);
          fill.lineTo(0, H * 1.25);
          fill.closePath();
          c.fillStyle = base;
          c.fill(fill);
          if (layer === 1) {
            const haze = c.createLinearGradient(0, H * 0.32, 0, H * 0.78);
            haze.addColorStop(0, ink(0.36));
            haze.addColorStop(1, ink(0));
            c.fillStyle = haze;
            c.fill(fill);
            c.strokeStyle = ink(0.55);
            c.lineWidth = 0.85;
            c.stroke(line);
            continue;
          }
          c.lineWidth = scene === 1 ? 0.95 : 0.77;
          c.strokeStyle = ink((scene === 1 ? 0.82 : 0.72) * (1 - z * 0.62));
          c.stroke(line);
          for (let i = 1; i <= cols; i++) {
            const y = heights[i],
              x = i * dx;
            const rise = (heights[i - 1] - y) / dx;
            const range = Math.min(24, prevY[i] - y);
            const glow = clamp((0.45 + rise * 0.28 + (0.67 - y / H) * 0.8) * (1 - 0.6 * z));
            if (range > 0 && row > begin) {
              if (i % 4 === 0) {
                c.beginPath();
                c.moveTo(x, y);
                c.lineTo(x + (0.64 - x / W) * range * 0.6, prevY[i]);
                c.strokeStyle = ink(0.1 + glow * 0.35);
                c.lineWidth = 0.48;
                c.stroke();
              }
              const n = scene === 1 ? 1 : (range * 1.12 + 1) * glow;
              c.fillStyle = ink(0.25 + glow * 0.67);
              for (let j = 0; j < n; j++) {
                const size = 0.34 + stars() * 0.83;
                c.fillRect(x + stars() * dx, y + stars() * range, size, size);
              }
            }
          }
          prevY = heights;
        }
        return sheet;
      });
      terrain.replaceChildren(...layers);
    };
    const sync = () => {
      this.classList.toggle("paused", stopped || !visible);
      play.setAttribute("aria-label", stopped ? "Play motion" : "Pause motion");
      play.classList.toggle("stopped", stopped);
    };
    const change = (direction: number) => {
      scene = (scene + direction + scenes.length) % scenes.length;
      this.dataset.scene = String(scene);
      this.querySelector(".scene-count")!.textContent = "0" + (scene + 1);
      this.querySelector(".scene-name")!.textContent = scenes[scene];
      paint();
      if (!reduced.matches)
        sky.animate(
          [
            { opacity: 0.16, transform: "translateY(8px)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 600, easing: "ease-out" },
        );
    };
    prev.onclick = () => change(-1);
    next.onclick = () => change(1);
    play.onclick = () => {
      stopped = !stopped;
      sync();
    };
    let start: number | undefined;
    sky.onpointerdown = (e) => {
      start = e.clientX;
      sky.setPointerCapture(e.pointerId);
    };
    sky.onpointermove = (e) => {
      if (stopped || reduced.matches) return;
      const box = sky.getBoundingClientRect();
      sky.style.setProperty("--mx", ((e.clientX - box.left) / box.width - 0.5) * 8 + "px");
      sky.style.setProperty("--my", ((e.clientY - box.top) / box.height - 0.5) * 6 + "px");
      if (start !== undefined)
        terrain.style.translate = Math.max(-14, Math.min(14, (e.clientX - start) / 7)) + "px";
    };
    const release = () => {
      start = undefined;
      terrain.style.translate = "";
    };
    sky.onpointerup = (e) => {
      if (start !== undefined && Math.abs(e.clientX - start) > 55) change(e.clientX < start ? 1 : -1);
      release();
    };
    sky.onpointercancel = release;
    sky.onpointerleave = () => {
      if (stopped) return;
      sky.style.removeProperty("--mx");
      sky.style.removeProperty("--my");
    };
    reduced.addEventListener(
      "change",
      () => {
        stopped = reduced.matches;
        sync();
      },
      { signal },
    );
    this.observer = new ResizeObserver(paint);
    this.observer.observe(sky);
    this.visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    this.visibility.observe(this);
    this.theme = new MutationObserver(paint);
    this.theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    sync();
  }
  disconnectedCallback() {
    this.cleanup?.abort();
    this.observer?.disconnect();
    this.visibility?.disconnect();
    this.theme?.disconnect();
  }
}
customElements.define("terrain-view", Terrain);
