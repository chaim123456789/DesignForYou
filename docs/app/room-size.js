// M2 (C4) room size rules. The limits come from docs/config/room-limits.json (read as a JSON module, not a web request).
// A size is { w, l, h } in metres: width, length, height. Each value is a number with at most 2 decimals, inside its limits.
import limitsRaw from '../config/room-limits.json?v=C19' with { type: 'json' };

export const LIMITS = {
  w: { min: limitsRaw.width.min, max: limitsRaw.width.max },
  l: { min: limitsRaw.length.min, max: limitsRaw.length.max },
  h: { min: limitsRaw.height.min, max: limitsRaw.height.max },
};
export const FIELDS = [
  { key: 'w', label: 'Width (m)' },
  { key: 'l', label: 'Length (m)' },
  { key: 'h', label: 'Height (m)' },
];
export const ERRORS = {
  required: 'Enter a number.',
  format: 'Use a number with at most 2 decimals, for example 4.25.',
  range: (min, max) => `Use a number from ${min} to ${max}.`,
};

// Checks one value (a string from a form, or a number). Returns { ok, value } or { ok: false, error }.
export function checkValue(key, raw) {
  const limit = LIMITS[key];
  const text = typeof raw === 'number' ? (Number.isFinite(raw) ? String(raw) : '') : (typeof raw === 'string' ? raw.trim() : '');
  if (!text) return { ok: false, error: ERRORS.required };
  if (!/^\d+(\.\d{1,2})?$/.test(text)) return { ok: false, error: ERRORS.format };
  const value = Number(text);
  if (value < limit.min || value > limit.max) return { ok: false, error: ERRORS.range(limit.min, limit.max) };
  return { ok: true, value };
}

// Returns { ok, errors: { w?, l?, h? }, value: { w, l, h } } (value only when ok).
export function validateSize(input) {
  const raw = input && typeof input === 'object' ? input : {};
  const errors = {};
  const value = {};
  for (const { key } of FIELDS) {
    const r = checkValue(key, raw[key]);
    if (r.ok) value[key] = r.value; else errors[key] = r.error;
  }
  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, errors: {}, value };
}

// A saved size is trusted only when it passes the same check.
export const cleanSize = (s) => { const v = validateSize(s); return v.ok ? v.value : null; };

// Text for the plan label: 5 and 4 give "5 × 4 m"; 4.25 stays 4.25.
export const sizeLabel = (size) => `${size.w} × ${size.l} m`;
