# Black Holes: educational website and diploma thesis

An educational website about black holes, written in Greek with an English version, that is also the subject of a diploma thesis.

> **Exploring Black Holes Through an Educational Website**
> *Μια εκπαιδευτική ιστοσελίδα για την εξερεύνηση των μελανών οπών*
>
> Supervisors: Στεφανέας Πέτρος, Ζαμαρίας Βασίλειος

- **Live site:** https://paristat.github.io/thesis/
- **Thesis PDF (Greek):** [ΔΙΠΛΩΜΑΤΙΚΗ ΤΑΤΑΡΙΔΗΣ ΠΑΡΙΣ-ΡΑΦΑΗΛ.pdf](%CE%94%CE%99%CE%A0%CE%9B%CE%A9%CE%9C%CE%91%CE%A4%CE%99%CE%9A%CE%97%20%CE%A4%CE%91%CE%A4%CE%91%CE%A1%CE%99%CE%94%CE%97%CE%A3%20%CE%A0%CE%91%CE%A1%CE%99%CE%A3-%CE%A1%CE%91%CE%A6%CE%91%CE%97%CE%9B.pdf)
- **Graded version:** the git tag [`v1.0-thesis`](https://github.com/ParisTat/thesis/tree/v1.0-thesis). The site has changed since then (new design, English version, new quiz).

## What it is

The site explains black holes (what they are, how they form, their types and structure, and related phenomena). The thesis (School of Applied Mathematical and Physical Sciences, ΣΕΜΦΕ, National Technical University of Athens, 2025) documents the theory and the design and implementation of this code (chapters 4-6).

## Features

- Home page with a looping hero video and sliders linking to each section.
- Theory page: sections on what black holes are, formation, types, structure, the science behind them and their effects, plus an image gallery with a lightbox.
- Quiz: 10 questions per round, drawn at random from a pool of 50, with a running score.
- Thesis page: the thesis PDF embedded on wide desktop screens, with a download card elsewhere.
- About page: purpose, technologies, structure, tools and sources, and planned improvements.
- Contact page with a validated form sent through Web3Forms, falling back to a LinkedIn link on failure.
- Greek / English switch (`EL | EN`), stored in `localStorage` or set with `?lang=en` / `?lang=el`.
- Responsive layout with a burger menu on small screens, and a back-to-top button.

## Tech stack and structure

Plain HTML, CSS and JavaScript. No framework, no build step, no `package.json`.

```
index.html   home page
pages/       About, Contact, Quiz, Theory, Thesis (one HTML file each)
helpers/     one small script per behaviour (menu, hero video, sliders, lightbox, quiz,
             contact form, back-to-top, PDF embed, i18n and the English dictionary)
images/      WebP images, hero video, icons
style.css    the single stylesheet
```

## Run locally

Serve the repo root with any static server, bound to localhost:

```
npx serve -l tcp://127.0.0.1:3000
# or
python -m http.server --bind 127.0.0.1
```

Then open the address it prints (for Python: http://127.0.0.1:8000). There are no automated tests; check each page in a browser.

## Deployment

Pushing to `main` deploys to GitHub Pages automatically, so `main` is production.

## Author

Paris-Rafail Tataridis

## License

The source code (HTML, CSS, JavaScript) is released under the [MIT License](LICENSE).

Not covered by the MIT License:

- **The thesis PDF**: all rights reserved by the author; it may also be subject to the terms of the National Technical University of Athens.
- **Third-party images and media** (for example from NASA or ESO): they keep their original licenses and credits.
