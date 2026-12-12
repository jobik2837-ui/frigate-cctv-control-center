import { svg } from "lit";
import { LitElement, css, html, nothing } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";
import type { CameraInfo, DataSource } from "../api/types";
import { MsePlayer, type LiveState } from "../api/mse-player";
import { drawDemo } from "./demo-canvas";
import { formatHMS } from "../time/tz";
import { tokens } from "./styles";

/** One camera tile. Live via go2rtc MSE; snapshots as fallback; playback is slotted in by the panel. */
const I = (d: unknown) => svg`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const SPK = svg`<path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" stroke="none"/>`;
const ICON_MUTE = I(svg`${SPK}<path d="M16.5 9.5l5 5M21.5 9.5l-5 5"/>`);
const ICON_SOUND = I(svg`${SPK}<path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/>`);
const ICON_MAX = I(svg`<path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/>`);
const ICON_MIN = I(svg`<path d="M20 10h-6V4M4 14h6v6M14 10l7-7M10 14l-7 7"/>`);

@customElement("cc-tile")
export class CcTile extends LitElement {
  @property({ attribute: false }) cam!: CameraInfo;
  @property({ attribute: false }) source!: DataSource;
  @property() label = "";
  @property({ type: Boolean, reflect: true }) selected = false;
  @property({ type: Boolean, reflect: true }) maximized = false;
  /** true = panel shows recorded playback in the slot instead of live */
  @property({ type: Boolean }) playback = false;
  @property({ type: Boolean }) active = true; // page visible
  @property() playbackLabel = "";
  @property({ type: Boolean }) noRecording = false;
  @property({ type: Boolean }) sound = false;
  @state() private live: LiveState = "stopped";
  @state() private detail = "";
  @state() private snap = "";
  @query("video") private video?: HTMLVideoElement;
  @query("canvas") private canvas?: HTMLCanvasElement;
  private player?: MsePlayer;
  private stream = "";
  private snapTimer?: number;
  private demoRaf?: number;

  static styles = [tokens, css`
    :host { display: block; position: relative; background: var(--cc-video); aspect-ratio: 16 / 9; min-width: 0; overflow: hidden; border-radius: var(--cc-radius-1); }
    :host([maximized]) { aspect-ratio: auto; height: 100%; }
    .hit { position: absolute; inset: 0; background: none; border: 0; padding: 0; border-radius: 0; min-height: 0; width: 100%; height: 100%; }
    video, img, canvas, ::slotted(*) { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; background: var(--cc-video); }
    :host([selected]) .ring { position: absolute; inset: 0; box-shadow: inset 0 0 0 2px var(--cc-select); pointer-events: none; z-index: 3; }
    .bar { position: absolute; left: 0; right: 0; top: 0; display: flex; justify-content: space-between; gap: 4px; padding: 4px; pointer-events: none; z-index: 2; }
    .tag { background: rgba(0,0,0,.72); font-size: var(--cc-fs-xs); line-height: 20px; height: 20px; padding: 0 6px; border-radius: var(--cc-radius-1); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }
    .name { color: var(--cc-text); max-width: 60%; }
    .st-live { color: var(--cc-live); } .st-rec { color: var(--cc-rec); }
    .st-pending { color: var(--cc-pending); } .st-off { color: var(--cc-offline); } .st-none { color: var(--cc-text-2); }
    .demo { position: absolute; left: 4px; bottom: 4px; background: var(--cc-demo); color: #000; font-size: var(--cc-fs-xs); font-weight: 600; padding: 0 6px; line-height: 18px; border-radius: var(--cc-radius-1); z-index: 2; }
    .msg { position: absolute; inset: 0; display: grid; place-items: center; text-align: center; padding: 8px; font-size: var(--cc-fs-xs); color: var(--cc-text-2); z-index: 1; pointer-events: none; }
    .snd, .max { width: 40px; height: 40px; min-height: 40px; padding: 0; display: grid; place-items: center; color: var(--cc-text); }
    .snd svg, .max svg { width: 22px; height: 22px; }
    .snd[aria-pressed="true"] { color: var(--cc-select); }
    video { background: #000; }
    .snd { position: absolute; left: 2px; bottom: 2px; z-index: 4; background: rgba(0,0,0,.6); border: 0; }
    .max { position: absolute; right: 2px; bottom: 2px; z-index: 4; background: rgba(0,0,0,.6); border: 0; }
    .hatch { background: repeating-linear-gradient(45deg, var(--cc-gap) 0 2px, transparent 2px 6px); }
  `];

  private desiredStream(): string {
    if (!this.cam) return "";
    return this.maximized || !this.cam.hasSub ? this.cam.name : `${this.cam.name}_sub`;
  }

