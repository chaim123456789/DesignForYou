// Ghost store: remembers that the empty-projects line was dismissed, in this browser only (localStorage, key dfy.ghost.v1).
// Every storage access is wrapped in try/catch; without storage the choice is kept in memory. "Reset demo data" removes the key and clears the memory, so the line comes back.
export const GHOST_KEY = 'dfy.ghost.v1';

let memory = false;

function browserStorage() {
  try { return globalThis.localStorage || null; } catch { return null; }
}

export function isEmptyDismissed(storage = browserStorage()) {
  if (storage) {
    try {
      const data = JSON.parse(storage.getItem(GHOST_KEY) || 'null');
      return Boolean(data && data.emptyDismissed === true);
    } catch { /* unreadable: fall back to memory */ }
  }
  return memory;
}

export function dismissEmpty(storage = browserStorage()) {
  memory = true;
  if (storage) { try { storage.setItem(GHOST_KEY, JSON.stringify({ emptyDismissed: true })); } catch { /* kept in memory only */ } }
}

export function clearGhostMemory() { memory = false; }
