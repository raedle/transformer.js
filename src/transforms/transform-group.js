import Transform from './transform';

/**
 * The transform group can hold multiple transform of type TranslateTransform, RotateTransform,
 * ScaleTransform, SkewTransform, or even another TransformGroup. When the apply function is called, it
 * will apply all added transform in the exact order in which they have been added to the transform
 * group. The unapply function will unapply all transform in the reverse order in which they have been
 * added to the transform group.
 *
 * Note that a group's OWN centerPoint and matrix, inherited from Transform, are unused: apply() and
 * unapply() are overridden here and never call super, so they delegate to the children only. Setting a
 * pivot on a group therefore has no effect — set it on the individual transforms instead. (Changing
 * this would silently alter the composition of every existing group, so it is documented rather than
 * "fixed".)
 *
 * @class TransformGroup
 * @extends {Transform}
 */
export default class TransformGroup extends Transform {

    /**
     * Creates an instance of TransformGroup.
     * 
     * @memberOf TransformGroup
     */
    constructor() {
        super();

        this.transforms = [];
    }

    /**
     * Add a transform (e.g., TranslateTransform, RotateTransform, or ScaleTransform) to the transform
     * group. All transforms will be applied in the order they were added to the transform group. If a
     * transform group is unapplied, it will unapply all transforms in reverse order.
     * 
     * @param {Transform} transform A transform of type Transform (e.g., TranslateTransform, RotateTransform,
     * or ScaleTransform). Eventually, a TransformGroup can also be added.
     * 
     * @throws {Error} Throws an error if transform is not of type Transform.
     * 
     * @memberOf TransformGroup
     */
    add(transform, inverse = false) {

        // Check if transform is of proper type.
        if (!(transform instanceof Transform)) {
            throw new Error(`transform needs to be of type ${Transform.name}`);
        }

        // Add transform to transforms.
        this.transforms.push({
            inverse,
            transform
        });
    }

    /**
     * Remove a transform from this transform group. The transform has to be part of the transform group,
     * otherwise an error will be thrown.
     * 
     * @param {Transform} transform
     * 
     * @throws {Error} Throws an error if transform is not of type Transform and if transform is not part
     * of transform group.
     * 
     * @memberOf TransformGroup
     */
    remove(transform) {

        // Check if transform is of proper type.
        if (!(transform instanceof Transform)) {
            throw new Error(`transform needs to be of type ${Transform.name}`);
        }

        // Transforms are stored as {inverse, transform} wrappers, so the entry has to
        // be located by its transform property rather than by identity on the array.
        const idx = this.transforms.findIndex((entry) => entry.transform === transform);

        // Check if transform is part of transform group.
        if (idx === -1) {
            throw new Error(`transform is not part of this transform group`);
        }

        // Remove transform from transform group.
        this.transforms.splice(idx, 1);
    }

    /**
     * Applies all transforms in the order in which they have been added to this transform group. The
     * TransformGroup#apply function is specified in Transform ({@see Transform#apply}).
     * 
     * @param {any} matrix The matrix to which transforms are applied.
     * 
     * @memberOf TransformGroup
     */
    apply(matrix, type = null) {

        // Apply each transform to the matrix.
        this.transforms.forEach(({
          transform,
            inverse
        }) => {
            if (type && !(transform instanceof type) && !(transform instanceof TransformGroup)) {
                return;
            }
            // console.log('apply inverse=%o transform=%o', inverse, transform.toString());
            inverse ? transform.unapply(matrix, type) : transform.apply(matrix, type);
        });
    }

    /**
     * Unapplies all transforms in reverse order in which they have been added to this transform group. The
     * TransformGroup#unapply function is specified in Transform ({@see Transform#unapply}).
     * 
     * @param {any} matrix The matrix from which the transforms are unapplied.
     * 
     * @memberOf TransformGroup
     */
    unapply(matrix, type = null) {

        // Iterated backwards rather than via slice().reverse(), which allocated two
        // arrays per group per call — 2K-1 of them on every gesture frame.
        for (let i = this.transforms.length - 1; i >= 0; i--) {
            const { transform, inverse } = this.transforms[i];

            if (type && !(transform instanceof type) && !(transform instanceof TransformGroup)) {
                continue;
            }

            if (inverse) {
                transform.apply(matrix, type);
            } else {
                transform.unapply(matrix, type);
            }
        }
    }

    /**
     * Reset transform group.
     * 
     * @memberOf TransformGroup
     */
    reset() {
        this.transforms.forEach(({
          transform
        }) => {
            transform.reset();
        });
    }

    /**
     * Transform group to string.
     * 
     * @returns Transform group in string representation.
     * 
     * @memberOf TransformGroup
     */
    toString() {
        return `${this.constructor.name} [transforms=[${this.transforms.map(({ transform, inverse }) => {
            // Nested groups (and the bare base class) have no `inverse` getter, and
            // reaching for it used to throw. Printing should never throw, so mark the
            // entry instead. Leaf transforms also skip an inversion they do not need.
            return inverse ? `inverse(${transform.toString()})` : transform.toString();
        }).join(", ")}]]`;
    }
}