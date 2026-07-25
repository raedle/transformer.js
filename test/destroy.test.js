import { describe, it, expect, afterEach } from 'vitest';
import Transformer from '../src/transformer';
import { bind } from '../src/extensions/bind';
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

    it('removes every expando it set (B1, B3)', () => {
        const node = el(null);
        const transformer = new Transformer(node);

        expect(node.transformer).toBe(transformer);

        transformer.destroy();

        expect(node.transformer).toBeUndefined();
        expect(node.renderTransform).toBeUndefined();
        expect(node.scaleTransform).toBeUndefined();
        expect(node.rotateTransform).toBeUndefined();
        expect(node.translateTransform).toBeUndefined();
        expect(node.transformerBinding).toBeUndefined();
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
