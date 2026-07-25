import { describe, it, expect, afterEach } from 'vitest';
import { fromElement, decompose } from '../src/utils/matrix';
import TranslateTransform from '../src/transforms/translate-transform';
import RotateTransform from '../src/transforms/rotate-transform';
import ScaleTransform from '../src/transforms/scale-transform';
import SkewTransform from '../src/transforms/skew-transform';
import TransformGroup from '../src/transforms/transform-group';
import { identity, toDOMMatrix } from '../src/utils/affine';
import { el, cleanup, expectMatrixClose } from './helpers';

afterEach(cleanup);

/**
 * Reproduces exactly what the Transformer constructor does: decompose one matrix
 * into independent transforms, then compose them back in the order the constructor
 * adds them (skew, scale, rotate, translate -> T*R*S*K).
 */
function decomposeAndRecompose(source) {
    const group = new TransformGroup();
    group.add(SkewTransform.from(source));
    group.add(ScaleTransform.from(source));
    group.add(RotateTransform.from(source));
    group.add(TranslateTransform.from(source));

    const m = identity();
    group.apply(m);
    return toDOMMatrix(m);
}

describe('decompose -> recompose round-trip', () => {

    it('round-trips translation only', () => {
        const source = fromElement(el('translate(10px, 20px)'));
        expectMatrixClose(expect, decomposeAndRecompose(source), source);
    });

    it('round-trips rotation with uniform scale', () => {
        const source = fromElement(el('translate(10px, 20px) rotate(30deg) scale(2)'));
        expectMatrixClose(expect, decomposeAndRecompose(source), source);
    });

    // A5 (regression): the three transforms used to be recomposed as T*S*R, but a CSS
    // matrix is T*R*S. Those agree only when the scale is uniform, so this was
    // corrupted -- and Transformer#complete re-runs the decomposition on every
    // gesture end, so the error accumulated.
    it('round-trips rotation with NON-uniform scale (A5)', () => {
        const source = fromElement(el('translate(10px, 20px) rotate(30deg) scale(2, 0.5)'));
        expectMatrixClose(expect, decomposeAndRecompose(source), source);
    });

    // A5, second facet: there used to be no shear component at all, so skew was
    // silently folded into scaleY and could not be reconstructed.
    it('round-trips a skewed matrix (A5)', () => {
        const source = fromElement(el('skewX(20deg)'));
        expectMatrixClose(expect, decomposeAndRecompose(source), source);
    });

    it('round-trips rotation, non-uniform scale and skew together (A5)', () => {
        const source = fromElement(
            el('translate(-5px, 12px) rotate(-25deg) scale(1.5, 0.4) skewX(15deg)')
        );
        expectMatrixClose(expect, decomposeAndRecompose(source), source);
    });

    // D17 (regression): scale came from column norms, which are always >= 0, so a
    // mirror silently became a rotation. scaleY is now taken from the determinant.
    it('round-trips a reflection in x (D17)', () => {
        const source = fromElement(el('scale(-1, 1)'));
        expectMatrixClose(expect, decomposeAndRecompose(source), source);
    });

    it('round-trips a reflection in y (D17)', () => {
        const source = fromElement(el('scale(1, -1)'));
        expectMatrixClose(expect, decomposeAndRecompose(source), source);
    });

    it('round-trips a reflection combined with rotation (D17)', () => {
        const source = fromElement(el('rotate(35deg) scale(-2, 1)'));
        expectMatrixClose(expect, decomposeAndRecompose(source), source);
    });
});

describe('decompose', () => {

    it('reports a signed scaleY for a reflection', () => {
        expect(decompose(new DOMMatrix().scaleSelf(1, -1)).scaleY).toBeCloseTo(-1, 6);
    });

    it('reports shear as a tangent', () => {
        const skewed = decompose(new DOMMatrix().skewXSelf(45));
        expect(skewed.skewX).toBeCloseTo(1, 6);
        expect(skewed.scaleX).toBeCloseTo(1, 6);
        expect(skewed.scaleY).toBeCloseTo(1, 6);
    });

    it('degrades to neutral values on a degenerate matrix rather than NaN', () => {
        const degenerate = decompose(new DOMMatrix().scaleSelf(0, 0));

        Object.values(degenerate).forEach((value) => {
            expect(Number.isFinite(value)).toBe(true);
        });
    });
});
