import { LitElement, css, html } from "lit";
import { customElement, property, query } from "lit/decorators.js";
import type { Range, Segment } from "../time/recordings";
import type { ReviewItem } from "../api/types";
import { formatHM, formatHMS } from "../time/tz";
import { tokens } from "./styles";

/** Canvas timeline of one hour: recording availability, gaps, motion, events, cursor. */
@customElement("cc-timeline")
export class CcTimeline extends LitElement {
  @property({ type: Number }) start = 0;
  @property({ type: Number }) end = 3600;
  @property({ attribute: false }) segments: Segment[] = [];
  @property({ attribute: false }) ranges: Range[] = [];
  @property({ attribute: false }) reviews: ReviewItem[] = [];
  @property({ type: Number }) cursor = 0;
  @property({ type: Boolean }) disabled = false;
  @property({ type: Boolean }) detectionOff = false;
  @property() tz = "Europe/Prague";
  @query("canvas") private canvas!: HTMLCanvasElement;
  private dragging = false;
  private dragTs: number | null = null;
  private ro?: ResizeObserver;

  static styles = [tokens, css`
    :host { display: block; position: relative; user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent; -webkit-touch-callout: none; }
    .wrap { position: relative; height: 80px; touch-action: none; cursor: pointer; border-radius: var(--cc-radius-1); }
    :host([disabled]) .wrap { cursor: default; opacity: .4; }
    canvas { display: block; width: 100%; height: 100%; }
    .note { position: absolute; left: 6px; top: 0; font-size: var(--cc-fs-xs); color: var(--cc-text-3); pointer-events: none; }
  `];

  connectedCallback() {
    super.connectedCallback();
    this.ro = new ResizeObserver(() => this.draw());
    this.updateComplete.then(() => this.ro?.observe(this.canvas));
  }
  disconnectedCallback() { super.disconnectedCallback(); this.ro?.disconnect(); }
  updated() { this.draw(); }

  private x(ts: number, w: number) { return ((ts - this.start) / (this.end - this.start)) * w; }
  private ts(clientX: number) {
    const r = this.canvas.getBoundingClientRect();
    const f = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
    return this.start + f * (this.end - this.start);
  }

