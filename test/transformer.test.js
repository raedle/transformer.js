const assert = require('node:assert/strict');
const test = require('node:test');

const {
    createBrowserEnvironment,
    createElement,
    matrixValues
} = require('./helpers/browser-environment');

async function finishBinding(binding, animationFrames) {
    await new Promise(resolve => setTimeout(resolve, 0));
    animationFrames.shift()();
    return binding;
}

test('bind attaches a transformer and applies its initial matrix', async () => {
    const { animationFrames, api } = createBrowserEnvironment();
    const parent = createElement();
    const element = createElement(parent);
    const binding = api.bind(element);

    await new Promise(resolve => setTimeout(resolve, 0));
    assert.equal(animationFrames.length, 1);
    animationFrames.shift()();

    const transformer = await binding;
    assert.equal(element.transformer, transformer);
    assert.equal(element.style.transform, 'none');
});

test('concurrent bindings share one pending transformer', async () => {
    const { animationFrames, api } = createBrowserEnvironment();
    const element = createElement(createElement());

    const firstBinding = api.bind(element);
    const secondBinding = api.bind(element);

    assert.equal(firstBinding, secondBinding);
    await new Promise(resolve => setTimeout(resolve, 0));
    assert.equal(animationFrames.length, 1);
    animationFrames.shift()();

    const [firstTransformer, secondTransformer] = await Promise.all([
        firstBinding,
        secondBinding
    ]);
    assert.equal(firstTransformer, secondTransformer);
    assert.equal(element.transformer, firstTransformer);
});

test('binding preserves arbitrary 2D affine matrices', async () => {
    const rawTransform = 'matrix(-1, 0.2, 0.5, 1, 10, 20)';
    const { animationFrames, api, window } = createBrowserEnvironment({
        getComputedStyle: () => ({ transform: rawTransform })
    });
    const element = createElement(createElement());
    const transformer = await finishBinding(api.bind(element), animationFrames);

    assert.equal(element.style.transform, rawTransform);
    assert.deepEqual(matrixValues(transformer.getLocalTransformMatrix()), [
        [-1, 0.5, 10],
        [0.2, 1, 20],
        [0, 0, 1]
    ]);
    assert.equal(window.getComputedStyle(element).transform, rawTransform);
});

test('binding absorbs individual CSS transforms without double applying them', async () => {
    const { animationFrames, api } = createBrowserEnvironment({
        getComputedStyle: () => ({
            transform: 'none',
            transformOrigin: '0 0',
            translate: '10px 20px',
            rotate: '90deg',
            scale: '2'
        })
    });
    const element = createElement(createElement());
    const transformer = await finishBinding(api.bind(element), animationFrames);

    assert.equal(element.style.translate, 'none');
    assert.equal(element.style.rotate, 'none');
    assert.equal(element.style.scale, 'none');
    assert.equal(element.style.transform, transformer.getLocalTransformMatrix().toCss());
});

test('completing a render transform merges it into the base matrix', async () => {
    const { animationFrames, api } = createBrowserEnvironment();
    const element = createElement(createElement());
    const transformer = await finishBinding(api.bind(element), animationFrames);
    const renderTransform = new api.TransformGroup();
    const rotate = new api.RotateTransform(30);
    const scale = new api.ScaleTransform(2, 3);
    renderTransform.add(scale);
    renderTransform.add(rotate);
    element.renderTransform = renderTransform;

    const beforeComplete = transformer.getLocalTransformMatrix();
    transformer.complete();
    const afterComplete = transformer.getLocalTransformMatrix();

    assert.deepEqual(matrixValues(afterComplete), matrixValues(beforeComplete));
    assert.equal(rotate.angle, 0);
    assert.equal(scale.x, 1);
    assert.equal(scale.y, 1);
});

test('nested coordinate conversion uses the forward hierarchy matrix', async () => {
    const outer = createElement();
    const parent = createElement(outer);
    const child = createElement(parent);
    parent.computedTransform = 'matrix(1, 0, 0, 1, 10, 0)';
    child.computedTransform = 'matrix(2, 0, 0, 2, 0, 0)';
    parent.getBoundingClientRect = () => ({ left: 10, top: 0, width: 0, height: 0 });
    child.getBoundingClientRect = () => ({ left: 10, top: 0, width: 0, height: 0 });
    const { animationFrames, api } = createBrowserEnvironment({
        getComputedStyle: element => ({ transform: element.computedTransform || 'none' })
    });

    await finishBinding(api.bind(parent), animationFrames);
    const transformer = await finishBinding(api.bind(child), animationFrames);
    const globalPoint = transformer.fromLocalToGlobal(new api.Point(1, 3));
    const localPoint = transformer.fromGlobalToLocal(globalPoint);

    assert.equal(globalPoint.x, 12);
    assert.equal(globalPoint.y, 6);
    assert.ok(Math.abs(localPoint.x - 1) < 1e-12);
    assert.ok(Math.abs(localPoint.y - 3) < 1e-12);
    assert.equal(transformer.globalScale.x, 2);
    assert.equal(transformer.globalScale.y, 2);
});

