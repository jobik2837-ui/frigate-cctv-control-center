/** Draws an obviously synthetic test picture. Never looks like real footage. */
export function drawDemo(c: HTMLCanvasElement, title: string, label: string, seed: number, t: number) {
  const w = c.width, h = c.height, g = c.getContext("2d")!;
  g.fillStyle = "#0d1014"; g.fillRect(0, 0, w, h);
  const bars = ["#3a4250", "#2e5b46", "#5b4a2e", "#2e4a5b", "#4a2e5b", "#5b2e3a", "#3a3a3a"];
  const bw = w / bars.length;
  bars.forEach((b, i) => { g.fillStyle = b; g.fillRect(i * bw, h * 0.18, bw + 1, h * 0.5); });
  const x = ((t * 40 + seed * 97) % (w + 60)) - 30;
  g.fillStyle = "#cfd6df"; g.fillRect(x, h * 0.72, 30, 14);
  g.fillStyle = "#FFD23F"; g.font = `600 ${Math.round(h / 7)}px system-ui`; g.textAlign = "center";
  g.fillText("DEMO", w / 2, h * 0.5);
  g.font = `${Math.round(h / 14)}px system-ui`; g.fillStyle = "#e8ecf1";
  g.fillText(`${title} · ${label}`, w / 2, h * 0.86);
}
