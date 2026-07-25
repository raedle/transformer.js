# transformer.js
A JavaScript library for 3d transformations

## Motivation
While working on a zoomable drawing canvas for mobile and desktop use, I figured out that it was incredibly difficult to find a web library that—out-of-the-box—supports panning, scaling, and rotation of HTML and SVG elements. The few libraries that I found did not really fulfill all requirements, which are basic 2d transformations of visual elements in arbitrary nested hierarchies. Therefore, I found myself spending time on implementing transformer.js to exactly meet my requirements. Maybe this will be useful for someone else, which is why I want to share it with the public as open source project.

# Documentation

The documentation will be updated gradually. In the meantime try out the examples at https://raedle.github.io/transformer.js

> **Note:** that published site is built from a 2018 commit and still describes the
> Hammer.js-based API. Run `npm start` for examples matching this source.

## Usage

The library has **no runtime dependencies**. Gestures come from Pointer Events, so
mouse, touch and pen all work without a gesture library.

```js
import { interactive } from 'transformer.js';

const transformer = await interactive(document.querySelector('.object'), {
    pan: true,
    pinch: true,
    rotate: true,
    // Return falsy to veto the CSS write for a frame — this is how you constrain.
    callback: (matrix) => Math.hypot(matrix.a, matrix.b) < 8,
    enabled: true            // boolean, or a predicate called with the transformer
});

transformer.destroy();       // fully reversible: listeners, expandos and styles
```

Via the UMD build, everything hangs off a single global. Note that `window.Transformer`
is the module **namespace**, so the class itself is `Transformer.Transformer`:

```html
<script src="transformer.umd.js"></script>
<script>
    Transformer.interactive(document.querySelector('.object'));
    const t = new Transformer.Transformer(element);   // the class
</script>
```

`hammerize` remains as a deprecated alias of `interactive`.

# Development

This is a [Node.js](https://nodejs.org/) project. The toolchain requires Node.js
`^20.19.0 || >=22.12.0` (Vite 8 and ESLint 10). The library itself has no runtime
dependencies and runs in any browser with `DOMMatrix` and Pointer Events.

* Clone project `git clone https://github.com/raedle/transformer.js.git`
* Go to project root `cd transformer.js`
* Run `npm install` to install all project dependencies. All dependencies are listed in the [package.json](package.json) file.
* Run `npm start` to run the examples. Vite opens a browser at http://localhost:5173 automatically; if not, open that address manually.

`npm run build` produces both the examples site and the distributable library in
`dist/`: `transformer.mjs` (ESM) and `transformer.umd.js` (UMD, which keeps the
`Transformer` browser global).

## Tests

Run `npm test`. The suite runs in a real browser (Chromium, via Vitest browser mode)
rather than jsdom, because this library depends on `DOMMatrix`, `getComputedStyle`
and layout — none of which jsdom provides. The first run needs the browser binary:

```
npx playwright install chromium
```

`npm run lint` runs ESLint over `src/` and `examples/`.

# Geometry types

The library uses the platform's built-in [`DOMMatrix`](https://developer.mozilla.org/en-US/docs/Web/API/DOMMatrix)
and [`DOMPoint`](https://developer.mozilla.org/en-US/docs/Web/API/DOMPoint). It
previously shipped its own `Matrix` and `Point` classes; those are gone, and methods
that took or returned a `Point` now take or return a `DOMPoint`.

Matrices are decomposed as `T * R * S * K` (translate, rotate, scale, shear), so
non-uniform scale, skew and reflections all survive a round-trip through the DOM.

# Download
The library can be found under [release](https://github.com/raedle/transformer.js/releases) in this GitHub project.
