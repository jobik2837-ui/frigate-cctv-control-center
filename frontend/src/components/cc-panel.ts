import { ICON_MUTE, ICON_SOUND } from "./cc-tile";
import { LitElement, css, html, nothing, svg } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import type { CameraInfo, DataSource, ExportJob, PanelConfig, PtzDir, ReviewItem } from "../api/types";
import { DEFAULT_CONFIG } from "../api/types";
import { HassSource, type Hass } from "../api/hass-source";
import { DemoSource } from "../demo/demo-source";
import {
  formatHMS, hoursOfDay, last7Days, parseTimeOfDay, fileStamp, zonedParts,
  type DaySlot, type HourSlot,
} from "../time/tz";
import {
  toRanges, isCovered, nearest, nextRangeStart, prevRangeStart, summaryToHourSet, hasRecordingIn,
  planExport, type Range, type Segment, type ExportPlan,
} from "../time/recordings";
import { tokens } from "./styles";
import "./cc-tile";
import "./cc-timeline";
import "./cc-playback";
import "./cc-daybar";

type Mode = "live" | "record";
interface Notice { text: string; target?: number }
type ExportPhase = "edit" | "checking" | "queued" | "error";
interface ExportState {
  phase: ExportPhase; pre: number; post: number; marked: number; plan?: ExportPlan;
  got: number; total: number | null; error?: string; file?: string; url?: string; jobId?: string;
}

function isCompanionApp(): boolean {
  const w = window as any;
  return !!(w.externalApp || w.webkit?.messageHandlers?.getExternalAuth);
}

const EV = svg`<circle cx="12" cy="7" r="3" fill="currentColor" stroke="none"/><path d="M7 19c0-3 2.2-5 5-5s5 2 5 5"/>`;
const ICON_EV_PREV = svg`<svg viewBox="0 0 34 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 6 2 12l6 6"/><g transform="translate(10 0)">${EV}</g></svg>`;
const ICON_EV_NEXT = svg`<svg viewBox="0 0 34 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g transform="translate(0 0)">${EV}</g><path d="M26 6l6 6-6 6"/></svg>`;

const ICON_PLAY = svg`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" fill="currentColor"/></svg>`;
const ICON_PAUSE = svg`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z" fill="currentColor"/></svg>`;

interface Viewer { id: string; url: string; rate: number; paused: boolean; t: number; d: number; err?: boolean; loading: boolean; sound: boolean }

const RATES = [0.5, 1, 2, 4];

@customElement("frigate-cctv-panel")
export class FrigateCctvPanel extends LitElement {
  @property({ attribute: false }) hass?: Hass;
  @property({ type: Boolean }) narrow = false;
  @property({ attribute: false }) panel?: { config?: Record<string, unknown> };

  @state() private source?: DataSource;
  @state() private cams: CameraInfo[] = [];
  @state() private cfg: PanelConfig = { ...DEFAULT_CONFIG };
  @state() private selected = "";
  @state() private maximized = false;
  @state() private mode: Mode = "live";
  @state() private days: DaySlot[] = [];
  @state() private dayIdx = 6;
  @state() private winStart = 0;
  private seekGen = 0;
  @state() private cursor = 0;
  @state() private scrubTs: number | null = null;
  @state() private hourSet = new Map<number, unknown>();
  @state() private segments: Segment[] = [];
  @state() private ranges: Range[] = [];
  @state() private reviews: ReviewItem[] = [];
  @state() private playing = true;
  @state() private rate = 1;
  @state() private seekTo = 0;
  @state() private seekSeq = 0;
  @state() private notice?: Notice;
  @state() private playState = "";
  @state() private sound = false;
  @state() private ptzOpen = false;
  @state() private visible = true;
  @state() private loadError = "";
  @state() private timeInput = false;
  @state() private timeError = "";
  @state() private ptzError = "";
  @state() private ptzActive: PtzDir | null = null;
  @state() private configOpen = false;
  @state() private draft?: PanelConfig;
  @state() private exportOpen = false;
  @state() private exp: ExportState = { phase: "edit", pre: 120, post: 300, marked: 0, got: 0, total: null };
  private exportAbort?: AbortController;
  @state() private jobs: ExportJob[] = [];
  @state() private exportsOpen = false;
  private jobsTimer?: number;
  private summaryCache = new Map<string, { at: number; set: Map<number, unknown> }>();
  private demoTimer?: number;
  private loadSeq = 0;

