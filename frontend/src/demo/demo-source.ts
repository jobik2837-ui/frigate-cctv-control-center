import type { Segment, SummaryDay } from "../time/recordings";
import { DEFAULT_CONFIG, type CameraInfo, type ExportJob, type DataSource, type PanelConfig, type ReviewItem } from "../api/types";

/** Demo data: six fictional cameras. Never presented as real footage. */
const CAMS: CameraInfo[] = [
  { name: "demo_vjezd", entityId: "camera.demo_vjezd", title: "DEMO Vjezd", ptz: true, online: true, hasSub: true },
  { name: "demo_zahrada", entityId: "camera.demo_zahrada", title: "DEMO Zahrada", ptz: false, online: true, hasSub: true },
  { name: "demo_garaz", entityId: "camera.demo_garaz", title: "DEMO Garáž", ptz: true, online: true, hasSub: true },
  { name: "demo_chodba", entityId: "camera.demo_chodba", title: "DEMO Chodba", ptz: false, online: true, hasSub: true },
  { name: "demo_dvur", entityId: "camera.demo_dvur", title: "DEMO Dvůr", ptz: false, online: false, hasSub: true },
  { name: "demo_branka", entityId: "camera.demo_branka", title: "DEMO Branka", ptz: true, online: true, hasSub: true },
];

function rnd(seed: number) { const x = Math.sin(seed) * 10000; return x - Math.floor(x); }
const camSeed = (cam: string) => [...cam].reduce((a, c) => a + c.charCodeAt(0), 0);
/** Deterministic gap pattern: camera "garaz" misses minutes 20–35 of every 3rd hour. */
function recorded(cam: string, t: number): boolean {
  const h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60);
  if (cam === "demo_dvur") return false;
  if (cam === "demo_garaz" && h % 3 === 0 && m >= 20 && m < 35) return false;
  if (cam === "demo_branka" && m >= 50) return false;
  return true;
}

export class DemoSource implements DataSource {
  readonly demo = true;
  readonly tz: string;
  private cfg: PanelConfig = { ...DEFAULT_CONFIG, is_admin: true };
  constructor(tz = "Europe/Prague") { this.tz = tz; }
  now() { return Date.now() / 1000; }
  async listCameras() { return CAMS.map((c) => ({ ...c })); }

  async summary(cam: string): Promise<SummaryDay[]> {
    const now = this.now(); const out: SummaryDay[] = [];
    for (let d = 0; d < 7; d++) {
      const dayStart = Math.floor(now / 86400) * 86400 - d * 86400;
      const hours = [];
      for (let h = 0; h < 24; h++) {
        const t = dayStart + h * 3600;
        if (t > now || !recorded(cam, t + 60) || (d === 5 && cam === "demo_zahrada")) continue;
        hours.push({ hour: String(h).padStart(2, "0"), duration: 3600, motion: Math.round(rnd(t + camSeed(cam)) * 5000) });
      }
      out.push({ day: new Date(dayStart * 1000).toISOString().slice(0, 10), hours });
    }
    return out.filter((d) => d.hours.length);
  }

  async recordings(cam: string, after: number, before: number): Promise<Segment[]> {
    const out: Segment[] = [];
    const end = Math.min(before, this.now());
    for (let t = Math.floor(after / 10) * 10; t < end; t += 10) {
      if (!recorded(cam, t)) continue;
      const r = rnd(t * 0.01 + camSeed(cam));
      const motion = r > 0.8 ? Math.round(r * 120) : 0;
      out.push({ start: t, end: t + 10, motion, objects: r > 0.97 ? 1 : 0 });
    }
    return out;
  }

  async reviews(cam: string, after: number, before: number): Promise<ReviewItem[]> {
    const out: ReviewItem[] = [];
    for (let t = Math.ceil(after / 600) * 600; t < Math.min(before, this.now()); t += 600) {
      const r = rnd(t + camSeed(cam));
      if (r > 0.6 && recorded(cam, t + 137)) out.push({ id: `demo-${cam}-${t}`, start: t + 137, end: t + 160, severity: r > 0.85 ? "alert" : "detection", labels: [r > 0.85 ? "person" : "car"] });
    }
    return out;
  }

  async liveSocketUrl(): Promise<string> { throw new Error("demo"); }
  snapshotUrl() { return ""; }
  vodUrl() { return ""; }
  async authHeader() { return {}; }
  private jobs: ExportJob[] = [];
  async exportStart(req: { camera: string; title: string; start: number; end: number; file: string }): Promise<ExportJob> {
    const job: ExportJob = { id: `demo${this.jobs.length + 1}`, ...req, file: req.file.replace(/\.mp4$/, "_DEMO.txt"), status: "queued", bytes: 0, error: "", created: Date.now() / 1000, finished: 0 };
    this.jobs.unshift(job);
    const total = Math.round((req.end - req.start) * 2000);
    setTimeout(() => { job.status = "running"; }, 300);
    const t = setInterval(() => { job.bytes += total / 8; if (job.bytes >= total) { job.bytes = total; job.status = "done"; job.finished = Date.now() / 1000; clearInterval(t); } }, 250);
    return { ...job };
  }
  async exportList(): Promise<ExportJob[]> { return this.jobs.map((j) => ({ ...j })); }
  async exportThumb(): Promise<string | null> {
    const c = document.createElement("canvas"); c.width = 320; c.height = 180;
    const g = c.getContext("2d")!; g.fillStyle = "#252B34"; g.fillRect(0, 0, 320, 180);
    g.fillStyle = "#FFD23F"; g.font = "bold 36px sans-serif"; g.textAlign = "center"; g.fillText("DEMO", 160, 102);
    return c.toDataURL("image/png");
  }
  async exportDelete(id: string): Promise<void> { this.jobs = this.jobs.filter((j) => j.id !== id); }
  async exportFileUrl(file: string): Promise<string> {
    return URL.createObjectURL(new Blob([`DEMO EXPORT – nejde o skutečný záznam.\n${file}\n`], { type: "text/plain" }));
  }

  async ptzMove() { await new Promise((r) => setTimeout(r, 50)); }
  async ptzStop() { /* demo */ }
  async loadConfig() { return { ...this.cfg }; }
  async saveConfig(c: PanelConfig) { this.cfg = { ...c, is_admin: true }; return this.cfg; }
}
