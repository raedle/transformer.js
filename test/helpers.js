/**
 * Shared DOM scaffolding for the tests.
 *
 * Transformer requires its element to have a parentElement (it reads layout in the
 * constructor), so every element here is attached to document.body.
 */

const created = [];

/**
 * Creates a div with the given CSS transform, attached to `parent` (default body).
 */
export function el(transform, parent = document.body) {
    const node = document.createElement('div');
    if (transform) {
        node.style.transform = transform;
    }
    parent.appendChild(node);
    if (parent === document.body) {
        created.push(node);
    }
    return node;
}

/**
 * Removes everything created via el() since the last cleanup.
 */
export function cleanup() {
    while (created.length) {
        const node = created.pop();
        if (node.parentElement) {
            node.parentElement.removeChild(node);
        }
    }
}

/**
 * Comparing whole matrices elementwise, with tolerance.
 *
 * Deliberately NOT an exact comparison: the current Matrix.multiply quantizes every
 * element to 3 decimals, and the planned DOMMatrix migration removes that. Asserting
 * exact values here would encode the quantization and break on that migration.
 */
export function expectMatrixClose(expect, actual, expected, precision = 2) {
    const a = actual.matrix;
    const b = expected.matrix;
    expect(a.length).toBe(b.length);
    for (let i = 0; i < a.length; i++) {
        for (let j = 0; j < a[i].length; j++) {
            expect(
                Math.abs(a[i][j] - b[i][j]),
                `element [${i}][${j}]: got ${a[i][j]}, expected ${b[i][j]}`
            ).toBeLessThan(Math.pow(10, -precision));
        }
    }
}
