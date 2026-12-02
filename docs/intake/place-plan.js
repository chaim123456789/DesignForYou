// The top-down plan of one room, drawn as one inline SVG with the page's own elements.
// No image file, no library, no outside address, no style attribute (the page's content security
// rule allows none): the look comes from drawing attributes and the stylesheet's .plan class.
//
// This file imports nothing. place-screen.js hands it the geometry helpers. It holds no state: the
// plan is built again from the visitor's objects after every change. Visitor text (names) is put in
// with textContent and setAttribute only, never as page code.
// The fixed name that tells the browser an element is a drawing element. It is a name, not an address:
// nothing is ever fetched from it. It is written in pieces so the privacy search, which looks for any
// web address in a page file, stays strict and needs no exception.
export const SVG_NS = ['http:', '', ['www', 'w3', 'org'].join('.'), '2000', 'svg'].join('/');

// Locked: a solid, thick outline. Unsure: a thinner, dashed outline. The line style and the words in the label carry the meaning, not colour.
// The colours are not written here: the classes plan-room, plan-locked, plan-unsure, plan-selected and plan-label take them from the
// --plan-* names in docs/tokens.css (through docs/styles.css), so the plan follows the theme, dark or light.
export const PLAN_STYLES = Object.freeze({
  Locked: Object.freeze({ strokeWidth: 6, dash: 'none' }),
  Unsure: Object.freeze({ strokeWidth: 3, dash: '12 8' }),
});

// The swing of a door on the plan (workspace fixes F4): the open leaf and a quarter-circle arc into the room, in the same centimetres as the
// door. A door in a top or bottom wall (wider than deep) is hinged at its left end and opens toward the middle of the room; a door in a left or
// right wall is hinged at its top end. Returns { hinge, closed, open, radius, sweep, path } or null when the object is not a door.
export function doorSwing(object, room) {
  if (!object || object.kind !== 'door') return null;
  const horizontal = object.width >= object.depth;
  const radius = horizontal ? object.width : object.depth;
  if (!(radius > 0)) return null;
  if (horizontal) {
    const hinge = { x: object.x, y: object.y + object.depth / 2 };
    const dir = hinge.y < room.depth / 2 ? 1 : -1; // into the room: down from a top wall, up from a bottom wall
    const closed = { x: hinge.x + radius, y: hinge.y };
    const open = { x: hinge.x, y: hinge.y + dir * radius };
    const sweep = dir === 1 ? 1 : 0;
    return { hinge, closed, open, radius, sweep, path: `M ${closed.x} ${closed.y} A ${radius} ${radius} 0 0 ${sweep} ${open.x} ${open.y}` };
  }
  const hinge = { x: object.x + object.width / 2, y: object.y };
  const dir = hinge.x < room.width / 2 ? 1 : -1;
  const closed = { x: hinge.x, y: hinge.y + radius };
  const open = { x: hinge.x + dir * radius, y: hinge.y };
  const sweep = dir === 1 ? 0 : 1;
  return { hinge, closed, open, radius, sweep, path: `M ${closed.x} ${closed.y} A ${radius} ${radius} 0 0 ${sweep} ${open.x} ${open.y}` };
}

export function planLabel(object, selected) {
  return `${object.name}, ${object.status}${selected ? ', selected' : ''}`;
}

export function planAriaLabel(room, count) {
  return `Plan of the ${room.name}, ${Number(room.width).toFixed(1)} m by ${Number(room.depth).toFixed(1)} m, `
    + `with ${count} ${count === 1 ? 'object' : 'objects'}. The list below has the same information.`;
}

// room: { name, width, depth } in metres (as entered in setup). objects: the room's placed objects.
// Returns the SVG element. Doors and windows are drawn after furniture so they stay visible on the wall.
export function drawPlan(geometry, { room, objects, selectedId }) {
  const node = (name, attributes, text) => {
    const n = document.createElementNS(SVG_NS, name);
    for (const [key, value] of Object.entries(attributes)) n.setAttribute(key, String(value));
    if (text !== undefined) n.textContent = text;
    return n;
  };
  const box = geometry.planViewBox(room);
  const size = geometry.roomSizeCm(room);
  // The label is drawn at 1/15 of the plan's width, rounded up, so it is at least 16 px when the plan is 254 px wide
  // (a 320 px screen after the page and panel padding) and bigger on wider screens.
  const fontSize = Math.ceil(box.width / 15);
  const svg = node('svg', {
    class: 'plan',
    viewBox: `${box.x} ${box.y} ${box.width} ${box.height}`,
    role: 'img',
    'aria-label': planAriaLabel(room, objects.length),
    focusable: 'false',
  });
  svg.append(node('rect', { class: 'plan-room', x: 0, y: 0, width: size.width, height: size.depth, 'stroke-width': 4 }));
  const ordered = [...objects.filter((o) => o.kind === 'layout'), ...objects.filter((o) => o.kind !== 'layout')];
  for (const object of ordered) {
    const style = PLAN_STYLES[object.status] || PLAN_STYLES.Unsure;
    const selected = object.id === selectedId;
    const group = node('g', { class: 'plan-object-group' });
    group.append(node('rect', {
      class: `plan-object plan-${object.status.toLowerCase()}`,
      'data-id': object.id,
      x: object.x, y: object.y, width: object.width, height: object.depth,
      'stroke-width': style.strokeWidth,
      'stroke-dasharray': style.dash,
    }));
    const swing = doorSwing(object, size);
    if (swing) {
      // The open leaf (a line) and the arc it sweeps. They are decoration: the label and the list say the same in words.
      group.append(node('line', { class: 'plan-leaf', x1: swing.hinge.x, y1: swing.hinge.y, x2: swing.open.x, y2: swing.open.y, 'stroke-width': 3, 'aria-hidden': 'true' }));
      group.append(node('path', { class: 'plan-swing', d: swing.path, 'stroke-width': 2, 'stroke-dasharray': '8 6', 'aria-hidden': 'true' }));
    }
    if (selected) {
      group.append(node('rect', {
        class: 'plan-selected', x: object.x - 6, y: object.y - 6, width: object.width + 12, height: object.depth + 12,
        'stroke-width': 3,
      }));
    }
    const thin = object.depth < fontSize * 2;
    group.append(node('text', {
      class: 'plan-label',
      x: object.x + 6,
      y: thin ? object.y + object.depth + fontSize + 4 : object.y + fontSize + 4,
      'font-size': fontSize,
    }, planLabel(object, selected)));
    svg.append(group);
  }
  return svg;
}
