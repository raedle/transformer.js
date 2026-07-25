const assert = require('node:assert/strict');
const test = require('node:test');

const {
    createBrowserEnvironment,
    matrixValues
} = require('./helpers/browser-environment');

test('the browser bundle exposes the documented transform primitives', () => {
    const { api } = createBrowserEnvironment();

    assert.deepEqual(Object.keys(api).sort(), [
        'Matrix',
        'Point',
        'RotateTransform',
        'ScaleTransform',
        'TransformGroup',
        'TranslateTransform',
        'bind',
        'hammerize'
    ].sort());
});

test('matrix composition and inversion round trip', () => {
    const { api } = createBrowserEnvironment();
    const matrix = api.Matrix.identity(3);

    matrix.translate(10, 20);
    matrix.rotate(90);
    matrix.scale(2, 3);

    const product = matrix.multiply(matrix.inverse);
    assert.deepEqual(matrixValues(product), matrixValues(api.Matrix.identity(3)));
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

    assert.deepEqual(matrixValues(matrix), matrixValues(api.Matrix.identity(3)));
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
