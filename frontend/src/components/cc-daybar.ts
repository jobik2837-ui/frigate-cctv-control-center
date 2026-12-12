import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { tokens } from "./styles";
import { formatHM, hoursOfDay } from "../time/tz";
import { hasRecordingIn } from "../time/recordings";
import { sunTimes } from "../time/sun";

/** Whole-day strip: night–day–night shading, recorded hours, the 1 h timeline window. Tap = centre window there. */
@customElement("cc-daybar")
export class CcDaybar extends LitElement {
  @property({ type: Number }) start = 0;
  @property({ type: Number }) end = 86400;
  @property({ type: Number }) winStart = 0;
  @property({ type: Number }) winEnd = 0;
  @property({ type: Number }) cursor = 0;
  @property({ type: Number }) now = 0;
  @property({ attribute: false }) hourSet: Map<number, unknown> = new Map();
  @property({ type: Number }) lat = 50.08;
  @property({ type: Number }) lon = 14.42;
  @property() tz = "Europe/Prague";

  static styles = [tokens, css`
    :host { display: block; user-select: none; touch-action: none; }
    .bar { position: relative; height: 44px; border-radius: var(--cc-radius-2); overflow: hidden; cursor: pointer; border: 1px solid var(--cc-line); }
    .rec { position: absolute; bottom: 0; height: 6px; background: var(--cc-avail); }
    .future { position: absolute; top: 0; bottom: 0; right: 0; background: repeating-linear-gradient(45deg, rgba(0,0,0,.45) 0 2px, transparent 2px 6px); }
    .win { position: absolute; top: 0; bottom: 0; border: 2px solid var(--cc-select); background: rgba(124,196,255,.18); border-radius: 3px; }
    .cur { position: absolute; top: -1px; bottom: -1px; width: 2px; background: var(--cc-select); }
    .labels { position: relative; height: 16px; font-size: var(--cc-fs-xs); color: var(--cc-text-3); font-variant-numeric: tabular-nums; }
    .labels span { position: absolute; transform: translateX(-50%); top: 2px; }
    .labels span:first-child { transform: none; } .labels span:last-child { transform: translateX(-100%); }
    .sun { position: absolute; top: 3px; font-size: 11px; color: rgba(0,0,0,.65); transform: translateX(-50%); pointer-events: none; }
  `];

  private pct(t: number) { return ((t - this.start) / (this.end - this.start)) * 100; }

  private gradient() {
    const s = sunTimes((this.start + this.end) / 2, this.lat, this.lon);
    const night = "#151a22", dusk = "#3b4658", day = "#9fb3c8";
    if (!s) return night;
    const p = (t: number) => `${Math.max(0, Math.min(100, this.pct(t))).toFixed(2)}%`;
    return `linear-gradient(to right, ${night} 0%, ${night} ${p(s.rise - 2700)}, ${dusk} ${p(s.rise)}, ${day} ${p(s.rise + 3600)}, ${day} ${p(s.set - 3600)}, ${dusk} ${p(s.set)}, ${night} ${p(s.set + 2700)}, ${night} 100%)`;
  }

  private onPointer(e: PointerEvent) {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const f = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    const ts = Math.round(this.start + f * (this.end - this.start));
    this.dispatchEvent(new CustomEvent("pick", { detail: ts, bubbles: true, composed: true }));
  }

  render() {
    const hs = hoursOfDay(this.start, this.tz);
    const sun = sunTimes((this.start + this.end) / 2, this.lat, this.lon);
    const labels = hs.filter((h) => h.hour % 3 === 0 && !h.repeat);
    return html`
      <div class="bar" style="background:${this.gradient()}" role="slider" tabindex="0"
        aria-label="Den – výběr času" aria-valuemin=${this.start} aria-valuemax=${this.end} aria-valuenow=${this.cursor}
        aria-valuetext=${formatHM(this.cursor, this.tz)} @pointerdown=${this.onPointer}>
        ${hs.filter((h) => hasRecordingIn(this.hourSet, h.start, h.end) && h.start < this.now).map((h) =>
          html`<div class="rec" style="left:${this.pct(h.start)}%;width:${this.pct(Math.min(h.end, this.now)) - this.pct(h.start)}%"></div>`)}
        ${this.now < this.end ? html`<div class="future" style="left:${Math.max(0, this.pct(this.now))}%"></div>` : ""}
        ${sun ? html`<span class="sun" style="left:${this.pct(sun.rise)}%" aria-hidden="true">☀↑</span><span class="sun" style="left:${this.pct(sun.set)}%" aria-hidden="true">☀↓</span>` : ""}
        ${this.winEnd > this.start && this.winStart < this.end ? html`<div class="win" style="left:${Math.max(0, this.pct(this.winStart))}%;width:${Math.min(100, this.pct(this.winEnd)) - Math.max(0, this.pct(this.winStart))}%"></div>` : ""}
        ${this.cursor >= this.start && this.cursor < this.end ? html`<div class="cur" style="left:${this.pct(this.cursor)}%"></div>` : ""}
      </div>
      <div class="labels">${labels.map((h) => html`<span style="left:${this.pct(h.start)}%">${h.label}</span>`)}<span style="left:100%">24</span></div>`;
  }
}