  static styles = [tokens, css`
    :host { display: block; min-height: 100vh; min-height: 100dvh; background: var(--cc-bg); overflow-x: clip; }
    .app { display: grid; grid-template-columns: minmax(0, 1fr); padding: 0 max(8px, var(--cc-safe-r)) calc(8px + var(--cc-safe-b)) max(8px, var(--cc-safe-l)); gap: 8px; max-width: 1600px; margin: 0 auto; }
    header { display: flex; align-items: center; gap: 8px; min-height: 44px; padding-top: var(--cc-safe-t); }
    header h1 { font-size: var(--cc-fs-l); font-weight: 600; margin: 0; flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    header button { background: transparent; border-color: transparent; }
    .demo-bar { display: flex; align-items: center; gap: 8px; min-height: 32px; padding: 0 8px; font-size: var(--cc-fs-s); background:
      linear-gradient(var(--cc-surface), var(--cc-surface)) padding-box, repeating-linear-gradient(45deg, var(--cc-demo) 0 4px, var(--cc-bg) 4px 8px) border-box;
      border-left: 8px solid transparent; }
    .grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 2px; width: min(100%, 147vh); justify-self: center; }
    .grid.max { grid-template-columns: minmax(0, 1fr); }
    .grid.max cc-tile:not([maximized]) { display: none; }
    .grid.max cc-tile[maximized] { aspect-ratio: 16 / 9; height: auto; max-height: 75vh; }
    .controls { display: grid; gap: 8px; min-width: 0; align-content: start; }
    .switch { display: grid; grid-template-columns: 1fr 1fr 1fr; max-width: 560px; width: 100%; }
    .switch button[aria-pressed="true"].ctl { background: var(--cc-select); color: var(--cc-on-select); border-color: var(--cc-select); }
    .switch button { min-height: 48px; font-size: var(--cc-fs-m); font-weight: 600; background: var(--cc-surface); border-radius: 0; }
    .switch button:first-child { border-radius: var(--cc-radius-2) 0 0 var(--cc-radius-2); }
    .switch button:last-child { border-radius: 0 var(--cc-radius-2) var(--cc-radius-2) 0; }
    .switch button[aria-checked="true"].live { background: var(--cc-live); color: var(--cc-on-select); border-color: var(--cc-live); }
    .switch button[aria-checked="true"].rec { background: var(--cc-rec); color: var(--cc-on-select); border-color: var(--cc-rec); }
    .section { background: var(--cc-surface); border-radius: var(--cc-radius-3); padding: 8px; display: grid; gap: 8px; min-width: 0; }
    .section.off { opacity: .55; }
    .head { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; min-width: 0; }
    .head .cam { color: var(--cc-text-2); font-size: var(--cc-fs-s); min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; flex: 1 1 120px; }
    .time { font-size: var(--cc-fs-time); font-weight: 600; font-variant-numeric: tabular-nums; background: none; border: 0; padding: 0 4px; min-width: 0; color: var(--cc-text); }
    .steps { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 4px; }
    .steps button { padding: 0 2px; min-width: 0; min-height: 48px; }
    .steps .play { border-color: var(--cc-rec); color: var(--cc-rec); font-size: var(--cc-fs-m); }
    .steps .play:disabled { border-color: var(--cc-surface-2); color: var(--cc-disabled); }
    .rates { display: grid; grid-template-columns: 1.2fr repeat(4, minmax(0, 1fr)) 1.2fr; gap: 4px; }
    .rates .ev { display: inline-flex; align-items: center; justify-content: center; gap: 2px; padding: 0 4px; }
    .rates .ev svg { width: 30px; height: 20px; }
    .controls { user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent; }
    .rates button { min-width: 0; }
    .rates button[aria-checked="true"]:not(:disabled) { background: var(--cc-select); color: var(--cc-on-select); border-color: var(--cc-select); }
    .exportbtn { margin-left: auto; }
    .notice { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; font-size: var(--cc-fs-s); background: var(--cc-surface-2); border-left: 3px solid var(--cc-rec); padding: 4px 8px; border-radius: var(--cc-radius-2); }
    .notice.err { border-left-color: var(--cc-offline); }
    .hours { display: grid; grid-template-columns: repeat(24, minmax(0, 1fr)); gap: 2px; }
    .days { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 4px; }
    .cell { min-width: 0; padding: 0; font-variant-numeric: tabular-nums; background: var(--cc-surface-2); border-radius: var(--cc-radius-1); }
    .cell.avail { box-shadow: inset 0 -3px 0 var(--cc-avail); }
    .cell.empty { background: var(--cc-disabled-bg); color: var(--cc-disabled); border-color: var(--cc-surface-2); }
    .cell[aria-checked="true"] { background: var(--cc-select); color: var(--cc-on-select); border-color: var(--cc-select); box-shadow: none; }
    .days .cell { min-height: 48px; display: grid; line-height: 1.1; align-content: center; }
    .days small { font-size: var(--cc-fs-xs); opacity: .85; }
    .ptz { display: grid; grid-template-columns: repeat(3, 56px); grid-template-rows: repeat(3, 56px); gap: 4px; justify-content: center; }
    .ptz button { min-width: 56px; min-height: 56px; font-size: 20px; touch-action: none; user-select: none; -webkit-user-select: none; }
    .ptz button.on { background: var(--cc-select); color: var(--cc-on-select); }
    .ptz .c { grid-area: 2 / 2; display: grid; place-items: center; color: var(--cc-text-3); }
    .hint { font-size: var(--cc-fs-xs); color: var(--cc-text-3); text-align: center; }
    .err { color: var(--cc-offline); font-size: var(--cc-fs-s); }
    dialog { background: var(--cc-surface); color: var(--cc-text); border: 1px solid var(--cc-line); border-radius: var(--cc-radius-3); padding: 12px; width: min(520px, calc(100vw - 16px)); max-height: calc(100vh - 32px); overflow: auto; overscroll-behavior: contain; }
    dialog::backdrop { background: rgba(0,0,0,.6); }
    .tabs { display: inline-grid; grid-auto-flow: column; gap: 0; }
    .tabs button { min-height: 40px; border-radius: 0; font-weight: 600; background: var(--cc-surface); }
    .tabs button:first-child { border-radius: var(--cc-radius-2) 0 0 var(--cc-radius-2); }
    .tabs button:last-child { border-radius: 0 var(--cc-radius-2) var(--cc-radius-2) 0; }
    .tabs button[aria-selected="true"] { background: var(--cc-select); color: var(--cc-on-select); border-color: var(--cc-select); }
    .spacer { flex: 1; }
    .exports { grid-column: 1 / -1; display: grid; gap: 8px; }
    .exports .hint { margin: 0; color: var(--cc-text-2); font-size: var(--cc-fs-s); }
    .cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 8px; }
    .card { background: var(--cc-surface); border: 1px solid var(--cc-line); border-radius: var(--cc-radius-3); overflow: hidden; display: grid; }
    .card .thumb { position: relative; aspect-ratio: 16 / 9; background: #000; display: grid; place-items: center; color: var(--cc-text-3); font-size: 28px; }
    .card .thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .card .dur { position: absolute; right: 6px; bottom: 6px; background: rgba(0,0,0,.72); color: var(--cc-text); font-size: var(--cc-fs-xs); padding: 0 6px; border-radius: var(--cc-radius-1); line-height: 20px; }
    .card .meta { display: grid; gap: 2px; padding: 8px 10px 4px; min-width: 0; }
    .card .meta b { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .card .meta span { color: var(--cc-text-2); font-size: var(--cc-fs-s); }
    .card .playbig { position: absolute; inset: 0; margin: auto; width: 64px; height: 64px; border-radius: 50%; background: rgba(0,0,0,.55); border: 0; color: var(--cc-text); display: grid; place-items: center; }
    .card .playbig svg { width: 30px; height: 30px; }
    .card .viewer { display: block; background: #000; position: relative; }
    .vstage { position: relative; }
    .vload { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; color: var(--cc-text-2); font-size: var(--cc-fs-s); pointer-events: none; }
    .spinner { width: 34px; height: 34px; border-radius: 50%; border: 3px solid var(--cc-line); border-top-color: var(--cc-select); animation: ccspin .9s linear infinite; }
    @keyframes ccspin { to { transform: rotate(360deg); } }
    @media (prefers-reduced-motion: reduce) { .spinner { animation-duration: 2.5s; } }
    .vsnd { position: absolute; left: 4px; bottom: 4px; width: 40px; height: 40px; min-height: 40px; padding: 0; display: grid; place-items: center; background: rgba(0,0,0,.6); border: 0; color: var(--cc-text); z-index: 2; }
    .vsnd svg { width: 22px; height: 22px; }
    .vsnd[aria-pressed="true"] { color: var(--cc-select); }
    .card .viewer video { width: 100%; aspect-ratio: 16 / 9; display: block; background: #000; }
    .vbar { display: flex; align-items: center; gap: 6px; padding: 6px; background: var(--cc-surface-2); }
    .vbar button { min-width: 44px; min-height: 40px; padding: 0 8px; display: grid; place-items: center; }
    .vbar button svg { width: 20px; height: 20px; }
    .vbar .rate { min-width: 52px; font-weight: 600; color: var(--cc-rec); }
    .vprog { flex: 1; height: 28px; display: flex; align-items: center; cursor: pointer; touch-action: none; background: linear-gradient(var(--cc-line), var(--cc-line)) center / 100% 4px no-repeat; }
    .vprog i { display: block; height: 4px; background: var(--cc-select); }
    .verr { margin: 0; padding: 6px 8px; font-size: var(--cc-fs-s); }
    .vt { font-size: var(--cc-fs-xs); color: var(--cc-text-2); min-width: 36px; }
    .card .acts { display: flex; gap: 6px; padding: 6px 10px 10px; }
    .card .acts .primary { flex: 1; }
    .empty { color: var(--cc-text-2); }
    #export .info { min-height: 2.9em; margin: 4px 0; }
    .xstatus { min-height: 5.6em; }
    .xstatus p { margin: 4px 0; }
    .xstatus .dim { color: var(--cc-text-3); }
    .jobs { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
    .jobs li { display: grid; grid-template-columns: 1fr auto; gap: 4px 8px; padding: 8px; background: var(--cc-surface-2); border-radius: var(--cc-radius-2); }
    .jobs .js { grid-column: 1; color: var(--cc-text-2); font-size: var(--cc-fs-s); }
    .jobs .ja { grid-column: 2; grid-row: 1 / 3; display: flex; gap: 6px; align-items: center; }
    dialog h2 { font-size: var(--cc-fs-l); margin: 0 0 8px; }
    .field { display: grid; grid-template-columns: 80px minmax(0, 1fr); align-items: center; gap: 6px; margin: 6px 0; }
    .adj { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 4px; }
    .adj button { min-width: 0; padding: 0 2px; }
    progress { width: 100%; height: 12px; accent-color: var(--cc-select); }
    .cfgrow { display: grid; gap: 4px; padding: 6px 0; border-bottom: 1px solid var(--cc-line); }
    .cfgrow .meta { font-size: var(--cc-fs-xs); color: var(--cc-text-3); }
    .actions { display: flex; gap: 8px; justify-content: flex-end; margin-top: 10px; flex-wrap: wrap; }
    .primary { background: var(--cc-select); color: var(--cc-on-select); border-color: var(--cc-select); font-weight: 600; }
    @media (max-width: 760px) {
      .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); width: 100%; }
      .hours { grid-template-columns: repeat(12, minmax(0, 1fr)); }
      .switch { max-width: none; }
    }
    @media (orientation: landscape) and (max-height: 540px) {
      .app { grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr); align-items: start; }
      header, .demo-bar, .app > .notice { grid-column: 1 / -1; }
      .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); position: sticky; top: 0; }
      .controls { max-height: calc(100vh - 52px); overflow-y: auto; overscroll-behavior: contain; }
      .hours { grid-template-columns: repeat(12, minmax(0, 1fr)); }
    }
  `];

