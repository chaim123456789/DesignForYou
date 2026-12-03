// B2 workspace state (M2 adds the two Plan side panels, open or closed, and the room size form draft; neither is remembered): ribbon shown or hidden, the chat dock open or closed (closed at the start, never remembered), the open ribbon tab, the current step, and the expanded 3D area.
// The chat messages live only in memory and are gone when you leave the workspace. Only the ribbon choice is kept in the browser, through the existing "ribbon" preference in workspace/store.js. Expand is never remembered.
import { createChat, sendMessage, micMessage, MIC_LISTENING } from './chat.js?v=C4';
import { loadPrefs, savePrefs } from '../workspace/store.js?v=C4';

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
      return true;
    case 'toggle-chat':
      state.chatOpen = !state.chatOpen;
      return true;
    case 'toggle-panel':
      if (action.id !== 'left' && action.id !== 'right') return false;
      state.panels[action.id] = !state.panels[action.id];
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
      return sendMessage(state.chat, action.text);
    case 'mic-text':
      state.chat.draft = `${state.chat.draft ? `${state.chat.draft} ` : ''}${action.text}`;
      state.chat.micNote = '';
      return true;
    case 'mic-listening':
      state.chat.micNote = MIC_LISTENING;
      return true;
    case 'mic-failed':
      state.chat.micNote = micMessage(action.code);
      return true;
    default:
      return false;
  }
}

// Esc returns from the expanded view. Returns true when something changed.
export function handleKey(state, key, config) {
  return key === 'Escape' ? dispatch(state, { type: 'collapse' }, config) : false;
}
