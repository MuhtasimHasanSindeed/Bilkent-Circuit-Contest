# Bilkent Circuit Contest, Round 1

A free self-study course for Round 1 (Pre-Selection) of the Bilkent Circuit Contest: seven sessions, worked problems at four levels, textbook practice, six games, a circuit bench, flash cards, a formula sheet and a mock exam.

It is a plain static site. There is nothing to install or build. Open `index.html` to use it on your computer.

## Put it online with GitHub Pages

1. Create a new public repository on GitHub, for example `bilkent-circuit-contest`.
2. Upload everything in this folder, keeping the folder structure. (On the repository page: **Add file**, **Upload files**, drag the contents of the folder in, **Commit changes**.) Or from a terminal in this folder:
   ```
   git init -b main
   git add .
   git commit -m "Round 1 course"
   git remote add origin https://github.com/YOUR-NAME/bilkent-circuit-contest.git
   git push -u origin main
   ```
3. In the repository open **Settings**, then **Pages**. Under **Source** choose **Deploy from a branch**, pick `main` and `/ (root)`, and save.
4. After a minute or two the site is at `https://YOUR-NAME.github.io/bilkent-circuit-contest/`.

Keep the empty `.nojekyll` file. If your upload window hides it, the site still works.

## Change or add content

- Lessons: `lessons/s1.js` to `s7.js`. Textbook practice: `lessons/sN.book.js`. Mock exam: `mocks/r1.js`. `AUTHORING.md` explains the format and the one-line-per-part circuit language.
- `js/sim.js` solves circuits, `js/schem.js` draws them, `js/ui.js` renders content, `js/app.js` runs the pages, `js/games.js` and `js/bench.js` do what their names say.
- Video sources (Manim) are in `videos/src/`, and sources of the interactive figures are in `figures/src/`.

## Check your changes

With Node.js installed:

```
node tests/check.mjs        # every answer against the solver, every formula, every diagram
node tests/games.test.mjs   # every game level can be finished
node tests/sim.test.mjs     # the solver against hand calculations
```

Run `check.mjs` without arguments after you add or remove a problem. It also updates the list the progress bands use.

## Sources

Topics follow the contest's Round 1 syllabus. Conventions follow the EEE 202 notes used at Bilkent. Textbook practice is adapted, reworded and given new numbers, from C. K. Alexander and M. N. O. Sadiku, *Fundamentals of Electric Circuits* (McGraw-Hill). KaTeX is under the MIT licence. Atkinson Hyperlegible Next and Barlow are under the SIL Open Font License.
