// The Project summary (workspace fixes F6): the name, floors and rooms with their sizes, what each agent is doing, the version history, and the
// two buttons "Download project as a file" and "Open a project file". The file is made and read in this browser; it is never sent anywhere.
// All text goes in with textContent.
import { AGENT_INFO, makeBadge } from './agents-info.js?v=fix-look-2';
import { sizeText, regionWords, dateText } from './preferences.js?v=fix-look-2';
import { writeProjectFile, readProjectFile, FILE_NAME, MAX_FILE_BYTES } from './project-file.js?v=fix-look-2';

const make = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};

// tools: {
//   el, attempt, guarded,
//   getSource()    -> { kind: 'own' | 'sample' | 'none', name, summary, history, state } (state: the visitor's project, for the download)
//   getStatuses()  -> [{ name, short, state }] for the eight agents, in order
//   getPrefs()     -> { units, region, ... }
//   getApi()       -> docs/intake/state.js (to read a file), or null while it has not loaded
//   hasEntries()   -> true when the visitor has entered something that opening a file would replace
//   openState(state) -> shows the opened project
//   now()          -> the time now as a Date (the page passes new Date())
// }
export function setUpProjectPage(tools) {
  const { el, attempt, guarded } = tools;
  let view = 'work';

  function setView(next) {
    view = next;
    el('page-project').setAttribute('data-view', next);
    el('project-view-work').setAttribute('aria-pressed', String(next === 'work'));
    el('project-view-summary').setAttribute('aria-pressed', String(next === 'summary'));
    if (next === 'summary') refresh();
  }

  function status(text, bad = false) {
    const line = el('project-file-status');
    line.textContent = text;
    line.className = bad ? 'hint file-status-bad' : 'hint';
  }

  // ---- The summary --------------------------------------------------------------------------------------------------------------

  function refresh() {
    const source = tools.getSource();
    const prefs = tools.getPrefs();
    const words = regionWords(prefs.region);
    attempt('Summary: source', () => {
      el('summary-source').textContent = source.kind === 'sample'
        ? 'This is the sample project, a made-up two-storey home. It is not saved and cannot be downloaded.'
        : source.kind === 'own' ? 'This is your project. It is kept in this page only until you download it or close the page.'
          : 'You have not started a project yet. Choose "Start my own project" on the home page, or try the sample.';
    });
    attempt('Summary: name', () => { el('summary-name').textContent = source.kind === 'none' ? 'No project yet.' : (source.name || 'Not named yet'); });
    attempt('Summary: floors and rooms', () => {
      const list = el('summary-floors');
      const floors = source.summary ? source.summary.floors : [];
      el('summary-floors-empty').textContent = floors.length === 0 ? 'No floors yet.' : `Sizes are shown in ${prefs.units === 'imperial' ? 'feet and inches' : words.metres}. Change this in Settings.`;
      list.replaceChildren(...floors.map((floor) => {
        const li = make('li', 'summary-floor');
        li.append(make('strong', undefined, floor.name));
        const rooms = make('ul', 'summary-rooms');
        if (floor.rooms.length === 0) rooms.append(make('li', undefined, 'No rooms on this floor yet.'));
        for (const room of floor.rooms) rooms.append(make('li', undefined, `${room.name}: ${sizeText(room.width, room.depth, prefs.units)}`));
        li.append(rooms);
        return li;
      }));
    });
    attempt('Summary: agents', () => {
      const statuses = tools.getStatuses();
      el('summary-agents').replaceChildren(...AGENT_INFO.map((info, index) => {
        const li = make('li', 'summary-agent');
        li.append(makeBadge(document, info.name));
        const text = make('span');
        text.append(make('span', 'summary-agent-name', info.name), document.createTextNode(': '), make('span', 'summary-agent-status', (statuses[index] && statuses[index].short) || 'Not started'));
        li.append(text);
        return li;
      }));
    });
    attempt('Summary: version history', () => {
      const history = source.history || [];
      el('summary-versions-empty').textContent = history.length === 0
        ? (source.kind === 'none' ? 'There is no history yet.' : 'There is no history yet. It starts when the design team has run.') : `${history.length} ${history.length === 1 ? 'change' : 'changes'}, oldest first.`;
      el('summary-versions').replaceChildren(...history.map((v) => make('li', undefined, `Version ${v.number}: ${v.text}`)));
    });
    attempt('Summary: file buttons', () => {
      const canDownload = source.kind === 'own' && Boolean(source.state);
      el('project-download').disabled = !canDownload;
      if (!canDownload && el('project-file-status').textContent === '') {
        status(source.kind === 'sample' ? 'Start your own project to download it. The sample is not a project of yours.' : 'There is no project to download yet.');
      }
    });
  }

  // ---- Download ------------------------------------------------------------------------------------------------------------------

  function download() {
    const source = tools.getSource();
    if (source.kind !== 'own' || !source.state) { status('There is no project of yours to download yet.', true); return; }
    const text = writeProjectFile(source.state, tools.now().toISOString());
    // A file made here, in this browser, and handed to the browser's own download. No address is used.
    const blob = new Blob([text], { type: 'application/json' });
    const link = document.createElement('a');
    link.setAttribute('download', FILE_NAME);
    const address = URL.createObjectURL(blob);
    link.setAttribute('href', address);
    link.click();
    // The browser has the file by now; the temporary address is let go.
    setTimeout(() => URL.revokeObjectURL(address), 0);
    const when = dateText(tools.now(), tools.getPrefs().region);
    status(`Saved ${FILE_NAME} on ${when}. It is a file on your own device and was not sent anywhere.`);
  }

  // ---- Open ------------------------------------------------------------------------------------------------------------------------

  async function openChosen() {
    const input = el('project-file');
    const file = input.files && input.files[0];
    input.value = ''; // so the same file can be chosen again
    if (!file) return;
    if (typeof file.size === 'number' && file.size > MAX_FILE_BYTES) { status('That file is too big to be a DesignForYou project. Nothing was changed.', true); return; }
    let text;
    try { text = await file.text(); } catch { status('That file could not be read. Nothing was changed.', true); return; }
    const api = tools.getApi();
    if (!api) { status('The project code has not loaded, so a file cannot be opened. Nothing was changed.', true); return; }
    const result = readProjectFile(text, api);
    if (!result.ok) { status(`${result.message} Nothing was changed.`, true); return; }
    if (tools.hasEntries()) {
      // Opening a file replaces the project in the page, so the browser's own question box asks first. With no way to ask, nothing is replaced.
      if (typeof globalThis.confirm !== 'function' || !globalThis.confirm('Open this file? The project you have now, including its images, will be replaced. This cannot be undone.')) {
        status('Nothing was changed. Your project is as it was.');
        return;
      }
    }
    tools.openState(result.state);
    status(`Opened ${file.name || 'the file'}. Your images are not in the file, so add them again if you want them.`);
  }

  attempt('Project page: view buttons', () => {
    el('project-view-work').addEventListener('click', guarded('Project page: steps and result', () => setView('work')));
    el('project-view-summary').addEventListener('click', guarded('Project page: summary', () => setView('summary')));
  });
  attempt('Project page: download button', () => el('project-download').addEventListener('click', guarded('Download project as a file', download)));
  attempt('Project page: open button', () => {
    el('project-open').addEventListener('click', guarded('Open a project file', () => el('project-file').click()));
    el('project-file').addEventListener('change', guarded('Project file chosen', openChosen));
  });

  // The two view buttons are offered only now that they work (if this file cannot load, the steps still work without them).
  attempt('Project page: offering the view buttons', () => { el('project-views').hidden = false; });

  return { setView, refresh, getView: () => view };
}