  // ---------- lifecycle ----------
  connectedCallback() {
    super.connectedCallback();
    document.addEventListener("visibilitychange", this.onVis);
    window.addEventListener("keydown", this.onKey);
    if (this.isDemo() && !this.source) this.init(new DemoSource());
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    document.removeEventListener("visibilitychange", this.onVis);
    window.removeEventListener("keydown", this.onKey);
    clearInterval(this.demoTimer);
    this.exportAbort?.abort();
    clearTimeout(this.jobsTimer);
    if (this.exp.url) { URL.revokeObjectURL(this.exp.url); this.exp = { ...this.exp, url: undefined }; }
  }
  private isDemo() { return new URLSearchParams(location.search).has("demo"); }
  private onVis = () => {
    this.visible = document.visibilityState === "visible";
    if (this.visible && this.source) this.days = last7Days(this.source.now(), this.tz);
  };

  updated(ch: Map<string, unknown>) {
    if (ch.has("hass") && this.hass) {
      if (!this.source && !this.isDemo()) this.init(new HassSource(this.hass, String(this.panel?.config?.frigate_instance ?? "frigate")));
      else if (this.source instanceof HassSource) this.source.setHass(this.hass);
    }
  }

  private async init(src: DataSource) {
    this.source = src;
    try {
      const [cfg, cams] = await Promise.all([src.loadConfig(), src.listCameras()]);
      this.cfg = cfg; this.cams = cams;
      this.exp = { ...this.exp, pre: cfg.export.pre, post: cfg.export.post };
      this.selected = this.slotCams()[0]?.name ?? "";
      this.days = last7Days(src.now(), src.tz);
      if (!cams.length) this.loadError = "Nenašel jsem žádné kamery z integrace Frigate.";
      this.loadSummary();
      this.pollJobs();
    } catch (e) {
      this.loadError = `Nepodařilo se načíst kamery z Frigate: ${e instanceof Error ? e.message : e}`;
    }
    if (src.demo) this.demoTimer = window.setInterval(() => this.demoTick(), 250);
  }

  // ---------- derived ----------
  private slotCams(): CameraInfo[] {
    const by = new Map(this.cams.map((c) => [c.name, c]));
    let names = (this.cfg.slots || []).filter((n): n is string => !!n && by.has(n));
    if (!names.length) {
      names = this.cams.slice(0, 6).map((c) => c.name); // cams are sorted by title
    }
    return names.slice(0, 6).map((n) => by.get(n)!);
  }
  private cam(): CameraInfo | undefined { return this.cams.find((c) => c.name === this.selected); }
  private camTitle(c?: CameraInfo) { return c ? (this.cfg.names[c.name] || c.title) : ""; }
  private get tz() { return this.source?.tz ?? "Europe/Prague"; }
  /** The 1-hour timeline window (not necessarily aligned to clock hours). */
  private hour(): { start: number; end: number } | undefined { return this.winStart ? { start: this.winStart, end: this.winStart + 3600 } : undefined; }

  // ---------- data ----------
  private async loadSummary() {
    const cam = this.selected; if (!cam || !this.source) return;
    const c = this.summaryCache.get(cam);
    if (c && Date.now() - c.at < 60000) { this.hourSet = c.set; return; }
    try {
      const set = summaryToHourSet(await this.source.summary(cam));
      this.summaryCache.set(cam, { at: Date.now(), set });
      if (cam === this.selected) this.hourSet = set;
    } catch { /* keep previous */ }
  }

  private async loadHour(checkCursor = true) {
    const h = this.hour(); const cam = this.selected;
    if (!h || !cam || !this.source) return;
    const seq = ++this.loadSeq;
    try {
      const [segs, revs] = await Promise.all([
        this.source.recordings(cam, h.start - 15, h.end + 15),
        this.source.reviews(cam, h.start, h.end).catch(() => [] as ReviewItem[]),
      ]);
      if (seq !== this.loadSeq) return;
      this.segments = segs; this.ranges = toRanges(segs); this.reviews = revs;
      this.loadError = "";
      if (checkCursor) this.checkCoverage();
    } catch (e) {
      if (seq === this.loadSeq) this.loadError = `Záznamy se nepodařilo načíst (${e instanceof Error ? e.message : e}). Zkuste to znovu.`;
    }
  }

  private checkCoverage() {
    if (isCovered(this.ranges, this.cursor)) { this.notice = undefined; return; }
    const n = nearest(this.ranges, this.cursor);
    const target = n.after ?? n.before;
    const name = this.camTitle(this.cam());
    this.notice = target !== null
      ? { text: `${name} nemá v ${formatHMS(this.cursor, this.tz)} záznam, nejbližší ${formatHMS(target, this.tz)}.`, target }
      : { text: `${name} nemá v této hodině záznam.` };
    this.playing = false;
  }

  // ---------- navigation ----------
  private locate(ts: number) {
    const d = this.days.findIndex((x) => ts >= x.start && ts < x.end);
    if (d < 0) return false;
    let ws = this.winStart;
    if (!ws || ts < ws || ts >= ws + 3600) ws = this.windowAround(ts);
    const changed = d !== this.dayIdx || ws !== this.winStart;
    this.dayIdx = d; this.winStart = ws;
    return changed;
  }

  /** Window of 1 h centred on ts (5-min aligned), not reaching more than 5 min into the future. */
  private windowAround(ts: number) {
    const now = this.source?.now() ?? ts;
    return Math.floor(Math.min(ts - 1800, now - 3300) / 300) * 300;
  }

  private async seek(ts: number, play?: boolean) {
    if (!this.source) return;
    ts = Math.min(Math.round(ts), Math.floor(this.source.now() - 5));
    if (this.days.length && ts < this.days[0].start) ts = this.days[0].start;
    this.mode = "record";
    const changed = this.locate(ts);
    this.cursor = ts; this.scrubTs = null;
    if (play !== undefined) this.playing = play;
    // Set the target before loading so the player never sees a stale seekTo.
    this.seekTo = ts; this.seekSeq++;
    const gen = ++this.seekGen;
    if (changed || !this.segments.length) await this.loadHour(false);
    if (gen !== this.seekGen) return; // a newer seek superseded this one
    if (isCovered(this.ranges, ts)) { this.notice = undefined; if (play === undefined) this.playing = true; }
    else this.checkCoverage();
    this.seekTo = ts; this.seekSeq++;
  }

  private setMode(m: Mode) {
    if (m === this.mode || !this.source) return;
    if (m === "record") {
      this.ptzOpen = false;
      this.days = last7Days(this.source.now(), this.tz);
      this.seek(this.cursor || this.source.now() - 60, true);
    } else {
      this.mode = "live"; this.notice = undefined; this.playing = false;
    }
  }

