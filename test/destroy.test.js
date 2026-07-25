import { describe, it, expect, afterEach } from 'vitest';
import Transformer from '../src/transformer';
import { bind } from '../src/extensions/bind';
import { interactive } from '../src/extensions/interactive';
import { el, cleanup } from './helpers';

afterEach(cleanup);

describe('destroy', () => {

    // B1: destroy() used to drop only its own four fields, leaving element.transformer
    // in place. bind() short-circuits on that property, so it handed back the
    // destroyed instance forever and the element could never be re-bound.
    it('allows the element to be bound again afterwards (B1)', async () => {
        const node = el(null);

        const first = await bind(node);
        first.destroy();

        expect(node.transformer).toBeUndefined();

        const second = await bind(node);

        expect(second).not.toBe(first);
        expect(node.transformer).toBe(second);
    });

    // Built with interactive(), not `new Transformer()`: the render-layer expandos are
    // set by the extension, so constructing directly would leave five of the six
    // assertions below trivially true and the test would pass even if destroy() removed
    // nothing but `transformer`.
    it('removes every expando it set (B1, B3)', async () => {
        const node = el(null);
        const transformer = await interactive(node);

        // Guard the premise.
        expect(node.transformer).toBe(transformer);
        expect(node.renderTransform).toBeDefined();
        expect(node.scaleTransform).toBeDefined();
        expect(node.rotateTransform).toBeDefined();
        expect(node.translateTransform).toBeDefined();

        transformer.destroy();

        expect(node.transformer).toBeUndefined();
        expect(node.renderTransform).toBeUndefined();
        expect(node.scaleTransform).toBeUndefined();
        expect(node.rotateTransform).toBeUndefined();
        expect(node.translateTransform).toBeUndefined();
        expect(node.transformerBinding).toBeUndefined();
    });

    // A queued frame dereferences this.element, which destroy() deletes. Destroying
    // mid-gesture (a React/Vue unmount, or removing the node in a pointerup handler)
    // used to throw "Cannot read properties of undefined (reading 'nodeType')".
    it('does not throw from a frame queued before destroy', async () => {
        const node = el(null);
        const transformer = await interactive(node);

        const errors = [];
        const onError = (event) => errors.push(event.message || String(event.reason));
        window.addEventListener('error', onError);
        window.addEventListener('unhandledrejection', onError);

        try {
            node.dispatchEvent(new PointerEvent('pointerdown', {
                pointerId: 1, clientX: 0, clientY: 0, button: 0, bubbles: true
            }));
            node.dispatchEvent(new PointerEvent('pointermove', {
                pointerId: 1, clientX: 40, clientY: 0, bubbles: true
            }));

            // Frame is queued but has not run.
            transformer.destroy();

            await new Promise((resolve) => requestAnimationFrame(
                () => requestAnimationFrame(resolve)
            ));

            expect(errors).toEqual([]);
        } finally {
            window.removeEventListener('error', onError);
            window.removeEventListener('unhandledrejection', onError);
        }
    });

    it('restores the styles it overwrote', () => {
        const node = el(null);
        node.style.position = 'relative';
        node.style.transformOrigin = '50% 50%';

        const transformer = new Transformer(node);
        expect(node.style.position).toBe('absolute');

        transformer.destroy();

        expect(node.style.position).toBe('relative');
        expect(node.style.transformOrigin).toBe('50% 50%');
    });

    it('removes the debug node it created', () => {
        const node = el(null);
        const transformer = new Transformer(node, undefined, true);

        expect(node.querySelector('.transform-origin-point')).not.toBeNull();

        transformer.destroy();

        expect(node.querySelector('.transform-origin-point')).toBeNull();
    });

    it('leaves a debug node it did not create', () => {
        const node = el(null);
        const preexisting = document.createElement('transient');
        preexisting.setAttribute('class', 'transform-origin-point');
        node.appendChild(preexisting);

        const transformer = new Transformer(node, undefined, true);
        transformer.destroy();

        expect(node.querySelector('.transform-origin-point')).toBe(preexisting);
    });

    it('releases its own references', () => {
        const transformer = new Transformer(el(null));
        transformer.destroy();

        expect(transformer.element).toBeUndefined();
        expect(transformer._transforms).toBeUndefined();
    });
});

// Derived from closed PR #11, which refreshed a dynamic transform-origin. That does
// not apply here — this design forces the origin rather than honouring it — but the
// underlying risk is real: a stylesheet rule beating the inline value would silently
// offset every pivot, undetected.
describe('forced transform origin', () => {

    it('wins over a competing stylesheet rule', () => {
        const sheet = document.createElement('style');
        sheet.textContent = '.origin-probe { transform-origin: 50% 50%; }';
        document.head.appendChild(sheet);

        const node = el(null);
        node.className = 'origin-probe';
        node.style.width = '100px';
        node.style.height = '60px';

        try {
            const transformer = new Transformer(node);
            expect(window.getComputedStyle(node).transformOrigin).toBe('0px 0px');
            transformer.destroy();
            // Restored: the stylesheet rule governs again once we let go.
            expect(window.getComputedStyle(node).transformOrigin).toBe('50px 30px');
        } finally {
            document.head.removeChild(sheet);
        }
    });
});
