# Number theory with AI agents

[Read the essay](https://alexdv124.github.io/) · [Explore the table](https://alexdv124.github.io/#explorer) · [Browse nine Lean projects](https://alexdv124.github.io/#proofs)

This is a static GitHub Pages site. Serve the repository root with `python3 -m http.server 8000 --bind 127.0.0.1` and visit [localhost](http://127.0.0.1:8000). There is no build step.

- `surface.js` counts the ordered representations of each product in a square multiplication table. It smooths the cell counts with a Gaussian kernel and rescales the height per table for the introductory illustration.
- `table.js` uses exact counts and lets you change the table size, select a product or highlight all values of odd multiplicity. Use Tab to enter the grid, arrow keys to move, and Enter or Space to select.
- `index.html` includes the article, a diagram redrawn from the author's notebook, a Lean excerpt and the proof index. The linked research repositories contain the complete Lean files and verification instructions.
- Newsreader, IBM Plex Mono and Kalam are served locally. The corresponding SIL Open Font Licenses are included in `fonts/`.
