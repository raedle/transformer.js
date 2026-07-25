import Transform from './transform';
import { rotationOf } from '../utils/matrix';

/**
 * The rotate transform.
 *
 * @class RotateTransform
 * @extends {Transform}
 */
export default class RotateTransform extends Transform {

    /**
     * Creates an instance of RotateTransform. It will rotate a matrix by an angle [in degrees].
     *
     * @param {Number} angle The rotate value in degrees.
     *
     * @memberOf RotateTransform
     */
    constructor(angle = 0) {
        super();
        this.set(angle);
    }

    set(angle) {
        this.angle = angle;

        // DOMMatrix.rotateSelf takes degrees, matching this class's units.
        this.matrix = new DOMMatrix().rotateSelf(angle);
    }

    get inverse() {
        return this.copyCenterPointTo(RotateTransform.from(this.inverseMatrix()));
    }

    update(matrix) {

        if (!(matrix instanceof DOMMatrixReadOnly)) {
            throw new Error(`matrix needs to be of type DOMMatrix`);
        }

        // Angle of the image of the x-axis. Scale divides out through atan2's ratio,
        // but this assumes no shear and non-negative scale -- see ScaleTransform.
        this.set(rotationOf(matrix));
    }

    /**
     * Reset rotate transform.
     *
     * @memberOf RotateTransform
     */
    reset() {
        this.set(0);
        super.reset();
    }

    static from(matrix) {
        const transform = new RotateTransform();
        transform.update(matrix);
        return transform;
    }

    toString() {
        return `${this.constructor.name} [angle=${this.angle}]`;
    }
}
