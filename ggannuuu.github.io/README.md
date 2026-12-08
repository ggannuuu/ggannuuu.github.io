# Geonwoo Kim: personal website

Plain HTML and CSS. There is nothing to install or build: what is in this folder is the site.

- `index.html`: homepage, including the project list
- `portfolio/<project>/index.html`: one page per project (same addresses as the old site, so links in the CV keep working)
- `projects/index.html`: sends old links to the project list on the homepage
- `assets/pdf/geonwoo-kim-cv.pdf`: CV. To update it, replace this file and keep the name.
- `assets/style.css`: colors, type and layout

To add a project, copy a folder in `portfolio/`, edit its `index.html`, put images in `assets/img/`, and copy one `<div class="item">` block in the homepage.

## Publishing

This repository is served by GitHub Pages: Settings > Pages, Source "Deploy from a branch", branch `main`, folder `/ (root)`.

The typeface is Source Sans 3, under the SIL Open Font License (`assets/font/LICENSE.txt`).
