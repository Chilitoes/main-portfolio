# Study data licence

The files in this folder are built by jlpt-api/data_build from open data and the team's own
questions. They are shared under **CC BY-SA 4.0** (https://creativecommons.org/licenses/by-sa/4.0/),
the licence of the lists and dictionary they build on, and are kept apart from the app's code.

- Word meanings and readings: JMdict, kanji details: KANJIDIC2. Property of the Electronic Dictionary
  Research and Development Group, used under its licence (https://www.edrdg.org/edrdg/licence.html).
- Stroke order (`strokes/`): KanjiVG by Ulrich Apel and contributors, CC BY-SA 3.0.
- Example sentences in `*/words.json`: the Tatoeba Project, CC BY 2.0 FR; each sentence names its
  Japanese and English authors.
- Level lists of words, kanji and grammar points: OpenJLPT (CC BY-SA 4.0), from Jonathan Waller's lists.
- Questions, passages, listening scripts, grammar notes and explanations without a `src` field:
  original to this app (beta, AI-assisted drafts under review). Unofficial: not made or endorsed by
  the JLPT organisers.
- Items with `"src": "jls"`: JLPTSuccess by gauravhq (https://github.com/gauravhq/JLPTSuccess),
  question text only; its N5 content is under CC BY-SA 4.0 and its N4 content under CC BY 4.0 (its
  MIT licence covers only its code). Adapted: cleaned, choices reordered, and a question added before
  some listening scripts.
  Its "native reviewed" label means an AI reviewer, so these items count as unreviewed (beta).
- `*/aicoach.json` (`"src": "aic"`): Japanese AI Coach bank by Aymeric-Dcn
  (https://github.com/Aymeric-Dcn/Japanese-AI-Coach-bank), CC BY-SA 4.0, kept in its own file;
  adapted: cleaned and choices reordered. Its
  sentences come from Tatoeba (CC BY 2.0 FR); `tat` is the sentence number, whose page names the authors.
- Grammar examples with `"src": "hnb"`: Hanabira (https://hanabira.org) by tristcoil, CC BY 4.0;
  adapted: cleaned, at most two kept per grammar point.

## English course (Eiken): `e5/`, `e4/`, `e3/`

Built by `data_build/eiken_build.py` (jlpt-api repo) from pinned downloads (`sources_eiken.json`, with
SHA-256 checksums) and the team's own questions (`content/eiken/`). Shared under CC BY-SA 4.0 like the
rest of this folder.

- Word grades: an estimate, not an official Eiken list (there is none). Built from the **CEFR-J
  Wordlist Version 1.6**, Tono Laboratory, Tokyo University of Foreign Studies
  (https://www.cefr-j.org/download.html), downloaded 2026-12-20; the grade lists are a modified list
  derived from it, used under its terms with this citation. Also from NGSL frequency, Tatoeba
  frequency and the team's school-word list.
- Word frequency and forms: **New General Service List 1.2** by Charles Browne, Brent Culligan and
  Joseph Phillips (https://www.newgeneralservicelist.com/), CC BY-SA 4.0.
- Japanese meanings: **JMdict** (EDRDG licence, see above), looked up from English to Japanese; the
  team's own short glosses (`"src": "own"`); and, where neither fits, **EJDict-hand** by kujirahand
  (https://github.com/kujirahand/EJDict), declared CC0 / public domain, origin undocumented, marked
  `"src": "ej"`.
- Pronunciation (`ipa`): converted from the **CMU Pronouncing Dictionary**
  (https://github.com/cmusphinx/cmudict). Copyright (C) 1993-2015 Carnegie Mellon University. All
  rights reserved. Redistributed under its BSD-style licence; its full notice, conditions and
  disclaimer are in `LICENSE-cmudict.txt` in this folder.
- Example sentences and the generated word-order items (`tat`, `tatJa`): the Tatoeba Project, CC BY
  2.0 FR; each names its English and Japanese authors.
- Grammar, conversation, reading, listening and writing questions, 和製英語 notes and Japanese
  explanations (`jx`, `ja`): original to this app (beta, AI-assisted drafts under review), written in
  the style of Eiken questions without copying any. Unofficial: not made or endorsed by the Eiken
  Foundation of Japan.
