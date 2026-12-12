/**
 * go2rtc MSE client for one <video> element.
 * Protocol: WS → {"type":"mse","value":"<codecs>"} ← {"type":"mse","value":"<mime>"} then fMP4 binary chunks.
 */
export type LiveState = "connecting" | "live" | "error" | "unsupported" | "stopped";

const CODECS = [
  "avc1.640029", "avc1.64002A", "avc1.640033",
  "hvc1.1.6.L153.B0", "hev1.1.6.L153.B0",
  "mp4a.40.2", "mp4a.40.5", "flac", "opus",
];

const MS: typeof MediaSource | undefined =
  (globalThis as any).ManagedMediaSource ?? (globalThis as any).MediaSource;

export function supportedCodecs(): string {
  if (!MS) return "";
  return CODECS.filter((c) => MS!.isTypeSupported(`video/mp4; codecs="${c}"`)).join(",");
}
export function canPlayHevc(): boolean {
  return !!MS && (MS.isTypeSupported('video/mp4; codecs="hvc1.1.6.L153.B0"') || MS.isTypeSupported('video/mp4; codecs="hev1.1.6.L153.B0"'));
}

export class MsePlayer {
  private ws?: WebSocket;
  private ms?: MediaSource;
  private sb?: SourceBuffer;
  private queue: ArrayBuffer[] = [];
  private retry = 0;
  private timer?: number;
  private watchdog?: number;
  private lastData = 0;
  private stopped = true;
  private objectUrl?: string;

  constructor(
    private video: HTMLVideoElement,
    private getUrl: () => Promise<string>,
    private onState: (s: LiveState, detail?: string) => void,
  ) {}

  start() {
    this.stopped = false;
    this.connect();
  }

  stop() {
    this.stopped = true;
    clearTimeout(this.timer); clearInterval(this.watchdog);
    this.teardown();
    this.onState("stopped");
  }

  private teardown() {
    try { this.ws?.close(); } catch { /* ignore */ }
    this.ws = undefined;
    this.sb = undefined; this.queue = [];
    if (this.ms && this.ms.readyState === "open") { try { this.ms.endOfStream(); } catch { /* ignore */ } }
    this.ms = undefined;
    this.video.removeAttribute("src");
    if ("srcObject" in this.video) (this.video as any).srcObject = null;
    try { this.video.load(); } catch { /* ignore */ }
    if (this.objectUrl) { URL.revokeObjectURL(this.objectUrl); this.objectUrl = undefined; }
  }

  private scheduleRetry(reason: string) {
    if (this.stopped) return;
    this.teardown();
    this.onState("error", reason);
    const delay = Math.min(30000, 1000 * 2 ** this.retry++);
    this.timer = window.setTimeout(() => this.connect(), delay);
  }

  private async connect() {
    if (this.stopped) return;
    if (!MS) { this.onState("unsupported", "Prohlížeč nepodporuje MSE"); return; }
    const codecs = supportedCodecs();
    if (!/hvc1|hev1|avc1/.test(codecs)) { this.onState("unsupported", "Prohlížeč neumí H.264 ani H.265"); return; }
    this.onState("connecting");
    let url: string;
    try { url = await this.getUrl(); } catch (e) { this.scheduleRetry(String(e)); return; }
    if (this.stopped) return;
    const ws = new WebSocket(url);
    ws.binaryType = "arraybuffer";
    this.ws = ws;
    ws.onopen = () => ws.send(JSON.stringify({ type: "mse", value: codecs }));
    ws.onerror = () => this.scheduleRetry("Spojení selhalo");
    ws.onclose = () => { if (this.ws === ws) this.scheduleRetry("Spojení ukončeno"); };
    ws.onmessage = (ev) => {
      if (typeof ev.data === "string") {
        const msg = JSON.parse(ev.data);
        if (msg.type === "mse") this.initSource(msg.value);
        else if (msg.type === "error") this.scheduleRetry(msg.value);
        return;
      }
      this.lastData = performance.now();
      this.queue.push(ev.data);
      this.pump();
    };
    clearInterval(this.watchdog);
    this.lastData = performance.now();
    this.watchdog = window.setInterval(() => {
      if (performance.now() - this.lastData > 15000) this.scheduleRetry("Žádná data 15 s");
      this.keepLive();
    }, 2000);
  }

  private initSource(mime: string) {
    if (!/hvc1|hev1|avc1/.test(mime)) { this.onState("unsupported", "Video kodek kamery prohlížeč neumí"); this.stopped = true; this.teardown(); return; }
    const ms = new MS!();
    this.ms = ms;
    ms.addEventListener("sourceopen", () => {
      try {
        this.sb = ms.addSourceBuffer(mime);
        this.sb.mode = "segments";
        this.sb.addEventListener("updateend", () => { this.trim(); this.pump(); });
        this.pump();
      } catch (e) { this.scheduleRetry(String(e)); }
    }, { once: true });
    if ((globalThis as any).ManagedMediaSource && ms instanceof (globalThis as any).ManagedMediaSource) {
      (this.video as any).disableRemotePlayback = true;
      (this.video as any).srcObject = ms;
    } else {
      this.objectUrl = URL.createObjectURL(ms);
      this.video.src = this.objectUrl;
    }
    this.video.muted = true;
    this.video.play().catch(() => { /* autoplay blocked: muted inline usually allowed */ });
  }

  private pump() {
    const sb = this.sb;
    if (!sb || sb.updating || !this.queue.length) return;
    const buf = this.queue.shift()!;
    try { sb.appendBuffer(buf); }
    catch (e: any) {
      if (e?.name === "QuotaExceededError") { this.queue.unshift(buf); this.trim(true); }
      else this.scheduleRetry(String(e));
    }
  }

  /** Keep ≤ 10 s of buffer behind the play head. */
  private trim(force = false) {
    const sb = this.sb;
    if (!sb || sb.updating || !sb.buffered.length) return;
    const start = sb.buffered.start(0), end = sb.buffered.end(sb.buffered.length - 1);
    if (force || end - start > 20) { try { sb.remove(start, Math.max(start, end - 10)); } catch { /* ignore */ } }
    else if (this.video.readyState >= 2 && this.retry > 0) { this.retry = 0; }
    if (this.video.readyState >= 2) this.onState("live");
  }

  /** Jump to live edge when the player falls behind (e.g. after background). */
  private keepLive() {
    const sb = this.sb;
    if (!sb || !sb.buffered.length) return;
    const end = sb.buffered.end(sb.buffered.length - 1);
    if (end - this.video.currentTime > 3) this.video.currentTime = end - 0.5;
    if (this.video.paused) this.video.play().catch(() => {});
  }
}
