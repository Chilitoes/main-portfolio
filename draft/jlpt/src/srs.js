// Spaced repetition: FSRS-4.5, written here from the published formulas (open-spaced-repetition,
// "The Algorithm" wiki), with its default weights and a 90% target recall. No code is copied.
(() => {
  'use strict';
  const J = window.J;
  const W = [0.4872, 1.4003, 3.7145, 13.8206, 5.1618, 1.2298, 0.8975, 0.031, 1.6474, 0.1367, 1.0461,
    2.1072, 0.0793, 0.3246, 1.587, 0.2272, 2.8755];
  const DECAY = -0.5;
  const FACTOR = 19 / 81;            // so that recall is 90% when elapsed days = stability
  const RETAIN = 0.9;
  const DAY = 86400000;
  const MIN = 60000;
  const clampD = (d) => Math.min(10, Math.max(1, d));

  const recall = (days, s) => Math.pow(1 + FACTOR * days / s, DECAY);
  const intervalDays = (s) => Math.min(3650, Math.max(1, Math.round(s / FACTOR * (Math.pow(RETAIN, 1 / DECAY) - 1))));
  const initS = (g) => Math.max(0.1, W[g - 1]);
  const initD = (g) => clampD(W[4] - (g - 3) * W[5]);
  const nextD = (d, g) => clampD(W[7] * initD(4) + (1 - W[7]) * (d - W[6] * (g - 3)));
  const recallS = (d, s, r, g) => s * (1 + Math.exp(W[8]) * (11 - d) * Math.pow(s, -W[9]) *
    (Math.exp(W[10] * (1 - r)) - 1) * (g === 2 ? W[15] : 1) * (g === 4 ? W[16] : 1));
  const forgetS = (d, s, r) => Math.min(s, W[11] * Math.pow(d, -W[12]) * (Math.pow(s + 1, W[13]) - 1) * Math.exp(W[14] * (1 - r)));

  // A card: { st: 0 new | 1 learning | 2 review | 3 relearning, s, d, due, last, reps, lapses }
  J.srs = {
    fresh: (now = Date.now()) => ({ st: 0, s: 0, d: 0, due: now, last: 0, reps: 0, lapses: 0 }),
    // grade: 1 Again, 2 Hard, 3 Good, 4 Easy
    rate(card, grade, now = Date.now()) {
      const c = { ...card, reps: (card.reps || 0) + 1 };
      if (c.st === 0) {
        c.s = initS(grade);
        c.d = initD(grade);
        if (grade === 1) { c.st = 1; c.due = now + MIN; }
        else if (grade === 2) { c.st = 1; c.due = now + 6 * MIN; }
        else { c.st = 2; c.due = now + intervalDays(c.s) * DAY; }
      } else if (c.st === 1 || c.st === 3) {
        // Learning (after Again or Hard on a new card) and relearning (after a lapse): short steps,
        // no new lapse, then back to review. Easy is always at least a day longer than Good.
        const step = c.st === 1 ? [MIN, 6 * MIN] : [10 * MIN, 10 * MIN];
        if (grade <= 2) c.due = now + step[grade - 1];
        else {
          const good = intervalDays(c.s);
          c.st = 2;
          c.due = now + (grade === 3 ? good : Math.max(intervalDays(c.s * 2), good + 1)) * DAY;
        }
        c.d = nextD(c.d, grade);
      } else {
        const days = Math.max(0, (now - (c.last || now)) / DAY);
        const r = recall(days, Math.max(0.1, c.s));
        if (grade === 1) {
          c.s = forgetS(c.d, Math.max(0.1, c.s), r);
          c.lapses = (c.lapses || 0) + 1;
          c.st = 3;
          c.due = now + 10 * MIN;
        } else {
          c.s = recallS(c.d, Math.max(0.1, c.s), r, grade);
          c.st = 2;
          c.due = now + intervalDays(c.s) * DAY;
        }
        c.d = nextD(c.d, grade);
      }
      c.last = now;
      c.s = Math.round(c.s * 1000) / 1000;
      c.d = Math.round(c.d * 1000) / 1000;
      return c;
    },
    // How long until the card comes back for each grade, for the buttons' labels.
    preview(card, now = Date.now()) {
      return [1, 2, 3, 4].map((g) => J.srs.rate(card, g, now).due - now);
    },
    due: (now = Date.now()) => J.store.liveCards().filter(([, c]) => c.s.due <= now),
  };

  // "10 min", "4 days" in the chosen language.
  J.spanText = (ms) => {
    const m = Math.round(ms / MIN);
    if (m < 60) return J.t('spanMin', { n: Math.max(1, m) });
    const h = Math.round(m / 60);
    if (h < 24) return J.t('spanHour', { n: h });
    const d = Math.round(h / 24);
    if (d < 60) return J.t('spanDay', { n: d });
    return J.t('spanMonth', { n: Math.round(d / 30) });
  };
})();
