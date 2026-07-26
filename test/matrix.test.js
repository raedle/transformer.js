import { describe, it, expect, afterEach } from 'vitest';
import { fromElement, toCss, equals, isInvertible, rotationOf, decompose, translation, scaling, rotation, shear } from '../src/utils/matrix';
import ScaleTransform from '../src/transforms/scale-transform';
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

describe('float64 precision', () => {

    // Chromium's translateSelf/scaleSelf/skewXSelf round their arguments to FLOAT32 --
    // they route through the compositor's 32-bit transform type. DOMMatrix STORAGE is
    // float64, so building from explicit components avoids the loss entirely.
    it('constructs matrices without float32 quantization', () => {
        const value = 1.2345678901234567;

        expect(translation(value, 0).e).toBe(value);
        expect(scaling(value, 1).a).toBe(value);
        expect(shear(value).c).toBe(value);

        // The quantizing path, kept here so the premise is verified rather than assumed.
        expect(new DOMMatrix().translateSelf(value, 0).e).not.toBe(value);
    });

    it('does not accumulate error over repeated scaling', () => {
        const factor = 1.005;
        let m = new DOMMatrix();

        for (let i = 0; i < 1000; i++) {
            m.preMultiplySelf(scaling(factor, factor));
        }
        for (let i = 0; i < 1000; i++) {
            m.preMultiplySelf(scaling(1 / factor, 1 / factor));
        }

        // Via scaleSelf this lands around 1.9e-5.
        expect(Math.abs(m.a - 1)).toBeLessThan(1e-12);
    });

    it('decomposes accurately across a wide scale range', () => {
        for (const scale of [1e-6, 1e-3, 1, 1e3, 1e6]) {
            const m = new DOMMatrix();
            m.preMultiplySelf(rotation(23));
            m.preMultiplySelf(scaling(scale, scale));

            const decomposed = decompose(m);

            expect(Math.abs(decomposed.scaleX - scale) / scale).toBeLessThan(1e-12);
            expect(decomposed.rotation).toBeCloseTo(23, 9);
        }
    });
});

describe('numerical guard rails', () => {

    // Once a scale underflows to zero the matrix has no linear part, decompose() takes
    // its scaleX === 0 branch, and rotation is unrecoverable (atan2(0,0) is 0). The
    // element also cannot be zoomed back, since every later pinch multiplies by zero.
    it('clamps scale away from zero so state stays recoverable', () => {
        const scale = new ScaleTransform();

        scale.set(0, 0);
        expect(scale.x).toBeGreaterThan(0);
        expect(decompose(scale.matrix).scaleX).toBeGreaterThan(0);

        // Recoverable: multiplying back up works.
        scale.set(scale.x * 1e20, scale.y * 1e20);
        expect(scale.x).toBeGreaterThan(0);
    });

    it('preserves the sign of a clamped scale, so reflections survive', () => {
        const scale = new ScaleTransform();
        scale.set(-1e-40, 1e-40);

        expect(scale.x).toBeLessThan(0);
        expect(scale.y).toBeGreaterThan(0);
    });

    it('clamps a non-finite scale rather than propagating NaN', () => {
        const scale = new ScaleTransform();
        scale.set(Infinity, -Infinity);

        expect(Number.isFinite(scale.x)).toBe(true);
        expect(Number.isFinite(scale.y)).toBe(true);
    });

    // equals used an absolute epsilon over components with different units.
    it('distinguishes matrices that differ proportionally when zoomed out', () => {
        const tiny = scaling(1e-9, 1e-9);
        const halfAgain = scaling(1.5e-9, 1.5e-9);

        // The old absolute epsilon called these equal.
        expect(equals(tiny, halfAgain)).toBe(false);
    });

    it('still confirms a round-trip at a large translation', () => {
        const far = translation(1e6, -1e6);
        const alsoFar = translation(1e6 + 1e-6, -1e6);

        expect(equals(far, alsoFar)).toBe(true);
    });
});

// Individual CSS transform properties (translate / rotate / scale) are separate from
// `transform`. An element using them reports `transform: none`, so reading only
// `transform` saw identity and the library believed the element sat at the origin.
describe('individual CSS transform properties', () => {

    function styled(css) {
        const node = document.createElement('div');
        node.style.cssText = 'position:absolute;width:200px;height:100px;' + css;
        document.body.appendChild(node);
        return node;
    }

    it('folds in the translate property', () => {
        const node = styled('translate: 100px 40px;');
        try {
            expect(window.getComputedStyle(node).transform).toBe('none');
            const m = fromElement(node);
            expect(m.e).toBeCloseTo(100, 3);
            expect(m.f).toBeCloseTo(40, 3);
        } finally { node.remove(); }
    });

    it('resolves percentage translation against the border box', () => {
        const node = styled('translate: 50% 25%;');
        try {
            const m = fromElement(node);
            expect(m.e).toBeCloseTo(100, 3);   // 50% of 200
            expect(m.f).toBeCloseTo(25, 3);    // 25% of 100
        } finally { node.remove(); }
    });

    it('folds in the rotate property, in any angle unit', () => {
        for (const [css, degrees] of [['30deg', 30], ['0.5turn', 180], ['100grad', 90]]) {
            const node = styled(`rotate: ${css};`);
            try {
                expect(rotationOf(fromElement(node))).toBeCloseTo(degrees > 180 ? degrees - 360 : degrees, 2);
            } finally { node.remove(); }
        }
    });

    it('folds in the scale property', () => {
        const node = styled('scale: 2 3;');
        try {
            const d = decompose(fromElement(node));
            expect(d.scaleX).toBeCloseTo(2, 3);
            expect(d.scaleY).toBeCloseTo(3, 3);
        } finally { node.remove(); }
    });

    it('composes translate, rotate, scale and transform in spec order', () => {
        const node = styled('translate: 10px 20px; rotate: 90deg; scale: 2; transform: translate(5px, 0);');
        try {
            const m = fromElement(node);
            // T(10,20) · R(90) · S(2) · T(5,0) maps the origin to (10, 30).
            expect(m.e).toBeCloseTo(10, 3);
            expect(m.f).toBeCloseTo(30, 3);
            expect(rotationOf(m)).toBeCloseTo(90, 3);
        } finally { node.remove(); }
    });

    it('leaves a non-planar rotate axis to the transform property', () => {
        const node = styled('rotate: x 45deg;');
        try {
            // Not representable as 2D affine; must not be flattened into a squash.
            expect(fromElement(node).isIdentity).toBe(true);
        } finally { node.remove(); }
    });
});
