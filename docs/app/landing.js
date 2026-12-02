// Landing page: "Try the sample" is a plain link into the shell (Projects screen). "Start my own project" only shows a message and opens nothing. No outside connections.
export const ROADMAP_MESSAGE = 'Roadmap — not in this demo';

export function showRoadmap(note) {
  note.textContent = ROADMAP_MESSAGE;
}

if (typeof document !== 'undefined') {
  const button = document.getElementById('start-own');
  const note = document.getElementById('landing-note');
  if (button && note) button.addEventListener('click', () => showRoadmap(note));
}
