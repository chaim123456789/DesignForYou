// Ghost guide: the five fixed lines and the small HTML pieces that show them. Pure: no page, no storage, no network.
export const GHOST = {
  home: "Boo. Pick a room — I'll haunt the details.",
  board: 'Tap any item to change it. Changed your mind? Undo — I keep the receipts.',
  undo: 'Undone. I saw nothing.',
  copy: "It's yours now. No refunds from the afterlife.",
  copyButton: 'Open my copy',
  empty: 'No projects yet. The ghost is judging your empty room.',
  emptyPlain: 'No projects yet.',
  dismiss: 'Dismiss',
};

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// One ghost line as a paragraph with the given id.
export const ghostLine = (id, text) => `<p class="ghost-line" id="${esc(id)}">${esc(text)}</p>`;

// The empty Projects line. While it is not dismissed it shows the ghost sentence and a Dismiss button; after that only the plain sentence.
export const emptyHtml = (dismissed) => (dismissed
  ? `<p id="no-projects">${esc(GHOST.emptyPlain)}</p>`
  : `<p id="no-projects" class="ghost-line">${esc(GHOST.empty)} <button type="button" data-act="ghost-dismiss" id="ghost-dismiss">${esc(GHOST.dismiss)}</button></p>`);

// Shown on the Projects page after "Make my own copy": the line and a link to the new copy.
export const copiedHtml = (href) => `<div class="ghost-line" id="ghost-copy" role="status">${esc(GHOST.copy)} <a class="app-button" id="open-copy" href="${esc(href)}">${esc(GHOST.copyButton)}</a></div>`;
