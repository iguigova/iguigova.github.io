# iguigova.github.io

My site, at [iguigova.github.io](https://iguigova.github.io): the projects
I've built and keep up, each with a page or a repo you can try, and the
look every one of those pages shares.

- `index.html` is the home page and the one list of the showcases, the
  code without a page of its own, and the links. The profile README and
  the profile facts link to it and list nothing themselves, so a project
  joins by one edit here.
- `pictures/` holds one still picture per showcase, `<repo>.webp`, a close-up
  of the picture its own page opens with, in the light theme, on a
  transparent ground (boca's from its side panel, lollipop's its logo). A change that makes a project look different
  retakes its picture.
- `brand.css` is the base style of every page and document: the colour
  tokens, both themes, the base layout, and the parts a page is laid out
  with, which `style.html` shows. A project loads it by a
  relative path to the site root, and its own rules override what they
  need. A project colour that differs by theme is
  `light-dark(light, dark)`, so it follows the theme `brand.css` sets.
- `brand.js` is the theme switch beside it, loaded by every page in
  `<head>` by the same relative path. It puts a Light or Dark button on the
  page, and a choice that differs from the system's theme holds on every
  page and tab of the site. A printed document needs none.
- `analytics.js` is the visit counter, loaded by every page in `<head>`
  after `brand.js`. It sends each page view to Google Analytics, which sets
  cookies, only on `iguigova.github.io`, so a page served locally counts
  nothing. Boca's extension carries no copy of it.
- [`dks/`](https://iguigova.github.io/dks/) holds the picture pages: one
  folder a page, each explaining one thing around a photograph, with a
  button that prints it or saves it as a PDF. They take `brand.css` as every
  page does; `dks/picture.css` adds the labelled picture and the print
  layout, and `dks/picture.js` draws the lines from the labels.
  `dks/index.html` lists them, and the `dk` skill in `~/.claude` makes them.
- `dotclaude-card.png` is what a shared link to dotclaude's page or its map
  shows. It is here because dotclaude's export refuses binary files.
- [`style.html`](https://iguigova.github.io/style.html) is the one statement
  of the style: a live page with its parts labelled, how a page explains
  after Dorling Kindersley's books, then the type, the colours with their
  contrast in both themes, the parts, and the pages in use. Sizes and
  colours are read from `brand.css` as it opens. The `dk` skill reads its
  method there. The home page's footer links to it.

## Maintaining

`~/src/oceanhue` mirrors the site, one repo per path, and its `brand.css`,
`brand.js` and `analytics.js` are symlinks to the files here, so the same
relative path works on the live site and offline. A change to the style is
one commit here, checked first by `~/.claude/scripts/brand_check.py --diff
HEAD`, which shows what it does to every page and document.
