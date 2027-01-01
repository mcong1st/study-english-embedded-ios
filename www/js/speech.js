window.LexiApp = window.LexiApp || {};

(function () {
  let sequenceToken = 0;

  function isSupported() {
    return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
  }

  function pickVoice(lang) {
    const voices = (isSupported() && window.speechSynthesis.getVoices()) || [];
    const exact = voices.find((v) => v.lang && v.lang.toLowerCase() === lang.toLowerCase());
    if (exact) return exact;
    return voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('en')) || null;
  }

  function stop() {
    sequenceToken += 1;
    if (isSupported()) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) { /* ignore */ }
    }
  }

  function speak(text, preferredLang, rate) {
    if (!text) return false;
    if (!isSupported()) {
      if (window.LexiApp.ui && window.LexiApp.ui.toast) {
        window.LexiApp.ui.toast('Trình duyệt hiện tại không hỗ trợ đọc phát âm tự động.', 'error');
      }
      return false;
    }

    try {
      stop();
      const lang = preferredLang || (window.LexiApp.store && window.LexiApp.store.getProfile().accent) || 'en-GB';
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang;
      utterance.rate = typeof rate === 'number' ? rate : 0.92;
      const voice = pickVoice(lang);
      if (voice) utterance.voice = voice;
      window.speechSynthesis.speak(utterance);
      return true;
    } catch (err) {
      if (window.LexiApp.ui && window.LexiApp.ui.toast) {
        window.LexiApp.ui.toast('Không thể phát âm lúc này.', 'error');
      }
      return false;
    }
  }

  function speakSequence(texts, options) {
    const opts = options || {};
    if (!Array.isArray(texts) || !texts.length) {
      if (typeof opts.onComplete === 'function') opts.onComplete();
      return false;
    }
    if (!isSupported()) {
      if (window.LexiApp.ui && window.LexiApp.ui.toast) {
        window.LexiApp.ui.toast('Trình duyệt hiện tại không hỗ trợ phát âm tự động. Bạn có thể bấm Hiện lời thoại để luyện đọc.', 'error');
      }
      if (typeof opts.onError === 'function') opts.onError();
      return false;
    }

    stop();
    const myToken = sequenceToken;
    const lang = opts.lang || (window.LexiApp.store && window.LexiApp.store.getProfile().accent) || 'en-GB';
    const rate = typeof opts.rate === 'number' ? opts.rate : 0.92;
    const voice = pickVoice(lang);
    let idx = 0;

    function playNext() {
      if (myToken !== sequenceToken) return;
      if (idx >= texts.length) {
        if (typeof opts.onComplete === 'function') opts.onComplete();
        return;
      }
      const lineIdx = idx;
      if (typeof opts.onLineStart === 'function') opts.onLineStart(lineIdx);
      const u = new SpeechSynthesisUtterance(texts[lineIdx]);
      u.lang = lang;
      u.rate = rate;
      if (voice) u.voice = voice;
      u.onend = () => {
        if (myToken !== sequenceToken) return;
        idx += 1;
        setTimeout(playNext, 260);
      };
      u.onerror = () => {
        if (myToken !== sequenceToken) return;
        if (typeof opts.onError === 'function') opts.onError();
      };
      window.speechSynthesis.speak(u);
    }

    try {
      playNext();
      return true;
    } catch (err) {
      if (typeof opts.onError === 'function') opts.onError();
      return false;
    }
  }

  function speakDialogue(items, options) {
    const opts = options || {};
    if (!Array.isArray(items) || !items.length) {
      if (typeof opts.onComplete === 'function') opts.onComplete();
      return false;
    }
    if (!isSupported()) {
      if (window.LexiApp.ui && window.LexiApp.ui.toast) {
        window.LexiApp.ui.toast('Trình duyệt hiện tại không hỗ trợ phát giọng nói tự động.', 'error');
      }
      if (typeof opts.onError === 'function') opts.onError();
      return false;
    }

    stop();
    const myToken = sequenceToken;
    const lang = opts.lang || (window.LexiApp.store && window.LexiApp.store.getProfile().accent) || 'en-GB';
    const rate = typeof opts.rate === 'number' ? opts.rate : 0.92;
    const voice = pickVoice(lang);
    let idx = 0;

    function playNext() {
      if (myToken !== sequenceToken) return;
      if (idx >= items.length) {
        if (typeof opts.onComplete === 'function') opts.onComplete();
        return;
      }
      const lineIdx = idx;
      const entry = items[lineIdx];
      const text = typeof entry === 'string' ? entry : (entry && entry.text) || '';
      const pitch = (entry && typeof entry.pitch === 'number') ? entry.pitch : 1.0;

      if (typeof opts.onLineStart === 'function') opts.onLineStart(lineIdx);
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang;
      u.rate = rate;
      u.pitch = pitch;
      if (voice) u.voice = voice;
      u.onend = () => {
        if (myToken !== sequenceToken) return;
        idx += 1;
        setTimeout(playNext, typeof opts.pauseMs === 'number' ? opts.pauseMs : 320);
      };
      u.onerror = () => {
        if (myToken !== sequenceToken) return;
        if (typeof opts.onError === 'function') opts.onError();
      };
      window.speechSynthesis.speak(u);
    }

    try {
      playNext();
      return true;
    } catch (err) {
      if (typeof opts.onError === 'function') opts.onError();
      return false;
    }
  }

  window.LexiApp.speech = {
    isSupported,
    stop,
    speak,
    speakSequence,
    speakDialogue
  };
})();
