import type { Segment, SummaryDay } from "../time/recordings";
import { DEFAULT_CONFIG, type CameraInfo, type DataSource, type PanelConfig, type PtzDir, type ReviewItem } from "./types";

/** Minimal shape of the `hass` object HA passes to custom panels. */
export interface Hass {
  states: Record<string, { entity_id: string; state: string; attributes: Record<string, any> }>;
  entities?: Record<string, { entity_id: string; platform: string; hidden?: boolean }>;
  config: { time_zone: string };
  user?: { is_admin: boolean };
  auth: { data: { hassUrl: string; access_token: string }; expired?: boolean; refreshAccessToken(): Promise<void> };
  callWS<T>(msg: Record<string, unknown>): Promise<T>;
  callService(domain: string, service: string, data: Record<string, unknown>): Promise<unknown>;
  fetchWithAuth(path: string, init?: RequestInit): Promise<Response>;
}

const parse = <T,>(v: unknown): T => (typeof v === "string" ? JSON.parse(v) : v) as T;

export class HassSource implements DataSource {
  readonly demo = false;
  private ptzCache = new Map<string, boolean>();
  constructor(private hass: Hass, private instance = "frigate") {}

  setHass(h: Hass) { this.hass = h; }
  get tz() { return this.hass.config.time_zone || "Europe/Prague"; }
  now() { return Date.now() / 1000; }

  private base() { return this.hass.auth.data.hassUrl.replace(/\/$/, ""); }

  async listCameras(): Promise<CameraInfo[]> {
    const ents = Object.values(this.hass.states).filter((s) => s.entity_id.startsWith("camera.") && s.attributes.camera_name
      && (!this.hass.entities || this.hass.entities[s.entity_id]?.platform === "frigate"));
    let streams: Record<string, unknown> = {};
    try {
      const r = await this.hass.fetchWithAuth(`/api/frigate/${this.instance}/go2rtc/api/streams`);
      if (r.ok) streams = await r.json();
    } catch { /* live falls back to snapshots */ }
    const cams = await Promise.all(ents.map(async (s) => {
      const name = String(s.attributes.camera_name);
      return {
        name, entityId: s.entity_id,
        title: String(s.attributes.friendly_name ?? name),
        ptz: await this.hasPtz(name),
        online: s.state !== "unavailable",
        hasSub: `${name}_sub` in streams,
      } satisfies CameraInfo;
    }));
    return cams.sort((a, b) => a.title.localeCompare(b.title, "cs"));
  }

  private async hasPtz(cam: string): Promise<boolean> {
    if (this.ptzCache.has(cam)) return this.ptzCache.get(cam)!;
    let ok = false;
    try {
      const info = parse<{ features?: string[] }>(await this.hass.callWS({ type: "frigate/ptz/info", instance_id: this.instance, camera: cam }));
      ok = !!info.features?.includes("pt");
    } catch { ok = false; }
    this.ptzCache.set(cam, ok);
    return ok;
  }

  async summary(cam: string): Promise<SummaryDay[]> {
    return parse(await this.hass.callWS({ type: "frigate/recordings/summary", instance_id: this.instance, camera: cam }));
  }

  async recordings(cam: string, after: number, before: number): Promise<Segment[]> {
    const raw = parse<any[]>(await this.hass.callWS({ type: "frigate/recordings/get", instance_id: this.instance, camera: cam, after: Math.floor(after), before: Math.ceil(before) }));
    return raw.map((r) => ({ start: r.start_time, end: r.end_time, motion: r.motion ?? 0, objects: r.objects ?? 0 }));
  }

  async reviews(cam: string, after: number, before: number): Promise<ReviewItem[]> {
    const raw = parse<any[]>(await this.hass.callWS({ type: "frigate/reviews/get", instance_id: this.instance, cameras: [cam], after, before, limit: 500 }));
    return raw.map((r) => ({ id: r.id, start: r.start_time, end: r.end_time ?? null, severity: r.severity, labels: r.data?.objects ?? [] }));
  }

  async liveSocketUrl(stream: string): Promise<string> {
    const path = `/api/frigate/${this.instance}/mse/api/ws?src=${encodeURIComponent(stream)}`;
    const r = await this.hass.callWS<{ path: string }>({ type: "auth/sign_path", path, expires: 60 });
    return this.base().replace(/^http/, "ws") + r.path;
  }

  snapshotUrl(cam: CameraInfo): string {
    const tok = this.hass.states[cam.entityId]?.attributes.access_token;
    if (!tok) return "";
    return `${this.base()}/api/camera_proxy/${cam.entityId}?token=${tok}&t=${Date.now()}`;
  }

  vodUrl(cam: string, start: number, end: number): string {
    return `${this.base()}/api/frigate/${this.instance}/vod/${encodeURIComponent(cam)}/start/${Math.floor(start)}/end/${Math.ceil(end)}/master.m3u8`;
  }

  async authHeader(): Promise<Record<string, string>> {
    if (this.hass.auth.expired) await this.hass.auth.refreshAccessToken();
    return { Authorization: `Bearer ${this.hass.auth.data.access_token}` };
  }

  async exportUrl(cam: string, start: number, end: number, fileName: string): Promise<string | null> {
    // Served by our integration: streams the clip with a Content-Disposition filename.
    const path = `/api/frigate_cctv/export/${encodeURIComponent(this.instance)}/${encodeURIComponent(cam)}/${Math.floor(start)}/${Math.ceil(end)}?name=${encodeURIComponent(fileName)}`;
    const r = await this.hass.callWS<{ path: string }>({ type: "auth/sign_path", path, expires: 300 });
    return this.base() + r.path;
  }

  async exportClip(cam: string, start: number, end: number, onProgress: (b: number, t: number | null) => void, signal: AbortSignal): Promise<Blob> {
    const res = await this.hass.fetchWithAuth(`/api/frigate/${this.instance}/recording/${encodeURIComponent(cam)}/start/${Math.floor(start)}/end/${Math.ceil(end)}`, { signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const type = res.headers.get("Content-Type") || "";
    if (!type.includes("video")) throw new Error(`Neočekávaná odpověď serveru (${type || "bez typu"})`);
    const total = Number(res.headers.get("Content-Length")) || null;
    const reader = res.body!.getReader();
    const parts: Uint8Array[] = []; let got = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      parts.push(value); got += value.length; onProgress(got, total);
    }
    if (got < 1024) throw new Error("Server vrátil prázdný soubor");
    return new Blob(parts as BlobPart[], { type: "video/mp4" });
  }

  async ptzMove(cam: CameraInfo, dir: PtzDir) {
    await this.hass.callService("frigate", "ptz", { entity_id: cam.entityId, action: "move", argument: dir });
  }
  async ptzStop(cam: CameraInfo) {
    await this.hass.callService("frigate", "ptz", { entity_id: cam.entityId, action: "stop" });
  }

  async loadConfig(): Promise<PanelConfig> {
    try { return { ...DEFAULT_CONFIG, ...(await this.hass.callWS<PanelConfig>({ type: "frigate_cctv/config/get" })) }; }
    catch { return { ...DEFAULT_CONFIG, is_admin: !!this.hass.user?.is_admin }; }
  }
  async saveConfig(cfg: PanelConfig): Promise<PanelConfig> {
    const { is_admin, ...config } = cfg;
    return this.hass.callWS<PanelConfig>({ type: "frigate_cctv/config/set", config });
  }
}