  private selectCam(name: string) {
    if (!name || name === this.selected) return;
    this.selected = name; this.playState = "";
    this.segments = []; this.ranges = []; this.reviews = [];
    this.loadSummary();
    if (this.mode === "record") this.loadHour(true).then(() => { this.seekTo = this.cursor; this.seekSeq++; });
  }

  private pickDay(i: number) {
    const d = this.days[i]; if (!d) return;
    const hs = hoursOfDay(d.start, this.tz);
    const cur = this.days[this.dayIdx];
    const offset = cur ? Math.max(0, this.cursor - cur.start) : 0;
    const want = d.start + Math.min(offset, d.end - d.start - 1);
    const avail = hs.filter((h) => hasRecordingIn(this.hourSet, h.start, h.end));
    const ok = avail.some((h) => want >= h.start && want < h.end);
    const ts = ok || !avail.length ? want : avail[avail.length - 1].start + 1800;
    this.pickTime(ts);
  }
  /** Day-bar tap: centre the timeline window on ts and go there. */
  private pickTime(ts: number) {
    this.winStart = this.windowAround(ts);
    this.dayIdx = Math.max(0, this.days.findIndex((x) => ts >= x.start && ts < x.end));
    this.segments = []; this.ranges = [];
    this.seek(ts, true);
  }

  private step(sec: number) { this.seek(this.cursor + sec); }
  /** Jump to 5 s before the nearest person/car event to the right (dir 1) or left (dir -1). */
  private async jumpEvent(dir: 1 | -1) {
    const c = this.cam(); if (!c || !this.source) return;
    const cur = this.scrubTs ?? this.cursor;
    const now = this.source.now();
    const from = dir > 0 ? cur : (this.days[0]?.start ?? cur - 7 * 86400);
    const to = dir > 0 ? now : cur;
    let revs: ReviewItem[] = [];
    try { revs = await this.source.reviews(c.name, from - 10, to + 10); } catch { /* handled below */ }
    const targets = revs.map((r) => r.start - 5).sort((a, b) => a - b);
    const t = dir > 0 ? targets.find((x) => x > cur + 0.5) : [...targets].reverse().find((x) => x < cur - 1.5);
    if (t === undefined) {
      this.notice = { text: dir > 0 ? "Napravo už není žádná událost (osoba, auto)." : "Nalevo už není žádná událost (osoba, auto)." };
      setTimeout(() => { if (this.notice?.target === undefined) this.checkCoverage(); }, 3000);
      return;
    }
    this.seek(t, true);
  }
  private nextRange() {
    const t = nextRangeStart(this.ranges, this.cursor);
    if (t !== null) this.seek(t, true);
    else { const h = this.hour(); if (h) this.findAcrossHours(h.end, 1); }
  }
  private prevRange() {
    const t = prevRangeStart(this.ranges, this.cursor);
    if (t !== null) this.seek(t, true);
    else { const h = this.hour(); if (h) this.findAcrossHours(h.start - 1, -1); }
  }
  private async findAcrossHours(from: number, dir: 1 | -1) {
    const hs = this.days.flatMap((d) => hoursOfDay(d.start, this.tz));
    const cand = dir > 0 ? hs.filter((h) => h.start >= from) : hs.filter((h) => h.end <= from + 1).reverse();
    const h = cand.find((x) => hasRecordingIn(this.hourSet, x.start, x.end));
    if (!h) { this.playing = false; return; }
    await this.seek(dir > 0 ? h.start : h.end - 1, false);
    const t = dir > 0
      ? (isCovered(this.ranges, h.start) ? h.start : nextRangeStart(this.ranges, h.start))
      : prevRangeStart(this.ranges, h.end);
    if (t !== null) this.seek(t, true);
  }

  // ---------- playback events ----------
  private onTime = (e: CustomEvent<number>) => { if (this.scrubTs === null) this.cursor = e.detail; };
  private onEnded = () => { const h = this.hour(); if (h) this.findAcrossHours(h.end, 1); };
  private onNoData = (e: CustomEvent<number>) => { if (!(e.detail > 0)) return; if (!this.segments.length) return; this.cursor = e.detail; this.checkCoverage(); };

  private demoTick() {
    if (this.mode !== "record" || !this.playing || this.notice) return;
    const next = this.cursor + 0.25 * this.rate;
    const h = this.hour();
    if (h && next >= h.end) { this.onEnded(); return; }
    if (!isCovered(this.ranges, next)) {
      const t = nextRangeStart(this.ranges, this.cursor);
      if (t !== null && h && t < h.end) { this.cursor = t; return; }
      this.onEnded(); return;
    }
    this.cursor = next;
  }

  // ---------- keyboard ----------
  private onKey = (e: KeyboardEvent) => {
    const path = e.composedPath() as HTMLElement[];
    if (!path.includes(this)) return;
    if (path.some((el) => el.tagName === "INPUT" || el.tagName === "SELECT" || el.tagName === "TEXTAREA")) return;
    if (this.configOpen || this.exportOpen) return;
    const k = e.key;
    if (k === " " && this.mode === "record") { if (!this.notice) this.playing = !this.playing; e.preventDefault(); }
    else if ((k === "ArrowLeft" || k === "ArrowRight") && this.mode === "record" && !path.some((el) => el.getAttribute?.("role") === "slider")) {
      this.step((k === "ArrowLeft" ? -1 : 1) * (e.shiftKey ? 10 : 1)); e.preventDefault();
    }
    else if (k === "PageUp") this.prevRange();
    else if (k === "PageDown") this.nextRange();
    else if (k === "Escape" && this.maximized) this.maximized = false;
    else if (k === "f" || k === "F") this.maximized = !this.maximized;
    else if (k === "l" || k === "L") this.setMode("live");
    else if (k === "r" || k === "R") this.setMode("record");
    else if (/^[1-6]$/.test(k)) { const c = this.slotCams()[+k - 1]; if (c) this.selectCam(c.name); }
  };

  // ---------- PTZ ----------
  private async ptzStart(dir: PtzDir, e: PointerEvent) {
    const c = this.cam(); if (!c || !this.source) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    this.ptzActive = dir; this.ptzError = "";
    try { await this.source.ptzMove(c, dir); } catch { this.ptzError = "Kamera nepřijala příkaz."; }
  }
  private ptzEnd = async () => {
    const c = this.cam(); if (!c || !this.source || !this.ptzActive) return;
    this.ptzActive = null;
    await new Promise((r) => setTimeout(r, 150)); // a short tap still makes a small step
    try { await this.source.ptzStop(c); } catch { this.ptzError = "Kamera nepřijala příkaz zastavit."; }
  };

