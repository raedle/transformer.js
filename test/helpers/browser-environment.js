const fs = require('fs');
const path = require('path');
const vm = require('vm');

const bundlePath = path.resolve(__dirname, '../../dist/transformer.js');

function createBrowserEnvironment(overrides = {}) {
    const animationFrames = [];
    let nextAnimationFrameId = 1;
    const document = {
        body: {
            getBoundingClientRect: () => ({ left: 0, top: 0 })
        },
        createElement: () => ({
            setAttribute() {}
        })
    };
    const window = Object.assign({
        Promise,
        document,
        getComputedStyle: () => ({ transform: 'none' }),
        requestAnimationFrame: callback => {
            const animationFrameId = nextAnimationFrameId;
            nextAnimationFrameId += 1;
            callback.animationFrameId = animationFrameId;
            animationFrames.push(callback);
            return animationFrameId;
        },
        cancelAnimationFrame: animationFrameId => {
            const index = animationFrames.findIndex(callback => (
                callback.animationFrameId === animationFrameId
            ));
            if (index >= 0) {
                animationFrames.splice(index, 1);
            }
        }
    }, overrides);
    const context = {
        clearTimeout,
        console,
        document,
        Promise,
        setTimeout,
        SVGElement: class SVGElement {},
        window,
        self: window
    };

    vm.runInNewContext(fs.readFileSync(bundlePath, 'utf8'), context, {
        filename: bundlePath
    });

    return {
        animationFrames,
        api: window.Transformer,
        context,
        window
    };
}

function createElement(parentElement = null) {
    const eventListeners = new Map();

    return {
        addEventListener(type, listener) {
            const listeners = eventListeners.get(type) || [];
            listeners.push(listener);
            eventListeners.set(type, listeners);
        },
        dispatchEvent(event) {
            (eventListeners.get(event.type) || []).slice().forEach(listener => listener(event));
        },
        eventListenerCount(type) {
            return (eventListeners.get(type) || []).length;
        },
        firstElementChild: null,
        getBoundingClientRect: () => ({ left: 0, top: 0 }),
        insertBefore() {},
        nodeType: 1,
        offsetHeight: 0,
        offsetWidth: 0,
        parentElement,
        querySelector: () => null,
        removeEventListener(type, listener) {
            const listeners = eventListeners.get(type) || [];
            eventListeners.set(type, listeners.filter(candidate => candidate !== listener));
        },
        style: {}
    };
}

function matrixValues(matrix) {
    return JSON.parse(JSON.stringify(matrix.matrix));
}

module.exports = {
    createBrowserEnvironment,
    createElement,
    matrixValues
};
