/**
 * The matrix class provides convenient functions for affine transformations, e.g., translate, rotate,
 * and scale. It also offers functions like matrix multiplication or creating an inverse matrix.
 * 
 * @class Matrix
 */
export default class Matrix {

    /**
     * Creates an instance of Matrix. The matrix needs to be a two-dimensional array. The first index will
     * be rows and the second index will be columns. The array needs to be in a n x m format. For example,
     * an array [[1, 2, 3], [4, 5, 6], [7, 8 ,9]] will result in the following matrix:
     * 
     * 1   2   3
     * 4   5   6
     * 7   8   9
     * 
     * @param {any} M A two-dimensional array.
     * 
     * @memberOf Matrix
     */
    constructor(M) {

        if (typeof M === 'undefined' || !Array.isArray(M)) {
            throw new Error(`first parameter needs to be a two-dimensional array`);
        }
        this.matrix = M;
    }

    /**
     * Sets the matrix. The matrix needs to be a two-dimensional array. The first index will be rows and
     * the second index will be columns. The array needs to be in a n x m format.
     * 
     * @memberOf Matrix
     */
    set matrix(matrix) {
        if (matrix.length === 0 || !matrix.every(row => Array.isArray(row) && row.length > 0)) {
            throw new Error(`matrix needs to contain at least one row and column`);
        }

        const columns = matrix[0].length;
        if (!matrix.every(row => row.length === columns)) {
            throw new Error(`matrix rows need to have equal length`);
        }

        if (!matrix.every(row => row.every(value => typeof value === 'number' && Number.isFinite(value)))) {
            throw new Error(`matrix values need to be finite numbers`);
        }

        this._matrix = matrix;
        this._rows = matrix.length;
        this._columns = columns;
    }

    /**
     * Returns the matrix as a two-dimensional array.
     * 
     * @memberOf Matrix
     */
    get matrix() {
        return this._matrix;
    }

    /**
     * Returns number of rows of matrix.
     * 
     * @readonly
     * 
     * @memberOf Matrix
     */
    get rows() {
        return this._rows;
    }

    /**
     * Returns number of columns of matrix.
     * 
     * @readonly
     * 
     * @memberOf Matrix
     */
    get columns() {
        return this._columns;
    }

    get a() {
        return this.matrix[0][0];
    }

    get b() {
        return this.matrix[1][0];
    }

    get c() {
        return this.matrix[0][1];
    }

    get d() {
        return this.matrix[1][1];
    }

    get tx() {
        return this.matrix[0][2];
    }

    get ty() {
        return this.matrix[1][2];
    }

    get angle() {
        const rad = Math.atan2(this.b, this.a);
        return (rad * 180) / Math.PI;
    }

    get scaleX() {
        return this.a;
    }

    get scaleY() {
        return this.d;
    }

    /**
     * Translates the matrix by tx and ty.
     * 
     * @param {Number} tx The translation value in x.
     * @param {Number} ty The translation value in y.
     * 
     * @memberOf Matrix
     */
    translate(tx, ty, truncate = false) {
        const M = this.multiply(new Matrix([
            [1, 0, tx],
            [0, 1, ty],
            [0, 0, 1],
        ]), truncate).matrix;

        this.matrix = M;
    }

    /**
     * Rotates the matrix by angle. The rotation value has to be in degrees.
     * 
     * @param {Number} angle The rotation value in degrees.
     * 
     * @memberOf Matrix
     */
    rotate(angle, truncate = false) {
        const rad = angle * (Math.PI / 180);
        const costheta = Math.cos(rad);
        const sintheta = Math.sin(rad);

        const M = this.multiply(new Matrix([
            [costheta, -sintheta, 0],
            [sintheta, costheta, 0],
            [0, 0, 1],
        ]), truncate).matrix;

        this.matrix = M;
    }

    /**
     * Scales the matrix by sx and sy.
     * 
     * @param {Number} sx The scale value in x.
     * @param {Number} sy The scale value in y.
     * 
     * @memberOf Matrix
     */
    scale(sx, sy, truncate = false) {
        const M = this.multiply(new Matrix([
            [sx, 0, 0],
            [0, sy, 0],
            [0, 0, 1],
        ]), truncate).matrix;

        this.matrix = M;
    }

    /**
     * Skwes the matrix in degX and degY.
     * 
     * @param {Number} degX The skew value in x in degrees.
     * @param {Number} degY The skew value in y in degrees.
     * 
     * @memberOf Matrix
     */
    skew(degX, degY, truncate = false) {
        const radX = degX * (Math.PI / 180);
        const radY = degY * (Math.PI / 180);
        const x = Math.tan(radX);
        const y = Math.tan(radY);

        const M = this.multiply(new Matrix([
            [1, x, 0],
            [y, 1, 0],
            [0, 0, 1],
        ]), truncate).matrix;

        this.matrix = M;
    }

