import Matrix from '../utils/matrix';
import Transform from './transform';

/**
 * A transform backed by an arbitrary 2D affine matrix.
 */
export default class MatrixTransform extends Transform {

    constructor(matrix = Matrix.identity(3)) {
        super();
        this.update(matrix);
    }

    update(matrix) {
        if (!(matrix instanceof Matrix)) {
            throw new Error(`matrix needs to be of type ${Matrix.name}`);
        }

        if (matrix.rows !== 3 || matrix.columns !== 3) {
            throw new Error(`matrix transform requires a 3x3 matrix`);
        }

        this.matrix = matrix.copy();
    }

    get inverse() {
        return this.copyCenterPointTo(new MatrixTransform(this.matrix.inverse));
    }

    reset() {
        this.update(Matrix.identity(3));
        super.reset();
    }

    static from(matrix) {
        return new MatrixTransform(matrix);
    }

    toString() {
        return `${this.constructor.name} [matrix=${this.matrix.toJSON()}]`;
    }
}
