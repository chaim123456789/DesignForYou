// M6 template store. A template is { id, name, room, size, scene, createdAt }, kept in this browser only (localStorage, key dfy.templates.v1), at most 20.
// Every storage access is wrapped in try/catch; without storage the list is kept in memory. No outside connections.
import { cleanSize } from './room-size.js?v=C11';
import { validateScene, SCENE_ROOMS } from './scene.js?v=C11';

export const TEMPLATES_KEY = 'dfy.templates.v1';
export const TEMPLATE_MAX = 20;
export const NAME_MAX = 60;
export const ERRORS = {
  nameRequired: 'Enter a template name.',
  nameTooLong: `Use ${NAME_MAX} characters or fewer.`,
  limit: `You have ${TEMPLATE_MAX} templates. Delete one to save another.`,
  noSize: 'Set the room size in Plan first',
  notFound: 'Template not found.',
};

const copy = (t) => JSON.parse(JSON.stringify(t));

// A saved template is kept only when every part of it is valid, so a damaged entry cannot stop a page.
function wellFormed(t) {
  if (!t || typeof t !== 'object' || typeof t.id !== 'string' || !/^[a-z0-9-]{1,40}$/.test(t.id)) return false;
  if (typeof t.name !== 'string' || !t.name.trim() || t.name.length > NAME_MAX) return false;
  if (!SCENE_ROOMS.includes(t.room)) return false;
  const size = cleanSize(t.size);
  if (!size) return false;
  return Boolean(t.scene) && t.scene.room === t.room && validateScene(t.scene, size).ok;
}

function browserStorage() {
  try { return globalThis.localStorage || null; } catch { return null; }
}

export function createTemplateStore(storage = browserStorage(), options = {}) {
  const now = options.now || (() => new Date().toISOString());
  let counter = 0;
  const newId = options.newId || (() => { counter += 1; return `t${Date.now().toString(36)}${counter.toString(36)}${Math.floor(Math.random() * 1296).toString(36)}`; });
  let memory = [];
  let usingMemory = !storage;
  let writeFailed = false;

  function read() {
    if (storage && !writeFailed) {
      try {
        const text = storage.getItem(TEMPLATES_KEY);
        let list = [];
        if (text) { try { const data = JSON.parse(text); list = Array.isArray(data) ? data.filter(wellFormed).slice(0, TEMPLATE_MAX).map((t) => ({ id: t.id, name: t.name, room: t.room, size: cleanSize(t.size), scene: copy(t.scene), createdAt: typeof t.createdAt === 'string' ? t.createdAt : '' })) : []; } catch { list = []; } }
        memory = list;
        usingMemory = false;
        return list;
      } catch { usingMemory = true; }
    }
    return memory;
  }

  function write(list) {
    memory = list;
    if (!storage) return;
    try { storage.setItem(TEMPLATES_KEY, JSON.stringify(list)); usingMemory = false; writeFailed = false; } catch { usingMemory = true; writeFailed = true; }
  }

  return {
    list() { return read().map(copy); },
    get(id) { const found = typeof id === 'string' ? read().find((t) => t.id === id) : null; return found ? copy(found) : null; },
    // input: { name, room, size, scene }. Returns { ok: true, template } or { ok: false, errors: { name?, limit?, size? } }.
    save(input) {
      const raw = input && typeof input === 'object' ? input : {};
      const name = typeof raw.name === 'string' ? raw.name.trim() : '';
      const errors = {};
      if (!name) errors.name = ERRORS.nameRequired;
      else if (name.length > NAME_MAX) errors.name = ERRORS.nameTooLong;
      const size = cleanSize(raw.size);
      if (!size) errors.size = ERRORS.noSize;
      const list = read();
      if (list.length >= TEMPLATE_MAX) errors.limit = ERRORS.limit;
      if (!errors.size && !errors.name && !errors.limit) {
        const scene = raw.scene ? copy(raw.scene) : null;
        if (!SCENE_ROOMS.includes(raw.room) || !scene || scene.room !== raw.room || !validateScene(scene, size).ok) errors.size = 'This room cannot be saved as a template.';
      }
      if (Object.keys(errors).length) return { ok: false, errors };
      let id = newId();
      while (list.some((t) => t.id === id)) id = newId();
      const template = { id, name, room: raw.room, size, scene: copy(raw.scene), createdAt: now() };
      write([...list, template]);
      return { ok: true, template: copy(template) };
    },
    remove(id) {
      const list = read();
      if (typeof id !== 'string' || !list.some((t) => t.id === id)) return false;
      write(list.filter((t) => t.id !== id));
      return true;
    },
    clearMemory() { memory = []; writeFailed = false; },
    get inMemory() { return usingMemory; },
  };
}

const store = createTemplateStore();
export const listTemplates = () => store.list();
export const getTemplate = (id) => store.get(id);
export const saveTemplate = (input) => store.save(input);
export const removeTemplate = (id) => store.remove(id);
export const clearTemplateMemory = () => store.clearMemory();
