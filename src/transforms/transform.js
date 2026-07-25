import { isInvertible } from '../utils/matrix';

/**
 * The base class for a transforms.
 *
 * @class Transform
 */
export default class Transform {

    /**
     * Creates an instance of Transform. It will create an instance with a default identity matrix.
     *
     * @memberOf Transform
     */
    constructor() {
        this.matrix = new DOMMatrix();
        this._centerPoint = new DOMPoint(0, 0);
    }

    get centerPoint() {
        return this._centerPoint;
    }

    /**
     * Applies this transform to the matrix given as parameter.
     *
     * Computes `matrix <- C * T * C^-1 * matrix`, where C translates to this
     * transform's center point. Conjugating by C is what makes the transform pivot
     * around that point rather than the origin.
     *
     * @param {DOMMatrix} matrix The matrix to which this transform will be applied.
     *
     * @memberOf Transform
     */
    apply(matrix) {
        const { x, y } = this._centerPoint;

        // C is a pure translation, so C^-1 is just the negated translation. The
        // previous implementation ran a full Gauss-Jordan inversion here, several
        // times per transform per frame.
        matrix.preMultiplySelf(new DOMMatrix().translateSelf(-x, -y));
        matrix.preMultiplySelf(this.matrix);
        matrix.preMultiplySelf(new DOMMatrix().translateSelf(x, y));
    }

    /**
     * Unapplies this transformation from the matrix given as paramter.
     *
     * @param {DOMMatrix} matrix The matrix from which this transform will be unapplied.
     *
     * @memberOf Transform
     */
    unapply(matrix) {
        const { x, y } = this._centerPoint;

        matrix.preMultiplySelf(new DOMMatrix().translateSelf(-x, -y));
        matrix.preMultiplySelf(this.inverseMatrix());
        matrix.preMultiplySelf(new DOMMatrix().translateSelf(x, y));
    }

    /**
     * Returns this transform's matrix, inverted.
     *
     * @throws {Error} If the matrix is singular. DOMMatrix.inverse() would instead
     * return a matrix of NaNs, which silently corrupts every later multiplication.
     *
     * @returns {DOMMatrix} The inverted matrix.
     *
     * @memberOf Transform
     */
    inverseMatrix() {
        if (!isInvertible(this.matrix)) {
            throw new Error(`${this.constructor.name} matrix is not invertible`);
        }
        return this.matrix.inverse();
    }

    get inverse() {
        throw new Error(`inverse not implemented for ${this.constructor.name}`);
    }

    /**
     * Copies this transform's center point onto another transform.
     *
     * Used by the `inverse` getters: a transform reconstructed from an inverted
     * matrix has no pivot, so without this it would not actually be an inverse of a
     * transform that has one.
     *
     * @param {Transform} transform The transform to copy the center point to.
     * @returns {Transform} The same transform, for chaining.
     *
     * @memberOf Transform
     */
    copyCenterPointTo(transform) {
        transform.centerPoint.x = this._centerPoint.x;
        transform.centerPoint.y = this._centerPoint.y;
        return transform;
    }

    reset() {
        this._centerPoint.x = 0;
        this._centerPoint.y = 0;
    }

    /* jshint ignore:start */
    static from(matrix) {
        throw new Error(`from not implemented for transform`);
    }
    /* jshint ignore:end */
}