  private draw() {
    const c = this.canvas; if (!c) return;
    const dpr = window.devicePixelRatio || 1;
    const w = c.clientWidth, h = c.clientHeight;
    if (!w || !h) return;
    if (c.width !== Math.round(w * dpr)) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); }
    const g = c.getContext("2d")!;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const cs = getComputedStyle(this);
    const col = (n: string) => cs.getPropertyValue(n).trim();
    const EV_H = 14, MO_Y = 14, MO_H = 36, REC_Y = 50, REC_H = 10, LAB_Y = 64;
    g.clearRect(0, 0, w, h);
    g.fillStyle = col("--cc-surface"); g.fillRect(0, 0, w, LAB_Y);
    // gaps: hatch the whole track
    g.save();
    g.beginPath(); g.rect(0, 0, w, LAB_Y); g.clip();
    g.strokeStyle = col("--cc-gap"); g.lineWidth = 1.5;
    for (let x = -LAB_Y; x < w; x += 6) { g.beginPath(); g.moveTo(x, LAB_Y); g.lineTo(x + LAB_Y, 0); g.stroke(); }
    g.restore();
    // available ranges
    for (const r of this.ranges) {
      const x0 = this.x(Math.max(r.start, this.start), w), x1 = this.x(Math.min(r.end, this.end), w);
      if (x1 <= x0) continue;
      g.fillStyle = col("--cc-avail-bg"); g.fillRect(x0, 0, x1 - x0, LAB_Y);
      g.fillStyle = col("--cc-avail"); g.fillRect(x0, REC_Y, Math.max(1, x1 - x0), REC_H);
    }
    // motion bars
    let maxM = 1;
    for (const s of this.segments) maxM = Math.max(maxM, s.motion);
    g.fillStyle = col("--cc-motion");
    for (const s of this.segments) {
      if (!s.motion) continue;
      const x0 = this.x(s.start, w), x1 = this.x(s.end, w);
      const bh = Math.max(2, (Math.sqrt(s.motion / maxM)) * (MO_H - 2));
      g.fillRect(x0, MO_Y + MO_H - bh, Math.max(1, x1 - x0 - 0.5), bh);
    }
    // events
    for (const r of this.reviews) {
      const x = this.x(r.start, w);
      if (x < 0 || x > w) continue;
      const person = r.labels.includes("person");
      g.fillStyle = person ? col("--cc-person") : col("--cc-car");
      if (person) { g.beginPath(); g.arc(x, EV_H / 2, 4, 0, Math.PI * 2); g.fill(); }
      else g.fillRect(x - 4, EV_H / 2 - 4, 8, 8);
    }
    // ticks and labels
    g.fillStyle = col("--cc-text-3"); g.strokeStyle = col("--cc-line");
    g.font = `12px ${col("--cc-font")}`; g.textBaseline = "top";
    const span = this.end - this.start;
    const step = w > 700 ? 300 : 900;
    for (let t = Math.ceil(this.start / 300) * 300; t <= this.end; t += 300) {
      const x = Math.round(this.x(t, w)) + 0.5;
      g.beginPath(); g.moveTo(x, LAB_Y); g.lineTo(x, LAB_Y + 4); g.stroke();
      if (t % step === 0) {
        const hm = formatHM(t, this.tz);
        const label = hm.endsWith(":00") ? hm : ":" + hm.slice(3);
        const tw = g.measureText(label).width;
        g.fillText(label, Math.min(w - tw, Math.max(0, x - tw / 2)), LAB_Y + 3);
      }
    }
    void span;
    // cursor
    const cur = this.dragTs ?? this.cursor;
    if (!this.disabled && cur >= this.start && cur <= this.end) {
      const x = Math.round(this.x(cur, w));
      g.fillStyle = col("--cc-select");
      g.fillRect(x - 1, 0, 2, LAB_Y);
      g.beginPath(); g.moveTo(x - 6, 0); g.lineTo(x + 6, 0); g.lineTo(x, 8); g.closePath(); g.fill();
    }
  }

  private down(e: PointerEvent) {
    if (this.disabled) return;
    e.preventDefault(); e.stopPropagation();
    this.dragging = true;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    this.dragTs = this.ts(e.clientX);
    this.emit("scrub", this.dragTs);
    this.draw();
  }
  private move(e: PointerEvent) {
    if (!this.dragging) return;
    e.preventDefault(); e.stopPropagation();
    this.dragTs = this.ts(e.clientX);
    this.emit("scrub", this.dragTs);
    this.draw();
  }
  private up() {
    if (!this.dragging) return;
    this.dragging = false;
    const t = this.dragTs; this.dragTs = null;
    if (t !== null) this.emit("seek", t);
  }
  private emit(type: string, ts: number) {
    this.dispatchEvent(new CustomEvent(type, { detail: Math.round(ts), bubbles: true, composed: true }));
  }
  private key(e: KeyboardEvent) {
    const d = e.key === "ArrowLeft" ? -1 : e.key === "ArrowRight" ? 1 : 0;
    if (!d) return;
    e.preventDefault(); e.stopPropagation();
    this.emit("seek", this.cursor + d * (e.shiftKey ? 10 : 1));
  }

  render() {
    const covered = this.ranges.some((r) => this.cursor >= r.start && this.cursor < r.end);
    return html`<div class="wrap" role="slider" tabindex=${this.disabled ? -1 : 0}
        aria-label="Časová osa" aria-disabled=${this.disabled ? "true" : "false"}
        aria-valuemin=${this.start} aria-valuemax=${this.end} aria-valuenow=${Math.round(this.cursor)}
        aria-valuetext=${`${formatHMS(this.cursor, this.tz)}, ${covered ? "záznam" : "bez záznamu"}`}
        @pointerdown=${this.down} @pointermove=${this.move} @pointerup=${this.up} @pointercancel=${this.up}
        @keydown=${this.key}>
      <canvas></canvas>
      ${this.detectionOff ? html`<span class="note">Detekce osob a aut je vypnutá</span>` : ""}
    </div>`;
  }
}
