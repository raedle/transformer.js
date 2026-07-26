import { describe, it, expect } from 'vitest';
import TranslateTransform from '../src/transforms/translate-transform';
import RotateTransform from '../src/transforms/rotate-transform';
import ScaleTransform from '../src/transforms/scale-transform';
import TransformGroup from '../src/transforms/transform-group';
import { identity, toDOMMatrix } from '../src/utils/affine';
import { expectMatrixClose } from './helpers';

describe('TransformGroup', () => {

    it('apply then unapply is a no-op', () => {
        const group = new TransformGroup();
        group.add(new RotateTransform(35));
        group.add(new ScaleTransform(2, 2));
        group.add(new TranslateTransform(15, -8));

        const m = identity();
        group.apply(m);
        group.unapply(m);

        expectMatrixClose(expect, toDOMMatrix(m), new DOMMatrix());
    });

    it('rejects non-Transform values', () => {
        const group = new TransformGroup();
        expect(() => group.add({})).toThrow();
    });

    // A4: remove() calls this.transforms.contains(...), which is not an Array
    // method (it is `includes`), so it throws TypeError before doing anything.
    // Even past that, indexOf(transform) searches an array of {inverse, transform}
    // wrapper objects and returns -1, so splice(-1, 1) would drop the LAST entry.
    it('removes a transform that is part of the group (A4)', () => {
        const group = new TransformGroup();
        const rotate = new RotateTransform(35);
        const translate = new TranslateTransform(15, -8);
        group.add(rotate);
        group.add(translate);

        group.remove(rotate);

        expect(group.transforms).toHaveLength(1);
        expect(group.transforms[0].transform).toBe(translate);
    });

    it('throws when removing a transform that is not in the group (A4)', () => {
        const group = new TransformGroup();
        group.add(new RotateTransform(35));

        expect(() => group.remove(new TranslateTransform(1, 1))).toThrow(
            /not part of this transform group/
        );
    });
});