    /**
     * Multiplies a given matrix with this matrix and returns the result as new matrix instance. In order
     * to perform the matrix multiplication, rows of matrix M1 need to match columns of matrix M2 as well
     * as columns of matrix M1 need to match rows of matrix M2.
     * 
     * @param {any} M The matrix used to multiply with this matrix.
     * @returns The multipied matrix.
     * 
     * @memberOf Matrix
     */
    multiply(M, truncate = false) {
        if (!(M instanceof Matrix)) {
            throw new Error(`matrix needs to be of type ${Matrix.name}`);
        }

        if (this.columns !== M.rows) {
            throw new Error(`cannot multiply matrices because the left columns do not match the right rows`);
        }

        const m = [];
        const m1 = this.matrix;
        const m2 = M.matrix;
        for (let i = 0; i < m1.length; i++) {
            m[i] = [];
            for (let j = 0; j < m2[0].length; j++) {
                let sum = 0;
                for (let k = 0; k < m1[0].length; k++) {
                    sum += m1[i][k] * m2[k][j];
                }
                // m[i][j] = sum;
                m[i][j] = truncate ? parseFloat(sum.toFixed(3)) : sum;
            }
        }

        return new Matrix(m);
    }

    /**
     * Multiplies this matrix by the given matrix and replaces this matrix by the resulting matrix.
     * 
     * @param {any} The matrix used to multiply with this matrix.
     * 
     * @memberOf Matrix
     */
    multiplyBy(M) {
        // const m = this.multiply(M).matrix;
        const m = M.multiply(this).matrix;
        this.matrix = m;
    }

    /**
     * Creates a copy of the matrix.
     * 
     * @returns The copy of this matrix.
     * 
     * @memberOf Matrix
     */
    copy() {
        const m = this.matrix;
        const copyM = JSON.parse(JSON.stringify(m));
        return new Matrix(copyM);
    }

    /**
     * Returns the inverse matrix of this matrix.
     * 
     * http://blog.acipo.com/matrix-inversion-in-javascript/
     * 
     * @readonly
     * 
     * @memberOf Matrix
     */
    get inverse() {
        if (this.rows !== this.columns) {
            throw new Error(`matrix is not squared`);
        }

        const dimension = this.rows;
        const working = this.matrix.map(row => row.slice());
        const inverse = Matrix.identity(dimension).matrix;

        for (let column = 0; column < dimension; column += 1) {
            let pivotRow = column;
            for (let row = column + 1; row < dimension; row += 1) {
                if (Math.abs(working[row][column]) > Math.abs(working[pivotRow][column])) {
                    pivotRow = row;
                }
            }

            if (working[pivotRow][column] === 0) {
                throw new Error(`matrix is not invertible`);
            }

            if (pivotRow !== column) {
                [working[column], working[pivotRow]] = [working[pivotRow], working[column]];
                [inverse[column], inverse[pivotRow]] = [inverse[pivotRow], inverse[column]];
            }

            const pivot = working[column][column];
            for (let index = 0; index < dimension; index += 1) {
                working[column][index] /= pivot;
                inverse[column][index] /= pivot;
            }

            for (let row = 0; row < dimension; row += 1) {
                if (row === column) {
                    continue;
                }

                const factor = working[row][column];
                for (let index = 0; index < dimension; index += 1) {
                    working[row][index] -= factor * working[column][index];
                    inverse[row][index] -= factor * inverse[column][index];
                }
            }
        }

        return new Matrix(inverse);
    }

    toJSON() {
        return JSON.stringify(this.matrix);
    }

    static fromJSON(json) {
        const matrix = JSON.parse(json);
        return new Matrix(matrix);
    }

