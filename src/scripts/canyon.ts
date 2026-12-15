import { random } from "./random";

const palettes = [
  [0, "080e28 244779 77a8b4 364d75 23335a 171e3a 0a0e22"],
  [5, "141839 504382 dc8992 79548a 453664 282350 110f25"],
  [7, "5359ac ff956e ffe396 e58257 9e4244 542636 291e32"],
  [12, "2a7cc2 77c3de fff0c4 e28a5e a04539 662c32 331e31"],
  [16, "5570b8 e48c7b ffde99 e67849 a53d2e 672737 321e35"],
  [18, "332669 c44e6c ffc376 cf5641 8b2b42 421c38 231630"],
  [20, "0c133a 3e4190 ed898a 65518a 3b325f 241d44 100e29"],
  [22, "060c26 1c336c 5792a3 324570 182953 131a37 080d1c"],
  [24, "080e28 244779 77a8b4 364d75 23335a 171e3a 0a0e22"],
] as const;

function colors(t: number) {
  const i = palettes.findIndex(([hour]) => hour > t);
  const [a, from] = palettes[i - 1],
    [b, to] = palettes[i];
  const ends = to.split(" ");
  return from.split(" ").map((start, j) => {
    const rgb = [0, 2, 4].map((k) => {
      const l = parseInt(start.slice(k, k + 2), 16),
        r = parseInt(ends[j].slice(k, k + 2), 16);
      return Math.round(l + ((r - l) * (t - a)) / (b - a));
    });
    return "rgb(" + rgb.join(",") + ")";
  });
}

const mesa = [
  [-1, 0],
  [-0.56, 0.19],
  [-0.47, 0.31],
  [-0.42, 0.35],
  [-0.39, 0.51],
  [-0.34, 0.52],
  [-0.31, 0.92],
  [-0.25, 1],
  [0.21, 0.995],
  [0.25, 0.96],
  [0.28, 0.77],
  [0.34, 0.76],
  [0.37, 0.51],
  [0.53, 0.43],
  [0.56, 0.3],
  [0.71, 0.18],
  [1, 0],
];
const spire = [
  [-1, 0],
  [-0.47, 0.28],
  [-0.26, 0.53],
  [-0.19, 0.95],
  [-0.1, 1],
  [0.09, 0.98],
  [0.13, 0.72],
  [0.22, 0.68],
  [0.28, 0.41],
  [0.38, 0.39],
  [0.47, 0.26],
  [1, 0],
];

