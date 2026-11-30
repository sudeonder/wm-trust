# WM-TRUST project page

A single static page: `index.html` plus `assets/`. No build step, no JavaScript framework, and no third-party requests. Fonts, KaTeX styles and figures are all served from `assets/`, and the formulas are pre-rendered into the HTML.

To preview locally: `python3 -m http.server` in this folder, then open http://localhost:8000.

## Before you share the link

Search `index.html` for `EDIT:`. There are four places:

- **Social preview.** Set `og:image` to the full URL, e.g. `https://<user>.github.io/wm-trust/assets/social-preview.jpg`. Link previews on Slack and X need an absolute URL.
- **Authors.** Add the author list with links, and the affiliations.
- **Buttons.** Point Paper, Supplementary and Code at their real targets. Remove any button you are not ready to link.
- **BibTeX.** Fill in the authors and the arXiv identifier.

Also before sharing:

- **Dataset licences.** Check the licence of each dataset whose frames appear (SAR-RARP50, nuScenes, Waymo Open Dataset, BDD100K, EWMBench, AI2-THOR).
  - The frames of the domain examples are in `assets/frames/`; the three figures also contain frames.
  - The fairness panel of `assets/examples.webp` is a BDD100K street scene with pedestrians in view.
  - Waymo and nuScenes have their own terms for showing data publicly.

## Publish on GitHub Pages

1. Create a public repository (for example `wm-trust`) and upload the contents of this folder to its root, keeping `.nojekyll`.
2. In the repository, go to Settings → Pages → Build and deployment. Choose "Deploy from a branch", branch `main`, folder `/ (root)`.
3. The page goes live at `https://<user-or-org>.github.io/wm-trust/` within a minute or two.

A repository under a lab or organisation account gives an address that outlives any one author's account.

## Editing

- **Colours.** All colours are CSS variables at the top of the `<style>` block. `--pink` is the pink of "WM-TRUST" in the paper's title, and `--pink-wash` and `--pink-line` are the paper's takeaway boxes.
- **Text.** Edit `index.html` directly. The numbers on the page come from Table 3 and Sections 5.1 to 5.3 of the paper; if a number changes in the paper, change it here too. The three "Takeaway" boxes quote the paper word for word.
- **Figures.** Each figure is a WebP exported from the paper's PDF figures at about 2000 px wide.
  - To replace one, export a new PNG and convert it: `cwebp -q 85 in.png -o assets/name.webp`.
  - Then update the image's `width` and `height` attributes in `index.html`.
- **Formulas.** These are pre-rendered KaTeX HTML; the TeX source is kept inside each formula's `<annotation>` tag. To change one, replace the rendered block with `$$...$$` (display) or `\(...\)` (inline) and run `node tools/prerender.js index.html` with `katex` installed (`npm install katex`).
