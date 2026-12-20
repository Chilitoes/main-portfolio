// Questions: the stem, the answer choices and, in practice mode, the explanation after each answer.
(() => {
  'use strict';
  const J = window.J;
  const { el, t } = J;

  J.SECTION_OF = {
    kanji: 'vocab', ortho: 'vocab', context: 'vocab', para: 'vocab', usage: 'vocab', wread: 'vocab', kread: 'vocab',
    form: 'grammar', order: 'grammar', textg: 'grammar', particle: 'grammar',
    rshort: 'reading', rmid: 'reading', rinfo: 'reading',
    ltask: 'listening', lpoint: 'listening', lutter: 'listening', lquick: 'listening',
  };
  J.VOCAB_TYPES = ['kanji', 'ortho', 'context', 'para', 'usage', 'wread', 'kread'];
  J.GRAMMAR_TYPES = ['form', 'particle', 'order', 'textg'];
  J.READING_TYPES = ['rshort', 'rmid', 'rinfo'];
  J.LISTEN_TYPES = ['ltask', 'lpoint', 'lutter', 'lquick'];

  // Items answered on this device (not synced): the drills pick new and missed ones first.
  J.store.markItem = (id, right) => {
    const s = J.store.slot;
    s.seen = s.seen || {};
    s.seen[id] = right ? 1 : 0;
    J.store.save();
  };
  J.store.itemState = (id) => (J.store.slot.seen || {})[id];

  // The stem of a one-line question. opts: { practice, level, answered }
  J.stemNode = (item, opts) => el('p', { class: 'stem jp', lang: 'ja' }, J.text(item.q, {
    tap: opts.practice ? opts.level : null,
    ruby: !!opts.practice,
    lockU: !opts.answered, noRubyU: !!item.noruby,
  }));

  // A word with its reading and short English meaning: 貸す（かす） to lend; to loan. w: [head, reading, meaning]
  J.wordLine = (w) => el('span', { class: 'wm' },
    el('span', { class: 'jp', lang: 'ja', text: w[0] + (w[1] ? `（${w[1]}）` : '') }), ' ',
    el('span', { lang: 'en', text: t('meanTag') + w[2] }));

  // Choices 1-4 as one radio group, numbered like a paper test. choice: string, or tokens (用法 sentences).
  // Never word buttons. Once answered, each choice that is a real word shows its meaning (item.chm).
  J.choicesNode = (item, opts) => {
    const group = el('div', { class: 'choices', role: 'radiogroup', 'aria-label': t('choices') });
    const list = item.ch.map((c, i) => {
      const label = Array.isArray(c) ? J.text(c, { ruby: false }) : c;
      const b = el('button', { class: 'choice', type: 'button', role: 'radio', 'aria-checked': 'false', 'data-i': i,
        onclick: () => opts.onPick(i, b) }, el('span', { class: 'num', text: `${i + 1}.` }),
        el('span', { class: 'cbody' }, el('span', { class: 'ct jp', lang: 'ja' }, label)));
      return b;
    });
    J.append(group, ...list);
    group.mark = (picked, answer) => {
      list.forEach((b, i) => {
        b.setAttribute('aria-checked', String(i === picked));
        b.classList.toggle('picked', i === picked);
        if (answer !== undefined) {
          b.disabled = true;
          b.classList.toggle('right', i === answer);
          b.classList.toggle('wrong', i === picked && i !== answer);
          const w = item.chm && item.chm[i];
          if (w && !b.querySelector('.cm')) J.append(b.lastChild, el('span', { class: 'cm' }, J.wordLine(w)));
        }
      });
    };
    return group;
  };

  // After answering: the target word's meaning and the sentence in English (the particle drill
  // already showed its English before the choices).
  J.meaningsNode = (item) => {
    const rows = [];
    if (item.tm) rows.push(el('dt', { text: t(item.tmKey || 'meanWord') }), el('dd', {}, J.wordLine(item.tm)));
    if (item.en && item.type !== 'particle') rows.push(el('dt', { text: t('meanSentence') }), el('dd', { lang: 'en', text: item.en }));
    return rows.length ? el('dl', { class: 'mean' }, rows) : null;
  };

  // Questions imported from open banks carry src; each shows where it came from.
  J.SOURCES = {
    jls: { name: 'JLPTSuccess', lic: 'CC BY-SA 4.0', licN4: 'CC BY 4.0', url: 'https://github.com/gauravhq/JLPTSuccess' },
    aic: { name: 'Japanese AI Coach bank', lic: 'CC BY-SA 4.0', url: 'https://github.com/Aymeric-Dcn/Japanese-AI-Coach-bank' },
    hnb: { name: 'Hanabira', lic: 'CC BY 4.0', url: 'https://hanabira.org' },
  };
  J.sourceLine = (item) => {
    const s = item && J.SOURCES[item.src];
    if (!s) return null;
    const lic = s.licN4 && /^n4-/.test(item.id || '') ? s.licN4 : s.lic;   // JLPTSuccess: N5 CC BY-SA, N4 CC BY
    return el('p', { class: 'fine src' },
      el('a', { href: s.url, target: '_blank', rel: 'noopener', text: t('srcBeta', { name: s.name, lic }) }),
      item.tat ? ' · ' : null,
      item.tat ? el('a', { href: `https://tatoeba.org/en/sentences/show/${item.tat}`, target: '_blank', rel: 'noopener', text: t('srcSentence', { n: item.tat }) }) : null);
  };

  function explanation(item, right, level) {
    const box = el('div', { class: 'explain ' + (right ? 'ok' : 'no'), role: 'status' },
      el('p', { class: 'verdict' }, el('span', { class: 'mark', 'aria-hidden': 'true', text: right ? '✓' : '✕' }),
        right ? t('right') : t('notQuite', { n: item.a + 1 })));
    const ans = item.ch[item.a];
    if (!right) J.append(box, el('p', {}, t('answerIs'), ' ', el('span', { class: 'jp', lang: 'ja' }, Array.isArray(ans) ? J.text(ans, {}) : ans)));
    if (item.full) J.append(box, el('p', { class: 'jp full', lang: 'ja' }, J.text(item.full, { tap: level, ruby: true })));
    const mean = J.meaningsNode(item);
    if (mean) J.append(box, mean);
    if (item.ex) J.append(box, el('p', { class: 'ex', lang: 'en', text: item.ex }));
    if (J.lang === 'ja' && item.ex) J.append(box, el('p', { class: 'fine', text: t('explainInEnglish') }));
    const src = J.sourceLine(item);
    if (src) J.append(box, src);
    return box;
  }
  J.explainNode = explanation;

  // One practice question (one-line types or one question of a passage): answer, then explanation.
  // opts: { level, qtype, onAnswered(right), stem: node|null }
  J.practiceQuestion = (item, opts) => {
    const wrap = el('div', { class: 'q' });
    let stem = opts.stem === undefined ? J.stemNode(item, { practice: true, level: opts.level, answered: false }) : opts.stem;
    if (stem) J.append(wrap, stem);
    // A particle drill shows its English sentence first: it says which particle is meant (も = too).
    if (item.type === 'particle' && item.en) J.append(wrap, el('p', { class: 'fine en-hint', lang: 'en', text: item.en }));
    let done = false;
    const choices = J.choicesNode(item, { onPick: (i) => {
      if (done) return;
      done = true;
      const right = i === item.a;
      choices.mark(i, item.a);
      J.store.answer(opts.level, opts.qtype, right);
      J.store.markItem(item.id, right);
      if (stem && opts.stem === undefined) {          // the target can be looked up now
        const fresh = J.stemNode(item, { practice: true, level: opts.level, answered: true });
        stem.replaceWith(fresh);
        stem = fresh;
      }
      const ex = explanation(item, right, opts.level);
      J.append(wrap, ex);
      if (opts.onAnswered) opts.onAnswered(right, wrap);
    } });
    J.append(wrap, choices);
    return wrap;
  };

  // A passage (文章の文法 or 読解): its text, then each question.
  J.passageNode = (block, opts) => {
    const blanks = {};
    const body = el('div', { class: 'passage jp', lang: 'ja' });
    const draw = () => J.replace(body, ...[
      block.title ? el('h3', { class: 'ptitle' }, block.title) : null,
      ...block.text.map((line) => (line.length ? el('p', {}, J.text(line, { tap: opts.practice ? opts.level : null, ruby: !!opts.practice, blanks })) : el('p', { class: 'gap' })))].filter(Boolean));
    draw();
    body.fillBlank = (n, text) => { blanks[n] = text; draw(); };
    return body;
  };
})();