function landscape(canvas: HTMLCanvasElement) {
  const c = canvas.getContext("2d")!;
  canvas.width = 1600;
  canvas.height = 1360;
  c.scale(2, 2);
  const specks = random(441);
  const texture = document.createElement("canvas");
  texture.width = 1600;
  texture.height = 1360;
  const grain = texture.getContext("2d")!;
  for (let i = 0; i < 280000; i++) {
    grain.fillStyle = specks() > 0.46 ? "#ffffff1e" : "#00000026";
    grain.fillRect(specks() * 1600, specks() * 1360, 1.7, 1.7);
  }
  return (hour: number) => {
    const rand = random(783);
    const [sky, mid, haze, light, rock, shade, deep] = colors(hour);
    const night = Math.min(1, Math.max(0, Math.abs(hour - 12) - 5.4) / 2.75);
    const gradient = c.createLinearGradient(0, 10, 0, 490);
    gradient.addColorStop(0, sky);
    gradient.addColorStop(0.54, mid);
    gradient.addColorStop(0.91, haze);
    gradient.addColorStop(1, light);
    c.fillStyle = gradient;
    c.fillRect(0, 0, 800, 680);
    c.fillStyle = "white";
    for (let i = 0; i < 1700; i++) {
      c.globalAlpha = night * rand();
      const r = 0.25 + rand() ** 6 * 2.2;
      c.fillRect(rand() * 800, rand() * 430, r, r);
    }
    c.globalAlpha = 1;
    const isMoon = hour < 6 || hour >= 18.75;
    const progress = isMoon ? ((hour + 5.25) % 24) / 11.25 : (hour - 6) / 12.75;
    const x = 300 + progress * 230,
      y = 408 - Math.sin(progress * Math.PI) * 264;
    const shine = c.createRadialGradient(x, y, 0, x, y, 228);
    shine.addColorStop(0, isMoon ? "#cee9ff88" : "#ffe18bbb");
    shine.addColorStop(1, "#fff0");
    c.fillStyle = shine;
    c.fillRect(0, 0, 800, 680);
    c.fillStyle = isMoon ? "#edf8ff" : "#fffbd7";
    c.beginPath();
    c.arc(x, y, isMoon ? 45 : 71, 0, 2 * Math.PI);
    c.fill();
    for (let i = 0; i < 20; i++) {
      const u = rand() * 850 - 40,
        v = 100 + rand() * 295;
      c.globalAlpha = 0.05 + rand() * 0.11;
      c.fillStyle = haze;
      c.beginPath();
      c.ellipse(u, v, rand() * 130 + 33, rand() * 2 + 0.4, -0.025, 0, 2 * Math.PI);
      c.fill();
    }
    c.globalAlpha = 1;
    function ridge(y: number, amp: number, color: string) {
      c.fillStyle = color;
      c.beginPath();
      c.moveTo(0, 680);
      let n = 0;
      for (let x = 0; x <= 800; x += 2) {
        n = n * 0.88 + rand() * 3 - 1.5;
        c.lineTo(
          x,
          y +
            amp *
              (0.5 * Math.sin(x * 0.021 + y) + 0.43 * Math.sin(x * 0.006 + y) + 0.1 * Math.cos(x * 0.065)) +
            n,
        );
      }
      c.lineTo(800, 680);
      c.fill();
    }
    function tower(
      cx: number,
      base: number,
      w: number,
      h: number,
      color: string,
      dark: string,
      profile = mesa,
    ) {
      c.save();
      c.beginPath();
      c.moveTo(cx - w, base);
      for (let i = 1; i < profile.length; i++) {
        const [x0, y0] = profile[i - 1],
          [x1, y1] = profile[i];
        const len = Math.ceil(Math.hypot((x1 - x0) * w, (y1 - y0) * h) / 2);
        for (let j = 1; j <= len; j++)
          c.lineTo(
            cx + w * (x0 + ((x1 - x0) * j) / len) + rand() * 3,
            base - h * (y0 + ((y1 - y0) * j) / len) + rand() * 3,
          );
      }
      c.closePath();
      c.clip();
      c.fillStyle = color;
      c.fillRect(0, 0, 800, 680);
      const side = cx < 400 ? 1 : -1;
      c.translate(cx, base);
      c.scale((side * w) / 100, h / 100);
      c.fillStyle = dark;
      c.beginPath();
      c.moveTo(-110, 0);
      c.lineTo(-110, -110);
      c.lineTo(10, -110);
      c.lineTo(6, -72);
      c.lineTo(12, -69);
      c.lineTo(2, -36);
      c.lineTo(22, -11);
      c.lineTo(63, 0);
      c.fill();
      for (let i = 0; i < 145; i++) {
        c.globalAlpha = rand() * 0.46;
        c.fillStyle = rand() > 0.54 ? dark : color;
        const d = rand() * 115 - 55;
        c.fillRect(d, -110, rand() * 7, 40 + rand() * 70);
      }
      for (let i = 0; i < 78; i++) {
        c.globalAlpha = rand() * 0.29;
        c.fillStyle = dark;
        c.fillRect(-100, -rand() * 102, 200, 0.32 + rand() * 0.9);
      }
      c.restore();
    }
    ridge(431, 32, light);
    tower(445, 485, 102, 104, light, rock);
    tower(494, 475, 29, 79, light, rock, spire);
    tower(350, 476, 95, 72, light, rock);
    ridge(478, 23, rock);
    tower(599, 527, 160, 223, rock, shade);
    tower(529, 530, 46, 193, rock, shade, spire);
    tower(183, 544, 196, 302, rock, shade);
    tower(278, 550, 58, 269, rock, shade, spire);
    ridge(519, 25, shade);
    tower(790, 606, 214, 406, shade, deep);
    tower(-27, 652, 220, 340, shade, deep);
    ridge(589, 43, deep);
    c.drawImage(texture, 0, 0, 800, 680);
  };
}

class Canyon extends HTMLElement {
  timer?: number;
  frame = 0;
  connectedCallback() {
    const paint = landscape(this.querySelector("canvas")!);
    const range = this.querySelector("input")!;
    const clock = this.querySelector("output")!;
    const live = this.querySelector("button")!;
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Denver",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    });
    const update = () => {
      const mins = range.valueAsNumber;
      const label = String(Math.floor(mins / 60)).padStart(2, "0") + ":" + String(mins % 60).padStart(2, "0");
      clock.textContent = label;
      range.setAttribute("aria-valuetext", label + " in Utah");
      cancelAnimationFrame(this.frame);
      this.frame = requestAnimationFrame(() => paint(mins / 60));
    };
    const now = () => {
      const [h, m] = formatter.format(new Date()).split(":").map(Number);
      range.valueAsNumber = h * 60 + m;
      update();
    };
    const sync = () => {
      live.setAttribute("aria-pressed", "true");
      now();
      clearInterval(this.timer);
      this.timer = window.setInterval(now, 60000);
    };
    range.oninput = () => {
      clearInterval(this.timer);
      live.setAttribute("aria-pressed", "false");
      update();
    };
    live.onclick = sync;
    sync();
  }
  disconnectedCallback() {
    clearInterval(this.timer);
    cancelAnimationFrame(this.frame);
  }
}
customElements.define("utah-canyon", Canyon);
