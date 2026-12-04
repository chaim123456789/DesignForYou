// M13 looks: Warm, Dark Luxury, Bright. A look is a floor and a wall finish (docs/config/looks.json). Pure: no page, no storage, no network.
// Applying a look only sets scene.finishes. Items and walls are copied unchanged.
import { LOOKS, materialById } from './finishes.js?v=C19';

export { LOOKS };
export const lookById = (id) => LOOKS.find((l) => l.id === id) || null;

// A new scene with the look's floor and wall finishes, or null when the look or the scene is not valid. Applying the same look twice gives the same scene.
export function applyLook(scene, lookId) {
  const look = lookById(lookId);
  if (!look || !scene || !Array.isArray(scene.items) || !materialById(look.floor) || !materialById(look.wall)) return null;
  const out = JSON.parse(JSON.stringify(scene));
  out.finishes = { floor: look.floor, wall: look.wall };
  return out;
}

// The id of the look the scene has (its floor and wall both match), or null.
export function lookOf(scene) {
  const f = scene && scene.finishes && typeof scene.finishes === 'object' ? scene.finishes : {};
  const look = LOOKS.find((l) => f.floor === l.floor && f.wall === l.wall);
  return look ? look.id : null;
}

// Warm > Dark > Bright > Warm. No look, or an unknown id, goes to the first look.
export function nextLook(id) {
  const n = LOOKS.findIndex((l) => l.id === id);
  return LOOKS.length ? LOOKS[(n + 1) % LOOKS.length].id : null;
}

// A scene as it is drawn: a sample takes the viewing look on top, in memory only. The scene given in is never changed.
export function viewScene(scene, viewLookId) {
  return (viewLookId && applyLook(scene, viewLookId)) || scene;
}
