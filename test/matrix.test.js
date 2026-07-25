import { describe, it, expect, afterEach } from 'vitest';
import { fromElement, toCss, equals, isInvertible, rotationOf } from '../src/utils/matrix';
import { el, cleanup } from './helpers';

afterEach(cleanup);

describe('fromElement', () => {

    it('reads an untransformed element as identity', () => {
        expect(fromElement(el(null)).isIdentity).toBe(true);
    });

    it('parses a 2D matrix() computed transform', () => {
        const m = fromElement(el('matrix(1, 0, 0, 1, 42, 99)'));
        expect(m.a).toBeCloseTo(1, 4);
        expect(m.d).toBeCloseTo(1, 4);
        expect(m.e).toBeCloseTo(42, 4);
        expect(m.f).toBeCloseTo(99, 4);
    });

    // A2 (regression): the old regex-based parser matched the "3" inside the literal
    // string "matrix3d", shifting all 16 components by one token. Silent corruption —
    // there were 17 numeric tokens so nothing threw.
    it('parses a matrix3d() computed transform without shifting components (A2)', () => {
        // A z-translation keeps this genuinely 3D; a 2D-representable matrix3d
        // gets normalized back down to matrix() by the browser.
        const node = el('matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 42, 99, 5, 1)');

        // Guard the premise: the browser must actually report matrix3d here,
        // otherwise this test would pass for the wrong reason.
        expect(window.getComputedStyle(node).transform).toContain('matrix3d');

        const m = fromElement(node);

        expect(m.m11).toBeCloseTo(1, 4);
        expect(m.m41).toBeCloseTo(42, 4);
        expect(m.m42).toBeCloseTo(99, 4);
        expect(m.m43).toBeCloseTo(5, 4);
    });

    // A2b (regression): SVG transform attributes are usually in function form, which
    // is not valid CSS. The old parser ran exec() six times over "rotate(45)" and
    // dereferenced null on the second.
    it('parses a function-form SVG transform attribute (A2b)', () => {
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        g.setAttribute('transform', 'rotate(45) translate(10,20)');
        svg.appendChild(g);
        document.body.appendChild(svg);

        try {
            const m = fromElement(g);
            expect(m.a).toBeCloseTo(Math.SQRT1_2, 4);
            expect(m.b).toBeCloseTo(Math.SQRT1_2, 4);
            expect(m.is2D).toBe(true);
        } finally {
            document.body.removeChild(svg);
        }
    });

    it('reads an SVG element with no transform as identity', () => {
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        svg.appendChild(g);
        document.body.appendChild(svg);

        try {
            expect(fromElement(g).isIdentity).toBe(true);
        } finally {
            document.body.removeChild(svg);
        }
    });
});

describe('toCss', () => {

    it('serializes identity as "none"', () => {
        expect(toCss(new DOMMatrix())).toBe('none');
    });

    it('round-trips through a CSS string', () => {
        const m = fromElement(el('matrix(2, 0, 0, 0.5, 10, -20)'));
        const m2 = fromElement(el(toCss(m)));

        expect(equals(m, m2, 1e-6)).toBe(true);
    });
});

describe('equals', () => {

    it('treats matrices within epsilon as equal', () => {
        const a = new DOMMatrix().translateSelf(10, 20);
        const b = new DOMMatrix().translateSelf(10 + 1e-12, 20);

        expect(equals(a, b)).toBe(true);
    });

    it('distinguishes genuinely different matrices', () => {
        expect(equals(new DOMMatrix(), new DOMMatrix().translateSelf(1, 0))).toBe(false);
    });
});

describe('isInvertible', () => {

    it('accepts a normal matrix', () => {
        expect(isInvertible(new DOMMatrix().scaleSelf(2, 3))).toBe(true);
    });

    // D18: DOMMatrix.inverse() does not throw on a singular matrix — it returns NaNs
    // that then poison every later multiplication.
    it('rejects a genuinely singular matrix (D18)', () => {
        expect(isInvertible(new DOMMatrix().scaleSelf(0, 0))).toBe(false);
        // Rank-1: collapses onto a line. Renders, but cannot be inverted.
        expect(isInvertible(new DOMMatrix([1, 2, 2, 4, 50, 60]))).toBe(false);
    });

    // The determinant is an AREA, so an absolute epsilon is not scale-invariant. A
    // uniform scale of 3e-5 has determinant 9e-10 and used to be rejected as singular,
    // which made a deeply zoomed-out canvas throw on every gesture, permanently.
    it('accepts a very small but well-conditioned matrix', () => {
        expect(isInvertible(new DOMMatrix().scaleSelf(3e-5, 3e-5))).toBe(true);
        expect(isInvertible(new DOMMatrix().scaleSelf(1e-12, 1e-12))).toBe(true);
    });

    // A 3D matrix cannot be judged from its 2D sub-matrix: this one has a 2D
    // determinant of 1 but inverts to all-NaN.
    it('rejects a 3D matrix whose 2D sub-matrix looks fine', () => {
        const flattenedZ = new DOMMatrix().scaleSelf(1, 1, 0);

        expect(flattenedZ.is2D).toBe(false);
        expect(isInvertible(flattenedZ)).toBe(false);
    });
});

describe('rotationOf', () => {

    it('extracts a rotation in degrees', () => {
        expect(rotationOf(new DOMMatrix().rotateSelf(35))).toBeCloseTo(35, 4);
    });

    it('is unaffected by uniform scale', () => {
        expect(rotationOf(new DOMMatrix().rotateSelf(35).scaleSelf(3, 3))).toBeCloseTo(35, 4);
    });
});
