// Floor patterns for the 3D view (workspace fixes F4). Pure drawing: it takes a 2D drawing surface (a canvas context) and the colours, and paints a
// wood-grain or a tile pattern. No image file is read and nothing is fetched: the patterns are made in code, here. The colours come from the theme
// (docs/tokens.css, read by docs/workspace/theme-colours.js); none is written in this file.

export const FLOOR_KINDS = Object.freeze(['wood', 'tile']);
export const FLOOR_TEXTURE_SIZE = 256; // pixels on a side. One picture covers FLOOR_REPEAT_METRES metres of floor, then it repeats.
export const FLOOR_REPEAT_METRES = 2;

// Rooms that are wet or hard-wearing get tiles; every other room gets boards.
const TILE_ROOMS = /\b(bath|shower|toilet|wc|cloak|kitchen|utility|laundry|hall|porch|entrance)/i;
export function floorKindFor(roomName) {
  return typeof roomName === 'string' && TILE_ROOMS.test(roomName) ? 'tile' : 'wood';
}

// A small repeatable number generator, so the same pattern is drawn every time.
function makeRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

// colours: { wood, woodDark, tile, grout } as CSS colour strings.
export function paintFloor(ctx, size, kind, colours) {
  const random = makeRandom(kind === 'wood' ? 17 : 29);
  if (kind === 'tile') {
    const count = 4;
    const step = size / count;
    ctx.globalAlpha = 1;
    ctx.fillStyle = colours.tile;
    ctx.fillRect(0, 0, size, size);
    // Each tile is a little lighter or darker than its neighbour.
    for (let row = 0; row < count; row += 1) {
      for (let col = 0; col < count; col += 1) {
        ctx.globalAlpha = 0.04 + random() * 0.14;
        ctx.fillStyle = colours.grout;
        ctx.fillRect(col * step, row * step, step, step);
      }
    }
    ctx.globalAlpha = 1;
    ctx.strokeStyle = colours.grout;
    ctx.lineWidth = Math.max(2, size / 90);
    for (let i = 0; i <= count; i += 1) {
      ctx.beginPath(); ctx.moveTo(i * step, 0); ctx.lineTo(i * step, size); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i * step); ctx.lineTo(size, i * step); ctx.stroke();
    }
    return;
  }
  // Boards: rows of planks, each a slightly different tone, with the ends staggered, and a few wavy grain lines in each.
  const rows = 8;
  const rowHeight = size / rows;
  ctx.globalAlpha = 1;
  ctx.fillStyle = colours.wood;
  ctx.fillRect(0, 0, size, size);
  for (let row = 0; row < rows; row += 1) {
    const top = row * rowHeight;
    ctx.globalAlpha = 0.08 + random() * 0.3;
    ctx.fillStyle = colours.woodDark;
    ctx.fillRect(0, top, size, rowHeight);
    // The grain: thin wavy lines along the board.
    ctx.strokeStyle = colours.woodDark;
    ctx.lineWidth = 1;
    for (let line = 0; line < 5; line += 1) {
      const y = top + random() * rowHeight;
      const bend = (random() - 0.5) * rowHeight * 0.6;
      ctx.globalAlpha = 0.1 + random() * 0.18;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.quadraticCurveTo(size / 2, y + bend, size, y);
      ctx.stroke();
    }
    // The seams: the board ends are at a different place in each row, and each row has a line at its top.
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 1.5;
    const end = random() * size;
    for (const x of [end, (end + size / 2) % size]) {
      ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(x, top + rowHeight); ctx.stroke();
    }
    ctx.beginPath(); ctx.moveTo(0, top); ctx.lineTo(size, top); ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

// Makes the canvas and paints it. Returns null when the page cannot make a canvas or give a drawing surface (the floor is then plain).
export function makeFloorCanvas(doc, kind, colours, size = FLOOR_TEXTURE_SIZE) {
  try {
    if (!FLOOR_KINDS.includes(kind) || !doc || typeof doc.createElement !== 'function') return null;
    const canvas = doc.createElement('canvas');
    if (!canvas || typeof canvas.getContext !== 'function') return null;
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    paintFloor(ctx, size, kind, colours);
    return canvas;
  } catch {
    return null;
  }
}
