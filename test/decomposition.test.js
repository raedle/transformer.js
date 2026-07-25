import { describe, it, expect, afterEach } from 'vitest';
import { fromElement } from '../src/utils/matrix';
import TranslateTransform from '../src/transforms/translate-transform';
import RotateTransform from '../src/transforms/rotate-transform';
import ScaleTransform from '../src/transforms/scale-transform';
import TransformGroup from '../src/transforms/transform-group';
import { el, cleanup, expectMatrixClose } from './helpers';

afterEach(cleanup);

/**
 * Reproduces exactly what the Transformer constructor does: decompose one matrix
 * into three independent transforms, then compose them back in the order the
 * constructor adds them (rotate, scale, translate).
 */
function decomposeAndRecompose(source) {
    const group = new TransformGroup();
    group.add(RotateTransform.from(source));
    group.add(ScaleTransform.from(source));
    group.add(TranslateTransform.from(source));

    const m = new DOMMatrix();
    group.apply(m);
    return m;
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

    // A5: the three transforms are decomposed independently and recomposed as
    // T*S*R, but a CSS matrix is T*R*S. Those are equal only when the scale is
    // uniform, so this fails for non-uniform scale combined with rotation.
    // DEFERRED to WP4, and gated on the WP0 decision about whether to support shear
    // properly or document the T*R*uniform-S limitation. it.fails asserts the bug is
    // still present and will flip the moment it is fixed.
    it.fails('round-trips rotation with NON-uniform scale (A5)', () => {
        const source = fromElement(el('translate(10px, 20px) rotate(30deg) scale(2, 0.5)'));
        expectMatrixClose(expect, decomposeAndRecompose(source), source);
    });

    // A5, second facet: there is no skew component in the decomposition at all,
    // so any shear is silently discarded.
    it.fails('round-trips a skewed matrix (A5)', () => {
        const source = fromElement(el('skewX(20deg)'));
        expectMatrixClose(expect, decomposeAndRecompose(source), source);
    });

    // D17: ScaleTransform.update drops the sign (Math.sign variant is commented
    // out), so scale is always >= 0 and reflections cannot round-trip.
    it.fails('round-trips a reflection (D17)', () => {
        const source = fromElement(el('scale(-1, 1)'));
        expectMatrixClose(expect, decomposeAndRecompose(source), source);
    });
});
