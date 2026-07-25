const fs = require('fs');
const path = require('path');
const vm = require('vm');

const bundlePath = path.resolve(__dirname, '../../dist/transformer.js');

function createBrowserEnvironment(overrides = {}) {
    const animationFrames = [];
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
            animationFrames.push(callback);
            return animationFrames.length;
        }
    }, overrides);
    const context = {
        clearTimeout,
        console,
        document,
        Promise,
        setTimeout,
        SVGElement: class SVGElement {},
        window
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
    return {
        firstElementChild: null,
        getBoundingClientRect: () => ({ left: 0, top: 0 }),
        insertBefore() {},
        nodeType: 1,
        parentElement,
        querySelector: () => null,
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
