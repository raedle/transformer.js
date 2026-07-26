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
 * Deliberately not an exact comparison: these are floats produced by trig, and
 * asserting exact values would make the suite brittle.
 */
export function expectMatrixClose(expect, actual, expected, precision = 4) {
    const a = actual.toFloat64Array();
    const b = expected.toFloat64Array();
    const tolerance = Math.pow(10, -precision);

    for (let i = 0; i < a.length; i++) {
        expect(
            Math.abs(a[i] - b[i]),
            `component ${i}: got ${a[i]}, expected ${b[i]}`
        ).toBeLessThan(tolerance);
    }
}
