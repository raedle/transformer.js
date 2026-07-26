import { describe, it, expect, afterEach } from 'vitest';
import Transformer from '../src/transformer';
import { bind } from '../src/extensions/bind';
import { el, cleanup } from './helpers';

afterEach(cleanup);

/** Lets the rAF-coalesced write in updateElement actually run. */
function nextFrame() {
    return new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
}

/**
 * Everything here asserts on what actually reaches the DOM.
 *
 * The rest of the suite verifies the model — transform objects and matrices — which
 * left the whole render pipeline unguarded: making setCssTransform a no-op, or
 * complete() a no-op, or inverting the callback veto, each left the suite fully green.
 */
describe('rendering to the DOM', () => {

    it('writes the composed matrix to style.transform', async () => {
        const node = el(null);
        const transformer = new Transformer(node);

        transformer._translateTransform.set(30, 45);
        await transformer.reapplyTransforms();
        await nextFrame();

        const written = new DOMMatrix(node.style.transform);
        expect(written.e).toBeCloseTo(30, 3);
        expect(written.f).toBeCloseTo(45, 3);
    });

    it('writes rotation and scale, not just translation', async () => {
        const node = el(null);
        const transformer = new Transformer(node);

        transformer._rotateTransform.set(30);
        transformer._scaleTransform.set(2, 2);
        await transformer.reapplyTransforms();
        await nextFrame();

        const written = new DOMMatrix(node.style.transform);
        expect(Math.hypot(written.a, written.b)).toBeCloseTo(2, 3);
        expect(Math.atan2(written.b, written.a) * 180 / Math.PI).toBeCloseTo(30, 2);
    });

    it('clears the transform to "none" at identity', async () => {
        const node = el('translate(20px, 20px)');
        const transformer = new Transformer(node);

        transformer._translateTransform.set(0, 0);
        await transformer.reapplyTransforms();
        await nextFrame();

        expect(node.style.transform).toBe('none');
    });

    it('sets the transform attribute on SVG elements', async () => {
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        svg.appendChild(g);
        document.body.appendChild(svg);

        try {
            const transformer = new Transformer(g);
            transformer._translateTransform.set(12, 34);
            await transformer.reapplyTransforms();
            await nextFrame();

            const attribute = g.getAttribute('transform');
            expect(attribute).toContain('matrix');

            const written = new DOMMatrix(attribute);
            expect(written.e).toBeCloseTo(12, 3);
            expect(written.f).toBeCloseTo(34, 3);
        } finally {
            document.body.removeChild(svg);
        }
    });

    // The documented contract is "return falsy to suppress the write". Inverting it in
    // the implementation used to leave the suite green.
    it('suppresses the write when the callback returns falsy', async () => {
        const node = el(null);
        const transformer = new Transformer(node, () => false);

        transformer._translateTransform.set(60, 60);
        await transformer.reapplyTransforms();
        await nextFrame();

        expect(node.style.transform).toBe('');
    });

    it('performs the write when the callback returns truthy', async () => {
        const node = el(null);
        const transformer = new Transformer(node, () => true);

        transformer._translateTransform.set(60, 60);
        await transformer.reapplyTransforms();
        await nextFrame();

        expect(new DOMMatrix(node.style.transform).e).toBeCloseTo(60, 3);
    });

    it('passes the element matrix to the callback', async () => {
        const node = el(null);
        const seen = [];
        const transformer = new Transformer(node, (matrix) => {
            seen.push(matrix);
            return true;
        });

        transformer._translateTransform.set(7, 9);
        await transformer.reapplyTransforms();
        await nextFrame();

        expect(seen.length).toBeGreaterThan(0);
        expect(seen[seen.length - 1].e).toBeCloseTo(7, 3);
    });

    // A throwing callback used to leave updateInProgress stuck true, so every later
    // update returned the same never-settling promise and the element froze for good.
    it('recovers after the callback throws', async () => {
        const node = el(null);
        let shouldThrow = true;

        const transformer = new Transformer(node, () => {
            if (shouldThrow) {
                shouldThrow = false;
                throw new Error('callback blew up');
            }
            return true;
        });

        // The throw escapes the rAF callback onto window, by design — a user
        // callback's bug should surface in the console, not vanish. Absorb exactly
        // that one error so the runner does not report it as unhandled.
        const absorb = (event) => {
            if (event.error && event.error.message === 'callback blew up') {
                event.preventDefault();
            }
        };
        window.addEventListener('error', absorb);

        transformer._translateTransform.set(10, 0);
        try {
            await transformer.reapplyTransforms();
        } finally {
            window.removeEventListener('error', absorb);
        }
        await nextFrame();

        // The instance must still be usable.
        expect(transformer.updateInProgress).toBe(false);

        transformer._translateTransform.set(80, 0);
        await transformer.reapplyTransforms();
        await nextFrame();

        expect(new DOMMatrix(node.style.transform).e).toBeCloseTo(80, 3);
    });

    it('merges the render layer into the committed transform on complete()', async () => {
        const node = el(null);
        const transformer = await bind(node);

        const { TransformGroup, TranslateTransform } = await import('../src/index');
        const renderTransform = new TransformGroup();
        const translate = node.translateTransform = new TranslateTransform(25, 15);
        renderTransform.add(translate);
        node.renderTransform = renderTransform;

        await transformer.reapplyTransforms();
        await nextFrame();

        expect(new DOMMatrix(node.style.transform).e).toBeCloseTo(25, 3);

        transformer.complete();

        // Committed picks it up, render layer is zeroed, and the element has not moved.
        expect(transformer._translateTransform.x).toBeCloseTo(25, 3);
        expect(translate.x).toBeCloseTo(0, 3);

        await transformer.reapplyTransforms();
        await nextFrame();

        expect(new DOMMatrix(node.style.transform).e).toBeCloseTo(25, 3);
    });

    // refreshTransforms writes an origin-pivot decomposition, so it must also clear
    // any committed centerPoint: recomposing the same values about a leftover pivot
    // is a different matrix, off by (I - M)·c — the element jumped ~26px at the
    // first gesture start after a pose set a committed rotation about its centre.
    it('complete() clears stale committed pivots, so the element does not move', async () => {
        const node = el(null);
        const transformer = await bind(node);

        const { TransformGroup } = await import('../src/index');
        node.renderTransform = new TransformGroup();

        transformer._rotateTransform.centerPoint.x = 52;
        transformer._rotateTransform.centerPoint.y = 52;
        transformer._rotateTransform.set(-21);
        await transformer.reapplyTransforms();
        await nextFrame();

        const before = Array.from(transformer.elementAffine);

        transformer.complete();
        await transformer.reapplyTransforms();
        await nextFrame();

        const after = transformer.elementAffine;
        for (let i = 0; i < 6; i++) {
            expect(after[i]).toBeCloseTo(before[i], 6);
        }
    });
});
