// M7 local reply rules. The reply to a chat message comes from hand-written keyword rules in docs/config/chat-skills.json.
// It uses the current room, the room size and a summary of the scene to fill in the reply. If no rule matches, a fixed fallback with the example questions is used.
// These rules are NOT the Node Skills Brain (that reads files from disk and has no question interface). No AI, no network.
import rulesRaw from '../config/chat-skills.json?v=C12' with { type: 'json' };
import examplesRaw from '../config/chat-examples.json?v=C12' with { type: 'json' };
import { stickerById } from './scene.js?v=C12';
import { materialById } from './finishes.js?v=C12';

export const RULES = (Array.isArray(rulesRaw) ? rulesRaw : []).filter((r) => r && typeof r.id === 'string' && r.id && Array.isArray(r.keywords) && r.keywords.length
  && r.keywords.every((k) => typeof k === 'string' && k.trim()) && typeof r.reply === 'string' && r.reply)
  .map((r) => ({ id: r.id, keywords: [...r.keywords], reply: r.reply }));
export const EXAMPLES = (Array.isArray(examplesRaw) ? examplesRaw : []).filter((e) => typeof e === 'string' && e.trim()).slice(0, 5);
export const FALLBACK = 'I do not have a built-in answer for that yet.';

const ROOM_TEXT = { living: 'living room', bedroom: 'bedroom' };

// Lower case, punctuation turned into spaces, one space between words, one space at each end (so a keyword matches whole words only).
const normalise = (text) => ` ${String(text ?? '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()} `;

// The rule with the most keywords found in the message; the first one wins a tie. Returns { rule, hits } or null.
export function matchRule(message, rules = RULES) {
  const text = normalise(message);
  let best = null;
  for (const rule of rules) {
    const hits = new Set(rule.keywords.map(normalise).filter((k) => k.trim() && text.includes(k))).size;
    if (hits > 0 && (!best || hits > best.hits)) best = { rule, hits };
  }
  return best;
}

// A short summary of a scene: the number of items, each kind with its count, and the finishes as readable names.
export function sceneSummary(scene) {
  const items = scene && Array.isArray(scene.items) ? scene.items : [];
  const counts = new Map();
  for (const item of items) { const label = (stickerById(item.type) || { label: item.type }).label; counts.set(label, (counts.get(label) || 0) + 1); }
  const f = scene && scene.finishes && typeof scene.finishes === 'object' ? scene.finishes : {};
  const name = (kind) => { const m = materialById(f[kind]); return m && m.kind === kind ? m.label : null; };
  return { count: items.length, kinds: [...counts].map(([label, n]) => ({ label, n })), floor: name('floor'), wall: name('wall') };
}

const sizeText = (size) => (size && Number.isFinite(size.w) ? `${size.w} × ${size.l} m, ${size.h} m high` : 'not set yet. Set the room size in Plan first');
const itemsText = (s) => (s.count ? `${s.count} ${s.count === 1 ? 'item' : 'items'}: ${s.kinds.map((k) => (k.n > 1 ? `${k.label} x${k.n}` : k.label)).join(', ')}` : 'nothing placed yet');
const finishesText = (s) => {
  const parts = [s.floor ? `floor ${s.floor}` : null, s.wall ? `walls ${s.wall}` : null].filter(Boolean);
  return parts.length ? parts.join(', ') : 'no floor or wall finish yet';
};

// Fills {room}, {size}, {items} and {finishes} in a rule's reply from the context { room, size, scene }.
export function fillReply(template, context) {
  const ctx = context && typeof context === 'object' ? context : {};
  const summary = sceneSummary(ctx.scene);
  const values = { room: ROOM_TEXT[ctx.room] || 'room', size: sizeText(ctx.size), items: itemsText(summary), finishes: finishesText(summary) };
  return template.replace(/\{(room|size|items|finishes)\}/g, (_, key) => values[key]);
}

export function fallbackReply(examples = EXAMPLES) {
  return examples.length ? `${FALLBACK} Try asking: ${examples.map((e) => `"${e}"`).join(', ')}.` : FALLBACK;
}

// The reply to one message. context is { room, size, scene } (the current room, its saved size and its scene).
export function replyTo(message, context, rules = RULES, examples = EXAMPLES) {
  const found = matchRule(message, rules);
  return found ? fillReply(found.rule.reply, context) : fallbackReply(examples);
}