  // ---------- export ----------
  private async openExport() {
    if (this.mode !== "record") return;
    this.exportOpen = true;
    // Freeze the marked time: playback pauses while the export dialog is open.
    this.playing = false;
    this.exp = { phase: "edit", pre: this.cfg.export.pre, post: this.cfg.export.post, marked: Math.round(this.scrubTs ?? this.cursor), got: 0, total: null };
    await this.updateComplete;
    this.renderRoot.querySelector<HTMLDialogElement>("#export")?.showModal();
    this.planExport();
  }
  private planExport = async () => {
    const c = this.cam(); if (!c || !this.source) return;
    const m = this.exp.marked;
    const s = m - this.exp.pre, e = m + this.exp.post;
    this.exp = { ...this.exp, phase: "checking", error: undefined };
    try {
      const segs = await this.source.recordings(c.name, s - 15, e + 15);
      const plan = planExport(m, this.exp.pre, this.exp.post, toRanges(segs), this.source.now());
      this.exp = { ...this.exp, phase: "edit", plan };
    } catch (err) {
      this.exp = { ...this.exp, phase: "error", error: `Nelze ověřit dostupnost záznamu (${err instanceof Error ? err.message : err}). Server může být nedostupný.` };
    }
  };
  private planTimer?: number;
  private adjExport(which: "pre" | "post", d: number) {
    const v = Math.max(0, Math.min(3600, this.exp[which] + d));
    this.exp = { ...this.exp, [which]: v };
    // Re-check after the taps settle; the previous result stays visible meanwhile.
    clearTimeout(this.planTimer);
    this.planTimer = window.setTimeout(this.planExport, 400);
  }
  private runExport = async () => {
    const c = this.cam(); const p = this.exp.plan;
    if (!c || !p?.ok || !this.source) return;
    const file = this.fileName(c, p.start);
    try {
      const job = await this.source.exportStart({ camera: c.name, title: this.camTitle(c), start: p.start, end: p.end, file });
      this.exp = { ...this.exp, phase: "queued", jobId: job.id, file: job.file };
      this.jobs = [job, ...this.jobs.filter((j) => j.id !== job.id)];
      this.pollJobs();
    } catch (err) {
      this.exp = { ...this.exp, phase: "error", error: `Export se nepodařilo zařadit (${err instanceof Error ? err.message : err}).` };
    }
  };
  /** Refresh the export list while something is pending or a dialog shows it. */
  private pollJobs = async () => {
    clearTimeout(this.jobsTimer);
    if (!this.source) return;
    try { this.jobs = await this.source.exportList(); } catch { /* keep last */ }
    const pending = this.jobs.some((j) => j.status === "queued" || j.status === "running");
    if (pending || this.exportsOpen || this.exportOpen) this.jobsTimer = window.setTimeout(this.pollJobs, pending ? 1000 : 5000);
  };
  private async downloadJob(j: ExportJob) {
    if (!this.source) return;
    try {
      const url = await this.source.exportFileUrl(j.file);
      if (isCompanionApp()) {
        // The HA app crashes on in-app downloads of large files: open it in the phone's browser.
        window.open(url, "_blank", "noopener");
      } else {
        const a = document.createElement("a");
        a.href = url; a.download = j.file; a.rel = "noopener";
        document.body.appendChild(a); a.click(); a.remove();
      }
    } catch (err) {
      this.loadError = `Odkaz ke stažení se nepodařilo vytvořit (${err instanceof Error ? err.message : err}).`;
    }
  }
  private async deleteJob(j: ExportJob) {
    if (!this.source || !confirm(`Smazat export ${j.file}? Soubor bude nenávratně odstraněn.`)) return;
    try { await this.source.exportDelete(j.id); } catch (err) { this.loadError = `Export se nepodařilo smazat (${err instanceof Error ? err.message : err}).`; }
    this.pollJobs();
  }
  private openExports = () => {
    this.exportsOpen = true; this.maximized = false; this.playing = false;
    this.pollJobs();
  };
  private thumbs = new Map<string, string | null>();
  @state() private viewer?: Viewer;
  /** Signed play URLs are prepared ahead, so a tap on ▶ can start playback inside the user gesture
   *  (the HA app blocks play() that happens after an await). */
  private playUrls = new Map<string, { url: string; at: number }>();
  private preparePlayUrl(j: ExportJob) {
    const c = this.playUrls.get(j.id);
    if (j.status !== "done" || !this.source || (c && Date.now() - c.at < 2 * 3600e3)) return;
    this.playUrls.set(j.id, { url: "", at: Date.now() });
    this.source.exportFileUrl(j.file, 3 * 3600).then((url) => this.playUrls.set(j.id, { url, at: Date.now() })).catch(() => this.playUrls.delete(j.id));
  }
  private async playJob(j: ExportJob) {
    if (!this.source) return;
    let url = this.playUrls.get(j.id)?.url;
    if (!url) {
      try { url = await this.source.exportFileUrl(j.file, 3 * 3600); }
      catch (err) { this.loadError = `Video se nepodařilo otevřít (${err instanceof Error ? err.message : err}).`; return; }
    }
    this.viewer = { id: j.id, url, rate: 1, paused: true, t: 0, d: j.end - j.start, loading: true, sound: false };
    await this.updateComplete;
    const v = this.viewerVideo(); if (!v) return;
    v.play().catch(() => { if (this.viewer) this.viewer = { ...this.viewer, paused: true }; });
  }
  private viewerVideo() { return this.renderRoot.querySelector<HTMLVideoElement>(".card video"); }
  private togglePlay() {
    const v = this.viewerVideo(); if (!v || !this.viewer) return;
    if (v.paused) v.play().catch(() => {}); else v.pause();
  }
  /** Each tap doubles the speed: 1× → 2× → 4× → 8× → 16× → back to 1×. */
  private cycleRate() {
    if (!this.viewer) return;
    const rate = this.viewer.rate >= 16 ? 1 : this.viewer.rate * 2;
    this.viewer = { ...this.viewer, rate };
    const v = this.viewerVideo(); if (v) v.playbackRate = rate;
  }
  private seekViewer(e: PointerEvent) {
    const v = this.viewerVideo(); if (!v || !v.duration) return;
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    v.currentTime = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * v.duration;
  }
  private loadThumb(j: ExportJob) {
    if (j.status !== "done" || this.thumbs.has(j.id) || !this.source) return;
    this.thumbs.set(j.id, null);
    this.source.exportThumb(j.id).then((u) => { if (u) { this.thumbs.set(j.id, u); this.requestUpdate(); } }).catch(() => this.thumbs.delete(j.id));
  }
  private fileName(c: CameraInfo, start: number) {
    const base = this.camTitle(c).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || c.name;
    return `${base}_${fileStamp(start, this.tz)}.mp4`;
  }
  private closeExport = () => {
    this.renderRoot.querySelector<HTMLDialogElement>("#export")?.close();
    this.exportOpen = false;
  };

  // ---------- config ----------
  private openConfig = async () => {
    this.draft = { ...this.cfg, slots: this.slotCams().map((c) => c.name), names: { ...this.cfg.names } };
    this.configOpen = true;
    await this.updateComplete;
    this.renderRoot.querySelector<HTMLDialogElement>("#config")?.showModal();
  };
  private saveConfig = async () => {
    if (!this.draft || !this.source) return;
    try {
      const slots = this.draft.slots.filter((s, i, a) => s && a.indexOf(s) === i);
      const names = Object.fromEntries(Object.entries(this.draft.names).filter(([, v]) => v.trim()).map(([k, v]) => [k, v.trim()]));
      this.cfg = { ...(await this.source.saveConfig({ ...this.draft, slots, names })), is_admin: this.cfg.is_admin };
      this.closeConfig();
      if (!this.slotCams().some((c) => c.name === this.selected)) this.selectCam(this.slotCams()[0]?.name ?? "");
    } catch (e) { this.loadError = `Konfiguraci se nepodařilo uložit (${e instanceof Error ? e.message : e}).`; }
  };
  private closeConfig = () => { this.renderRoot.querySelector<HTMLDialogElement>("#config")?.close(); this.configOpen = false; };

