# Editable Portfolio Website

This project stores editable site data in a single source-of-truth: `data.js`.

What to edit in `data.js`:

- `personal`: name, headline, introduction, email and profile links.
- `disciplines`: the DevOps, software engineering and cyber security areas. `drawing` picks the pen drawing: `loop`, `code` or `lock`.
- `projects`: project summaries, your role, the stack and the steps in each flow diagram. `moreProjects` holds the smaller apps.
- `statement`: the two lines either side of the second portrait, and the note beside them.
- `timeline`: experience and education.
- `creative` and `portfolioCategories`: the design, video and photography links. `projects-editor.html` edits `portfolioCategories` in the browser.
- `site` and `assets.logo`: page title, brand text and logo.

The hero text and the large name are also written in `index.html`, so search engines and link previews can read it. Change it in both places.

Add a new work:

1. Open `projects-editor.html` (on the live site or locally) and press **Add new work**.
2. Fill in the title, image, description, tags and link.
3. Press **Download files to publish** and follow the steps on the page.

New works are stored in `PORTFOLIO_DATA.works` and appear in a scrolling row under "I also design". `PORTFOLIO_DATA.worksMore` sets the link to the full collection.

When you change these values, they are applied automatically on page load by `app.js`.

Add a new work:

1. Open `projects-editor.html` (on the live site or locally) and press **Add new work**.
2. Fill in the title, image, description, tags and link.
3. Press **Download files to publish** and follow the steps on the page.

New works are stored in `PORTFOLIO_DATA.works` and appear under the four categories. The "New works" area stays hidden while that list is empty. The "See more" button under them opens `PORTFOLIO_DATA.worksMore.link`, which the editor can change too.

Dev workflow:

1. Serve locally (Python):
```bash
cd "./"
python3 -m http.server 8001
# then open http://localhost:8001
```

2. Or use a live-reload server (optional):
```bash
npx live-server --port=8001
```

3. Edit `data.js` and refresh the browser to see changes.

If you want, I can further centralize other strings or generate a simple admin UI to edit `data.js` through a browser interface.
