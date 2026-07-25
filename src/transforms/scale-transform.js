import Transform from './transform';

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

        // Column norms. This is a QR-style decomposition without the off-diagonal
        // correction, so it is exact only for T*R*S -- any shear is folded into sy.
        this.set(
            Math.hypot(matrix.a, matrix.b),
            Math.hypot(matrix.c, matrix.d)
        );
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
