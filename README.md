# Handheld Fan 10 S — concept product page

A learning project: an Apple-style product page for the JisuLife Handheld Fan 10 S. Plain HTML, CSS and JavaScript.

**Live site:** https://tinapaaay.github.io/handheld-fan-10s/

To run it locally, open `index.html` in a browser.

Not affiliated with JisuLife. Product facts and photos come from the JisuLife Philippines store.

## Design system

All colors, type, spacing and shapes come from [`DESIGN.md`](DESIGN.md). The tokens live as CSS custom properties at the top of `styles.css`.

Lint the design file after any change:

```bash
npx -y @google/design.md@0.4.0 lint --format json DESIGN.md
```

## Files

- `index.html` — page markup
- `images/` — product photos, one per finish
- `styles.css` — tokens and styles
- `script.js` — speed meter, finish picker (swaps photos), highlights carousel
