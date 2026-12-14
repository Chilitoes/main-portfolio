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
