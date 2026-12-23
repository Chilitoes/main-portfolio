// Listening audio. One small interface, so the browser's own voice (Web Speech) can later be swapped
// for pre-rendered recordings (say, VOICEVOX files) without touching the screens. The language is the
// course's: Japanese (ja-JP) for the JLPT course, English (en-US first) for the Eiken course.
//   J.audio.ready()            -> Promise<boolean>  a voice for the course's language is available
//   J.audio.play(parts, opts)  -> Promise           parts: [{ t: text, sp: 'M' | 'F' | 'N', pause: ms }]
//                                                    opts.lang 'ja' | 'en' overrides the course's language (custom decks)
//   J.audio.stop()                                   stops at once; the play() promise resolves with false
//   J.audio.speaking()         -> boolean
// A file-based provider would map an item id to an audio file and keep the same four calls.
(() => {
  'use strict';
  const J = window.J;
  const synth = window.speechSynthesis;
  let voices = [];
  let voicesOf = null;            // which language voices holds
  let readyP = null;
  let forced = null;               // a custom card's language, for one play()
  const tongue = () => forced || (J.store && J.store.eiken() ? 'en' : 'ja');
  let token = 0;
  let busy = false;

  function pickVoices() {
    const all = synth ? synth.getVoices() : [];
    voicesOf = tongue();
    if (voicesOf === 'en') {
      // American English first (Eiken uses it), then any other English voice.
      const en = all.filter((v) => /^en([-_]|$)/i.test(v.lang || ''));
      voices = [...en.filter((v) => /^en[-_]us/i.test(v.lang)), ...en.filter((v) => !/^en[-_]us/i.test(v.lang))];
    } else voices = all.filter((v) => /^ja([-_]|$)/i.test(v.lang || ''));
    return voices.length > 0;
  }
  function ready() {
    if (!synth) return Promise.resolve(false);
    if (pickVoices()) return Promise.resolve(true);
    if (readyP && readyP.lang !== tongue()) readyP = null;
    if (!readyP) {
      readyP = new Promise((resolve) => {
        const done = () => resolve(pickVoices());
        synth.addEventListener && synth.addEventListener('voiceschanged', done, { once: true });
        setTimeout(done, 1500);   // some browsers never fire voiceschanged
      }).then((ok) => { if (!ok) readyP = null; return ok; });
      readyP.lang = tongue();
    }
    return readyP;
  }
  // Two speakers sound different: a second Japanese voice when there is one, else another pitch.
  const FEMALE = { ja: /female|kyoko|haruka|nanami|ayumi|o-ren|sayaka|mizuki/i, en: /female|samantha|zira|aria|jenny|ava|allison|susan|karen|victoria|joanna|salli|google us english/i };
  const MALE = { ja: /male|otoya|ichiro|keita|hattori|takumi/i, en: /male|david|mark|guy|alex|daniel|fred|tom|matthew|joey|christopher/i };
  function voiceFor(sp) {
    if (voicesOf !== tongue()) pickVoices();
    if (!voices.length) return { voice: null, pitch: 1 };
    const female = voices.find((v) => FEMALE[voicesOf].test(v.name));
    const male = voices.find((v) => MALE[voicesOf].test(v.name) && !/female/i.test(v.name));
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
      u.lang = voicesOf === 'en' ? 'en-US' : 'ja-JP';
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
      forced = opts.lang === 'ja' || opts.lang === 'en' ? opts.lang : null;
      const ok = await ready();
      if (!ok) { forced = null; return false; }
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
        if (my === token) { busy = false; forced = null; }
      }
    },
    stop() {
      token++;
      busy = false;
      if (synth) synth.cancel();
    },
    speaking: () => busy,
    // One word or sentence, for the speak buttons.
    async word(text, lang) { return J.audio.play([{ t: text, sp: 'N' }], { rate: 0.85, lang }); },
  };
})();
