import { LitElement, css, html } from "lit";
import { customElement, property, query } from "lit/decorators.js";
import Hls from "hls.js/dist/hls.light.mjs";
import type { DataSource } from "../api/types";
import { vodPieces, videoToWall, wallToVideo, type Segment, type VodPiece } from "../time/recordings";

/**
 * Recorded playback of one camera for a time window (normally the selected hour).
 * Events: time (wall ts), nodata (wall ts), ended, state ("loading"|"playing"|"paused"|"error").
 */
@customElement("cc-playback")
export class CcPlayback extends LitElement {
  @property({ attribute: false }) source!: DataSource;
  @property() cam = "";
  @property({ type: Number }) windowStart = 0;
  @property({ type: Number }) windowEnd = 0;
  @property({ attribute: false }) segments: Segment[] = [];
  /** Seek requests: change `seekSeq` to apply `seekTo`. */
  @property({ type: Number }) seekTo = 0;
  @property({ type: Number }) seekSeq = 0;
  @property({ type: Boolean }) playing = true;
  @property({ type: Number }) rate = 1;
  @query("video") private video!: HTMLVideoElement;
  private hls?: Hls;
  private pieces: VodPiece[] = [];
  private loadedKey = "";
  private appliedSeq = -1;
  private ready = false;
  private retryTimer?: number;

  static styles = css`
    :host { position: absolute; inset: 0; display: block; background: #000; }
    video { width: 100%; height: 100%; object-fit: contain; background: #000; }
  `;

  disconnectedCallback() { super.disconnectedCallback(); this.destroy(); }

  private destroy() {
    clearTimeout(this.retryTimer);
    this.hls?.destroy(); this.hls = undefined; this.ready = false; this.loadedKey = "";
    if (this.video) { this.video.removeAttribute("src"); try { this.video.load(); } catch { /* ignore */ } }
  }

  private fire(type: string, detail?: unknown) {
    this.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true }));
  }

  @property({ type: Boolean }) muted = true;

  updated() {
    if (!this.cam || !this.windowEnd) return;
    const key = `${this.cam}|${this.windowStart}|${this.windowEnd}|${this.segments.length}`;
    if (key !== this.loadedKey) this.load(key);
    else if (this.seekSeq !== this.appliedSeq) this.applySeek();
    if (this.video) {
      if (this.video.playbackRate !== this.rate) this.video.playbackRate = this.rate;
      if (this.video.muted !== this.muted) this.video.muted = this.muted;
      if (this.ready) {
        if (this.playing && this.video.paused) this.video.play().catch(() => this.fire("state", "paused"));
        if (!this.playing && !this.video.paused) this.video.pause();
      }
    }
  }

  private load(key: string) {
    this.destroy();
    this.loadedKey = key;
    this.pieces = vodPieces(this.segments, this.windowStart, this.windowEnd);
    if (!this.pieces.length) { this.appliedSeq = this.seekSeq; this.fire("nodata", this.seekTo); return; }
    this.fire("state", "loading");
    const url = this.source.vodUrl(this.cam, this.windowStart, this.windowEnd);
    const v = this.video;
    if (Hls.isSupported()) {
      const hls = new Hls({
        maxBufferLength: 30, backBufferLength: 30, enableWorker: true,
        xhrSetup: async (xhr, reqUrl) => {
          // Only ever send the HA token to the HA origin itself.
          if (new URL(reqUrl, location.href).origin !== new URL(url, location.href).origin) return;
          const h = await this.source.authHeader();
          for (const [k, val] of Object.entries(h)) xhr.setRequestHeader(k, val);
        },
      });
      this.hls = hls;
      hls.on(Hls.Events.MANIFEST_PARSED, () => { this.ready = true; this.fire("state", "ready"); this.applySeek(true); });
      hls.on(Hls.Events.ERROR, (_e, d) => {
        const codecErr = d.details === Hls.ErrorDetails.MANIFEST_INCOMPATIBLE_CODECS_ERROR || d.details === Hls.ErrorDetails.BUFFER_ADD_CODEC_ERROR || d.details === Hls.ErrorDetails.BUFFER_INCOMPATIBLE_CODECS_ERROR;
        if (codecErr) { this.fire("state", "unsupported"); this.destroy(); this.loadedKey = key; return; }
        if (!d.fatal) return;
        if (d.type === Hls.ErrorTypes.MEDIA_ERROR) { hls.recoverMediaError(); return; }
        this.fire("state", "error");
        this.retryTimer = window.setTimeout(() => { const k = this.loadedKey; this.loadedKey = ""; this.load(k); }, 4000);
      });
      hls.loadSource(url);
      hls.attachMedia(v);
    } else {
      this.fire("state", "error");
    }
  }

  private applySeek(initial = false) {
    this.appliedSeq = this.seekSeq;
    if (!this.ready) return;
    const t = wallToVideo(this.pieces, this.seekTo);
    if (t === null) {
      this.video.pause();
      this.fire("nodata", this.seekTo);
      return;
    }
    this.video.currentTime = t;
    if (this.playing) this.video.play().catch(() => this.fire("state", "paused"));
    else if (initial) this.video.pause();
  }

  private onTime() {
    const w = videoToWall(this.pieces, this.video.currentTime);
    if (w !== null) this.fire("time", w);
  }

  render() {
    return html`<video playsinline muted disablepictureinpicture poster="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
      @timeupdate=${this.onTime}
      @playing=${() => this.fire("state", "playing")}
      @pause=${() => this.fire("state", "paused")}
      @waiting=${() => this.fire("state", "loading")}
      @ended=${() => this.fire("ended")}></video>`;
  }
}
