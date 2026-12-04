// M11 look helpers. Pure: no page, no storage, no network.
// Items are filled by category. The categories come from docs/config/item-categories.json; a type that is in no category is "other".
import categoriesRaw from '../config/item-categories.json?v=C18' with { type: 'json' };

export const CATEGORIES = ['seating', 'beds', 'tables', 'storage', 'lighting', 'soft', 'other'];
const BY_TYPE = new Map();
for (const [category, types] of Object.entries(categoriesRaw && typeof categoriesRaw === 'object' ? categoriesRaw : {})) {
  if (CATEGORIES.includes(category) && Array.isArray(types)) for (const t of types) if (typeof t === 'string' && !BY_TYPE.has(t)) BY_TYPE.set(t, category);
}
export const categoryOf = (type) => BY_TYPE.get(type) || 'other';
