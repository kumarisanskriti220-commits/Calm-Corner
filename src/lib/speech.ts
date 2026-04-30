export const speak = (text: string, voiceEnabled: boolean) => {
  if (!voiceEnabled || typeof window === 'undefined' || !window.speechSynthesis) return;

  // Cancel any ongoing speech
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  
  const getIndianVoice = () => {
    const voices = window.speechSynthesis.getVoices();
    // Prefer "Google Hindi" or "Google English (India)" as they are usually high quality neural voices
    return voices.find(v => (v.lang === 'en-IN' && v.name.includes('Google')) || v.lang === 'en-IN') ||
           voices.find(v => v.lang === 'hi-IN') ||
           voices.find(v => v.name.toLowerCase().includes('india'));
  };

  const voice = getIndianVoice();
  if (voice) {
    utterance.voice = voice;
  }
  
  utterance.pitch = 1.05; // Slightly higher for a friendly, youthful feel
  utterance.rate = 0.9;   // Slower for natural phrasing and clarity
  utterance.volume = 1;
  
  window.speechSynthesis.speak(utterance);
};

// This function can be called on the first user interaction to "unlock" speech
export const unlockSpeech = () => {
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    const silent = new SpeechSynthesisUtterance("");
    silent.volume = 0;
    window.speechSynthesis.speak(silent);
  }
};

if (typeof window !== 'undefined' && window.speechSynthesis) {
  // Prime the voices
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => {
    window.speechSynthesis.getVoices();
  };
}
