// The Settings page (workspace fixes F5): Appearance (theme, text size, reduce motion), Units, Region, Agents (set up by agents-page.js) and Data
// (reset everything). Every choice is kept in this browser only, through store.js. This file changes no project and sends nothing anywhere.
import { TEXT_SIZES, UNITS, REGIONS, loadPrefs, savePrefs } from './store.js?v=fix-look-2';
import { applyAppearance } from './preferences.js?v=fix-look-2';

// tools: { el, attempt, guarded, onChange(prefs) }
export function setUpSettingsPage(tools) {
  const { el, attempt, guarded } = tools;
  let prefs = loadPrefs();
  const listeners = [];

  const mark = (id, on) => el(id).setAttribute('aria-pressed', String(on));

  function paint() {
    attempt('Settings: appearance on the page', () => applyAppearance(document.documentElement, prefs));
    attempt('Settings: text size buttons', () => { for (const size of TEXT_SIZES) mark(`settings-text-${size}`, prefs.textSize === size); });
    attempt('Settings: reduce motion box', () => { el('settings-reduce-motion').checked = prefs.reduceMotion; });
    attempt('Settings: unit buttons', () => { for (const unit of UNITS) mark(`settings-units-${unit}`, prefs.units === unit); });
    attempt('Settings: region buttons', () => { for (const region of REGIONS) mark(`settings-region-${region}`, prefs.region === region); });
  }

  // Change some choices, keep them, and tell whoever shows them (the Project page).
  function change(patch) {
    // The ribbon choice is made in the top bar and kept by the shell, so it is read again here and kept as it is.
    prefs = { ...prefs, ribbon: loadPrefs().ribbon, ...patch };
    savePrefs(prefs);
    paint();
    for (const listener of listeners) attempt('Settings: telling a page', () => listener(prefs));
  }

  attempt('Settings: text size', () => {
    for (const size of TEXT_SIZES) el(`settings-text-${size}`).addEventListener('click', guarded(`Text size ${size}`, () => change({ textSize: size })));
  });
  attempt('Settings: reduce motion', () => {
    el('settings-reduce-motion').addEventListener('change', guarded('Reduce motion', () => change({ reduceMotion: el('settings-reduce-motion').checked })));
  });
  attempt('Settings: units', () => {
    for (const unit of UNITS) el(`settings-units-${unit}`).addEventListener('click', guarded(`Units ${unit}`, () => change({ units: unit })));
  });
  attempt('Settings: region', () => {
    for (const region of REGIONS) el(`settings-region-${region}`).addEventListener('click', guarded(`Region ${region}`, () => change({ region })));
  });
  paint();

  return {
    getPrefs: () => prefs,
    onChange: (fn) => { listeners.push(fn); },
    // "Reset everything": the page goes back to the defaults. store.clearSaved() has already forgotten what the browser kept.
    reset: (defaults) => {
      prefs = { ...defaults };
      paint();
      for (const listener of listeners) attempt('Settings: telling a page', () => listener(prefs));
    },
  };
}
