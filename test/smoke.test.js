import { describe, it, expect } from 'vitest';
import Matrix from '../src/utils/matrix';

describe('harness', () => {

    it('runs in a real browser with a real DOMMatrix', () => {
        expect(typeof DOMMatrix).toBe('function');
        expect(new DOMMatrix().isIdentity).toBe(true);
    });

    it('can import the library source as ESM', () => {
        expect(Matrix.identity(3).toCss()).toBe('none');
    });
});
