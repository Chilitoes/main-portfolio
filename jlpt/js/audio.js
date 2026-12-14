// Listening audio. One small interface, so the browser's own voice (Web Speech, ja-JP) can later
// be swapped for pre-rendered recordings (say, VOICEVOX files) without touching the screens:
//   J.audio.ready()            -> Promise<boolean>  a Japanese voice is available
//   J.audio.play(parts, opts)  -> Promise           parts: [{ t: text, sp: 'M' | 'F' | 'N', pause: ms }]
//   J.audio.stop()                                   stops at once; the play() promise resolves with false
//   J.audio.speaking()         -> boolean
// A file-based provider would map an item id to an audio file and keep the same four calls.
(() => {
  'use strict';
  const J = window.J;
  const synth = window.speechSynthesis;
  let voices = [];
  let readyP = null;
  let token = 0;
  let busy = false;

  function pickVoices() {
    const all = synth ? synth.getVoices() : [];
    voices = all.filter((v) => /^ja([-_]|$)/i.test(v.lang || ''));
    return voices.length > 0;
  }
  function ready() {
    if (!synth) return Promise.resolve(false);
    if (pickVoices()) return Promise.resolve(true);
    if (!readyP) {
      readyP = new Promise((resolve) => {
        const done = () => resolve(pickVoices());
        synth.addEventListener && synth.addEventListener('voiceschanged', done, { once: true });
        setTimeout(done, 1500);   // some browsers never fire voiceschanged
      }).then((ok) => { if (!ok) readyP = null; return ok; });
    }
    return readyP;
  }
  // Two speakers sound different: a second Japanese voice when there is one, else another pitch.
  function voiceFor(sp) {
    if (!voices.length) return { voice: null, pitch: 1 };
    const female = voices.find((v) => /female|kyoko|haruka|nanami|ayumi|o-ren|sayaka|mizuki/i.test(v.name));
    const male = voices.find((v) => /male|otoya|ichiro|keita|hattori|takumi/i.test(v.name) && !/female/i.test(v.name));
    if (sp === 'M') return { voice: male || voices[0], pitch: male ? 1 : 0.75 };
    if (sp === 'F') return { voice: female || voices[voices.length > 1 ? 1 : 0], pitch: female ? 1 : 1.2 };
    return { voice: voices[0], pitch: 1 };
  }
  const wait = (ms, my) => new Promise((r) => setTimeout(() => r(my === token), ms));

  function say(text, sp, rate, my) {
    return new Promise((resolve) => {
      if (my !== token) { resolve(false); return; }
      const u = new SpeechSynthesisUtterance(text);
      const { voice, pitch } = voiceFor(sp);
      u.lang = 'ja-JP';
      if (voice) u.voice = voice;
      u.pitch = pitch;
      u.rate = rate;
      let settled = false;
      const end = () => { if (!settled) { settled = true; clearTimeout(guard); resolve(my === token); } };
      u.onend = end;
      u.onerror = end;
      // A stuck engine must not hang a test: give up after a generous time for the text.
      const guard = setTimeout(end, 4000 + text.length * 400 / rate);
      synth.speak(u);
    });
  }

  J.audio = {
    ready,
    async play(parts, opts = {}) {
      const ok = await ready();
      if (!ok) return false;
      J.audio.stop();
      const my = ++token;
      busy = true;
      const rate = opts.rate || 0.9;
      try {
        for (const p of parts) {
          if (p.pause && !(await wait(p.pause, my))) return false;
          if (p.t && !(await say(p.t, p.sp || 'N', rate, my))) return false;
          if (opts.gap && !(await wait(opts.gap, my))) return false;
        }
        return my === token;
      } finally {
        if (my === token) busy = false;
      }
    },
    stop() {
      token++;
      busy = false;
      if (synth) synth.cancel();
    },
    speaking: () => busy,
    // One word or sentence, for the speak buttons.
    async word(text) { return J.audio.play([{ t: text, sp: 'N' }], { rate: 0.85 }); },
  };
})();