    /**
     * Converts the matrix to a CSS matrix transform. It respects whether the matrix should be a
     * CSS matrix() or CSS matrix3d().
     * 
     * @returns The CSS transform.
     * 
     * @memberOf Matrix
     */
    toCss(fixed = false) {

        const M = this.matrix;

        const getFixedValue = (row, column) => {
            if (fixed) {
                return parseFloat(M[row][column].toFixed(3));
            }
            return M[row][column];
        };

        if (this.rows === 3 && this.columns === 3) {
            if (this.equals(Matrix.identity(3))) {
                return "none";
            }

            const a = getFixedValue(0, 0);
            const b = getFixedValue(1, 0);
            const c = getFixedValue(0, 1);
            const d = getFixedValue(1, 1);
            const tx = getFixedValue(0, 2);
            const ty = getFixedValue(1, 2);

            return `matrix(${a}, ${b}, ${c}, ${d}, ${tx}, ${ty})`;
        }

        if (this.rows !== 4 || this.columns !== 4) {
            throw new Error(`CSS transforms require a 3x3 or 4x4 matrix`);
        }

        if (this.equals(Matrix.identity(4))) {
            return "none";
        }

        const a1 = getFixedValue(0, 0);
        const b1 = getFixedValue(1, 0);
        const c1 = getFixedValue(2, 0);
        const d1 = getFixedValue(3, 0);
        const a2 = getFixedValue(0, 1);
        const b2 = getFixedValue(1, 1);
        const c2 = getFixedValue(2, 1);
        const d2 = getFixedValue(3, 1);
        const a3 = getFixedValue(0, 2);
        const b3 = getFixedValue(1, 2);
        const c3 = getFixedValue(2, 2);
        const d3 = getFixedValue(3, 2);
        const a4 = getFixedValue(0, 3);
        const b4 = getFixedValue(1, 3);
        const c4 = getFixedValue(2, 3);
        const d4 = getFixedValue(3, 3);

        return `matrix3d(${a1}, ${b1}, ${c1}, ${d1}, ${a2}, ${b2}, ${c2}, ${d2}, ${a3}, ${b3}, ${c3}, ${d3}, ${a4}, ${b4}, ${c4}, ${d4})`;
    }

    /**
     * Returns true if matrix M equals to this matrix.
     * 
     * @param {any} M A matrix to compare to.
     * @returns True if this matrix and matrix M are equal.
     * 
     * @memberOf Matrix
     */
    equals(M) {
        return Matrix.equals(this, M);
    }

    /**
     * Returns true if both matrix have the same matrix values, false otherwise.
     * 
     * @static
     * @param {any} M1 Matrix 1.
     * @param {any} M2 Matrix 2.
     * @returns True if matrix M1 and M2 are equal.
     * 
     * @memberOf Matrix
     */
    static equals(M1, M2) {
        return JSON.stringify(M1.matrix) === JSON.stringify(M2.matrix);
    }

    /**
     * Creates an n x n identity matrix.
     * 
     * @static
     * @param {any} n The number of rows and columns to create this n x n identity matrix.
     * @returns The identity matrix.
     * 
     * @memberOf Matrix
     */
    static identity(n) {

        let m = [];
        for (let row = 0; row < n; row++) {
            let mRow = m[row] = [];

            for (let col = 0; col < n; col++) {
                mRow[col] = col === row ? 1 : 0;
            }
        }

        return new Matrix(m);
    }

    /**
     * Creates a matrix from a DOM element (e.g., a HTMLElement or a SVGElement).
     * 
     * @static
     * @param {any} element A DOM element from which the matrix is created from.
     * @returns The matrix.
     * 
     * @memberOf Matrix
     */
    static from(element) {
        let rawTransform = "none";
        let individualTransforms = null;

        if (typeof SVGElement !== 'undefined' && element instanceof SVGElement) {
            const computedStyle = window.getComputedStyle(element);
            rawTransform = computedStyle.transform;
            individualTransforms = Matrix.fromIndividualTransforms(computedStyle, element);

            if (!rawTransform || rawTransform === "none") {
                const transformList = element.transform && element.transform.baseVal;
                const consolidatedTransform = transformList && transformList.consolidate();

                if (consolidatedTransform) {
                    rawTransform = Matrix.fromDOMMatrix(
                        consolidatedTransform.matrix,
                        false
                    ).toCss();
                } else {
                    rawTransform = element.getAttribute("transform");
                }
            }
        } else if (element.nodeType === 1) {
            const computedStyle = window.getComputedStyle(element);
            rawTransform = computedStyle.transform;
            individualTransforms = Matrix.fromIndividualTransforms(computedStyle, element);
        }

        let matrix;
        if (!rawTransform || rawTransform === "none") {
            matrix = Matrix.identity(3);
        } else {
            const is3D = rawTransform.trim().indexOf("matrix3d(") === 0;
            const DOMMatrixType = window.DOMMatrixReadOnly || window.DOMMatrix;

            if (DOMMatrixType) {
                try {
                    matrix = Matrix.fromDOMMatrix(new DOMMatrixType(rawTransform), is3D);
                } catch (error) {
                    throw new Error(`cannot parse CSS transform: ${rawTransform}`, {
                        cause: error
                    });
                }
            } else {
                matrix = Matrix.fromCssMatrix(rawTransform);
            }
        }

        return individualTransforms
            ? individualTransforms.multiply(matrix)
            : matrix;
    }