  updated(ch: Map<string, unknown>) {
    const v = this.renderRoot.querySelector("video"); const on = this.sound && !this.playback; if (v && v.muted === on) v.muted = !on;
    const want = !this.playback && this.active && this.cam?.online !== false;
    if (this.source?.demo) { this.syncDemo(want || this.playback); return; }
    const stream = this.desiredStream();
    if (!want) { this.stopLive(); return; }
    if (!this.player || stream !== this.stream || ch.has("source")) this.startLive(stream);
  }

  disconnectedCallback() { super.disconnectedCallback(); this.stopLive(); cancelAnimationFrame(this.demoRaf!); }

  private startLive(stream: string) {
    this.stopLive();
    const v = this.video; if (!v) return;
    this.stream = stream;
    this.player = new MsePlayer(v, () => this.source.liveSocketUrl(stream), (s, d) => {
      this.live = s; this.detail = d ?? "";
      if (s === "unsupported") this.startSnapshots();
    });
    this.player.start();
  }
  private stopLive() {
    this.player?.stop(); this.player = undefined; this.stream = "";
    clearInterval(this.snapTimer); this.snapTimer = undefined; this.snap = "";
  }
  private startSnapshots() {
    clearInterval(this.snapTimer);
    const tick = () => { this.snap = this.source.snapshotUrl(this.cam); };
    tick();
    this.snapTimer = window.setInterval(tick, 1500);
  }
  private syncDemo(run: boolean) {
    cancelAnimationFrame(this.demoRaf!);
    if (!run || !this.canvas) return;
    const st: LiveState = this.cam.online ? "live" : "error";
    if (this.live !== st) this.live = st;
    const seed = this.cam.name.length;
    const loop = () => {
      const c = this.canvas!; c.width = 320; c.height = 180;
      if (this.cam.online) drawDemo(c, this.label, this.playback ? "ukázkový záznam" : "ukázkový živý obraz", seed, performance.now() / 1000);
      if (!this.playback) this.demoRaf = requestAnimationFrame(() => setTimeout(loop, 200));
    };
    loop();
  }

  private status() {
    if (this.cam?.online === false) return html`<span class="tag st-off">⚠ Offline</span>`;
    if (this.playback) {
      if (this.noRecording) return html`<span class="tag st-none">░ Bez záznamu</span>`;
      return html`<span class="tag st-rec num">▶ ${this.playbackLabel}</span>`;
    }
    switch (this.live) {
      case "live": return html`<span class="tag st-live">● Živě</span>`;
      case "unsupported": return html`<span class="tag st-pending">◌ Snímky</span>`;
      case "error": return html`<span class="tag st-off" title=${this.detail}>⚠ Obnovuji…</span>`;
      default: return html`<span class="tag st-pending">◌ Připojuji…</span>`;
    }
  }

  private fire(type: string) { this.dispatchEvent(new CustomEvent(type, { bubbles: true, composed: true })); }

  render() {
    const demo = this.source?.demo;
    return html`
      ${demo ? html`<canvas></canvas>` : html`<video muted playsinline autoplay disablepictureinpicture poster="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
          ?hidden=${this.playback || this.live === "unsupported"}></video>`}
      ${this.snap && !this.playback ? html`<img alt="" src=${this.snap} />` : nothing}
      ${this.playback && !demo ? html`<slot></slot>` : nothing}
      ${this.playback && this.noRecording ? html`<div class="msg hatch"></div>` : nothing}
      ${this.cam?.online === false ? html`<div class="msg">Kamera neodpovídá.</div>` : nothing}
      <div class="bar"><span class="tag name" translate="no">${this.label}</span>${this.status()}</div>
      ${demo ? html`<span class="demo">DEMO</span>` : nothing}
      <button class="hit" aria-label=${`${this.label}${this.selected ? ", vybraná" : ""}`} aria-pressed=${this.selected ? "true" : "false"}
        @click=${() => this.fire("tile-select")} @dblclick=${() => this.fire("tile-maximize")}></button>
      <div class="ring"></div>
      ${this.selected && !demo ? html`<button class="snd" aria-label=${this.sound ? "Vypnout zvuk" : "Zapnout zvuk"} aria-pressed=${this.sound ? "true" : "false"} @click=${() => this.fire("tile-sound")}>${this.sound ? ICON_SOUND : ICON_MUTE}</button>` : nothing}
      ${this.selected ? html`<button class="max" aria-label=${this.maximized ? "Zpět do mřížky" : "Maximalizovat"} @click=${() => this.fire("tile-maximize")}>${this.maximized ? ICON_MIN : ICON_MAX}</button>` : nothing}
    `;
  }
}

export { formatHMS, ICON_MUTE, ICON_SOUND };
