/** Time-zone aware helpers. All timestamps are UNIX seconds (UTC). */

export interface ZonedParts {
  year: number; month: number; day: number;
  hour: number; minute: number; second: number;
  weekday: number; // 0 = Monday … 6 = Sunday
}

const fmtCache = new Map<string, Intl.DateTimeFormat>();
function fmt(tz: string): Intl.DateTimeFormat {
  let f = fmtCache.get(tz);
  if (!f) {
    f = new Intl.DateTimeFormat("en-GB", {
      timeZone: tz, hourCycle: "h23", weekday: "short",
      year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", second: "2-digit",
    });
    fmtCache.set(tz, f);
  }
  return f;
}
const WD: Record<string, number> = { Mon: 0, Tue: 1, Wed: 2, Thu: 3, Fri: 4, Sat: 5, Sun: 6 };

export function zonedParts(ts: number, tz: string): ZonedParts {
  const p: Record<string, string> = {};
  for (const x of fmt(tz).formatToParts(new Date(Math.floor(ts) * 1000))) p[x.type] = x.value;
  return {
    year: +p.year, month: +p.month, day: +p.day,
    hour: +p.hour % 24, minute: +p.minute, second: +p.second,
    weekday: WD[p.weekday] ?? 0,
  };
}

/** Offset of tz from UTC at instant ts, in seconds (Prague winter = 3600). */
export function tzOffset(ts: number, tz: string): number {
  const z = zonedParts(ts, tz);
  return Date.UTC(z.year, z.month - 1, z.day, z.hour, z.minute, z.second) / 1000 - Math.floor(ts);
}

/** UTC timestamp for a local wall-clock time. Non-existent times (spring gap) map forward. */
export function localToUtc(y: number, mo: number, d: number, h = 0, mi = 0, s = 0, tz: string): number {
  const guess = Date.UTC(y, mo - 1, d, h, mi, s) / 1000;
  const off1 = tzOffset(guess, tz);
  let t = guess - off1;
  const off2 = tzOffset(t, tz);
  if (off2 !== off1) t = guess - off2;
  return t;
}

export function startOfDay(ts: number, tz: string): number {
  const z = zonedParts(ts, tz);
  return localToUtc(z.year, z.month, z.day, 0, 0, 0, tz);
}

export function addDays(dayStart: number, n: number, tz: string): number {
  const z = zonedParts(dayStart + 12 * 3600, tz); // noon avoids DST edges
  const d = new Date(Date.UTC(z.year, z.month - 1, z.day + n));
  return localToUtc(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate(), 0, 0, 0, tz);
}

export interface HourSlot { start: number; end: number; hour: number; label: string; repeat: boolean }

/** Real hour intervals of a local day: 23, 24 or 25 of them. */
export function hoursOfDay(dayStart: number, tz: string): HourSlot[] {
  const next = addDays(dayStart, 1, tz);
  const out: HourSlot[] = [];
  const seen = new Set<number>();
  for (let t = dayStart; t < next; t += 3600) {
    const h = zonedParts(t, tz).hour;
    out.push({ start: t, end: Math.min(t + 3600, next), hour: h, label: String(h).padStart(2, "0"), repeat: seen.has(h) });
    seen.add(h);
  }
  return out;
}

export const CZ_WEEKDAYS = ["Po", "Út", "St", "Čt", "Pá", "So", "Ne"];

export interface DaySlot { start: number; end: number; label: string; isToday: boolean }

/** The last 7 calendar days, oldest first, today last. */
export function last7Days(now: number, tz: string): DaySlot[] {
  const today = startOfDay(now, tz);
  const out: DaySlot[] = [];
  for (let i = 6; i >= 0; i--) {
    const s = addDays(today, -i, tz);
    out.push({ start: s, end: addDays(s, 1, tz), label: CZ_WEEKDAYS[zonedParts(s + 12 * 3600, tz).weekday], isToday: i === 0 });
  }
  return out;
}

const pad = (n: number) => String(n).padStart(2, "0");
export function formatHMS(ts: number, tz: string): string {
  const z = zonedParts(ts, tz);
  return `${pad(z.hour)}:${pad(z.minute)}:${pad(z.second)}`;
}
export function formatHM(ts: number, tz: string): string {
  const z = zonedParts(ts, tz);
  return `${pad(z.hour)}:${pad(z.minute)}`;
}
/** File-name friendly local stamp: 2026-12-12_14-32-15 */
export function fileStamp(ts: number, tz: string): string {
  const z = zonedParts(ts, tz);
  return `${z.year}-${pad(z.month)}-${pad(z.day)}_${pad(z.hour)}-${pad(z.minute)}-${pad(z.second)}`;
}

/** Parse "14:32", "14:32:15" or "143215" relative to a local day. Returns null when invalid. */
export function parseTimeOfDay(text: string, dayStart: number, tz: string): number | null {
  const t = text.trim();
  let m = /^(\d{1,2})[:.](\d{2})(?:[:.](\d{2}))?$/.exec(t) || /^(\d{2})(\d{2})(\d{2})?$/.exec(t);
  if (!m) return null;
  const h = +m[1], mi = +m[2], s = m[3] ? +m[3] : 0;
  if (h > 23 || mi > 59 || s > 59) return null;
  const z = zonedParts(dayStart + 12 * 3600, tz);
  return localToUtc(z.year, z.month, z.day, h, mi, s, tz);
}