test('coordinate conversion includes the element layout position', async () => {
    const { animationFrames, api } = createBrowserEnvironment();
    const element = createElement(createElement());
    element.offsetWidth = 200;
    element.offsetHeight = 100;
    element.getBoundingClientRect = () => ({
        left: 100,
        top: 40,
        width: 200,
        height: 100
    });
    const transformer = await finishBinding(api.bind(element), animationFrames);

    const globalPoint = transformer.fromLocalToGlobal(new api.Point(0, 0));
    const localPoint = transformer.fromGlobalToLocal(new api.Point(100, 40));

    assert.equal(globalPoint.x, 100);
    assert.equal(globalPoint.y, 40);
    assert.equal(localPoint.x, 0);
    assert.equal(localPoint.y, 0);
});

test('nested layout positions compose inside parent transforms', async () => {
    const outer = createElement();
    const parent = createElement(outer);
    const child = createElement(parent);
    parent.computedTransform = 'matrix(2, 0, 0, 2, 0, 0)';
    parent.offsetWidth = 100;
    parent.offsetHeight = 100;
    parent.getBoundingClientRect = () => ({ left: 100, top: 20, width: 200, height: 200 });
    child.offsetWidth = 20;
    child.offsetHeight = 20;
    child.getBoundingClientRect = () => ({ left: 200, top: 60, width: 40, height: 40 });
    const { animationFrames, api } = createBrowserEnvironment({
        getComputedStyle: element => ({
            transform: element.computedTransform || 'none',
            transformOrigin: '0 0'
        })
    });

    await finishBinding(api.bind(parent), animationFrames);
    const transformer = await finishBinding(api.bind(child), animationFrames);
    const globalPoint = transformer.fromLocalToGlobal(new api.Point(0, 0));

    assert.equal(globalPoint.x, 200);
    assert.equal(globalPoint.y, 60);
});

test('SVG conversion follows getScreenCTM and writes an inline CSS transform', async () => {
    const { animationFrames, api, context, window } = createBrowserEnvironment();
    const element = new context.SVGElement();
    let attributeWrites = 0;
    Object.assign(element, {
        firstElementChild: null,
        getAttribute: () => 'matrix(1, 0, 0, 1, 10, 0)',
        getBoundingClientRect: () => ({ left: 30, top: 40, width: 20, height: 20 }),
        getScreenCTM: () => ({ a: 2, b: 0, c: 0, d: 2, e: 30, f: 40 }),
        insertBefore() {},
        nodeType: 1,
        offsetHeight: 10,
        offsetWidth: 10,
        parentElement: createElement(),
        querySelector: () => null,
        setAttribute: () => { attributeWrites += 1; },
        style: {},
        transform: {
            baseVal: {
                consolidate: () => ({
                    matrix: { a: 1, b: 0, c: 0, d: 1, e: 10, f: 0 }
                })
            }
        }
    });
    window.getComputedStyle = () => ({
        transform: 'matrix(1, 0, 0, 1, 15, 0)',
        transformOrigin: '0 0'
    });
    const transformer = await finishBinding(api.bind(element), animationFrames);

    const globalPoint = transformer.fromLocalToGlobal(new api.Point(5, 5));

    assert.equal(globalPoint.x, 40);
    assert.equal(globalPoint.y, 50);
    assert.equal(element.style.transform, 'matrix(1, 0, 0, 1, 15, 0)');
    assert.equal(attributeWrites, 0);
});

test('delta conversion includes active render transforms', async () => {
    const { animationFrames, api } = createBrowserEnvironment();
    const element = createElement(createElement());
    const transformer = await finishBinding(api.bind(element), animationFrames);
    const renderTransform = new api.TransformGroup();
    renderTransform.add(new api.ScaleTransform(2, 4));
    element.renderTransform = renderTransform;

    const delta = transformer.fromGlobalToLocalDelta(new api.Point(10, 20));

    assert.equal(delta.x, 5);
    assert.equal(delta.y, 5);
});

test('binding preserves layout styles and accounts for transform origin', async () => {
    const { animationFrames, api } = createBrowserEnvironment({
        getComputedStyle: () => ({
            transform: 'matrix(2, 0, 0, 2, 0, 0)',
            transformOrigin: '10px 20px'
        })
    });
    const element = createElement(createElement());
    element.offsetWidth = 100;
    element.offsetHeight = 100;
    element.getBoundingClientRect = () => ({
        left: -10,
        top: -20,
        width: 200,
        height: 200
    });
    element.style.position = 'relative';
    element.style.transformOrigin = '10px 20px';
    const transformer = await finishBinding(api.bind(element), animationFrames);

    const fixedPoint = transformer.fromLocalToGlobal(new api.Point(10, 20));
    const scaledPoint = transformer.fromLocalToGlobal(new api.Point(11, 20));

    assert.equal(element.style.position, 'relative');
    assert.equal(element.style.transformOrigin, '10px 20px');
    assert.equal(fixedPoint.x, 10);
    assert.equal(fixedPoint.y, 20);
    assert.equal(scaledPoint.x, 12);
    assert.equal(scaledPoint.y, 20);
});

