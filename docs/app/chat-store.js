// M7 chat store. The messages of each project, kept in this browser only (localStorage, key dfy.chat.v1), at most 50 per project.
// Every storage access is wrapped in try/catch; without storage the messages stay in memory. No outside connections.
import { capMessages } from './chat.js?v=C20';

export const CHAT_KEY = 'dfy.chat.v1';

const cleanList = (list) => (Array.isArray(list) ? capMessages(list.filter((m) => m && (m.who === 'you' || m.who === 'chat') && typeof m.text === 'string').map((m) => ({ who: m.who, text: m.text }))) : []);

function browserStorage() {
  try { return globalThis.localStorage || null; } catch { return null; }
}

export function createChatStore(storage = browserStorage()) {
  let memory = {};
  let usingMemory = !storage;
  let writeFailed = false;

  function read() {
    if (storage && !writeFailed) {
      try {
        const text = storage.getItem(CHAT_KEY);
        let all = {};
        if (text) {
          try {
            const data = JSON.parse(text);
            if (data && typeof data === 'object' && !Array.isArray(data)) for (const [id, list] of Object.entries(data)) { const c = cleanList(list); if (c.length) all[id] = c; }
          } catch { all = {}; }
        }
        memory = all;
        usingMemory = false;
        return all;
      } catch { usingMemory = true; }
    }
    return memory;
  }

  function write(all) {
    memory = all;
    if (!storage) return;
    try {
      if (!Object.keys(all).length && typeof storage.removeItem === 'function') storage.removeItem(CHAT_KEY); else storage.setItem(CHAT_KEY, JSON.stringify(all));
      usingMemory = false; writeFailed = false;
    } catch { usingMemory = true; writeFailed = true; }
  }

  return {
    load(projectId) { const all = read(); return typeof projectId === 'string' && Object.hasOwn(all, projectId) ? all[projectId].map((m) => ({ ...m })) : []; },
    // Saves the project's messages (the newest 50). An empty list removes the project's entry.
    save(projectId, messages) {
      if (typeof projectId !== 'string' || !projectId) return;
      const all = { ...read() };
      const list = cleanList(messages);
      if (list.length) all[projectId] = list; else delete all[projectId];
      write(all);
    },
    clear(projectId) { this.save(projectId, []); },
    clearMemory() { memory = {}; writeFailed = false; },
    get inMemory() { return usingMemory; },
  };
}

const store = createChatStore();
export const loadChat = (projectId) => store.load(projectId);
export const saveChat = (projectId, messages) => store.save(projectId, messages);
export const clearChatFor = (projectId) => store.clear(projectId);
export const clearChatMemory = () => store.clearMemory();
