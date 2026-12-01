// The only file of the page that keeps anything in the browser (look-and-feel L5, workspace-fixes F2 and F5). It stores three small things, in
// this browser only: the agent settings, the chosen theme (dark or light), and the page preferences (ribbon shown or hidden, text size, reduce
// motion, units, region). Nothing about the user's project is stored here, and nothing is sent anywhere.
// If the browser has no storage, or refuses it (a private window, a full disk), the page works as before and the choice lasts until the
// page is closed. Reading and writing can never throw out of this file.
import { normalise, defaultSettings } from './settings.js?v=fix-look-2';

export const SETTINGS_KEY = 'designforyou.agent-settings';
export const THEME_KEY = 'designforyou.theme';
export const THEMES = Object.freeze(['dark', 'light']);
export const DEFAULT_THEME = 'dark';
export const PREFS_KEY = 'designforyou.preferences';
export const TEXT_SIZES = Object.freeze(['small', 'medium', 'large']);
export const UNITS = Object.freeze(['metric', 'imperial']);
export const REGIONS = Object.freeze(['uk', 'us']);
export const DEFAULT_PREFS = Object.freeze({ ribbon: true, textSize: 'medium', reduceMotion: false, units: 'metric', region: 'uk' });

// Anything that is not a valid preferences object falls back to the default for that part. Never throws.
export function normalisePrefs(raw) {
  const prefs = { ...DEFAULT_PREFS };
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) return prefs;
  if (typeof raw.ribbon === 'boolean') prefs.ribbon = raw.ribbon;
  if (TEXT_SIZES.includes(raw.textSize)) prefs.textSize = raw.textSize;
  if (typeof raw.reduceMotion === 'boolean') prefs.reduceMotion = raw.reduceMotion;
  if (UNITS.includes(raw.units)) prefs.units = raw.units;
  if (REGIONS.includes(raw.region)) prefs.region = raw.region;
  return prefs;
}

function storageOrNull() {
  try {
    const s = globalThis.localStorage;
    return s && typeof s.getItem === 'function' ? s : null;
  } catch {
    return null; // some browsers throw just for looking at it
  }
}

export function loadSettings(agentNames) {
  const storage = storageOrNull();
  if (!storage) return defaultSettings();
  try {
    const text = storage.getItem(SETTINGS_KEY);
    return text ? normalise(JSON.parse(text), agentNames) : defaultSettings();
  } catch {
    return defaultSettings();
  }
}

// Returns true when it was saved.
export function saveSettings(settings) {
  const storage = storageOrNull();
  if (!storage) return false;
  try {
    storage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    return true;
  } catch {
    return false;
  }
}

export function loadTheme() {
  const storage = storageOrNull();
  if (!storage) return DEFAULT_THEME;
  try {
    const value = storage.getItem(THEME_KEY);
    return THEMES.includes(value) ? value : DEFAULT_THEME;
  } catch {
    return DEFAULT_THEME;
  }
}

export function saveTheme(theme) {
  const storage = storageOrNull();
  if (!storage || !THEMES.includes(theme)) return false;
  try {
    storage.setItem(THEME_KEY, theme);
    return true;
  } catch {
    return false;
  }
}

export function loadPrefs() {
  const storage = storageOrNull();
  if (!storage) return { ...DEFAULT_PREFS };
  try {
    const text = storage.getItem(PREFS_KEY);
    return text ? normalisePrefs(JSON.parse(text)) : { ...DEFAULT_PREFS };
  } catch {
    return { ...DEFAULT_PREFS };
  }
}

// Returns true when it was saved.
export function savePrefs(prefs) {
  const storage = storageOrNull();
  if (!storage) return false;
  try {
    storage.setItem(PREFS_KEY, JSON.stringify(normalisePrefs(prefs)));
    return true;
  } catch {
    return false;
  }
}

// Forget everything this file keeps. Returns true when the browser accepted it.
export function clearSaved() {
  const storage = storageOrNull();
  if (!storage) return false;
  try {
    storage.removeItem(SETTINGS_KEY);
    storage.removeItem(THEME_KEY);
    storage.removeItem(PREFS_KEY);
    return true;
  } catch {
    return false;
  }
}
