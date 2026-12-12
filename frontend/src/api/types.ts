import type { Segment, SummaryDay } from "../time/recordings";

export interface CameraInfo {
  name: string;          // Frigate camera name (e.g. front_door)
  entityId: string;      // camera.front_door
  title: string;         // display name
  ptz: boolean;
  online: boolean;
  hasSub: boolean;       // go2rtc has <name>_sub
}

export interface ReviewItem {
  id: string; start: number; end: number | null;
  severity: "alert" | "detection" | string;
  labels: string[];
}

export interface PanelConfig {
  slots: (string | null)[];
  names: Record<string, string>;
  export: { pre: number; post: number };
  is_admin?: boolean;
}

export type PtzDir = "up" | "down" | "left" | "right";

export interface DataSource {
  readonly demo: boolean;
  readonly tz: string;
  listCameras(): Promise<CameraInfo[]>;
  summary(cam: string): Promise<SummaryDay[]>;
  recordings(cam: string, after: number, before: number): Promise<Segment[]>;
  reviews(cam: string, after: number, before: number): Promise<ReviewItem[]>;
  /** Signed WebSocket URL for go2rtc MSE of a stream. */
  liveSocketUrl(stream: string): Promise<string>;
  snapshotUrl(cam: CameraInfo): string;
  vodUrl(cam: string, start: number, end: number): string;
  authHeader(): Promise<Record<string, string>>;
  /** Queue a server-side export into the exports folder. */
  exportStart(req: { camera: string; title: string; start: number; end: number; file: string }): Promise<ExportJob>;
  exportList(): Promise<ExportJob[]>;
  exportDelete(id: string): Promise<void>;
  /** data: URL of a preview JPEG, or null. */
  exportThumb(id: string): Promise<string | null>;
  /** Short-lived signed download URL of a finished export. */
  exportFileUrl(file: string, expires?: number): Promise<string>;
  ptzMove(cam: CameraInfo, dir: PtzDir): Promise<void>;
  ptzStop(cam: CameraInfo): Promise<void>;
  loadConfig(): Promise<PanelConfig>;
  saveConfig(cfg: PanelConfig): Promise<PanelConfig>;
  now(): number;
}

export const DEFAULT_CONFIG: PanelConfig = { slots: [], names: {}, export: { pre: 120, post: 300 } };

export interface ExportJob {
  id: string; camera: string; title: string; start: number; end: number; file: string;
  status: "queued" | "running" | "done" | "error"; bytes: number; error: string; created: number; finished: number;
}
