const assert = require('node:assert/strict');
const test = require('node:test');

const {
    createBrowserEnvironment,
    createElement
} = require('./helpers/browser-environment');

function createHammer() {
    class Recognizer {
        recognizeWith() {
            return this;
        }
    }

    class Manager {
        constructor(element) {
            this.element = element;
            this.handlers = new Map();
            this.recognizers = [];
            this.destroyed = false;
            Manager.instances.push(this);
        }

        add(recognizer) {
            this.recognizers.push(recognizer);
            return recognizer;
        }

        on(types, handler) {
            types.split(' ').forEach(type => {
                const handlers = this.handlers.get(type) || [];
                handlers.push(handler);
                this.handlers.set(type, handlers);
            });
        }

        emit(type, event) {
            (this.handlers.get(type) || []).forEach(handler => handler(Object.assign({
                type,
                target: this.element
            }, event)));
        }

        destroy() {
            this.destroyed = true;
            this.handlers.clear();
        }
    }
    Manager.instances = [];

    return {
        Manager,
        Pan: Recognizer,
        Pinch: Recognizer,
        Rotate: Recognizer
    };
}

async function finishHammerize(binding, animationFrames) {
    await new Promise(resolve => setTimeout(resolve, 0));
    animationFrames.shift()();
    return binding;
}

test('hammerize is single-instance and removes all integration state', async () => {
    const Hammer = createHammer();
    const { animationFrames, api } = createBrowserEnvironment();
    const element = createElement(createElement());
    const transformer = await finishHammerize(api.hammerize(element, { Hammer }), animationFrames);
    const repeated = await api.hammerize(element, { Hammer });

    assert.equal(repeated, transformer);
    assert.equal(Hammer.Manager.instances.length, 1);
    assert.equal(element.eventListenerCount('wheel'), 1);

    transformer.destroy();
    transformer.destroy();

    assert.equal(Hammer.Manager.instances[0].destroyed, true);
    assert.equal(element.eventListenerCount('wheel'), 0);
    assert.equal(element.transformer, undefined);
    assert.equal(element.renderTransform, undefined);
    assert.equal(element.scaleTransform, undefined);
});

test('concurrent hammerize calls share one integration', async () => {
    const Hammer = createHammer();
    const { animationFrames, api } = createBrowserEnvironment({ Hammer });
    const element = createElement(createElement());

    const firstBinding = api.hammerize(element);
    const secondBinding = api.hammerize(element);
    await new Promise(resolve => setTimeout(resolve, 0));
    assert.equal(animationFrames.length, 1);
    animationFrames.shift()();

    const [firstTransformer, secondTransformer] = await Promise.all([
        firstBinding,
        secondBinding
    ]);
    assert.equal(firstTransformer, secondTransformer);
    assert.equal(Hammer.Manager.instances.length, 1);
    assert.equal(element.eventListenerCount('wheel'), 1);
    firstTransformer.destroy();
});

test('wheel input uses standard events and respects scale bounds', async () => {
    const Hammer = createHammer();
    const { animationFrames, api } = createBrowserEnvironment({ Hammer });
    const element = createElement(createElement());
    await finishHammerize(api.hammerize(element, {
        minScale: 0.5,
        maxScale: 2
    }), animationFrames);
    let prevented = false;

    element.dispatchEvent({
        type: 'wheel',
        target: element,
        ctrlKey: false,
        clientX: 0,
        clientY: 0,
        deltaMode: 0,
        deltaY: 100000,
        preventDefault: () => { prevented = true; },
        stopPropagation() {}
    });

    assert.equal(prevented, true);
    assert.equal(element.scaleTransform.x, 0.5);
    assert.equal(element.scaleTransform.y, 0.5);
    animationFrames.shift()();
    element.transformer.destroy();
});

test('scale bounds remain absolute across completed wheel bursts', async () => {
    const Hammer = createHammer();
    const { animationFrames, api } = createBrowserEnvironment({ Hammer });
    const element = createElement(createElement());
    const transformer = await finishHammerize(api.hammerize(element, {
        minScale: 0.5,
        maxScale: 2
    }), animationFrames);
    const dispatchZoomIn = () => element.dispatchEvent({
        type: 'wheel',
        target: element,
        ctrlKey: false,
        clientX: 0,
        clientY: 0,
        deltaMode: 0,
        deltaY: -100000,
        preventDefault() {},
        stopPropagation() {}
    });

    dispatchZoomIn();
    transformer.complete();
    dispatchZoomIn();
    animationFrames.shift()();

    assert.equal(transformer.localScale.x, 2);
    assert.equal(transformer.localScale.y, 2);
    transformer.destroy();
});

test('hammerize rejects invalid absolute scale bounds', async () => {
    const { api } = createBrowserEnvironment();
    const element = createElement(createElement());

    await assert.rejects(
        api.hammerize(element, { minScale: 2, maxScale: 1 }),
        /invalid minScale\/maxScale/
    );
    assert.equal(element.transformer, undefined);
});

test('missing Hammer rejects before creating a transformer', async () => {
    const { animationFrames, api } = createBrowserEnvironment();
    const element = createElement(createElement());

    await assert.rejects(api.hammerize(element), /requires Hammer/);
    assert.equal(element.transformer, undefined);
    assert.equal(animationFrames.length, 0);
});

test('Hammer setup failures roll back manager and transformer state', async () => {
    const Hammer = createHammer();
    Hammer.Pan = class Pan {
        constructor() {
            throw new Error('pan setup failed');
        }
    };
    const { animationFrames, api } = createBrowserEnvironment({ Hammer });
    const element = createElement(createElement());
    const binding = api.hammerize(element);
    await new Promise(resolve => setTimeout(resolve, 0));
    animationFrames.shift()();

    await assert.rejects(binding, /pan setup failed/);
    assert.equal(Hammer.Manager.instances[0].destroyed, true);
    assert.equal(element.transformer, undefined);
    assert.equal(element.renderTransform, undefined);
});

