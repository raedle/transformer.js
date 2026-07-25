import Transform from './transform';
import { decompose } from '../utils/matrix';
import { scale as scaleAffine } from '../utils/affine';

/*
 * Scale is clamped to this magnitude range.
 *
 * Not arbitrary caution: once a scale underflows to zero the matrix has no linear
 * part left, decompose() takes its scaleX === 0 branch, and rotation is gone for
 * good (atan2(0, 0) is 0 — the information is not recoverable). The element then
 * cannot be zoomed back either, since every later pinch multiplies by zero. A user
 * holding wheel-out for a few thousand notches reaches this.
 *
 * The bounds sit far outside any usable zoom, so clamping is invisible in practice —
 * 1e-30 already renders identically to zero — but it keeps the state recoverable.
 */
const MIN_SCALE = 1e-30;
const MAX_SCALE = 1e30;

/**
 * Clamps a scale factor's magnitude while preserving its sign, so reflections survive.
 */
function clampScale(value) {
    if (!Number.isFinite(value)) {
        return value < 0 ? -MAX_SCALE : MAX_SCALE;
    }

    const magnitude = Math.min(Math.max(Math.abs(value), MIN_SCALE), MAX_SCALE);

    return value < 0 ? -magnitude : magnitude;
}

/**
 * The scale transform.
 *
 * @class ScaleTransform
 * @extends {Transform}
 */
export default class ScaleTransform extends Transform {

    /**
     * Creates an instance of ScaleTransform. It will scale a matrix by x and y.
     *
     * @param {Number} x The scale factor in x.
     * @param {Number} y The scale factor in y.
     *
     * @memberOf ScaleTransform
     */
    constructor(x = 1.0, y = 1.0) {
        super();
        this.set(x, y);
    }

    set(x, y) {
        this.x = clampScale(x);
        this.y = clampScale(y);

        this.affine = scaleAffine(this.x, this.y, this.affine);
    }

    get inverse() {
        return this.copyCenterPointTo(ScaleTransform.from(this.inverseMatrix()));
    }

    update(matrix) {

        if (!(matrix instanceof DOMMatrixReadOnly)) {
            throw new Error(`matrix needs to be of type DOMMatrix`);
        }

        // scaleY comes from the determinant, so it is signed and reflections survive.
        // Taking the second column's norm instead (as this used to) forces scale
        // non-negative and silently turns a mirror into a rotation.
        const { scaleX, scaleY } = decompose(matrix);
        this.set(scaleX, scaleY);
    }

    /**
     * Reset scale transform.
     *
     * @memberOf ScaleTransform
     */
    reset() {
        this.set(1, 1);
        super.reset();
    }

    static from(matrix) {
        const transform = new ScaleTransform();
        transform.update(matrix);
        return transform;
    }

    toString() {
        return `${this.constructor.name} [x=${this.x},y=${this.y}]`;
    }
}
