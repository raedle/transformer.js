import { describe, it, expect, afterEach } from 'vitest';
import Transformer from '../src/transformer';
import { el, cleanup } from './helpers';

afterEach(cleanup);

/**
 * Ground-truth coordinate tests.
 *
 * The round-trip tests in coordinates.test.js only prove fromGlobalToLocal and
 * fromLocalToGlobal are inverses of each other -- they would pass even if both were
 * systematically wrong in the same way. These assert absolute positions against what
 * the browser itself reports, by placing a zero-size marker at a known local point and
 * reading its getBoundingClientRect().
 */

/** Global position of a local point inside `node`, per the browser's own layout. */
function groundTruth(node, localX, localY) {
    const marker = document.createElement('div');
    marker.style.cssText =
        `position:absolute;left:${localX}px;top:${localY}px;width:0;height:0;margin:0;padding:0;border:0`;
    node.appendChild(marker);

    const rect = marker.getBoundingClientRect();
    node.removeChild(marker);

    return { x: rect.left, y: rect.top };
}

describe('absolute coordinate conversion', () => {

    it('matches the browser for a single transformed element', () => {
        const node = el('translate(60px, 25px) rotate(30deg) scale(1.5)');
        const transformer = new Transformer(node);

        const expected = groundTruth(node, 40, 10);
        const actual = transformer.fromLocalToGlobal(new DOMPoint(40, 10));

        expect(actual.x).toBeCloseTo(expected.x, 1);
        expect(actual.y).toBeCloseTo(expected.y, 1);
    });

    it('matches the browser for a nested rotated hierarchy', () => {
        const root = el('rotate(25deg) scale(1.4)');
        const child = el('translate(35px, -12px) rotate(-40deg)', root);

        new Transformer(root);
        const childTransformer = new Transformer(child);

        const expected = groundTruth(child, 18, 27);
        const actual = childTransformer.fromLocalToGlobal(new DOMPoint(18, 27));

        expect(actual.x).toBeCloseTo(expected.x, 1);
        expect(actual.y).toBeCloseTo(expected.y, 1);
    });

    it('converts global to local against the browser', () => {
        const node = el('translate(80px, 40px) rotate(-15deg) scale(2)');
        const transformer = new Transformer(node);

        const truth = groundTruth(node, 22, 33);
        const local = transformer.fromGlobalToLocal(new DOMPoint(truth.x, truth.y));

        expect(local.x).toBeCloseTo(22, 1);
        expect(local.y).toBeCloseTo(33, 1);
    });

    // A delta is a vector, so no translation of any kind may leak into it -- neither the
    // element's own, nor the pivot translation that Transform.apply conjugates by.
    it('converts a delta using only the linear part', () => {
        const node = el('translate(200px, 150px) rotate(90deg) scale(2)');
        const transformer = new Transformer(node);

        // Pivot far from the origin: it must not affect a delta at all.
        transformer._scaleTransform.centerPoint.x = 60;
        transformer._scaleTransform.centerPoint.y = 20;

        const delta = transformer.fromGlobalToLocalDelta(new DOMPoint(100, 0));

        // rotate(90) scale(2) maps local (0,50) -> global (-100,0), so the inverse of a
        // global (100,0) is local (0,-50). Translation plays no part.
        expect(delta.x).toBeCloseTo(0, 3);
        expect(delta.y).toBeCloseTo(-50, 3);
    });

    // These two used to fail. The conversion composed each level's CSS transform and
    // then subtracted the bounding rect of the nearest ancestor WITHOUT a transformer,
    // so any layout offset between those two points was invisible. Each level now
    // carries its own recovered layout offset -- see Transformer#refreshLayout.
    //
    // They are ground-truth tests for a reason: the round-trip tests pass either way,
    // because both directions made the same error and it cancelled.
    it('accounts for a transformer element with explicit left/top', () => {
        const node = document.createElement('div');
        node.style.cssText =
            'position:absolute;left:30px;top:40px;width:50px;height:50px;transform:rotate(30deg)';
        document.body.appendChild(node);

        try {
            const transformer = new Transformer(node);
            const expected = groundTruth(node, 10, 5);
            const actual = transformer.fromLocalToGlobal(new DOMPoint(10, 5));

            // Was off by exactly hypot(30, 40) = 50px, the element's own offset.
            expect(Math.hypot(actual.x - expected.x, actual.y - expected.y)).toBeLessThan(0.5);
        } finally {
            document.body.removeChild(node);
        }
    });

    it('accounts for a positioned plain element between two transformers', () => {
        const container = el(null);
        container.style.cssText = 'position:relative;width:600px;height:600px';

        const root = document.createElement('div');
        root.style.cssText = 'width:400px;height:400px;transform:rotate(90deg)';
        container.appendChild(root);

        const mid = document.createElement('div');
        mid.style.cssText = 'position:relative;left:80px;top:25px;width:200px;height:200px';
        root.appendChild(mid);

        const child = document.createElement('div');
        child.style.cssText = 'width:60px;height:60px';
        mid.appendChild(child);

        new Transformer(root);
        const childTransformer = new Transformer(child);

        const expected = groundTruth(child, 10, 20);
        const actual = childTransformer.fromLocalToGlobal(new DOMPoint(10, 20));

        // Was off by 200px: mid's offset was invisible to the composition.
        expect(Math.hypot(actual.x - expected.x, actual.y - expected.y)).toBeLessThan(0.5);
    });

    it('gives the same delta regardless of where the element sits', () => {
        const near = el('rotate(30deg) scale(1.5)');
        const far = el('translate(500px, 400px) rotate(30deg) scale(1.5)');

        const a = new Transformer(near).fromGlobalToLocalDelta(new DOMPoint(60, 20));
        const b = new Transformer(far).fromGlobalToLocalDelta(new DOMPoint(60, 20));

        expect(a.x).toBeCloseTo(b.x, 6);
        expect(a.y).toBeCloseTo(b.y, 6);
    });
});
