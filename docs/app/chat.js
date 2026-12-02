// B3 chat: a message list, a text box, Send and Mic. Messages only echo into the list for now; answers come in a later category.
// Typing always works. The mic uses the browser's own speech recognition when it has one. Nothing here makes a web request.
export const ANSWER_LATER = 'Chat answers come later';
export const MIC_MISSING = 'Mic not available, please type';
export const MIC_LISTENING = 'Listening...';

// Browser error codes to plain messages. Any other code gets MIC_MISSING.
export const MIC_MESSAGES = {
  'not-allowed': 'Microphone permission denied. Allow the microphone for this page, or type instead.',
  'service-not-allowed': 'Speech recognition is blocked in this browser. Please type.',
  'no-speech': 'No speech heard. Press Mic and try again, or type.',
  network: 'Speech recognition needs a network connection. Please type.',
  'audio-capture': 'No microphone found. Please type.',
};

export function micMessage(code) {
  return Object.prototype.hasOwnProperty.call(MIC_MESSAGES, code) ? MIC_MESSAGES[code] : MIC_MISSING;
}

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

// Starts one listening turn. The words go to onText (the page puts them in the text box; they are never sent by the mic).
// Any problem goes to onFail(code), where code is the browser's error code or '' when there is none. onListening() is called once listening has started. Never throws.
export function startMic(win, { onText, onFail, onListening = () => {} }) {
  const Recognition = speechConstructor(win);
  if (typeof Recognition !== 'function') { onFail('unsupported'); return false; }
  let finished = false;
  const finish = (fn) => { if (!finished) { finished = true; fn(); } };
  try {
    const recognition = new Recognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.onresult = (event) => {
      const heard = event && event.results && event.results[0] && event.results[0][0] ? String(event.results[0][0].transcript || '').trim() : '';
      if (heard) finish(() => onText(heard)); else finish(() => onFail('no-speech'));
    };
    recognition.onerror = (event) => finish(() => onFail(event && event.error ? String(event.error) : 'error'));
    recognition.onend = () => finish(() => onFail('no-speech'));
    recognition.start();
    onListening();
    return true;
  } catch {
    finish(() => onFail('error'));
    return false;
  }
}