test('internal update errors are handled without unhandled rejections', async () => {
    const Hammer = createHammer();
    const errors = [];
    let failUpdate = false;
    const { animationFrames, api } = createBrowserEnvironment({ Hammer });
    const element = createElement(createElement());
    const transformer = await finishHammerize(api.hammerize(element, {
        callback() {
            if (failUpdate) {
                throw new Error('gesture update failed');
            }
            return true;
        },
        onError(error) {
            errors.push(error);
        }
    }), animationFrames);
    const manager = transformer._hammerIntegration.hammerManager;
    failUpdate = true;

    manager.emit('panmove', { target: element, deltaX: 1, deltaY: 1 });
    animationFrames.shift()();
    await new Promise(resolve => setTimeout(resolve, 0));

    assert.equal(errors.length, 1);
    assert.match(errors[0].message, /gesture update failed/);
    transformer.destroy();
});

test('destroying during a gesture update cancels without an unhandled rejection', async () => {
    const Hammer = createHammer();
    const { animationFrames, api } = createBrowserEnvironment({ Hammer });
    const element = createElement(createElement());
    const transformer = await finishHammerize(api.hammerize(element), animationFrames);
    const manager = transformer._hammerIntegration.hammerManager;

    manager.emit('panmove', { target: element, deltaX: 1, deltaY: 1 });
    transformer.destroy();
    await new Promise(resolve => setTimeout(resolve, 0));

    assert.equal(animationFrames.length, 0);
    assert.equal(element.transformer, undefined);
});

test('gesture handlers ignore events owned by nested transformers', async () => {
    const Hammer = createHammer();
    const { animationFrames, api } = createBrowserEnvironment({ Hammer });
    const parent = createElement(createElement());
    const child = createElement(parent);
    const parentTransformer = await finishHammerize(api.hammerize(parent), animationFrames);
    await finishHammerize(api.hammerize(child), animationFrames);
    const manager = parentTransformer._hammerIntegration.hammerManager;

    manager.emit('panmove', {
        target: child,
        deltaX: 100,
        deltaY: 100
    });

    assert.equal(parent.translateTransform.x, 0);
    assert.equal(parent.translateTransform.y, 0);
    parentTransformer.destroy();
    child.transformer.destroy();
});

test('simultaneous pinch does not reduce the resulting pan distance', async () => {
    const Hammer = createHammer();
    const { animationFrames, api } = createBrowserEnvironment({
        Hammer,
        getComputedStyle: () => ({
            transform: 'matrix(2, 0, 0, 2, 0, 0)',
            transformOrigin: '0 0'
        })
    });
    const element = createElement(createElement());
    const transformer = await finishHammerize(api.hammerize(element), animationFrames);
    const manager = transformer._hammerIntegration.hammerManager;
    element.scaleTransform.set(2, 2);

    manager.emit('panstart', {
        target: element,
        deltaX: 0,
        deltaY: 0
    });
    manager.emit('panmove', {
        target: element,
        deltaX: 10,
        deltaY: 0
    });

    assert.equal(element.translateTransform.x, 5);
    const translatedOrigin = transformer.fromLocalToGlobal(new api.Point(0, 0));
    assert.equal(translatedOrigin.x, 10);
    animationFrames.shift()();
    transformer.destroy();
});

test('wheel zoom keeps the point under the cursor fixed', async () => {
    const Hammer = createHammer();
    const { animationFrames, api } = createBrowserEnvironment({
        Hammer,
        getComputedStyle: () => ({
            transform: 'none',
            transformOrigin: '50px 50px'
        })
    });
    const element = createElement(createElement());
    const transformer = await finishHammerize(api.hammerize(element), animationFrames);
    const localCursor = new api.Point(80, 70);
    const beforeZoom = transformer.fromLocalToGlobal(localCursor);

    element.dispatchEvent({
        type: 'wheel',
        target: element,
        ctrlKey: false,
        clientX: beforeZoom.x,
        clientY: beforeZoom.y,
        deltaMode: 0,
        deltaY: -100,
        preventDefault() {},
        stopPropagation() {}
    });
    animationFrames.shift()();

    const afterZoom = transformer.fromLocalToGlobal(localCursor);
    assert.ok(Math.abs(afterZoom.x - beforeZoom.x) < 1e-12);
    assert.ok(Math.abs(afterZoom.y - beforeZoom.y) < 1e-12);
    transformer.destroy();
});

test('consecutive wheel events retain their individual cursor pivots', async () => {
    const Hammer = createHammer();
    const { animationFrames, api } = createBrowserEnvironment({ Hammer });
    const element = createElement(createElement());
    const transformer = await finishHammerize(api.hammerize(element), animationFrames);
    const dispatchWheel = (clientX, clientY) => {
        element.dispatchEvent({
            type: 'wheel',
            target: element,
            ctrlKey: false,
            clientX,
            clientY,
            deltaMode: 0,
            deltaY: -1000,
            preventDefault() {},
            stopPropagation() {}
        });
    };

    dispatchWheel(100, 100);
    const secondCursor = new api.Point(200, 100);
    const localUnderSecondCursor = transformer.fromGlobalToLocal(secondCursor);

    dispatchWheel(secondCursor.x, secondCursor.y);
    animationFrames.shift()();

    const afterSecondZoom = transformer.fromLocalToGlobal(localUnderSecondCursor);
    assert.ok(Math.abs(afterSecondZoom.x - secondCursor.x) < 1e-12);
    assert.ok(Math.abs(afterSecondZoom.y - secondCursor.y) < 1e-12);
    transformer.destroy();
});
