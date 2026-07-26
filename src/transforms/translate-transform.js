import Transform from './transform';
import { translate } from '../utils/affine';

/**
 * The translate transform.
 *
 * @class TranslateTransform
 * @extends {Transform}
 */
export default class TranslateTransform extends Transform {

    /**
     * Creates an instance of TranslateTransform. It will translate a matrix by tx and ty.
     *
     * @param {Number} x The translate value in x.
     * @param {Number} y The translate value in y.
     *
     * @memberOf TranslateTransform
     */
    constructor(x = 0, y = 0) {
        super();
        this.set(x, y);
    }

    set(x, y) {
        this.x = x;
        this.y = y;

        this.affine = translate(x, y, this.affine);
    }

    get inverse() {
        return this.copyCenterPointTo(TranslateTransform.from(this.inverseMatrix()));
    }

    update(matrix) {

        if (!(matrix instanceof DOMMatrixReadOnly)) {
            throw new Error(`matrix needs to be of type DOMMatrix`);
        }

        // Translation is read straight out of the last column: it is already in the
        // outer frame, so no un-rotating or un-scaling is needed.
        this.set(matrix.e, matrix.f);
    }

    /**
     * Reset translate transform.
     *
     * @memberOf TranslateTransform
     */
    reset() {
        this.set(0, 0);
        super.reset();
    }

    static from(matrix) {
        const transform = new TranslateTransform();
        transform.update(matrix);
        return transform;
    }

    toString() {
        return `${this.constructor.name} [x=${this.x},y=${this.y}]`;
    }
}
