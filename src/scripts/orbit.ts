import { random } from "./random";

function drawOrbits(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d")!;
  const rand = random(1714);
  ctx.scale(2, 2);
  ctx.translate(360, 180);
  ctx.rotate(-Math.PI / 15);
  ctx.fillStyle = "#abccff";
  for (let i = 0; i < 1900; i++) {
    const size = rand() ** 7 * 1.4 + 0.3;
    ctx.globalAlpha = rand() * 0.6;
    ctx.fillRect(rand() * 800 - 400, rand() * 520 - 260, size, size);
  }
  for (let i = 0; i < 7; i++) {
    const r = 78 + i * 44;
    ctx.beginPath();
    ctx.ellipse(0, 0, r, r * 0.355, 0, 0, Math.PI * 2);
    ctx.lineWidth = i % 2 ? 0.8 : 1;
    ctx.strokeStyle = i % 2 ? "#87baff" : "#a6fae0";
    ctx.globalAlpha = 0.38;
    ctx.stroke();
    for (let j = 0; j < 2200; j++) {
      const angle = rand() * Math.PI * 2;
      const d = (rand() - 0.5) * rand() ** 2 * 50;
      ctx.globalAlpha = 0.05 + rand() * 0.44;
      ctx.fillRect(Math.cos(angle) * (r + d), Math.sin(angle) * (0.355 * r + d * 0.73), rand() * 1.4, 0.83);
    }
  }
}

export function installOrbit(root: HTMLElement, cards: HTMLElement[]) {
  const map = root.querySelector<HTMLElement>(".orbit-map")!;
  drawOrbits(map.querySelector("canvas")!);
  const planets = [...map.querySelectorAll("button")];
  const link = root.querySelector<HTMLAnchorElement>(".picked-project")!;
  const shuffle = root.querySelector<HTMLButtonElement>(".shuffle")!;
  let active = 0;
  let pinned = false;
  map.onpointerleave = () => {
    pinned = false;
  };
  const pick = (i: number) => {
    planets[active].setAttribute("aria-pressed", "false");
    planets[active].tabIndex = -1;
    active = i;
    const planet = planets[i];
    planet.tabIndex = 0;
    planet.setAttribute("aria-pressed", "true");
    link.href = cards[i].getAttribute("href")!;
    link.querySelector("span")!.textContent = planet.getAttribute("aria-label");
  };
  planets.forEach((planet, i) => {
    planet.onclick = () => {
      pinned = true;
      pick(i);
    };
    planet.onpointerenter = (e) => {
      if (!pinned && !planet.disabled && e.pointerType === "mouse") pick(i);
    };
    planet.onfocus = () => pick(i);
    planet.onkeydown = (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        link.click();
        return;
      }
      if (!["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(e.key)) return;
      e.preventDefault();
      const dir = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1;
      let next = i;
      do next = (next + dir + planets.length) % planets.length;
      while (planets[next].disabled && next !== i);
      planets[next].focus();
    };
  });
  shuffle.onclick = () => {
    const options = planets.filter((p, i) => !p.disabled && active !== i);
    if (options.length) pick(planets.indexOf(options[Math.floor(Math.random() * options.length)]));
  };
  return () => {
    planets.forEach((p, i) => (p.disabled = cards[i].hidden));
    const visible = planets.filter((p) => !p.disabled);
    shuffle.disabled = visible.length < 2;
    link.hidden = !visible.length;
    if (visible.length && planets[active].disabled) pick(planets.indexOf(visible[0]));
  };
}
