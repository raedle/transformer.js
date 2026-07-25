import {
    identity,
    preMultiplyAbout,
    preMultiplyAboutInverse,
    isInvertible,
    toDOMMatrix
} from '../utils/affine';

/**
 * The base class for a transforms.
 *
 * State is held as six plain numbers (see utils/affine), not a DOMMatrix: this class's
 * apply/unapply run once per transform per hierarchy level per frame, and DOMMatrix
 * multiplication measured 189x slower than the equivalent scalar arithmetic. The
 * DOMMatrix view is still available via `matrix` for the API boundary.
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
        this.affine = identity();
        this._centerPoint = new DOMPoint(0, 0);
    }

    /**
     * This transform as a DOMMatrix. Allocates — not for use in a gesture loop.
     *
     * @returns {DOMMatrix}
     *
     * @memberOf Transform
     */
    get matrix() {
        return toDOMMatrix(this.affine);
    }

    get centerPoint() {
        return this._centerPoint;
    }

    /**
     * Applies this transform to the affine given as parameter.
     *
     * Computes `m <- C * T * C^-1 * m`, where C translates to this transform's center
     * point. Conjugating by C is what makes the transform pivot around that point
     * rather than around the origin. Done longhand it needs no temporaries at all.
     *
     * @param {Array} m The six-number affine to apply to, mutated in place.
     *
     * @memberOf Transform
     */
    apply(m) {
        preMultiplyAbout(m, this.affine, this._centerPoint.x, this._centerPoint.y);
    }

    /**
     * Unapplies this transformation from the affine given as paramter.
     *
     * @param {Array} m The six-number affine to unapply from, mutated in place.
     *
     * @memberOf Transform
     */
    unapply(m) {
        preMultiplyAboutInverse(m, this.affine, this._centerPoint.x, this._centerPoint.y);
    }

    /**
     * Returns this transform's matrix, inverted.
     *
     * @throws {Error} If the matrix is singular.
     * @returns {DOMMatrix} The inverted matrix.
     *
     * @memberOf Transform
     */
    inverseMatrix() {
        if (!isInvertible(this.affine)) {
            throw new Error(`${this.constructor.name} matrix is not invertible`);
        }
        return toDOMMatrix(this.affine).inverse();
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

    static from() {
        throw new Error(`from not implemented for transform`);
    }
}
