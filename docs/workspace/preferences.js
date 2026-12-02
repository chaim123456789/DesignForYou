// What the page preferences do (workspace fixes F5). Pure functions: no page code, no storage, no network.
//   Text size    : small, medium or large. The whole page is built in rem, so one number on the page's root scales everything (tokens.css).
//   Reduce motion: switches animation and movement off, as the device setting does.
//   Units        : metric (metres) or imperial (feet and inches). Sizes are SHOWN in the chosen units on the Project page and in the project file's
//                  summary. Sizes are still typed in metres (rooms) and centimetres (objects), because the boxes are labelled that way.
//   Region       : UK or US. It sets the spelling of a few words ("metre" or "meter", "colour" or "color") and the order of a date (day first or
//                  month first) on the Project page and in the project file.
// Anything not valid falls back to the default (see store.js), so these functions only ever see valid values.

export const TEXT_SIZE_LABELS = Object.freeze({ small: 'Small', medium: 'Medium', large: 'Large' });
export const UNIT_LABELS = Object.freeze({ metric: 'Metric (metres)', imperial: 'Imperial (feet and inches)' });
export const REGION_LABELS = Object.freeze({ uk: 'UK', us: 'US' });

// Set the two attributes the theme reads on the page's root element.
export function applyAppearance(root, prefs) {
  root.setAttribute('data-text-size', prefs.textSize);
  root.setAttribute('data-reduce-motion', prefs.reduceMotion ? 'yes' : 'no');
}

const METRES_PER_FOOT = 0.3048;

// 4 -> "4 m"; 4.25 -> "4.25 m"; imperial: 4 -> "13 ft 1 in".
export function lengthText(metres, units) {
  const value = Number(metres);
  if (!Number.isFinite(value)) return '';
  if (units === 'imperial') {
    const totalInches = Math.round((value / METRES_PER_FOOT) * 12);
    const feet = Math.floor(totalInches / 12);
    const inches = totalInches % 12;
    if (feet === 0) return `${inches} in`;
    return inches === 0 ? `${feet} ft` : `${feet} ft ${inches} in`;
  }
  return `${Number.parseFloat(value.toFixed(2))} m`;
}

export function sizeText(widthMetres, depthMetres, units) {
  return `${lengthText(widthMetres, units)} by ${lengthText(depthMetres, units)}`;
}

// Centimetres, as the place screen keeps objects.
export const cmToMetres = (cm) => Number(cm) / 100;

// The few words that differ by region.
export function regionWords(region) {
  return region === 'us' ? { metre: 'meter', metres: 'meters', colour: 'color', colours: 'colors' } : { metre: 'metre', metres: 'metres', colour: 'colour', colours: 'colours' };
}

// 2026-12-01 -> "01/12/2026" (UK) or "12/01/2026" (US). Uses the date's own year, month and day, so the time zone never moves it.
export function dateText(date, region) {
  const d = date instanceof Date ? date : new Date(date);
  if (Number.isNaN(d.getTime())) return '';
  const two = (n) => String(n).padStart(2, '0');
  const day = two(d.getUTCDate());
  const month = two(d.getUTCMonth() + 1);
  const year = d.getUTCFullYear();
  return region === 'us' ? `${month}/${day}/${year}` : `${day}/${month}/${year}`;
}
