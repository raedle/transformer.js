const assert = require('node:assert/strict');
const test = require('node:test');

const {
    createBrowserEnvironment,
    createElement
} = require('./helpers/browser-environment');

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
