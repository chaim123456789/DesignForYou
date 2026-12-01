// The workspace around the project (look-and-feel L1 to L3): the home page and workspace switch, the top bar (project name,
// Show/Hide ribbon, Expand, theme toggle), the left rail (Project, Agents, Materials, Settings), the phone tabs, the result tabs,
// and the slim agent strip on the right. The page itself does not scroll: each page scrolls inside its own area.
//
// It changes nothing about a project. Every part is its own protected step (attempt and guarded come from screens.js).
import { AGENT_INFO, makeBadge } from './agents-info.js?v=fix-look-2';
import { statusOf } from './agent-status.js?v=fix-look-2';
import { DEFAULT_THEME, THEMES, loadPrefs, loadTheme, savePrefs, saveTheme } from './store.js?v=fix-look-2';

const PAGES = Object.freeze(['project', 'agents', 'materials', 'settings']);
const PAGE_HEADINGS = Object.freeze({ project: null, agents: 'heading-agents', materials: 'heading-materials', settings: 'heading-settings' });
const PAGE_TITLES = Object.freeze({ project: 'Project', agents: 'Agents', materials: 'Materials', settings: 'Settings' });

const make = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};

// tools: { el, attempt, guarded, getProjectName, getScreenTitle, getViewer, showStart, getLiveAndTeam, focusAgent }
export function setUpShell(tools) {
  const { el, attempt, guarded } = tools;
  let page = 'project';
  let theme = DEFAULT_THEME;
  let ribbonShown = true;
  let expanded = false;
  let onPage = () => {};

  // ---- Theme ---------------------------------------------------------------------------------------------------------------------

  function applyTheme(next, { save = true } = {}) {
    if (!THEMES.includes(next)) return;
    theme = next;
    attempt('Theme: page', () => { document.documentElement.setAttribute('data-theme', theme); });
    attempt('Theme: buttons', () => {
      const toggle = el('theme-toggle');
      toggle.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
      toggle.setAttribute('aria-pressed', String(theme === 'light'));
      el('settings-theme-dark').setAttribute('aria-pressed', String(theme === 'dark'));
      el('settings-theme-light').setAttribute('aria-pressed', String(theme === 'light'));
    });
    if (save) saveTheme(theme);
    // The 3D view takes its colours from the theme, so it draws again.
    const viewer = tools.getViewer();
    if (viewer && typeof viewer.refreshTheme === 'function') attempt('Theme: 3D view', () => viewer.refreshTheme());
  }

  // ---- Pages ---------------------------------------------------------------------------------------------------------------------

  function showPage(next, { moveFocus = false } = {}) {
    if (!PAGES.includes(next)) throw new Error(`There is no page called ${next}.`);
    page = next;
    attempt('Pages', () => {
      for (const name of PAGES) {
        el(`page-${name}`).hidden = name !== next;
        const current = name === next ? 'page' : null;
        for (const id of [`rail-${name}`, `tab-${name}`]) {
          if (current) el(id).setAttribute('aria-current', current);
          else el(id).removeAttribute('aria-current');
        }
      }
      document.body.dataset.page = next;
    });
    attempt('Pages: title', () => { document.title = `${next === 'project' ? tools.getScreenTitle() : PAGE_TITLES[next]} - DesignForYou`; });
    onPage(next);
    if (moveFocus && PAGE_HEADINGS[next]) attempt('Pages: focus', () => el(PAGE_HEADINGS[next]).focus());
  }

  // ---- Home or workspace ---------------------------------------------------------------------------------------------------------

  // Called by screens.js each time a screen is shown. The start screen is the home page; every other screen is in the workspace.
  function onScreen(id) {
    attempt('Workspace: home or workspace', () => { el('workspace').hidden = id === 'start'; });
    attempt('Workspace: project name', updateProjectName);
    if (id !== 'start') showPage('project');
    attempt('Workspace: result tabs', () => updateResultTabs(id));
    attempt('Workspace: tools for the 3D view', () => {
      // The ribbon and Expand belong to the 3D view, so they are only offered where the 3D view is.
      const onResult = id === 'result';
      el('ribbon-toggle').hidden = !onResult;
      el('expand-button').hidden = !onResult;
      if (!onResult && expanded) setExpanded(false);
    });
    attempt('Workspace: strip', refreshStrip);
  }

  function updateProjectName() {
    el('workspace-project-name').textContent = tools.getProjectName();
  }

  // ---- Result tabs: 3D view, Details (phone), Report (your own project) ----------------------------------------------------------

  let resultTab = '3d';
  function setResultTab(tab) {
    resultTab = tab;
    el('screen-result').setAttribute('data-result-tab', tab);
    for (const button of [el('tab-3d'), el('tab-details'), el('tab-report')]) {
      button.setAttribute('aria-pressed', String(button.dataset.tab === tab));
    }
  }
  function updateResultTabs(id) {
    const own = document.body.dataset.run === 'own';
    el('tab-report').hidden = !own;
    if (!own && resultTab === 'report') setResultTab('3d');
    if (id === 'result' && own && resultTab !== 'report' && resultTab !== '3d') setResultTab('3d');
  }

  // ---- Ribbon and expanded view --------------------------------------------------------------------------------------------------

  // The ribbon is the thin toolbar above the 3D view. "Hide ribbon" / "Show ribbon" collapses and expands it, and the choice is kept in this
  // browser (store.js). While the view is expanded the ribbon is always shown, so the views, layers and details stay in reach; the kept choice
  // is not changed by that.
  function paintRibbon() {
    const visible = ribbonShown || expanded;
    el('ribbon').hidden = !visible;
    const button = el('ribbon-toggle');
    button.textContent = ribbonShown ? 'Hide ribbon' : 'Show ribbon';
    button.setAttribute('aria-pressed', String(ribbonShown));
  }

  function setRibbon(shown, { save = true } = {}) {
    ribbonShown = shown;
    paintRibbon();
    if (save) savePrefs({ ...loadPrefs(), ribbon: shown });
  }

  // "Expand" is a layout change only: the 3D panel (ribbon, 3D view and details) fills the whole browser tab. It never asks the browser or the
  // computer for full screen. "Close expanded view" and the Escape key put it back.
  function setExpanded(on) {
    expanded = on;
    el('viewer-panel').setAttribute('data-expanded', on ? 'yes' : 'no');
    document.body.dataset.expanded = on ? 'yes' : 'no';
    el('close-expanded').hidden = !on;
    const button = el('expand-button');
    button.setAttribute('aria-pressed', String(on));
    paintRibbon();
    // The keyboard goes with the view: to the Close button when it opens, back to Expand when it closes.
    (on ? el('close-expanded') : button).focus();
  }

  function toggleExpanded() {
    if (!expanded && page !== 'project') showPage('project');
    setExpanded(!expanded);
  }

  // ---- The agent strip -----------------------------------------------------------------------------------------------------------

  const stripParts = new Map();
  function drawStrip() {
    const list = el('agent-strip-list');
    list.replaceChildren(...AGENT_INFO.map((info) => {
      const li = make('li', 'strip-item');
      const button = make('button', 'strip-button');
      button.type = 'button';
      button.id = `strip-${info.key}`;
      button.title = info.name;
      button.append(makeBadge(document, info.name));
      const text = make('span', 'strip-text');
      const name = make('span', 'strip-name', info.name);
      const status = make('span', 'strip-status');
      text.append(name, status);
      button.append(text);
      button.addEventListener('click', guarded(`Agent strip: ${info.name}`, () => {
        showPage('agents', { moveFocus: false });
        if (typeof tools.focusAgent === 'function') tools.focusAgent(info.name);
      }));
      li.append(button);
      stripParts.set(info.name, { button, status });
      return li;
    }));
  }

  function refreshStrip() {
    const { live, team } = tools.getLiveAndTeam();
    AGENT_INFO.forEach((info, index) => {
      const parts = stripParts.get(info.name);
      if (!parts) return;
      const s = statusOf(info.name, index, { live, team, hasRun: Boolean(team) || Boolean(live) });
      parts.status.textContent = s.short;
      parts.button.title = `${info.name}: ${s.short}`;
      parts.button.setAttribute('aria-label', `${info.name}. ${s.short}. Open the Agents page.`);
      parts.button.setAttribute('data-state', s.state);
    });
  }

  // ---- Set up --------------------------------------------------------------------------------------------------------------------

  attempt('Workspace: theme', () => applyTheme(loadTheme(), { save: false }));
  attempt('Workspace: agent strip', drawStrip);
  attempt('Workspace: rail and phone tabs', () => {
    for (const name of PAGES) {
      for (const id of [`rail-${name}`, `tab-${name}`]) {
        el(id).addEventListener('click', guarded(`Page button ${id}`, () => showPage(name, { moveFocus: true })));
      }
    }
  });
  attempt('Workspace: home button', () => el('home-button').addEventListener('click', guarded('Home button', () => tools.showStart())));
  attempt('Workspace: ribbon button', () => el('ribbon-toggle').addEventListener('click', guarded('Show or hide the ribbon', () => setRibbon(!ribbonShown))));
  attempt('Workspace: expand button', () => el('expand-button').addEventListener('click', guarded('Expand button', toggleExpanded)));
  attempt('Workspace: close expanded view button', () => el('close-expanded').addEventListener('click', guarded('Close expanded view button', () => setExpanded(false))));
  attempt('Workspace: theme buttons', () => {
    el('theme-toggle').addEventListener('click', guarded('Theme button', () => applyTheme(theme === 'dark' ? 'light' : 'dark')));
    el('settings-theme-dark').addEventListener('click', guarded('Theme: dark', () => applyTheme('dark')));
    el('settings-theme-light').addEventListener('click', guarded('Theme: light', () => applyTheme('light')));
  });
  attempt('Workspace: result tabs', () => {
    for (const id of ['tab-3d', 'tab-details', 'tab-report']) {
      el(id).addEventListener('click', guarded(`Result tab ${id}`, () => setResultTab(el(id).dataset.tab)));
    }
  });
  attempt('Workspace: leaving the expanded view', () => {
    document.addEventListener('keydown', guarded('Expanded view: Escape', (event) => {
      if (event && event.key === 'Escape' && expanded) setExpanded(false);
    }));
  });
  attempt('Workspace: ribbon', () => setRibbon(loadPrefs().ribbon, { save: false }));
  attempt('Workspace: first page', () => showPage('project'));

  return {
    showPage,
    setRibbon,
    onScreen,
    applyTheme,
    refreshStrip,
    updateProjectName,
    setResultTab,
    onPage: (fn) => { onPage = fn; },
    getPage: () => page,
    getTheme: () => theme,
    isRibbonShown: () => ribbonShown,
    isExpanded: () => expanded,
    setExpanded,
  };
}
