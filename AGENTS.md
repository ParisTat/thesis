# Thesis: rules for every agent and collaborator

If this repo sits in Paris's `repos/` workspace, `../AGENTS.md` also applies (prompt defense baseline, team workflow,
conventions). This file adds repo specifics and wins if the two conflict.

## Purpose

An educational website about black holes, in Greek. It is also the subject of Paris Tataridis's diploma thesis (ΣΕΜΦΕ,
National Technical University of Athens, 2025). The thesis PDF in this repo documents this code (chapters 4-6), so the
site and the text must stay consistent. Live at `https://paristat.github.io/thesis/` (public repo).

## Stack

Plain HTML, CSS and JavaScript. No build step, no framework, no `package.json` or `node_modules/`.
Images are WebP (backgrounds up to 1920 px wide, gallery thumbnails 480 px); the hero background is a muted looping
video (`black-hole-ani.mp4`/`.webm`, still poster `black-hole-ani-poster.webp`) played by `helpers/hero_video.js`.

## Structure

```
index.html         # home page (hero, sliders)
pages/             # About, Contact, Quiz, Theory, Thesis (one HTML file each)
helpers/           # one small script per behaviour: burger menu, hero video, sliders, lightbox, quiz, contact form, back-to-top,
                   # thesis_pdf.js (embeds the PDF only where inline PDF works, else a fallback card),
                   # i18n.js (EL/EN switch) + i18n-en.js (English dictionary)
images/            # WebP images, hero video, icons; gallery thumbnails are `galleryN-thumb.webp`, full size `galleryN.webp`
style.css          # the single stylesheet; design tokens in :root (colours, gutter, container, radii, --panel-h for the equal-height home panels, --c-panel), shared .page-title and .btn / .btn--primary / .btn--secondary
ΔΙΠΛΩΜΑΤΙΚΗ ….pdf  # the thesis text
```

## Translations (EL | EN)

Greek is the default and the source of truth: the Greek text stays in the HTML. English lives in `helpers/i18n-en.js`
(`window.I18N_EN`, a plain object, so there is no flash and it works from `file://`). `helpers/i18n.js` swaps the text.

- Add a key: mark the element and add the English text to the dictionary. Keys are `<page or area>.<element>[.<part>]`
  (`home.about.title`, `contact.err.empty`, `theory.alt.lens`).
  - `data-i18n="key"` sets `textContent`.
  - `data-i18n-html="key"` sets `innerHTML`; only for our own fixed strings that contain markup (`<br>`, `<strong>`).
  - `data-i18n-attr="aria-label:key;alt:key;title:key;placeholder:key;content:key"` sets attributes.
- `<title>` and the meta description of every page are translated the same way (`meta.<page>.title` / `.desc`).
- Scripts: `i18n.t('key', 'ελληνικό κείμενο', {n: 5})` (the Greek fallback is returned in Greek mode; `{n}` placeholders),
  `i18n.lang()` returns `'el'` or `'en'`. Read the language when you render, and re-render on
  `document.addEventListener('languagechange', ...)` (fired only when the user switches).
- The choice is stored in `localStorage` (`lang`); `?lang=en` / `?lang=el` in the URL wins and is stored.
- The `EL | EN` buttons are one `<li class="lang-li">` at the end of `.nav-links` on every page (same markup, so it is also in
  the mobile menu). Load order in `<head>`: `i18n-en.js`, then `i18n.js`, both `defer`, before the other scripts.
- Nav labels are Greek in the HTML (Αρχική, Σχετικά, Θεωρία, Κουίζ, Διπλωματική, Επικοινωνία) and English from the dictionary (`nav.*`: Home, About, Theory, Quiz, Thesis, Contact). The thesis text may still use the English page names; check it when renaming.
- Quiz: each question in `helpers/quiz.js` has an `en` object (`question`, `optionA` to `optionD`) next to the Greek fields; `correctOption` is shared, so
  the answer cannot differ between languages. `renderQuestionText()` re-renders the shown question on `languagechange`.
- A missing English key silently falls back to Greek, so check a page in EN mode for leftover Greek after adding text.

## Rules

- **The graded version is the tag `v1.0-thesis`.** Never delete, move or force-push it; it must stay reachable.
  Tag the current state again before any large change.
- **Content is in Greek.** Keep new text, labels and HTML comments in Greek, matching the existing pages.
- **Correctness of the physics matters most.** Don't change a number, formula, definition or quiz answer without
  checking it against a reliable source and the thesis text. When unsure, ask instead of guessing.
- Because the PDF describes this code, keep file names, page names and behaviour that chapters 4-6 refer to. If one must
  change, say so in the PR so the thesis text can be updated.
- Keep it simple: one script per behaviour in `helpers/`, scripts loaded with `defer`, shared styling in `style.css`.
- Don't add secrets or API keys. Everything here is public. Never read or print `.env*` files.

## How to check a change

- There are no automated tests. Open `index.html` and each page in `pages/` in a browser (use a local static server such
  as `npx serve` or `python -m http.server`), at phone and desktop width, and check the browser console for errors.
- After editing a script: `node --check helpers/<file>.js` for syntax, then try the behaviour in the page (the quiz and
  the sliders especially).
- Check that images and links still load; page and image paths are relative and case-sensitive on GitHub Pages.

## Deploy

Pushing to `main` deploys to GitHub Pages automatically, so `main` is production.

## Git workflow

- Conventional commits: `feat:`, `fix:`, `docs:`, `refactor:`, `chore:`. No AI attribution trailers.
- Never commit to `main` directly; one change per branch, and a human merges.
- Questions to people in Greek; code, docs, commits and PRs in English.