  // ---------- render ----------
  render() {
    if (!this.source) return html`<div class="app"><header><h1>Kamery</h1></header><p>Načítám…</p></div>`;
    const cams = this.slotCams();
    const rec = this.mode === "record";
    const c = this.cam();
    return html`<div class="app">
      <header>
        ${this.narrow ? html`<button aria-label="Menu" @click=${() => this.dispatchEvent(new Event("hass-toggle-menu", { bubbles: true, composed: true }))}>☰</button>` : nothing}
        ${this.maximized ? html`<button @click=${() => (this.maximized = false)}>← Zpět</button>` : nothing}
        ${this.maximized ? html`<h1>${this.camTitle(c)}</h1>` : html`<div class="tabs" role="tablist" aria-label="Zobrazení">
          <button role="tab" aria-selected=${!this.exportsOpen ? "true" : "false"} @click=${() => { this.exportsOpen = false; this.viewer = undefined; }}>Kamery</button>
          <button role="tab" aria-selected=${this.exportsOpen ? "true" : "false"} @click=${this.openExports}>Exporty${this.jobs.some((j) => j.status === "queued" || j.status === "running") ? " ◌" : ""}</button>
        </div>`}
        <span class="spacer"></span>
        <button aria-label="Nastavení kamer" @click=${this.openConfig}>⚙</button>
      </header>
      ${this.exportsOpen ? this.renderExports() : html`
      ${this.source.demo ? html`<div class="demo-bar" role="note">DEMO: ukázková data, nejde o skutečné kamery.</div>` : nothing}
      ${this.loadError ? html`<div class="notice err" role="alert">${this.loadError}</div>` : nothing}
      <div class="grid ${this.maximized ? "max" : ""}">
        ${cams.map((cam) => {
          const sel = cam.name === this.selected;
          const pb = rec && sel;
          return html`<cc-tile .cam=${cam} .source=${this.source} .label=${this.camTitle(cam)}
            ?selected=${sel} ?maximized=${sel && this.maximized} ?playback=${pb} ?active=${this.visible} ?sound=${sel && this.sound}
            @tile-sound=${() => { this.sound = !this.sound; }}
            .playbackLabel=${formatHMS(this.scrubTs ?? this.cursor, this.tz)} ?noRecording=${pb && !!this.notice}
            @tile-select=${() => this.selectCam(cam.name)}
            @tile-maximize=${() => { this.selectCam(cam.name); this.maximized = !this.maximized; }}>
            ${pb && !this.source!.demo ? html`<cc-playback .source=${this.source} .cam=${cam.name}
                .windowStart=${this.hour()?.start ?? 0} .windowEnd=${this.hour()?.end ?? 0}
                .segments=${this.segments} .seekTo=${this.seekTo} .seekSeq=${this.seekSeq}
                ?playing=${this.playing && !this.notice && this.visible} .rate=${this.rate} .muted=${!this.sound}
                @time=${this.onTime} @ended=${this.onEnded} @nodata=${this.onNoData} @state=${(e: CustomEvent<string>) => { this.playState = e.detail; }}></cc-playback>` : nothing}
          </cc-tile>`;
        })}
      </div>
      <div class="controls">
        <div class="switch" role="radiogroup" aria-label="Režim">
          <button class="live" role="radio" aria-checked=${!rec} @click=${() => this.setMode("live")}>● ŽIVĚ</button>
          <button class="rec" role="radio" aria-checked=${rec} @click=${() => this.setMode("record")}>▶ ZÁZNAM</button>
          <button class="ctl" aria-pressed=${this.ptzOpen && !rec ? "true" : "false"} ?disabled=${rec || !c?.ptz}
            title=${c?.ptz ? "Otáčení kamery" : "Vybraná kamera neumí otáčení"}
            @click=${() => { this.ptzOpen = !this.ptzOpen; }}>✥ OVLÁDÁNÍ</button>
        </div>
        ${!rec && c?.ptz && this.ptzOpen ? this.renderPtz(c) : nothing}
        ${rec ? html`${this.renderTimeline(rec, c)}${this.renderDayBar()}${this.renderDays(rec)}` : nothing}
      </div>
      ${this.exportOpen ? this.renderExport(c) : nothing}`}
      ${this.configOpen ? this.renderConfig() : nothing}
    </div>`;
  }

  private renderPtz(c: CameraInfo) {
    const b = (dir: PtzDir, area: string, label: string, icon: string) => html`<button style="grid-area:${area}" class=${this.ptzActive === dir ? "on" : ""}
      aria-label=${`${label}, podržte`}
      @pointerdown=${(e: PointerEvent) => this.ptzStart(dir, e)} @pointerup=${this.ptzEnd} @pointercancel=${this.ptzEnd} @lostpointercapture=${this.ptzEnd}
      @contextmenu=${(e: Event) => e.preventDefault()}>${icon}</button>`;
    return html`<div class="section" aria-label="Otáčení kamery">
      <div class="ptz">
        ${b("up", "1 / 2", "Otočit nahoru", "▲")}${b("left", "2 / 1", "Otočit vlevo", "◀")}
        <span class="c" aria-hidden="true">✛</span>
        ${b("right", "2 / 3", "Otočit vpravo", "▶")}${b("down", "3 / 2", "Otočit dolů", "▼")}
      </div>
      <div class="hint">Podržte pro otáčení: ${this.camTitle(c)}</div>
      ${this.ptzError ? html`<div class="err" role="status">${this.ptzError}</div>` : nothing}
    </div>`;
  }

  private renderTimeline(rec: boolean, c?: CameraInfo) {
    const h = this.hour();
    const shown = this.scrubTs ?? this.cursor;
    const d = this.days[this.dayIdx];
    const detectSwitch = c && this.hass ? this.hass.states[`switch.${c.entityId.slice(7)}_detect`] : undefined;
    const detectionOff = rec && !this.reviews.length && detectSwitch?.state === "off";
    return html`<div class="section ${rec ? "" : "off"}" aria-disabled=${rec ? "false" : "true"}>
      <div class="head">
        <span class="cam" translate="no">${this.camTitle(c)}${rec && d ? ` · ${d.label}${d.isToday ? " dnes" : ""}` : rec ? "" : " · živý obraz"}</span>
        ${rec ? (this.timeInput
          ? html`<input aria-label="Čas HH:MM:SS" inputmode="numeric" placeholder="14:32:15" size="8"
              @keydown=${(e: KeyboardEvent) => { if (e.key === "Enter") this.submitTime((e.target as HTMLInputElement).value); if (e.key === "Escape") this.timeInput = false; }}
              @blur=${() => (this.timeInput = false)} />`
          : html`<button class="time" aria-label=${`Čas ${formatHMS(shown, this.tz)}, zadat jiný`} @click=${this.openTimeInput}>${formatHMS(shown, this.tz)}</button>`)
          : html`<span class="time" style="color:var(--cc-disabled)">--:--:--</span>`}
        <button class="exportbtn" ?disabled=${!rec} @click=${this.openExport}>⇩ Export</button>
      </div>
      ${this.timeError ? html`<div class="err" role="alert">${this.timeError}</div>` : nothing}
      ${rec && this.playState === "unsupported" ? html`<div class="notice err" role="alert">⚠ Tento prohlížeč neumí přehrát záznam (kodek H.265). Použijte aplikaci Home Assistant v telefonu nebo Chrome či Edge s hardwarovým dekódováním H.265. Export MP4 funguje.</div>` : nothing}
      ${rec && this.playState === "error" ? html`<div class="notice err" role="status">⚠ Záznam se nepodařilo načíst, zkouším znovu…</div>` : nothing}
      ${rec && this.notice ? html`<div class="notice" role="status">⚠ ${this.notice.text}
        ${this.notice.target !== undefined ? html`<button @click=${() => this.seek(this.notice!.target!, true)}>Přejít</button>` : nothing}</div>` : nothing}
      <cc-timeline .start=${h?.start ?? 0} .end=${h?.end ?? 3600} .segments=${rec ? this.segments : []} .ranges=${rec ? this.ranges : []}
        .reviews=${rec ? this.reviews : []} .cursor=${this.cursor} ?disabled=${!rec} ?detectionOff=${detectionOff} .tz=${this.tz}
        @scrub=${(e: CustomEvent<number>) => { if (rec) this.scrubTs = e.detail; }}
        @seek=${(e: CustomEvent<number>) => this.seek(e.detail)}></cc-timeline>
      <div class="steps">
        <button ?disabled=${!rec} aria-label="Předchozí úsek" @click=${() => this.prevRange()}>|◀</button>
        <button ?disabled=${!rec} aria-label="Zpět o 10 sekund" @click=${() => this.step(-10)}>−10</button>
        <button ?disabled=${!rec} aria-label="Zpět o 1 sekundu" @click=${() => this.step(-1)}>−1</button>
        <button class="play" ?disabled=${!rec} aria-label=${this.playing ? "Pauza" : "Přehrát"} @click=${() => { if (!this.notice) this.playing = !this.playing; }}>${this.playing && rec ? "❚❚" : "▶"}</button>
        <button ?disabled=${!rec} aria-label="Vpřed o 1 sekundu" @click=${() => this.step(1)}>+1</button>
        <button ?disabled=${!rec} aria-label="Vpřed o 10 sekund" @click=${() => this.step(10)}>+10</button>
        <button ?disabled=${!rec} aria-label="Další úsek" @click=${() => this.nextRange()}>▶|</button>
      </div>
      <div class="rates" role="radiogroup" aria-label="Rychlost přehrávání">
        <button class="ev" ?disabled=${!rec} aria-label="Předchozí událost (5 s před ní)" title="Předchozí událost" @click=${() => this.jumpEvent(-1)}>${ICON_EV_PREV}</button>
        ${RATES.map((r) => html`<button role="radio" ?disabled=${!rec} aria-checked=${this.rate === r ? "true" : "false"} @click=${() => (this.rate = r)}>${String(r).replace(".", ",")}×</button>`)}
        <button class="ev" ?disabled=${!rec} aria-label="Další událost (5 s před ní)" title="Další událost" @click=${() => this.jumpEvent(1)}>${ICON_EV_NEXT}</button>
      </div>
    </div>`;
  }

