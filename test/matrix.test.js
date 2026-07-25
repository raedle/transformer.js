import { describe, it, expect, afterEach } from 'vitest';
import Matrix from '../src/utils/matrix';
import { el, cleanup } from './helpers';

afterEach(cleanup);

describe('Matrix.from', () => {

    it('reads an identity element as a 3x3 identity', () => {
        const m = Matrix.from(el(null));
        expect(m.rows).toBe(3);
        expect(m.equals(Matrix.identity(3))).toBe(true);
    });

    it('parses a 2D matrix() computed transform', () => {
        const m = Matrix.from(el('matrix(1, 0, 0, 1, 42, 99)'));
        expect(m.a).toBeCloseTo(1, 3);
        expect(m.d).toBeCloseTo(1, 3);
        expect(m.tx).toBeCloseTo(42, 3);
        expect(m.ty).toBeCloseTo(99, 3);
    });

    // A2: the regex /([-+]?[\d\.]+)/g matches the "3" inside the literal string
    // "matrix3d", so every one of the 16 components is read one token early. There
    // are 17 numeric tokens, so all 16 exec calls succeed and the corruption is
    // silent rather than throwing.
    // DEFERRED to WP3: Matrix.from is deleted wholesale by the DOMMatrix migration,
    // which fixes this natively — patching the regex first would be throwaway work.
    // it.fails asserts the bug is still present; it will start failing (and must be
    // changed back to it()) the moment WP3 lands.
    it.fails('parses a matrix3d() computed transform without shifting components (A2)', () => {
        // A z-translation keeps this genuinely 3D; a 2D-representable matrix3d
        // gets normalized back down to matrix() by the browser.
        const node = el('matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 42, 99, 5, 1)');

        // Guard the premise: the browser must actually report matrix3d here,
        // otherwise this test would pass for the wrong reason.
        expect(window.getComputedStyle(node).transform).toContain('matrix3d');

        const m = Matrix.from(node);
        expect(m.rows).toBe(4);

        // Row 0 is [a1, a2, a3, a4]; translation lives in the last column.
        expect(m.matrix[0][0]).toBeCloseTo(1, 3);
        expect(m.matrix[0][3]).toBeCloseTo(42, 3);
        expect(m.matrix[1][3]).toBeCloseTo(99, 3);
        expect(m.matrix[2][3]).toBeCloseTo(5, 3);
    });
});

describe('Matrix.toCss', () => {

    it('serializes identity as "none"', () => {
        expect(Matrix.identity(3).toCss()).toBe('none');
    });

    it('round-trips through a CSS string', () => {
        const node = el('matrix(2, 0, 0, 0.5, 10, -20)');
        const m = Matrix.from(node);

        const node2 = el(m.toCss());
        const m2 = Matrix.from(node2);

        expect(m2.a).toBeCloseTo(m.a, 3);
        expect(m2.b).toBeCloseTo(m.b, 3);
        expect(m2.c).toBeCloseTo(m.c, 3);
        expect(m2.d).toBeCloseTo(m.d, 3);
        expect(m2.tx).toBeCloseTo(m.tx, 3);
        expect(m2.ty).toBeCloseTo(m.ty, 3);
    });
});
