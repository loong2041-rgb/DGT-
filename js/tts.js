// Web Speech API Trilingual TTS Pronunciation Helper (EN / ES)
window.DGT_TTS = (function () {
  function speak(text, lang = 'en') {
    if (!text || !('speechSynthesis' in window)) return false;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      const targetLang = lang === 'es' ? 'es-ES' : 'en-GB';
      utter.lang = targetLang;
      utter.rate = 0.96;

      const voices = window.speechSynthesis.getVoices() || [];
      const prefix = lang === 'es' ? 'es' : 'en';
      const preferred =
        voices.find((v) => v.lang.toLowerCase().startsWith(targetLang.toLowerCase())) ||
        voices.find((v) => v.lang.toLowerCase().startsWith(prefix));
      if (preferred) utter.voice = preferred;

      window.speechSynthesis.speak(utter);
      return true;
    } catch (_) {
      return false;
    }
  }

  function stop() {
    try { window.speechSynthesis.cancel(); } catch (_) {}
  }

  return { speak, stop };
})();
