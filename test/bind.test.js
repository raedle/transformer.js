import { describe, it, expect, afterEach } from 'vitest';
import { bind } from '../src/extensions/bind';
import { el, cleanup } from './helpers';

afterEach(cleanup);

describe('bind', () => {

    it('resolves with a transformer bound to the element', async () => {
        const node = el('translate(5px, 5px)');
        const transformer = await bind(node);

        expect(transformer.element).toBe(node);
        expect(node.transformer).toBe(transformer);
    });

    // A8: the element.transformer guard was checked synchronously but construction
    // happened inside setTimeout(..., 0), so two calls in the same tick both passed
    // the guard and built two Transformers.
    it('returns the same transformer for concurrent calls in one tick (A8)', async () => {
        const node = el(null);

        const [first, second] = await Promise.all([bind(node), bind(node)]);

        expect(first).toBe(second);
        expect(node.transformer).toBe(first);
    });

    it('returns the same transformer when called again after resolving', async () => {
        const node = el(null);

        const first = await bind(node);
        const second = await bind(node);

        expect(second).toBe(first);
    });

    // B5: the constructor throws for an element with no parent, but that used to
    // surface only as an unhandled rejection.
    it('rejects when the element is not in the DOM (B5)', async () => {
        const orphan = document.createElement('div');

        await expect(bind(orphan)).rejects.toThrow(/no parent element/);
    });

    // A3: updateElement() returned a promise that never settled when an update was
    // already in progress, and bind awaits exactly that promise via
    // reapplyTransforms — so a contended frame hung bind forever.
    it('settles even when an update is already in progress (A3)', async () => {
        const node = el(null);
        const transformer = await bind(node);

        // Two updates inside the same frame: the second hits the in-progress path.
        const a = transformer.reapplyTransforms();
        const b = transformer.reapplyTransforms();

        await expect(Promise.all([a, b])).resolves.toBeDefined();
    });
});
