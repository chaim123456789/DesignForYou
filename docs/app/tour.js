// M16 Walkthrough: the maths of the slow camera tour. Pure: numbers in, numbers out. No page, no clock, no storage.
// The tour is one full turn of the room. The angle is in degrees, added to the angle the viewer already has. The tilt is the ground squash of the
// projection (0.5 is the normal 3D view; a larger number looks down from higher). The limits come from docs/config/build-view.json.
export const DEFAULT_DURATION_MS = 12000;
export const DEFAULT_TILT = { min: 0.42, base: 0.5, max: 0.58 };

const finite = (n) => typeof n === 'number' && Number.isFinite(n);
const clamp01 = (n) => (n < 0 ? 0 : n > 1 ? 1 : n);
const durationOf = (d) => (finite(d) && d > 0 ? d : DEFAULT_DURATION_MS);
const progress = (tMs, durationMs) => (finite(tMs) ? clamp01(tMs / durationOf(durationMs)) : 0);

// A limits object that is complete and in order (min <= base <= max), or the default.
export function cleanTilt(limits) {
  const l = limits && typeof limits === 'object' ? limits : {};
  if (![l.min, l.base, l.max].every(finite) || !(l.min > 0 && l.min <= l.base && l.base <= l.max && l.max < 1)) return { ...DEFAULT_TILT };
  return { min: l.min, base: l.base, max: l.max };
}

// The angle after tMs of a tour of durationMs: 0 at the start, 360 at the end (the same view as the start), always growing,
// with no speed at both ends (it eases in and eases out). Before the start it is 0; after the end it stays 360.
export function tourAngle(tMs, durationMs = DEFAULT_DURATION_MS) {
  const p = progress(tMs, durationMs);
  if (p >= 1) return 360;
  return Math.round(360 * (p - Math.sin(2 * Math.PI * p) / (2 * Math.PI)) * 1e6) / 1e6;
}

// The tilt after tMs: the base at the start and the end, leaning up by at most 80% of the room to the max and down by at most 80% to the min in between.
export function tourTilt(tMs, durationMs = DEFAULT_DURATION_MS, limits = DEFAULT_TILT) {
  const { min, base, max } = cleanTilt(limits);
  const p = progress(tMs, durationMs);
  if (p >= 1) return base;
  const wave = Math.sin(2 * Math.PI * p);
  const reach = wave >= 0 ? (max - base) : (base - min);
  return Math.round((base + wave * reach * 0.8) * 1e6) / 1e6;
}

export const tourDone = (tMs, durationMs = DEFAULT_DURATION_MS) => finite(tMs) && tMs >= durationOf(durationMs);

// The four fixed views for reduced motion: { angle, tilt }, tilt inside the limits. A bad list falls back to four quarter turns at the base tilt.
export function cleanStills(list, limits = DEFAULT_TILT) {
  const { min, max, base } = cleanTilt(limits);
  const ok = Array.isArray(list) ? list.filter((v) => v && finite(v.angle) && finite(v.tilt)).slice(0, 4) : [];
  if (ok.length !== 4) return [0, 90, 180, 270].map((angle) => ({ angle, tilt: base }));
  return ok.map((v) => ({ angle: ((v.angle % 360) + 360) % 360, tilt: Math.min(max, Math.max(min, v.tilt)) }));
}

// The next fixed view: 0, 1, 2, 3, then back to 0.
export const nextStill = (index, count = 4) => (((Number.isInteger(index) ? index : -1) + 1) % count + count) % count;