test('coordinate conversion refreshes a dynamic transform origin', async () => {
    let transformOrigin = '10px 20px';
    const { animationFrames, api } = createBrowserEnvironment({
        getComputedStyle: () => ({
            transform: 'matrix(2, 0, 0, 2, 0, 0)',
            transformOrigin
        })
    });
    const element = createElement(createElement());
    element.offsetWidth = 100;
    element.offsetHeight = 100;
    element.getBoundingClientRect = () => ({
        left: -10,
        top: -20,
        width: 200,
        height: 200
    });
    const transformer = await finishBinding(api.bind(element), animationFrames);

    transformOrigin = '30px 40px';
    const fixedPoint = transformer.fromLocalToGlobal(new api.Point(30, 40));
    const renderPoint = transformer.fromGlobalToRender(fixedPoint);

    assert.equal(fixedPoint.x, 30);
    assert.equal(fixedPoint.y, 40);
    assert.equal(renderPoint.x, 0);
    assert.equal(renderPoint.y, 0);
});

test('render coordinates compensate for the CSS transform origin', async () => {
    const { animationFrames, api } = createBrowserEnvironment({
        getComputedStyle: () => ({
            transform: 'matrix(1, 0, 0, 1, 100, 100)',
            transformOrigin: '50px 50px'
        })
    });
    const element = createElement(createElement());
    const transformer = await finishBinding(api.bind(element), animationFrames);
    const localPoint = new api.Point(80, 70);
    const globalPoint = transformer.fromLocalToGlobal(localPoint);

    const renderPoint = transformer.fromGlobalToRender(globalPoint);

    assert.equal(renderPoint.x, 30);
    assert.equal(renderPoint.y, 20);
});

test('updates in one animation frame share a resolving promise', async () => {
    const { animationFrames, api } = createBrowserEnvironment();
    const element = createElement(createElement());
    const transformer = await finishBinding(api.bind(element), animationFrames);

    transformer._matrixTransform.update(new api.Matrix([
        [1, 0, 10],
        [0, 1, 20],
        [0, 0, 1]
    ]));
    const firstUpdate = transformer.reapplyTransforms();
    transformer._matrixTransform.update(new api.Matrix([
        [1, 0, 30],
        [0, 1, 40],
        [0, 0, 1]
    ]));
    const secondUpdate = transformer.reapplyTransforms();

    assert.equal(firstUpdate, secondUpdate);
    assert.equal(animationFrames.length, 1);
    animationFrames.shift()();
    const matrix = await secondUpdate;

    assert.equal(matrix.tx, 30);
    assert.equal(matrix.ty, 40);
    assert.equal(element.style.transform, 'matrix(1, 0, 0, 1, 30, 40)');
});

test('an update callback failure rejects without blocking later updates', async () => {
    let shouldThrow = true;
    const { animationFrames, api } = createBrowserEnvironment();
    const element = createElement(createElement());
    const transformer = await finishBinding(api.bind(element), animationFrames);
    transformer.callback = () => {
        if (shouldThrow) {
            throw new Error('callback failed');
        }
        return true;
    };

    const failedUpdate = transformer.reapplyTransforms();
    const rejection = assert.rejects(failedUpdate, /callback failed/);
    animationFrames.shift()();
    await rejection;

    shouldThrow = false;
    const update = transformer.reapplyTransforms();
    animationFrames.shift()();
    await update;
});

test('binding failures reject and remove partial element state', async () => {
    const { animationFrames, api } = createBrowserEnvironment({
        getComputedStyle: () => ({
            transform: 'matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)',
            transformOrigin: '0 0'
        })
    });
    const element = createElement(createElement());
    const binding = api.bind(element);

    await assert.rejects(binding, /2D transforms only/);
    assert.equal(animationFrames.length, 0);
    assert.equal(element.transformer, undefined);
});

test('debug initialization failures never publish a partial transformer', async () => {
    const { api } = createBrowserEnvironment();
    const element = createElement(createElement());
    element.querySelector = () => {
        throw new Error('debug setup failed');
    };

    await assert.rejects(api.bind(element, undefined, true), /debug setup failed/);
    assert.equal(element.transformer, undefined);
});

test('detached elements reject through the bind promise', async () => {
    const { api } = createBrowserEnvironment();
    const element = createElement();

    await assert.rejects(api.bind(element), /no parent element/);
    assert.equal(element.transformer, undefined);
});

test('destroy cancels pending updates and allows a fresh binding', async () => {
    const { animationFrames, api } = createBrowserEnvironment();
    const element = createElement(createElement());
    const transformer = await finishBinding(api.bind(element), animationFrames);
    const pendingUpdate = transformer.reapplyTransforms();
    const rejection = assert.rejects(pendingUpdate, /was destroyed/);

    transformer.destroy();
    transformer.destroy();

    assert.equal(animationFrames.length, 0);
    assert.equal(element.transformer, undefined);
    await rejection;

    const rebound = api.bind(element);
    const nextTransformer = await finishBinding(rebound, animationFrames);
    assert.notEqual(nextTransformer, transformer);
    assert.equal(element.transformer, nextTransformer);
});
