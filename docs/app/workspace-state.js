// B2 workspace state (M2 adds the two Plan side panels, open or closed, and the room size form draft; neither is remembered): ribbon shown or hidden, the chat dock open or closed (closed at the start, never remembered), the open ribbon tab, the current step, and the expanded 3D area.
// The chat messages live only in memory and are gone when you leave the workspace. Only the ribbon choice is kept in the browser, through the existing "ribbon" preference in workspace/store.js. Expand is never remembered.
import { createChat, sendMessage, clearChat, MIC_NOTE } from './chat.js?v=C20';
import { AGENT_BADGES, READY_PROMPTS } from './config.js?v=C20';
import { wrapQuarter } from './iso.js?v=C20';
import { loadPrefs, savePrefs } from '../workspace/store.js?v=C20';

// M4: the four tabs of the Materials library, in order.
export const MATERIALS_TABS = [
  { id: 'inspiration', label: 'Inspiration' },
  { id: 'furniture', label: 'Furniture' },
  { id: 'materials', label: 'Materials' },
  { id: 'prompts', label: 'Ready Prompts' },
];

// M13: the look a SAMPLE is shown in, kept in memory only (never stored, never written to a scene). A reload empties it.
const sampleLooks = new Map();
export const getSampleLook = (projectId, room) => sampleLooks.get(`${projectId}/${room}`) || null;
export const setSampleLook = (projectId, room, lookId) => { sampleLooks.set(`${projectId}/${room}`, lookId); };
export const resetSampleLooks = () => { sampleLooks.clear(); };

export function createState(config) {
  return {
    ribbonShown: loadPrefs().ribbon,
    activeTab: config.ribbon.length ? config.ribbon[0].id : '',
    currentStep: config.steps.length ? config.steps[0].id : '',
    expanded: false,
    chatOpen: false,
    chat: createChat(),
    panels: { left: true, right: true },
    sizeForm: null,
    selectedId: null,
    buildView: '2d',
    viewTurn: 0,
    build3dExpanded: false,
    materialsTab: 'inspiration',
    copiedId: null,
    manualId: null,
    renaming: false,
    renameDraft: '',
    renameError: '',
    templateOpen: false,
    templateDraft: '',
    templateError: '',
    topNote: '',
    badgeId: '',
    shareNote: '',
    shareManual: false,
    wallMode: false,
    wallStart: null,
    wallMessage: '',
    planChange: null,
    build3dMotion: null,
    tour: null, // M16: null, { mode: 'play', angle, tilt } or { mode: 'still', index }
    tourMessage: '',
  };
}

// Returns true when something changed. A click on a step only moves the highlight.
export function dispatch(state, action, config) {
  switch (action.type) {
    case 'toggle-ribbon':
      state.ribbonShown = !state.ribbonShown;
      savePrefs({ ...loadPrefs(), ribbon: state.ribbonShown });
      return true;
    case 'select-tab':
      if (!config.ribbon.some((t) => t.id === action.id) || state.activeTab === action.id) return false;
      state.activeTab = action.id;
      return true;
    case 'select-step':
      if (!config.steps.some((s) => s.id === action.id) || state.currentStep === action.id) return false;
      state.currentStep = action.id;
      state.shareNote = ''; state.shareManual = false;
      return true;
    case 'toggle-chat':
      state.chatOpen = !state.chatOpen;
      return true;
    case 'toggle-panel':
      if (action.id !== 'left' && action.id !== 'right') return false;
      state.panels[action.id] = !state.panels[action.id];
      return true;
    case 'select-item': {
      const next = action.id || null;
      if (state.selectedId === next) return false;
      state.selectedId = next;
      return true;
    }
    case 'build-view':
      if ((action.id !== '2d' && action.id !== '3d') || state.buildView === action.id) return false;
      state.buildView = action.id;
      return true;
    case 'back-to-plan':
      if (state.currentStep === 'plan') return false;
      state.currentStep = 'plan';
      state.build3dExpanded = false;
      return true;
    case 'rotate-view':
      if (action.id !== 'left' && action.id !== 'right') return false;
      state.viewTurn = wrapQuarter(state.viewTurn + (action.id === 'right' ? 1 : -1));
      return true;
    case 'toggle-build-expand':
      state.build3dExpanded = !state.build3dExpanded;
      return true;
    case 'materials-tab':
      if (!MATERIALS_TABS.some((t) => t.id === action.id) || state.materialsTab === action.id) return false;
      state.materialsTab = action.id;
      state.copiedId = null;
      state.manualId = null;
      return true;
    case 'open-rename':
      state.renaming = true; state.renameError = ''; state.renameDraft = typeof action.name === 'string' ? action.name : state.renameDraft;
      return true;
    case 'cancel-rename':
      state.renaming = false; state.renameError = '';
      return true;
    case 'open-template':
      state.templateOpen = true; state.templateError = ''; state.topNote = '';
      return true;
    case 'cancel-template':
      state.templateOpen = false; state.templateError = ''; state.templateDraft = '';
      return true;
    case 'expand':
      if (state.expanded) return false;
      state.expanded = true;
      return true;
    case 'collapse':
      if (!state.expanded) return false;
      state.expanded = false;
      return true;
    case 'send':
      return sendMessage(state.chat, action.text, action.reply);
    case 'clear-chat':
      return clearChat(state.chat);
    case 'mic-note': // the mic is a placeholder: it only shows a note
      state.chat.micNote = MIC_NOTE;
      return true;
    case 'use-prompt': { // "Use in chat": opens the dock and fills the text box. It does not send.
      const prompt = READY_PROMPTS.find((p) => p.id === action.id);
      if (!prompt) return false;
      state.chatOpen = true;
      state.chat.draft = prompt.text;
      state.chat.micNote = '';
      return true;
    }
    case 'badge': {
      const badge = AGENT_BADGES.find((b) => b.id === action.id);
      if (!badge) return false;
      state.badgeId = badge.id; // M14: the line is worked out from the scene when the page is drawn
      return true;
    }
    default:
      return false;
  }
}

// Esc returns from the expanded view. Returns true when something changed.
export function handleKey(state, key, config) {
  if (key !== 'Escape') return false;
  // M8: Esc first cancels wall mode.
  if (state.wallMode) { state.wallMode = false; state.wallStart = null; state.wallMessage = ''; return true; }
  // M3: Esc first collapses the larger Build 3D view, then the 2D/3D area.
  if (state.build3dExpanded) { state.build3dExpanded = false; return true; }
  return dispatch(state, { type: 'collapse' }, config);
}
