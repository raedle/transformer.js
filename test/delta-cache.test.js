import { describe, it, expect, afterEach } from 'vitest';
import Transformer from '../src/transformer';
import { interactive } from '../src/extensions/interactive';
import { el, cleanup } from './helpers';

afterEach(cleanup);

/**
 * fromGlobalToLocalDelta caches its composed inverse, keyed on the version stamps of
 * every transformer in the chain. These tests exist because a stale cache here would
 * silently produce wrong coordinates rather than failing loudly.
 */
describe('delta conversion cache', () => {

    it('reflects a change to this element\'s own committed transform', () => {
        const node = el(null);
        const t = new Transformer(node);

        const before = t.fromGlobalToLocalDelta(new DOMPoint(100, 0));
        expect(before.x).toBeCloseTo(100, 3);

        // Halving the scale must double the local delta.
        t._scaleTransform.set(0.5, 0.5);
        t.reapplyTransforms(false);
        t.refreshTransforms(t.elementMatrix);

        const after = t.fromGlobalToLocalDelta(new DOMPoint(100, 0));
        expect(after.x).toBeCloseTo(200, 3);
    });

    it('reflects a change to an ANCESTOR\'s committed transform', () => {
        const root = el(null);
        const child = el(null, root);

        const rootTransformer = new Transformer(root);
        const childTransformer = new Transformer(child);

        expect(childTransformer.fromGlobalToLocalDelta(new DOMPoint(100, 0)).x)
            .toBeCloseTo(100, 3);

        rootTransformer._scaleTransform.set(2, 2);
        rootTransformer.reapplyTransforms(false);
        rootTransformer.refreshTransforms(rootTransformer.elementMatrix);

        expect(childTransformer.fromGlobalToLocalDelta(new DOMPoint(100, 0)).x)
            .toBeCloseTo(50, 3);
    });

    // The case the cache key is specifically shaped for: an ancestor's RENDER layer
    // moving while a child converts deltas. Its own render layer must not invalidate,
    // but an ancestor's must.
    it('reflects an ANCESTOR\'s render-layer change mid-gesture', async () => {
        const root = el(null);
        const child = el(null, root);

        const rootTransformer = await interactive(root);
        const childTransformer = await interactive(child);

        expect(childTransformer.fromGlobalToLocalDelta(new DOMPoint(100, 0)).x)
            .toBeCloseTo(100, 3);

        // Parent gesture in flight: scale lives in the parent's render layer.
        root.scaleTransform.set(4, 4);
        rootTransformer.reapplyTransforms(false);

        expect(childTransformer.fromGlobalToLocalDelta(new DOMPoint(100, 0)).x)
            .toBeCloseTo(25, 3);
    });

    it('stays correct across repeated conversions with no change', () => {
        const node = el('rotate(90deg) scale(2)');
        const t = new Transformer(node);

        for (let i = 0; i < 5; i++) {
            const d = t.fromGlobalToLocalDelta(new DOMPoint(100, 0));
            expect(d.x).toBeCloseTo(0, 3);
            expect(d.y).toBeCloseTo(-50, 3);
        }
    });

    it('is not invalidated by this element\'s own render layer', async () => {
        const node = el(null);
        const t = await interactive(node);

        const before = t.fromGlobalToLocalDelta(new DOMPoint(100, 0));

        // A gesture on THIS element writes its own render layer every frame; the
        // composite skips it, so the answer must not change.
        node.translateTransform.set(500, 500);
        t.reapplyTransforms(false);

        const after = t.fromGlobalToLocalDelta(new DOMPoint(100, 0));
        expect(after.x).toBeCloseTo(before.x, 6);
        expect(after.y).toBeCloseTo(before.y, 6);
    });
});
