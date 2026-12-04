// Chat dock logic. A message list, a text box, Send and Clear chat. Replies come from chat-skills.js (local reply rules).
// Nothing here makes a web request, and there is no voice input.
export const LIVE_AI_BANNER = 'Live AI is OFF in this demo. Replies come from built-in local skills.';
export const CHAT_MAX = 50; // messages kept per project

export function createChat() {
  return { messages: [], draft: '' };
}

// Keeps only the newest CHAT_MAX messages.
export const capMessages = (list) => (list.length > CHAT_MAX ? list.slice(list.length - CHAT_MAX) : list);

// Adds the message and the reply. Empty or blank text is ignored. Returns true when messages were added.
export function sendMessage(chat, text, reply) {
  const clean = String(text ?? '').trim();
  if (!clean) return false;
  chat.messages.push({ who: 'you', text: clean }, { who: 'chat', text: String(reply ?? '') });
  chat.messages = capMessages(chat.messages);
  chat.draft = '';
  return true;
}

export function clearChat(chat) {
  if (!chat.messages.length) return false;
  chat.messages = [];
  return true;
}
