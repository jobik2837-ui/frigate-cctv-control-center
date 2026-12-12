/** Pure logic over Frigate recording segments. Timestamps in UNIX seconds. */

export interface Segment { start: number; end: number; motion: number; objects: number }
export interface Range { start: number; end: number }

/** Merge segments into continuous ranges; gaps shorter than `tolerance` are bridged. */
export function toRanges(segments: Segment[], tolerance = 2): Range[] {
  const s = [...segments].sort((a, b) => a.start - b.start);
  const out: Range[] = [];
  for (const g of s) {
    const last = out[out.length - 1];
    if (last && g.start <= last.end + tolerance) last.end = Math.max(last.end, g.end);
    else out.push({ start: g.start, end: g.end });
  }
  return out;
}

export function isCovered(ranges: Range[], ts: number): boolean {
  return ranges.some((r) => ts >= r.start && ts < r.end);
}

/** Nearest recorded instants before/after ts (null if none). */
export function nearest(ranges: Range[], ts: number): { before: number | null; after: number | null } {
  let before: number | null = null, after: number | null = null;
  for (const r of ranges) {
    if (r.end <= ts) before = Math.max(before ?? -Infinity, r.end - 1);
    else if (r.start > ts && (after === null || r.start < after)) after = r.start;
  }
  return { before, after };
}

/** Start of the next / previous recorded range relative to ts. */
export function nextRangeStart(ranges: Range[], ts: number): number | null {
  for (const r of [...ranges].sort((a, b) => a.start - b.start)) if (r.start > ts + 0.5) return r.start;
  return null;
}
export function prevRangeStart(ranges: Range[], ts: number): number | null {
  const sorted = [...ranges].sort((a, b) => a.start - b.start);
  const cur = sorted.find((r) => ts >= r.start && ts < r.end);
  const limit = cur ? cur.start : ts;
  let res: number | null = null;
  for (const r of sorted) if (r.end <= limit) res = r.start;
  return res;
}

/** Seconds of [s,e) covered by recordings. */
export function coverage(ranges: Range[], s: number, e: number): number {
  let c = 0;
  for (const r of ranges) c += Math.max(0, Math.min(r.end, e) - Math.max(r.start, s));
  return c;
}

/**
 * Frigate VOD concatenates the recordings that overlap [vodStart, vodEnd] and skips gaps.
 * These map between the video's own clock (seconds from 0) and wall time.
 */
export interface VodPiece { wallStart: number; wallEnd: number; videoStart: number }
export function vodPieces(segments: Segment[], vodStart: number, vodEnd: number): VodPiece[] {
  const out: VodPiece[] = [];
  let v = 0;
  for (const g of [...segments].sort((a, b) => a.start - b.start)) {
    const s = Math.max(g.start, vodStart), e = Math.min(g.end, vodEnd);
    if (e <= s) continue;
    out.push({ wallStart: s, wallEnd: e, videoStart: v });
    v += e - s;
  }
  return out;
}
export function wallToVideo(pieces: VodPiece[], ts: number): number | null {
  for (const p of pieces) if (ts >= p.wallStart && ts < p.wallEnd) return p.videoStart + (ts - p.wallStart);
  return null;
}
export function videoToWall(pieces: VodPiece[], t: number): number | null {
  for (const p of pieces) {
    const len = p.wallEnd - p.wallStart;
    if (t >= p.videoStart && t < p.videoStart + len) return p.wallStart + (t - p.videoStart);
  }
  const last = pieces[pieces.length - 1];
  return last && t >= last.videoStart ? last.wallEnd : null;
}

export interface ExportPlan { start: number; end: number; covered: number; total: number; ok: boolean; reason?: string }
/** Export window around a marked time, clamped to "now". */
export function planExport(marked: number, pre: number, post: number, ranges: Range[], now: number, maxLen = 3600): ExportPlan {
  const start = Math.floor(marked - pre);
  let end = Math.ceil(marked + post);
  if (end > now) end = Math.floor(now);
  const total = Math.max(0, end - start);
  const covered = coverage(ranges, start, end);
  if (total <= 0) return { start, end, covered, total, ok: false, reason: "empty" };
  if (total > maxLen) return { start, end, covered, total, ok: false, reason: "too_long" };
  if (covered <= 0) return { start, end, covered, total, ok: false, reason: "no_recording" };
  return { start, end, covered, total, ok: true };
}

/** Hours/days availability from Frigate recordings summary (hours are UTC buckets). */
export interface SummaryDay { day: string; hours: { hour: string; duration: number; motion: number; events?: number; objects?: number }[] }
export function summaryToHourSet(days: SummaryDay[]): Map<number, { duration: number; motion: number }> {
  const m = new Map<number, { duration: number; motion: number }>();
  for (const d of days) {
    const [y, mo, da] = d.day.split("-").map(Number);
    for (const h of d.hours) {
      if (h.duration > 0) m.set(Date.UTC(y, mo - 1, da, +h.hour) / 1000, { duration: h.duration, motion: h.motion });
    }
  }
  return m;
}
/** Availability of [s,e) from UTC hour buckets. */
export function hasRecordingIn(hourSet: Map<number, unknown>, s: number, e: number): boolean {
  for (let t = Math.floor(s / 3600) * 3600; t < e; t += 3600) if (hourSet.has(t)) return true;
  return false;
}
