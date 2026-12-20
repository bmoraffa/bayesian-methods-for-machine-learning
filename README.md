# Bayesian Models for Machine Learning — course website

A static website (HTML, CSS, a little JavaScript) with full course notes.
No build step, no frameworks: GitHub Pages serves the files as they are.
Math is rendered with KaTeX and all fonts are included, so the site works offline too.

## Put it online with GitHub Pages
1. Create a new repository on GitHub (for example `bayesian-ml`).
2. Upload everything in this folder to the repository root (keep the folder structure,
   including the empty `.nojekyll` file).
3. In the repository go to **Settings → Pages**, set **Source** to *Deploy from a branch*,
   choose the `main` branch and the `/ (root)` folder, and save.
4. After a minute the site is live at `https://<your-username>.github.io/<repository-name>/`.

To use the address `https://<name>.github.io/` with no repository name, name the repository
`<name>.github.io` (an organization account works the same way).

## Preview on your own computer
Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit
http://localhost:8000.

## Where things are
| Path | What it is |
|---|---|
| `index.html` | Home page |
| `syllabus.html` | Syllabus (topics, outcomes, prerequisites, texts) |
| `notes/index.html` | List of all chapters |
| `notes/<chapter>.html` | One chapter of the notes |
| `assets/css/site.css` | All styling, including light and dark themes |
| `assets/js/site.js` | Sidebar, contents, previous/next links, math setup |

## Editing
- **Text of a chapter:** edit `notes/<chapter>.html`. Math goes between `\( ... \)` (inline) or
  `\[ ... \]` (display). Inside math in HTML, write `&lt;` for `<` and `&amp;` for `&`.
- **Add, rename or reorder a chapter:** copy `_authoring/chapter_template.html` into `notes/`,
  then add the chapter to the `NAV` list at the top of `assets/js/site.js`. The sidebar and the
  previous/next links on every page update automatically. Also add it to `notes/index.html` and
  the home page if you want it listed there.
- **Colors and fonts:** the variables at the top of `assets/css/site.css`.
- **Check a page for math errors** (needs Python with Playwright):
  `python3 _authoring/check_math.py notes/<chapter>.html`

In this upload-ready copy, fonts and figures are built into the pages so the whole site is only 21 files.
The full editing kit (separate figure files, the scripts that draw them, the chapter template and the page
checker) is in the larger bayesian-ml-site.zip.
