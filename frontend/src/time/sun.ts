/** Sunrise/sunset (NOAA approximation, ±2 min) for the local day containing `noonTs`. */
export function sunTimes(noonTs: number, lat: number, lon: number): { rise: number; set: number } | null {
  const rad = Math.PI / 180;
  const jd = noonTs / 86400 + 2440587.5;
  const n = Math.round(jd - 2451545.0 + 0.0008 - lon / 360);
  const jStar = n - lon / 360;
  const m = (357.5291 + 0.98560028 * jStar) % 360;
  const c = 1.9148 * Math.sin(m * rad) + 0.02 * Math.sin(2 * m * rad) + 0.0003 * Math.sin(3 * m * rad);
  const lambda = (m + c + 180 + 102.9372) % 360;
  const jTransit = 2451545.0 + jStar + 0.0053 * Math.sin(m * rad) - 0.0069 * Math.sin(2 * lambda * rad);
  const decl = Math.asin(Math.sin(lambda * rad) * Math.sin(23.4397 * rad));
  const cosH = (Math.sin(-0.833 * rad) - Math.sin(lat * rad) * Math.sin(decl)) / (Math.cos(lat * rad) * Math.cos(decl));
  if (cosH < -1 || cosH > 1) return null; // polar day/night
  const h = Math.acos(cosH) / rad;
  const toTs = (j: number) => (j - 2440587.5) * 86400;
  return { rise: toTs(jTransit - h / 360), set: toTs(jTransit + h / 360) };
}
