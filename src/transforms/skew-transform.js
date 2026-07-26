import Transform from './transform';
import { decompose } from '../utils/matrix';
import { skew } from '../utils/affine';

/**
 * The skew (shear) transform.
 *
 * Without a shear component the decomposition in {@see decompose} cannot represent
 * an arbitrary affine matrix: shear would be silently folded into scaleY, and any
 * sheared element would be mangled every time its transform round-tripped through
 * the DOM (which happens on every gesture end, via Transformer#complete).
 *
 * @class SkewTransform
 * @extends {Transform}
 */
export default class SkewTransform extends Transform {

    /**
     * Creates an instance of SkewTransform.
     *
     * @param {Number} x The shear factor along x. This is a tangent, not an angle:
     * 0 means no shear, and skewX(45deg) is a factor of 1.
     *
     * @memberOf SkewTransform
     */
    constructor(x = 0) {
        super();
        this.set(x);
    }

    set(x) {
        this.x = x;

        this.affine = skew(x, this.affine);
    }

    get inverse() {
        return this.copyCenterPointTo(SkewTransform.from(this.inverseMatrix()));
    }

    update(matrix) {

        if (!(matrix instanceof DOMMatrixReadOnly)) {
            throw new Error(`matrix needs to be of type DOMMatrix`);
        }

        this.set(decompose(matrix).skewX);
    }

    /**
     * Reset skew transform.
     *
     * @memberOf SkewTransform
     */
    reset() {
        this.set(0);
        super.reset();
    }

    static from(matrix) {
        const transform = new SkewTransform();
        transform.update(matrix);
        return transform;
    }

    toString() {
        return `${this.constructor.name} [x=${this.x}]`;
    }
}
