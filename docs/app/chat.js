// B3 chat: a message list, a text box, Send and Mic. Messages only echo into the list for now; answers come in a later category.
// Typing always works. The mic uses the browser's own speech recognition when it has one. Nothing here makes a web request.
export const ANSWER_LATER = 'Chat answers come later';
export const MIC_MISSING = 'Mic not available, please type';

export function createChat() {
  return { messages: [], draft: '', micNote: '' };
}

// Echo the message, then the "answers come later" line. Empty or blank text is ignored. Returns true when a message was added.
export function sendMessage(chat, text) {
  const clean = String(text ?? '').trim();
  if (!clean) return false;
  chat.messages.push({ who: 'you', text: clean }, { who: 'chat', text: ANSWER_LATER });
  chat.draft = '';
  chat.micNote = '';
  return true;
}

export function speechConstructor(win) {
  return (win && (win.SpeechRecognition || win.webkitSpeechRecognition)) || null;
}

// Starts one listening turn. The words are handed to onText; any problem is handed to onFail. Never throws. Returns true when listening started.
export function startMic(win, { onText, onFail }) {
  const Recognition = speechConstructor(win);
  if (typeof Recognition !== 'function') { onFail(); return false; }
  try {
    const recognition = new Recognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.onresult = (event) => {
      const heard = event && event.results && event.results[0] && event.results[0][0] ? String(event.results[0][0].transcript || '').trim() : '';
      if (heard) onText(heard); else onFail();
    };
    recognition.onerror = () => onFail();
    recognition.start();
    return true;
  } catch {
    onFail();
    return false;
  }
}