  private openTimeInput = async () => {
    this.timeInput = true; this.timeError = "";
    await this.updateComplete;
    this.renderRoot.querySelector<HTMLInputElement>(".head input")?.focus();
  };

  private submitTime(v: string) {
    const d = this.days[this.dayIdx]; if (!d) return;
    const ts = parseTimeOfDay(v, d.start, this.tz);
    if (ts === null) { this.timeError = `Čas „${v}“ neexistuje, zadejte 00:00:00 až 23:59:59.`; return; }
    this.timeInput = false; this.timeError = "";
    this.seek(ts, true);
  }

  private renderDayBar() {
    const d = this.days[this.dayIdx]; if (!d) return nothing;
    const h = this.hour();
    const cfg = (this.hass as any)?.config;
    return html`<div class="section"><cc-daybar .start=${d.start} .end=${d.end} .winStart=${h?.start ?? 0} .winEnd=${h?.end ?? 0}
      .cursor=${this.scrubTs ?? this.cursor} .now=${this.source!.now()} .hourSet=${this.hourSet} .tz=${this.tz}
      .lat=${cfg?.latitude ?? 50.08} .lon=${cfg?.longitude ?? 14.42}
      @pick=${(e: CustomEvent<number>) => this.pickTime(e.detail)}></cc-daybar></div>`;
  }

  private renderDays(rec: boolean) {
    return html`<div class="section ${rec ? "" : "off"}"><div class="days" role="radiogroup" aria-label="Den">
      ${this.days.map((d, i) => {
        const avail = hasRecordingIn(this.hourSet, d.start, d.end);
        const sel = rec && i === this.dayIdx;
        const z = zonedParts(d.start + 43200, this.tz);
        return html`<button class="cell ${avail ? "avail" : "empty"}" role="radio" aria-checked=${sel ? "true" : "false"}
          aria-label=${`${d.label} ${z.day}. ${z.month}.${d.isToday ? ", dnes" : ""}${avail ? "" : ", bez záznamu"}`}
          ?disabled=${!avail && !sel} @click=${() => this.pickDay(i)}>${d.label}<small>${d.isToday ? "dnes" : ""}</small></button>`;
      })}
    </div></div>`;
  }

  private renderExport(c?: CameraInfo) {
    const e = this.exp; const p = e.plan;
    const fmtDur = (s: number) => `${Math.floor(s / 60)} min ${Math.round(s % 60)} s`;
    const mb = (b: number) => `${(b / 1048576).toFixed(1).replace(".", ",")} MB`;
    const busy = false;
    // "pre" grows when moving the start earlier; "post" grows when moving the end later.
    const adj = (w: "pre" | "post") => html`<div class="adj">
      <button ?disabled=${busy} @click=${() => this.adjExport(w, w === "pre" ? 60 : -60)}>−1 min</button>
      <button ?disabled=${busy} @click=${() => this.adjExport(w, w === "pre" ? 10 : -10)}>−10 s</button>
      <button ?disabled=${busy} @click=${() => this.adjExport(w, w === "pre" ? -10 : 10)}>+10 s</button>
      <button ?disabled=${busy} @click=${() => this.adjExport(w, w === "pre" ? -60 : 60)}>+1 min</button></div>`;
    const reason: Record<string, string> = { no_recording: "V tomto rozsahu není žádný záznam.", too_long: "Export může mít nejvýš 60 minut.", empty: "Rozsah je prázdný." };
    return html`<dialog id="export" @cancel=${(ev: Event) => { ev.preventDefault(); this.closeExport(); }}>
      <h2>Export záznamu: ${this.camTitle(c)}</h2>
      <div class="field"><span>Začátek</span><span class="num">${formatHMS(e.marked - e.pre, this.tz)} (−${fmtDur(e.pre)})</span></div>${adj("pre")}
      <div class="field"><span>Konec</span><span class="num">${formatHMS(p?.end ?? e.marked + e.post, this.tz)} (+${fmtDur(p ? p.end - e.marked : e.post)}${p && p.end < e.marked + e.post ? ", omezeno na aktuální čas" : ""})</span></div>${adj("post")}
      <p class="num info">Označený čas ${formatHMS(e.marked, this.tz)}. ${p ? `Délka ${fmtDur(p.total)}${p.covered < p.total - 5 ? `, záznam pokrývá ${fmtDur(p.covered)} (mezery budou ve videu vynechány)` : ""}.` : ""}</p>
      <div class="xstatus" role="status">
        ${p && !p.ok && e.phase === "edit" ? html`<p class="err">⚠ ${reason[p.reason ?? ""] ?? "Export nejde připravit."}</p>` : nothing}
        ${e.phase === "checking" ? html`<p class="dim">Ověřuji dostupnost záznamu…</p>` : nothing}
        ${e.phase === "error" ? html`<p class="err">⚠ ${e.error}</p>` : nothing}
        ${e.phase === "queued" ? this.renderJobLine(this.jobs.find((j) => j.id === e.jobId)) : nothing}
      </div>
      <div class="actions">
        <button @click=${this.closeExport}>Zavřít</button>
        ${e.phase === "queued" ? html`<button @click=${() => { this.closeExport(); this.openExports(); }}>Přejít na exporty</button>`
          : e.phase === "error" ? html`<button class="primary" @click=${this.planExport}>Zkusit znovu</button>`
          : html`<button class="primary" ?disabled=${!p?.ok || e.phase !== "edit"} @click=${this.runExport}>Exportovat do složky</button>`}
      </div>
    </dialog>`;
  }

  private renderJobLine(j?: ExportJob) {
    if (!j) return html`<p role="status">Zařazuji…</p>`;
    const mb = (b: number) => `${(b / 1048576).toFixed(1).replace(".", ",")} MB`;
    switch (j.status) {
      case "queued": return html`<p role="status">◌ Ve frontě…</p>`;
      case "running": return html`<p role="status" class="num">◌ Exportuji… ${mb(j.bytes)}</p>`;
      case "error": return html`<p class="err" role="alert">⚠ ${j.error || "Export selhal."}</p>`;
      default: return html`<p role="status">✓ Uloženo do složky exportů (${mb(j.bytes)}): <span translate="no">${j.file}</span></p>
        <p><button class="primary" @click=${() => this.downloadJob(j)}>⇩ Stáhnout</button></p>`;
    }
  }

