import Transform from './transform';
import { decompose } from '../utils/matrix';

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
        this.x = x;
        this.y = y;

        this.matrix = new DOMMatrix().scaleSelf(x, y);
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