    static fromIndividualTransforms(computedStyle, element) {
        const matrix = Matrix.identity(3);
        const translate = computedStyle.translate;
        const rotate = computedStyle.rotate;
        const scale = computedStyle.scale;

        if (translate && translate !== 'none') {
            const values = translate.trim().split(/\s+/);
            const x = Matrix.parseCssLength(values[0], element.offsetWidth || 0);
            const y = values.length > 1
                ? Matrix.parseCssLength(values[1], element.offsetHeight || 0)
                : 0;
            const z = values.length > 2 ? Matrix.parseCssLength(values[2], 0) : 0;
            if (z !== 0) {
                throw new Error(`3D individual translate is not supported`);
            }
            matrix.translate(x, y);
        }

        if (rotate && rotate !== 'none') {
            const values = rotate.trim().split(/\s+/);
            let angleValue = values[values.length - 1];
            const axis = values.slice(0, -1).join(' ');
            if (axis && axis !== 'z' && axis !== '0 0 1') {
                throw new Error(`3D individual rotate is not supported`);
            }
            matrix.rotate(Matrix.parseCssAngle(angleValue));
        }

        if (scale && scale !== 'none') {
            const values = scale.trim().split(/\s+/).map(value => Number(value));
            if (values.some(value => !Number.isFinite(value))) {
                throw new Error(`cannot parse individual scale: ${scale}`);
            }
            if (values.length > 2 && values[2] !== 1) {
                throw new Error(`3D individual scale is not supported`);
            }
            matrix.scale(values[0], values.length > 1 ? values[1] : values[0]);
        }

        return matrix.equals(Matrix.identity(3)) ? null : matrix;
    }

    static parseCssLength(value, percentageReference) {
        const match = /^([-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)(px|%)?$/i.exec(value);
        if (!match) {
            throw new Error(`cannot parse CSS length: ${value}`);
        }

        const number = Number(match[1]);
        return match[2] === '%' ? (number / 100) * percentageReference : number;
    }

    static parseCssAngle(value) {
        const match = /^([-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)(deg|grad|rad|turn)$/i.exec(value);
        if (!match) {
            throw new Error(`cannot parse CSS angle: ${value}`);
        }

        const number = Number(match[1]);
        switch (match[2].toLowerCase()) {
            case 'grad': return number * 0.9;
            case 'rad': return number * (180 / Math.PI);
            case 'turn': return number * 360;
            default: return number;
        }
    }

    static fromDOMMatrix(matrix, force3D = false) {
        if (!force3D && matrix.is2D !== false) {
            return new Matrix([
                [matrix.a, matrix.c, matrix.e],
                [matrix.b, matrix.d, matrix.f],
                [0, 0, 1]
            ]);
        }

        return new Matrix([
            [matrix.m11, matrix.m21, matrix.m31, matrix.m41],
            [matrix.m12, matrix.m22, matrix.m32, matrix.m42],
            [matrix.m13, matrix.m23, matrix.m33, matrix.m43],
            [matrix.m14, matrix.m24, matrix.m34, matrix.m44]
        ]);
    }

    static fromCssMatrix(rawTransform) {
        const match = /^(matrix|matrix3d)\((.*)\)$/.exec(rawTransform.trim());

        if (!match) {
            throw new Error(`cannot parse CSS transform: ${rawTransform}`);
        }

        const values = match[2].trim().split(/[\s,]+/).map(value => Number(value));
        const expectedValues = match[1] === 'matrix3d' ? 16 : 6;

        if (values.length !== expectedValues || values.some(value => !Number.isFinite(value))) {
            throw new Error(`cannot parse CSS transform: ${rawTransform}`);
        }

        if (expectedValues === 6) {
            const [a, b, c, d, tx, ty] = values;
            return new Matrix([
                [a, c, tx],
                [b, d, ty],
                [0, 0, 1]
            ]);
        }

        return new Matrix([
            [values[0], values[4], values[8], values[12]],
            [values[1], values[5], values[9], values[13]],
            [values[2], values[6], values[10], values[14]],
            [values[3], values[7], values[11], values[15]]
        ]);
    }

    /**
     * Returns the matrix in a human readable format. 
     * 
     * @returns The matrix in string format.
     * 
     * @memberOf Matrix
     */
    toString() {
        return `Matrix [rows=${this.rows},columns=${this.columns},matrix=${JSON.stringify(this.matrix)}]`;
    }
}
