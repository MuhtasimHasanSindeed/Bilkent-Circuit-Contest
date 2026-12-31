# Bilkent Circuit Contest, Rounds 1 and 2

A free self-study course for Rounds 1 and 2 (Pre-Selection and Selection) of the Bilkent Circuit Contest: thirteen sessions, worked problems at four levels, textbook practice, twelve games, a circuit bench, flash cards, two formula sheets and two mock exams. Everything is in English and Turkish, including the videos.

It is a plain static site. There is nothing to install or build. Open `index.html` to use it on your computer.

The **Türkçe / English** button at the top changes the language. The browser remembers the choice, and progress is shared by both. To link straight to the Turkish version, add `?lang=tr` to the address: `…/index.html?lang=tr`.

## Put it online with GitHub Pages

1. Create a new public repository on GitHub, for example `bilkent-circuit-contest`.
2. Upload everything in this folder, keeping the folder structure. (On the repository page: **Add file**, **Upload files**, drag the contents of the folder in, **Commit changes**.) Or from a terminal in this folder:
   ```
   git init -b main
   git add .
   git commit -m "Circuit contest course"
   git remote add origin https://github.com/YOUR-NAME/bilkent-circuit-contest.git
   git push -u origin main
   ```
3. In the repository open **Settings**, then **Pages**. Under **Source** choose **Deploy from a branch**, pick `main` and `/ (root)`, and save.
4. After a minute or two the site is at `https://YOUR-NAME.github.io/bilkent-circuit-contest/`.

Keep the empty `.nojekyll` file. If your upload window hides it, the site still works.

## Change or add content

- Lessons: `lessons/s1.js` to `s7.js` (Round 1) and `t1.js` to `t6.js` (Round 2). Textbook practice: `lessons/<id>.book.js`. Mock exams: `mocks/r1.js` and `mocks/r2.js`. `AUTHORING.md` explains the format and the one-line-per-part circuit language.
- `js/sim.js` solves circuits, `js/schem.js` draws them, `js/ui.js` renders content, `js/app.js` runs the pages, `js/games.js`, `js/games2.js`, `js/mock.js` and `js/bench.js` do what their names say.
- Video sources (Manim) are in `videos/src/`, and sources of the interactive figures are in `figures/src/`.

## Turkish version

The English files are the only ones you edit. The Turkish copies in `lessons/tr/`, `mocks/tr/`, `js/tr/` and `videos/tr/videos.js` are generated from them and from the translation tables in `i18n/tr/`.

```
npm install acorn                 # once
node tools/i18n.mjs build         # writes the Turkish copies and lists English text that has no translation yet
node tools/i18n.mjs review lessons/s1.js   # English and Turkish side by side, for corrections
```

To correct a Turkish sentence, change it in `i18n/tr/<file>.json` and run `build`. Page headings and menus are in `index.html` (`data-tr`). The Turkish figures come from `figures/src/text.tr.mjs`.

## Check your changes

With Node.js installed:

```
node tests/check.mjs        # every answer against the solver, every formula, every diagram
node tests/check.mjs --lang tr   # the same for the Turkish copies
node tests/games.test.mjs   # every game level can be finished
node tests/sim.test.mjs     # the solver against hand calculations
```

Run `check.mjs` without arguments after you add or remove a problem. It also updates the list the progress bands use.

## Sources

Topics follow the contest's syllabus. Conventions follow the EEE 202 notes used at Bilkent. Textbook practice is adapted, reworded and given new numbers, from C. K. Alexander and M. N. O. Sadiku, *Fundamentals of Electric Circuits* (McGraw-Hill). KaTeX is under the MIT licence. Atkinson Hyperlegible Next and Barlow are under the SIL Open Font License.
