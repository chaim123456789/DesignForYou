// M5 profile store. One small record { name, style } kept in this browser only (localStorage, key dfy.profile.v1).
// Every storage access is wrapped in try/catch. When storage is missing or refuses, the record is kept in memory and nothing crashes. No outside connections.
import { PROFILE_STYLES } from './data.js?v=C11';

export const PROFILE_KEY = 'dfy.profile.v1';
export const NAME_MAX = 40;
export const ERRORS = {
  nameTooLong: `Use ${NAME_MAX} characters or fewer.`,
  styleUnknown: 'Choose one of the styles.',
};
export const DEFAULT_STYLE = 'not-sure';

// Checks the form values. Returns { ok, errors: { name?, style? }, value: { name, style } }. The name is optional and trimmed; a missing style is "not-sure".
export function validateProfile(input) {
  const raw = input && typeof input === 'object' ? input : {};
  const name = typeof raw.name === 'string' ? raw.name.trim() : '';
  const style = raw.style === undefined || raw.style === null || raw.style === '' ? DEFAULT_STYLE : raw.style;
  const errors = {};
  if (name.length > NAME_MAX) errors.name = ERRORS.nameTooLong;
  if (!PROFILE_STYLES.some((s) => s.id === style)) errors.style = ERRORS.styleUnknown;
  return { ok: Object.keys(errors).length === 0, errors, value: { name, style } };
}

function clean(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return null;
  const check = validateProfile(data);
  return check.ok ? check.value : null;
}

function browserStorage() {
  try { return globalThis.localStorage || null; } catch { return null; }
}

// storage: an object with getItem and setItem (default: the browser's localStorage).
export function createProfileStore(storage = browserStorage()) {
  let memory = null;
  let usingMemory = !storage;
  let writeFailed = false; // the last write was refused: what is in memory is newer than what storage holds

  function read() {
    if (storage && !writeFailed) {
      try {
        const text = storage.getItem(PROFILE_KEY);
        let found = null;
        if (text) { try { found = clean(JSON.parse(text)); } catch { found = null; } }
        memory = found;
        usingMemory = false;
        return found;
      } catch { usingMemory = true; }
    }
    return memory;
  }

  return {
    // The saved profile as { name, style }, or null when none is saved.
    get() { const p = read(); return p ? { ...p } : null; },
    // Returns { ok: true, profile } or { ok: false, errors }.
    save(input) {
      const check = validateProfile(input);
      if (!check.ok) return { ok: false, errors: check.errors };
      memory = check.value;
      if (storage) {
        try { storage.setItem(PROFILE_KEY, JSON.stringify(check.value)); usingMemory = false; writeFailed = false; } catch { usingMemory = true; writeFailed = true; }
      }
      return { ok: true, profile: { ...check.value } };
    },
    // Forgets what is held in memory (used by resetAll after the storage keys are removed).
    clearMemory() { memory = null; writeFailed = false; },
    get inMemory() { return usingMemory; },
  };
}

const store = createProfileStore();
export const getProfile = () => store.get();
export const saveProfile = (input) => store.save(input);
export const clearProfileMemory = () => store.clearMemory();
export const profileInMemory = () => store.inMemory;
