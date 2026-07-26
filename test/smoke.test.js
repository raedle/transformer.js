import { describe, it, expect } from 'vitest';
import { toCss } from '../src/utils/matrix';
import * as lib from '../src/index';

describe('harness', () => {

    it('runs in a real browser with a real DOMMatrix', () => {
        expect(typeof DOMMatrix).toBe('function');
        expect(typeof DOMPoint).toBe('function');
        expect(new DOMMatrix().isIdentity).toBe(true);
    });

    it('can import the library source as ESM', () => {
        expect(toCss(new DOMMatrix())).toBe('none');
    });

    // A6: Transformer was imported by index.js but left out of the export block, so
    // the library's central class was unreachable. D20: Transform was never exported
    // either, so it could not be subclassed or used as a TransformGroup type filter.
    it('exports Transformer and Transform from the entry point (A6, D20)', () => {
        expect(typeof lib.Transformer).toBe('function');
        expect(typeof lib.Transform).toBe('function');
        expect(typeof lib.bind).toBe('function');
        expect(typeof lib.interact).toBe('function');
        expect(lib.interactive).toBe(lib.interact);
        expect(lib.hammerize).toBe(lib.interact);
        expect(typeof lib.matrix.fromElement).toBe('function');
    });
});
