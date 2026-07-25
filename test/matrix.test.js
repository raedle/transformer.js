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
