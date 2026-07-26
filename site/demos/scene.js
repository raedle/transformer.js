/**
 * Scene helpers shared by the demos.
 *
 * Every demo builds plain DOM and hands it to transformer.js. React owns the chrome;
 * it never owns the stage, because the library works by mutating elements directly and
 * a virtual DOM would only fight it.
 */

/** Golden-angle phyllotaxis: even density at any count, no overlap. */
export function spiral(index, spacing) {
    const angle = index * 2.399963;
    const radius = spacing * Math.sqrt(index);
    return { x: Math.cos(angle) * radius, y: Math.sin(angle) * radius };
}

export function el(tag, className, style) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (style) node.style.cssText = style;
    return node;
}

/** Puts the world's origin at the centre of its stage. */
export function centreWorld(transformer, stage) {
    transformer._translateTransform.set(stage.clientWidth / 2, stage.clientHeight / 2);
    transformer._rotateTransform.set(0);
    transformer._scaleTransform.set(1, 1);
    transformer._skewTransform.set(0);
    transformer.reapplyTransforms();
}

/**
 * Viewport culling, computed from world-space coordinates and the world's own matrix.
 *
 * This never reads layout, so it costs the same at fifty thousand elements as at
 * fifty. It is also the single thing that makes large scenes usable: the library's JS
 * is ~3 us per move regardless of count, but asking the browser to composite ten
 * thousand boxes is not.
 */
export function cull(items, worldTransformer, stage, radius = 110) {
    const m = worldTransformer && worldTransformer.elementMatrix;
    if (!m) return 0;

    const w = stage.clientWidth;
    const h = stage.clientHeight;
    const pad = radius * (Math.hypot(m.a, m.b) || 1) + 60;
    let rendered = 0;

    for (let i = 0; i < items.length; i++) {
        const item = items[i];
        const sx = m.a * item.x + m.c * item.y + m.e;
        const sy = m.b * item.x + m.d * item.y + m.f;
        const on = sx > -pad && sx < w + pad && sy > -pad && sy < h + pad;

        if (on) rendered++;
        if (on !== item.shown) {
            item.shown = on;
            item.node.style.display = on ? '' : 'none';
        }
    }

    return rendered;
}

/** Places the origin crosshair over a transformer's local (0,0). */
export function trackCrosshair(mark, transformer) {
    const m = transformer && transformer.elementMatrix;
    if (!m || !mark) return;
    mark.style.transform = `translate(${m.e}px, ${m.f}px)`;
}

/**
 * Runs a demo's async setup, swallowing the one rejection that is expected.
 *
 * React StrictMode mounts an effect, cleans it up, and mounts again. bind() defers
 * construction to a batched flush, so the first mount's elements are already detached
 * by the time it runs and the Transformer constructor rejects with "Element has no
 * parent element". That is correct behaviour from the library and noise from the demo,
 * so it is swallowed only when this run has already been disposed.
 */
export function boot(run, isDisposed) {
    Promise.resolve()
        .then(run)
        .catch((error) => {
            if (isDisposed()) return;
            throw error;
        });
}
