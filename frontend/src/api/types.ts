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
  /** Short-lived signed URL the OS download manager can fetch without our token (null if unsupported). */
  exportUrl(cam: string, start: number, end: number, fileName: string): Promise<string | null>;
  exportClip(cam: string, start: number, end: number, onProgress: (bytes: number, total: number | null) => void, signal: AbortSignal): Promise<Blob>;
  ptzMove(cam: CameraInfo, dir: PtzDir): Promise<void>;
  ptzStop(cam: CameraInfo): Promise<void>;
  loadConfig(): Promise<PanelConfig>;
  saveConfig(cfg: PanelConfig): Promise<PanelConfig>;
  now(): number;
}

export const DEFAULT_CONFIG: PanelConfig = { slots: [], names: {}, export: { pre: 120, post: 300 } };
