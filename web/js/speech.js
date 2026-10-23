// Reads words aloud with the browser's built-in voices.

const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
let voices = [];
let rate = 0.9;

function loadVoices() {
  voices = speechSynthesis.getVoices();
}

if (supported) {
  loadVoices();
  speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
}

function voiceFor(lang) {
  const norm = v => v.lang.replace('_', '-');
  return voices.find(v => norm(v) === lang)
    || voices.find(v => norm(v).startsWith(lang.split('-')[0] + '-'))
    || null;
}

/** Speaks a phrase, or a list of [text, language] pairs one after another. */
export function speak(parts) {
  if (!supported) return;
  if (typeof parts === 'string') parts = [[parts, 'en-US']];
  speechSynthesis.cancel();
  for (const [text, lang] of parts) {
    const u = new SpeechSynthesisUtterance(text);
    const voice = voiceFor(lang) || voiceFor('en-US');
    u.lang = voice ? voice.lang : lang;
    if (voice) u.voice = voice;
    u.rate = rate;
    u.pitch = 1.1;
    speechSynthesis.speak(u);
  }
}

export function setRate(value) {
  rate = value;
}

export const speechSupported = supported;