  private renderViewer(vw: Viewer, dur: (x: number) => string) {
    const pct = vw.d ? Math.min(100, (vw.t / vw.d) * 100) : 0;
    return html`<div class="viewer">
      <div class="vstage"><video playsinline preload="auto" .muted=${!vw.sound} poster="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" src=${vw.url}
        @loadedmetadata=${(e: Event) => { const v = e.target as HTMLVideoElement; v.playbackRate = vw.rate; this.viewer = { ...vw, d: v.duration || vw.d }; }}
        @timeupdate=${(e: Event) => { const v = e.target as HTMLVideoElement; if (this.viewer) this.viewer = { ...this.viewer, t: v.currentTime }; }}
        @play=${() => { if (this.viewer) this.viewer = { ...this.viewer, paused: false }; }}
        @playing=${() => { if (this.viewer) this.viewer = { ...this.viewer, loading: false }; }}
        @waiting=${() => { if (this.viewer) this.viewer = { ...this.viewer, loading: true }; }}
        @canplay=${(e: Event) => { if (this.viewer && (e.target as HTMLVideoElement).paused) this.viewer = { ...this.viewer, loading: false }; }}
        @pause=${() => { if (this.viewer) this.viewer = { ...this.viewer, paused: true }; }}
        @error=${() => { if (this.viewer) this.viewer = { ...this.viewer, err: true, loading: false }; }}></video>
      ${vw.loading && !vw.err ? html`<div class="vload" role="status" aria-label="Načítám video"><span class="spinner"></span><span>Načítám…</span></div>` : nothing}
      <button class="vsnd" aria-label=${vw.sound ? "Vypnout zvuk" : "Zapnout zvuk"} aria-pressed=${vw.sound ? "true" : "false"}
        @click=${() => { if (this.viewer) this.viewer = { ...this.viewer, sound: !this.viewer.sound }; }}>${vw.sound ? ICON_SOUND : ICON_MUTE}</button></div>
      ${vw.err ? html`<p class="err verr">⚠ Video nejde v tomto zařízení přehrát. Stáhněte ho tlačítkem ⇩ Stáhnout.</p>` : nothing}
      <div class="vbar">
        <button aria-label=${vw.paused ? "Přehrát" : "Pauza"} @click=${() => this.togglePlay()}>${vw.paused ? ICON_PLAY : ICON_PAUSE}</button>
        <div class="vprog" role="slider" aria-label="Pozice videa" aria-valuemin="0" aria-valuemax=${Math.round(vw.d)} aria-valuenow=${Math.round(vw.t)}
          @pointerdown=${(e: PointerEvent) => { e.stopPropagation(); this.seekViewer(e); }}><i style="width:${pct}%"></i></div>
        <span class="num vt">${dur(vw.t)}</span>
        <button class="rate num" aria-label="Rychlost, klepnutím zrychlit" @click=${() => this.cycleRate()}>${vw.rate}×</button>
        <button aria-label="Zavřít přehrávání" @click=${() => { this.viewer = undefined; }}>✕</button>
      </div>
    </div>`;
  }

  private renderExports() {
    const mb = (b: number) => `${(b / 1048576).toFixed(1).replace(".", ",")} MB`;
    const dur = (x: number) => `${Math.floor(x / 60)}:${String(Math.round(x % 60)).padStart(2, "0")}`;
    const day = (t: number) => { const z = zonedParts(t, this.tz); return `${z.day}. ${z.month}. ${z.year}`; };
    return html`<section class="exports" aria-label="Exporty">
      <p class="hint">Složka <b translate="no">cctv_exporty</b> (také Média → Místní média). Nic se nemaže automaticky.${isCompanionApp() ? " Stažení otevře soubor v prohlížeči telefonu." : ""}</p>
      ${this.jobs.length ? html`<div class="cards">${this.jobs.map((j) => {
        this.loadThumb(j); this.preparePlayUrl(j);
        const th = this.thumbs.get(j.id);
        return html`<article class="card">
          ${this.viewer?.id === j.id ? this.renderViewer(this.viewer, dur) : html`<div class="thumb">${th ? html`<img alt="" src=${th} />` : html`<span>${j.status === "done" ? "" : j.status === "error" ? "⚠" : "◌"}</span>`}
            ${j.status === "done" ? html`<button class="playbig" aria-label=${`Přehrát ${j.file}`} @click=${() => this.playJob(j)}>${ICON_PLAY}</button>` : nothing}
            <span class="dur num">${dur(j.end - j.start)}</span></div>`}
          <div class="meta">
            <b translate="no">${j.title || j.camera}</b>
            <span class="num">${day(j.start)} · ${formatHMS(j.start, this.tz)}–${formatHMS(j.end, this.tz)}</span>
            <span class="num st">${j.status === "done" ? mb(j.bytes) : j.status === "error" ? html`<span class="err">⚠ ${j.error}</span>` : j.status === "running" ? `◌ Exportuji… ${mb(j.bytes)}` : "◌ Ve frontě"}</span>
          </div>
          <div class="acts">
            ${j.status === "done" ? html`<button class="primary" @click=${() => this.downloadJob(j)}>⇩ Stáhnout</button>` : nothing}
            ${this.cfg.is_admin && (j.status === "done" || j.status === "error") ? html`<button aria-label=${`Smazat ${j.file}`} @click=${() => this.deleteJob(j)}>Smazat</button>` : nothing}
          </div>
        </article>`;
      })}</div>` : html`<p class="empty">Zatím žádné exporty. Vytvoříte je v režimu ZÁZNAM tlačítkem ⇩ Export.</p>`}
    </section>`;
  }

  private renderConfig() {
    const d = this.draft!; const admin = !!this.cfg.is_admin;
    return html`<dialog id="config" @cancel=${(ev: Event) => { ev.preventDefault(); this.closeConfig(); }}>
      <h2>Kamery v panelu</h2>
      ${admin ? nothing : html`<p class="err">Změny může ukládat jen správce Home Assistantu.</p>`}
      ${[0, 1, 2, 3, 4, 5].map((i) => html`<div class="field"><label for="slot${i}">Pozice ${i + 1}</label>
        <select id="slot${i}" ?disabled=${!admin} @change=${(e: Event) => { const s = [...this.draft!.slots]; s[i] = (e.target as HTMLSelectElement).value || null; this.draft = { ...this.draft!, slots: s }; }}>
          <option value="">—</option>
          ${this.cams.map((c) => html`<option value=${c.name} ?selected=${d.slots[i] === c.name}>${d.names[c.name] || c.title} (${c.name})</option>`)}
        </select></div>`)}
      <h2 style="margin-top:12px">Názvy a stav</h2>
      ${this.cams.map((c) => html`<div class="cfgrow">
        <input aria-label=${`Zobrazovaný název pro ${c.name}`} maxlength="40" ?disabled=${!admin} .value=${d.names[c.name] ?? ""} placeholder=${c.title}
          @input=${(e: Event) => { this.draft = { ...this.draft!, names: { ...this.draft!.names, [c.name]: (e.target as HTMLInputElement).value } }; }} />
        <span class="meta" translate="no">${c.name} · ${c.online ? "● online" : "⚠ offline"} · ${c.hasSub ? "náhledový stream" : "jen hlavní stream"} · ${c.ptz ? "PTZ" : "bez PTZ"}</span>
      </div>`)}
      <div class="actions"><button @click=${this.closeConfig}>Zrušit</button>
        <button class="primary" ?disabled=${!admin} @click=${this.saveConfig}>Uložit</button></div>
    </dialog>`;
  }
}
