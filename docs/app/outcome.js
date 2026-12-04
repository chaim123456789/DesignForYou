// M14 outcome: the total, the "why this works" line, the share text and the eight badge lines. Pure: no page, no storage, no network.
// Prices are demo estimates (GBP, whole numbers) read from docs/config/stickers.json. The scene schema is unchanged.
import { stickerById, footprint } from './scene.js?v=C19';
import { LOOKS, lookOf } from './looks.js?v=C19';
import { materialById } from './finishes.js?v=C19';
import { wallLength } from './walls.js?v=C19';
import { ROOMS, isSampleId } from './data.js?v=C19';

export const TOTAL_NOTE = '(demo estimate)';
export const BADGE_PANEL_LABEL = 'Local summary, not live AI';
export const NO_LOOK_WHY = 'No look is applied yet. Pick Warm, Dark or Bright to see why it works.';

const EPS = 1e-6;
const items = (scene) => (scene && Array.isArray(scene.items) ? scene.items : []);
const lookLabel = (id) => (LOOKS.find((l) => l.id === id) || {}).label || '';
const plural = (n, one, many) => `${n} ${n === 1 ? one : (many || `${one}s`)}`;

export const money = (n) => `£${String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;

// The price of one item type (0 when the type is not in the catalogue).
const priceOf = (item) => { const s = stickerById(item.type); return s && Number.isFinite(s.price) ? s.price : 0; };

// The total of every item in the scene, in whole pounds. An empty or missing scene is 0.
export const roomTotal = (scene) => items(scene).reduce((sum, item) => sum + priceOf(item), 0);

// The look of the scene, or the sample's own look when the scene has none: Villa is Dark Luxury, the other samples Warm. An own project with no look gives null.
export const sampleLookId = (project) => (project && isSampleId(project.id) ? (project.id === 'villa' ? 'dark' : 'warm') : null);
export const effectiveLookId = (scene, project) => lookOf(scene) || sampleLookId(project);

// One sentence from looks.json. No look and no sample default: a plain line that says so.
export function whyText(scene, project) {
  const look = LOOKS.find((l) => l.id === effectiveLookId(scene, project));
  return look && look.why ? look.why : NO_LOOK_WHY;
}

const roomName = (room) => (ROOMS.find((r) => r.id === room) || { name: String(room) }).name;

// A short multi-line summary for sharing: project and room, look, why, item count, total. No links.
export function shareText(project, room, scene) {
  const name = project && project.name ? project.name : 'My project';
  const look = lookLabel(effectiveLookId(scene, project));
  const n = items(scene).length;
  const lines = [`${name}, ${roomName(room)}`];
  if (look) lines.push(`Look: ${look}`);
  lines.push(whyText(scene, project), `Items: ${n}`, `Total: ${money(roomTotal(scene))} ${TOTAL_NOTE}`);
  return lines.join('\n');
}

// ---- Badges ----
// The eight badge slots in agent-badges.json keep their ids; each one reports one topic from the real scene.
export const BADGE_TOPIC = {
  coordinator: 'style', 'construction-lead': 'walls', structure: 'doors', 'services-lead': 'decor',
  'interior-lead': 'floors', budget: 'furniture', lighting: 'lighting', reviewer: 'reviewer',
};
const TOPICS = ['walls', 'doors', 'floors', 'lighting', 'furniture', 'decor', 'style', 'reviewer'];

const metres = (n) => String(Math.round(n * 10) / 10);
const rect = (item) => { const { fw, fd } = footprint(item); return { x1: item.x - fw / 2, x2: item.x + fw / 2, y1: item.y - fd / 2, y2: item.y + fd / 2 }; };
const sizeOf = (project, room) => {
  const s = project && project.roomSizes ? project.roomSizes[room] : null;
  return s && Number.isFinite(s.w) && Number.isFinite(s.l) ? s : null;
};

// Items outside the room (when its size is known) and pairs of items that overlap. A rug lies under other items, so it is not counted as an overlap.
export function reviewScene(scene, size) {
  const list = items(scene);
  const outside = size ? list.filter((i) => { const r = rect(i); return r.x1 < -EPS || r.y1 < -EPS || r.x2 > size.w + EPS || r.y2 > size.l + EPS; }).length : 0;
  let overlaps = 0;
  const solid = list.filter((i) => i.type !== 'rug');
  for (let a = 0; a < solid.length; a += 1) {
    for (let b = a + 1; b < solid.length; b += 1) {
      const p = rect(solid[a]); const q = rect(solid[b]);
      if (p.x1 < q.x2 - EPS && q.x1 < p.x2 - EPS && p.y1 < q.y2 - EPS && q.y1 < p.y2 - EPS) overlaps += 1;
    }
  }
  return { outside, overlaps };
}

// One line for one badge, computed from the scene. An unknown badge gives an empty line.
export function badgeLine(agentId, project, room, scene) {
  const topic = BADGE_TOPIC[agentId] || (TOPICS.includes(agentId) ? agentId : null);
  const f = scene && scene.finishes && typeof scene.finishes === 'object' ? scene.finishes : {};
  const lookId = lookOf(scene);
  switch (topic) {
    case 'walls': {
      const walls = scene && Array.isArray(scene.walls) ? scene.walls : [];
      if (!walls.length) return 'No walls built yet.';
      return `${plural(walls.length, 'wall')}, ${metres(walls.reduce((s, w) => s + wallLength(w), 0))} m in total.`;
    }
    case 'doors': return 'No doors or windows placed yet.';
    case 'floors': { const m = materialById(f.floor); return m && m.kind === 'floor' ? `Floor finish: ${m.label}.` : 'No floor finish chosen yet.'; }
    case 'lighting': return lookId ? `Light tint follows the ${lookLabel(lookId)} look.` : 'No look applied, so no light tint is set.';
    case 'furniture': return `Placed ${plural(items(scene).length, 'item')}, total ${money(roomTotal(scene))}.`;
    case 'decor': {
      const rugs = items(scene).filter((i) => i.type === 'rug').length;
      const lamps = items(scene).filter((i) => i.type === 'floor-lamp').length;
      return `${plural(rugs, 'rug')}, ${plural(lamps, 'lamp')}.`;
    }
    case 'style': return lookId ? `Current look: ${lookLabel(lookId)}.` : 'No look applied yet.';
    case 'reviewer': {
      const { outside, overlaps } = reviewScene(scene, sizeOf(project, room));
      if (!outside && !overlaps) return 'No problems found.';
      const parts = [];
      if (outside) parts.push(`${plural(outside, 'item')} outside the room`);
      if (overlaps) parts.push(`${plural(overlaps, 'overlapping pair')}`);
      return `${parts.join(', ')}.`;
    }
    default: return '';
  }
}

// ---- Share ----
// Tries the share sheet, then the clipboard, then gives up so the page can show the text selected. Resolves to 'shared', 'copied', 'manual' or 'cancelled' (share sheet closed by the person). No network.
export async function shareOut(text, nav) {
  const n = nav === undefined ? (typeof navigator !== 'undefined' ? navigator : null) : nav;
  if (n && typeof n.share === 'function') {
    try { await n.share({ text }); return 'shared'; } catch (e) {
      if (e && e.name === 'AbortError') return 'cancelled'; // the person closed the share sheet: do not copy behind their back
    }
  }
  if (n && n.clipboard && typeof n.clipboard.writeText === 'function') {
    try { await n.clipboard.writeText(text); return 'copied'; } catch { /* refused: show the text */ }
  }
  return 'manual';
}
export const SHARE_NOTES = { shared: 'Shared', copied: 'Copied', manual: 'Select and copy' };
