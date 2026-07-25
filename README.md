# transformer.js
A JavaScript library for interactive 2D transformations.

## Motivation
While working on a zoomable drawing canvas for mobile and desktop use, I figured out that it was incredibly difficult to find a web library that—out-of-the-box—supports panning, scaling, and rotation of HTML and SVG elements. The few libraries that I found did not really fulfill all requirements, which are basic 2d transformations of visual elements in arbitrary nested hierarchies. Therefore, I found myself spending time on implementing transformer.js to exactly meet my requirements. Maybe this will be useful for someone else, which is why I want to share it with the public as open source project.

# Documentation

The browser bundle exposes `Transformer.bind(element)` for programmatic transforms and
`Transformer.hammerize(element)` for pan, rotate, pinch, and wheel interaction. Hammer.js is
optional for the core library; load it globally or pass it as `options.Hammer` when calling
`hammerize`.

The transformer preserves arbitrary 2D affine matrices, including skew and reflection. CSS
`matrix3d()` values can be parsed by `Matrix`, but interactive element binding intentionally
rejects 3D transforms rather than flattening them.

Examples are available at https://raedle.github.io/transformer.js.

# Development

This is a [Node.js](https://nodejs.org/) project and requires Node.js version >= 20.

* Clone project `git clone https://github.com/raedle/transformer.js.git`
* Go to project root `cd transformer.js`
* Run `npm install` to install all project dependencies. All dependencies are listed in the [package.json](package.json) file.
* Run `npm start` to run examples. The command should also open a browser at http://localhost:8080. If not, then open browser and point it to http://localhost:8080

# Download
The library can be found under [release](https://github.com/raedle/transformer.js/releases) in this GitHub project.
