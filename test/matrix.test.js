const assert = require('node:assert/strict');
const test = require('node:test');

const {
    createBrowserEnvironment,
    matrixValues
} = require('./helpers/browser-environment');

function assertMatrixClose(actual, expected, epsilon = 1e-12) {
    const actualValues = matrixValues(actual);
    const expectedValues = matrixValues(expected);

    expectedValues.forEach((row, rowIndex) => {
        row.forEach((value, columnIndex) => {
            assert.ok(
                Math.abs(actualValues[rowIndex][columnIndex] - value) < epsilon,
                `matrix value at ${rowIndex},${columnIndex} differs`
            );
        });
    });
}

test('the browser bundle exposes the documented transform primitives', () => {
    const { api } = createBrowserEnvironment();

    assert.deepEqual(Object.keys(api).sort(), [
        'Matrix',
        'MatrixTransform',
        'Point',
        'RotateTransform',
        'ScaleTransform',
        'TransformGroup',
        'Transformer',
        'TranslateTransform',
        'bind',
        'hammerize'
    ].sort());
    assert.equal(api.Transformer.version, require('../package.json').version);
});

test('matrix composition and inversion round trip', () => {
    const { api } = createBrowserEnvironment();
    const matrix = api.Matrix.identity(3);

    matrix.translate(10, 20);
    matrix.rotate(90);
    matrix.scale(2, 3);

    const product = matrix.multiply(matrix.inverse);
    assertMatrixClose(product, api.Matrix.identity(3));
});

test('transform groups apply and unapply their transforms', () => {
    const { api } = createBrowserEnvironment();
    const group = new api.TransformGroup();
    const matrix = api.Matrix.identity(3);

    group.add(new api.RotateTransform(90));
    group.add(new api.ScaleTransform(2, 2));
    group.add(new api.TranslateTransform(10, 20));
    group.apply(matrix);
    group.unapply(matrix);

    assertMatrixClose(matrix, api.Matrix.identity(3));
});

test('matrix3d values are parsed without treating the function name as data', () => {
    const { api, window } = createBrowserEnvironment();
    window.getComputedStyle = () => ({
        transform: 'matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 10, 20, 30, 1)'
    });

    const matrix = api.Matrix.from({ nodeType: 1 });

    assert.deepEqual(matrixValues(matrix), [
        [1, 0, 0, 10],
        [0, 1, 0, 20],
        [0, 0, 1, 30],
        [0, 0, 0, 1]
    ]);
    assert.equal(matrix.toCss(false), window.getComputedStyle().transform);
});

test('CSS matrix fallback accepts scientific notation', () => {
    const { api, window } = createBrowserEnvironment();
    window.getComputedStyle = () => ({
        transform: 'matrix(1, 0, 0, 1, 1e-7, -2e-7)'
    });

    const matrix = api.Matrix.from({ nodeType: 1 });

    assert.deepEqual(matrixValues(matrix), [
        [1, 0, 1e-7],
        [0, 1, -2e-7],
        [0, 0, 1]
    ]);
});

test('individual CSS transforms compose before the transform property', () => {
    const { api, window } = createBrowserEnvironment();
    const element = {
        nodeType: 1,
        offsetHeight: 200,
        offsetWidth: 400
    };
    window.getComputedStyle = () => ({
        transform: 'matrix(1, 0, 0, 1, 5, 6)',
        translate: '25% 10%',
        rotate: '0.25turn',
        scale: '2 3'
    });
    const expected = api.Matrix.identity(3);
    expected.translate(100, 20);
    expected.rotate(90);
    expected.scale(2, 3);
    expected.translate(5, 6);

    const matrix = api.Matrix.from(element);

    assertMatrixClose(matrix, expected);
});

test('SVG parsing prefers the effective CSS transform over its attribute', () => {
    const { api, context, window } = createBrowserEnvironment();
    const element = new context.SVGElement();
    element.style = {};
    element.offsetHeight = 0;
    element.offsetWidth = 0;
    element.getAttribute = () => 'matrix(1, 0, 0, 1, 10, 0)';
    element.transform = {
        baseVal: {
            consolidate: () => ({
                matrix: { a: 1, b: 0, c: 0, d: 1, e: 10, f: 0 }
            })
        }
    };
    window.getComputedStyle = () => ({
        transform: 'matrix(1, 0, 0, 1, 30, 0)'
    });

    const matrix = api.Matrix.from(element);

    assert.equal(matrix.tx, 30);
});

test('rectangular matrices can be multiplied when their inner dimensions match', () => {
    const { api } = createBrowserEnvironment();
    const left = new api.Matrix([
        [1, 2, 3],
        [4, 5, 6]
    ]);
    const right = new api.Matrix([
        [1, 2, 3, 4],
        [5, 6, 7, 8],
        [9, 10, 11, 12]
    ]);

    assert.deepEqual(matrixValues(left.multiply(right)), [
        [38, 44, 50, 56],
        [83, 98, 113, 128]
    ]);
});

test('matrix construction rejects empty, ragged, and non-numeric data', () => {
    const { api } = createBrowserEnvironment();

    assert.throws(() => new api.Matrix([]), /at least one row and column/);
    assert.throws(() => new api.Matrix([[1], [2, 3]]), /equal length/);
    assert.throws(() => new api.Matrix([[1, '2']]), /finite numbers/);
});

test('repeated operations retain enough precision for interactive transforms', () => {
    const { api } = createBrowserEnvironment();
    const matrix = api.Matrix.identity(3);

    for (let index = 0; index < 1000; index += 1) {
        matrix.rotate(0.1);
    }

    assert.ok(Math.abs(matrix.angle - 100) < 1e-10);
});

test('transform groups remove transforms by identity', () => {
    const { api } = createBrowserEnvironment();
    const group = new api.TransformGroup();
    const first = new api.TranslateTransform(1, 2);
    const second = new api.TranslateTransform(3, 4);
    group.add(first);
    group.add(second, true);

    group.remove(first);

    assert.equal(group.transforms.length, 1);
    assert.equal(group.transforms[0].transform, second);
    assert.throws(() => group.remove(first), /not part/);
});

test('inverse transforms preserve pivots and reflection signs', () => {
    const { api } = createBrowserEnvironment();
    const transforms = [
        new api.TranslateTransform(12, -8),
        new api.RotateTransform(37),
        new api.ScaleTransform(-2, 3),
        new api.MatrixTransform(new api.Matrix([
            [1, 0.25, 5],
            [0.5, 1, -4],
            [0, 0, 1]
        ]))
    ];

    transforms.forEach(transform => {
        transform.centerPoint.x = 10;
        transform.centerPoint.y = 20;
        const matrix = api.Matrix.identity(3);

        transform.apply(matrix);
        transform.inverse.apply(matrix);

        assertMatrixClose(matrix, api.Matrix.identity(3));
    });
});

test('zero scale reports a clear inversion error', () => {
    const { api } = createBrowserEnvironment();

    assert.throws(() => new api.ScaleTransform(0, 1).inverse, /not invertible/);
});
