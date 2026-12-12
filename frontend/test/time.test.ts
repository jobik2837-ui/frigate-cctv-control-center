import { sunTimes } from "../src/time/sun";
import { describe, expect, it } from "vitest";
import { hoursOfDay, last7Days, localToUtc, parseTimeOfDay, startOfDay, formatHMS, fileStamp, addDays } from "../src/time/tz";
import { toRanges, nearest, planExport, vodPieces, wallToVideo, videoToWall, coverage, summaryToHourSet, hasRecordingIn, nextRangeStart, prevRangeStart } from "../src/time/recordings";

const TZ = "Europe/Prague";
const utc = (s: string) => Date.parse(s) / 1000;

describe("tz", () => {
  it("local midnight in winter and summer", () => {
    expect(startOfDay(utc("2026-12-12T13:58:00Z"), TZ)).toBe(utc("2026-12-11T23:00:00Z"));
    expect(startOfDay(utc("2026-07-01T10:00:00Z"), TZ)).toBe(utc("2026-06-30T22:00:00Z"));
  });
  it("DST days have 23 and 25 hours", () => {
    const spring = localToUtc(2026, 3, 29, 0, 0, 0, TZ);
    const autumn = localToUtc(2026, 10, 25, 0, 0, 0, TZ);
    const sp = hoursOfDay(spring, TZ), au = hoursOfDay(autumn, TZ);
    expect(sp.length).toBe(23);
    expect(sp.map((h) => h.hour)).not.toContain(2);
    expect(au.length).toBe(25);
    expect(au.filter((h) => h.hour === 2).length).toBe(2);
    expect(au.find((h) => h.repeat)?.hour).toBe(2);
    expect(addDays(spring, 1, TZ)).toBe(localToUtc(2026, 3, 30, 0, 0, 0, TZ));
  });
  it("last 7 days end with today, Czech labels", () => {
    const d = last7Days(utc("2026-12-12T13:58:00Z"), TZ); // Saturday
    expect(d.map((x) => x.label)).toEqual(["Ne", "Po", "Út", "St", "Čt", "Pá", "So"]);
    expect(d[6].isToday).toBe(true);
  });
  it("formats and parses local time", () => {
    const ts = utc("2026-12-12T13:32:15Z");
    expect(formatHMS(ts, TZ)).toBe("14:32:15");
    expect(fileStamp(ts, TZ)).toBe("2026-12-12_14-32-15");
    const day = startOfDay(ts, TZ);
    expect(parseTimeOfDay("14:32:15", day, TZ)).toBe(ts);
    expect(parseTimeOfDay("143215", day, TZ)).toBe(ts);
    expect(parseTimeOfDay("14:32", day, TZ)).toBe(ts - 15);
    expect(parseTimeOfDay("25:00", day, TZ)).toBeNull();
  });
});

describe("recordings", () => {
  const segs = [
    { start: 100, end: 110, motion: 0, objects: 0 },
    { start: 110, end: 120, motion: 5, objects: 0 },
    { start: 200, end: 210, motion: 0, objects: 1 },
  ];
  it("merges ranges and finds nearest", () => {
    const r = toRanges(segs);
    expect(r).toEqual([{ start: 100, end: 120 }, { start: 200, end: 210 }]);
    expect(nearest(r, 150)).toEqual({ before: 119, after: 200 });
    expect(nextRangeStart(r, 105)).toBe(200);
    expect(prevRangeStart(r, 205)).toBe(100);
    expect(coverage(r, 0, 1000)).toBe(30);
  });
  it("maps VOD time across gaps", () => {
    const p = vodPieces(segs, 105, 300);
    expect(wallToVideo(p, 105)).toBe(0);
    expect(wallToVideo(p, 200)).toBe(15);
    expect(wallToVideo(p, 150)).toBeNull();
    expect(videoToWall(p, 16)).toBe(201);
  });
  it("plans export -2/+5 min, across midnight, clamps to now, rejects empty", () => {
    const midnight = utc("2026-12-11T23:00:00Z");
    const r = [{ start: midnight - 600, end: midnight + 600 }];
    const p = planExport(midnight - 30, 120, 300, r, midnight + 10000);
    expect(p).toMatchObject({ start: midnight - 150, end: midnight + 270, ok: true, total: 420 });
    expect(planExport(midnight, 120, 300, r, midnight + 60).end).toBe(midnight + 60);
    expect(planExport(midnight + 5000, 120, 300, r, midnight + 99999)).toMatchObject({ ok: false, reason: "no_recording" });
  });
  it("summary hours are UTC buckets", () => {
    const set = summaryToHourSet([{ day: "2026-12-12", hours: [{ hour: "13", duration: 3500, motion: 1 }, { hour: "12", duration: 0, motion: 0 }] }]);
    expect(hasRecordingIn(set, utc("2026-12-12T13:00:00Z"), utc("2026-12-12T14:00:00Z"))).toBe(true);
    expect(hasRecordingIn(set, utc("2026-12-12T12:00:00Z"), utc("2026-12-12T13:00:00Z"))).toBe(false);
  });
});

it("sunrise/sunset in Prague, 12 Dec 2026", () => {
  const noon = Date.UTC(2026, 11, 12, 11, 0) / 1000;
  const s = sunTimes(noon, 50.08, 14.42)!;
  const hm = (t: number) => new Date(t * 1000).toLocaleTimeString("cs-CZ", { timeZone: "Europe/Prague", hour: "2-digit", minute: "2-digit" });
  expect(hm(s.rise)).toMatch(/^07:(4|5)\d$/);
  expect(hm(s.set)).toMatch(/^15:(5\d)|16:0\d$/);
});
