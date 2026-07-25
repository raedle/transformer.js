import { describe, it, expect, afterEach } from 'vitest';
import Transformer from '../src/transformer';
import { el, cleanup } from './helpers';

afterEach(cleanup);

describe('local <-> global coordinate conversion', () => {

    it('round-trips a point through a single transformer', () => {
        const node = el('rotate(30deg) translate(40px, 15px)');
        const t = new Transformer(node);

        const local = t.fromGlobalToLocal(new DOMPoint(5, 7));
        const back = t.fromLocalToGlobal(local);

        expect(back.x).toBeCloseTo(5, 2);
        expect(back.y).toBeCloseTo(7, 2);
    });

    // A1: toGlobalSpace (was unapplyFromGlobalTransform) iterated
    // getTransformHierarchy() root->leaf applying, producing
    // leaf*...*root. The inverse of toLocalSpace (was applyToGlobalTransform)
    // (which produces leaf^-1*...*root^-1) requires root*...*leaf, so the two are
    // not inverses once the hierarchy has more than one level AND the transforms
    // do not commute.
    it('round-trips a point through a nested rotated hierarchy (A1)', () => {
        const root = el('rotate(90deg)');
        const child = el('translate(100px, 0px)', root);

        // Both levels must carry a transformer for getTransformHierarchy to see them.
        new Transformer(root);
        const childTransformer = new Transformer(child);

        const local = childTransformer.fromGlobalToLocal(new DOMPoint(5, 7));
        const back = childTransformer.fromLocalToGlobal(local);

        expect(back.x).toBeCloseTo(5, 2);
        expect(back.y).toBeCloseTo(7, 2);
    });

    it('round-trips through a nested hierarchy with rotation and scale (A1)', () => {
        const root = el('rotate(45deg) scale(2)');
        const child = el('translate(30px, -10px) rotate(20deg)', root);

        new Transformer(root);
        const childTransformer = new Transformer(child);

        const start = new DOMPoint(12, -4);
        const back = childTransformer.fromLocalToGlobal(
            childTransformer.fromGlobalToLocal(start)
        );

        expect(back.x).toBeCloseTo(start.x, 1);
        expect(back.y).toBeCloseTo(start.y, 1);
    });
});
