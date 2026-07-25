import Point from './utils/point';
import Matrix from './utils/matrix';
import MatrixTransform from './transforms/matrix-transform';
import TransformGroup from './transforms/transform-group';
import packageMetadata from '../package.json';

/**
 * The transform stack builds the base object responsible for transforming a DOM element. It takes an
 * element as constructor parameter and binds itself to this element. The transform stack allows push
 * and pop of transforms. A transform is immediately applied on the element and poping will immediately
 * unapply the transform from the element.
 * 
 * @class Transformer
 */
export default class Transformer {

    /**
     * @private
     * @const {string}
     */
    static get version() {
        return packageMetadata.version;
    };

    /**
     * Creates an instance of Transformer. It takes a DOM element as contstructor parameter to which
     * this transform stack will bind itself. The transform stack will receive the elements current 
     * transform as matrix, which will be used to apply transforms.
     * 
     * @param {any} element A DOM element to which transforms will be applied. 
     * 
     * @memberOf Transformer
     */
    constructor(element, callback, debug = false) {

        // Element needs to be in DOM to get its clientWidth and clientHeight.
        if (!element.parentElement) {
            throw new Error(`Element has no parent element. Is the element in the DOM?`);
        }

        // Check if callback is set and if it is a function.
        if (callback && typeof callback !== "function") {
            throw new Error(`callback needs to be a function`);
        }

        this.element = element;
        this.callback = callback;
        this._updatePromise = null;
        this._rejectUpdate = null;
        this._animationFrameId = null;
        this._destroyed = false;
        this._debugElement = null;
        this._transformOrigin = this.getTransformOrigin();

        let matrix = this.getTransformMatrix();

        if (matrix.rows !== 3 || matrix.columns !== 3) {
            throw new Error(`Transformer supports 2D transforms only`);
        }

        this._matrixTransform = MatrixTransform.from(matrix);

        const transformGroup = new TransformGroup();
        transformGroup.add(this._matrixTransform);

        this._transforms = transformGroup;
        this._layoutMatrix = Matrix.identity(3);
        this.refreshLayout();
        this.normalizeIndividualTransforms();

        if (debug) {

            let visualTransformOrigin = this.element.querySelector(':scope > .transform-origin-point');

            if (!visualTransformOrigin) {
                // Create visual transform origin
                visualTransformOrigin = document.createElement("transient");
                visualTransformOrigin.setAttribute("class", "transform-origin-point");

                // append debug element as first child of element
                element.insertBefore(visualTransformOrigin, element.firstElementChild);
                this._debugElement = visualTransformOrigin;
            }
        }

        this.element.transformer = this;
    }

    /**
     * Get transform matrix from element transform.
     * 
     * @returns Element transform matrix.
     * 
     * @memberOf Transformer
     */
    getTransformMatrix() {
        return Matrix.from(this.element);
    }

    /**
     * Returns the element's computed transform origin in local coordinates.
     */
    getTransformOrigin() {
        const computedStyle = window.getComputedStyle(this.element);
        const values = (computedStyle.transformOrigin || '0 0').split(/\s+/);
        const x = parseFloat(values[0]);
        const y = parseFloat(values[1]);

        return new Point(
            Number.isFinite(x) ? x : 0,
            Number.isFinite(y) ? y : 0
        );
    }

    refreshTransformOrigin() {
        this._transformOrigin = this.getTransformOrigin();
        return this._transformOrigin;
    }

    /**
     * Moves individual transform properties into the managed transform matrix.
     */
    normalizeIndividualTransforms() {
        const computedStyle = window.getComputedStyle(this.element);

        ['translate', 'rotate', 'scale'].forEach(property => {
            if (computedStyle[property] && computedStyle[property] !== 'none') {
                this.element.style[property] = 'none';
            }
        });
    }

    /**
     * Refresh transfroms from element transform.
     * 
     * @memberOf Transformer
     */
    refreshTransforms() {
        const matrix = this.getTransformMatrix();
        this._matrixTransform.update(matrix);
        this.refreshLayout();
    }

    /**
     * Refreshes the element's layout transform relative to its closest bound ancestor.
     */
    refreshLayout() {
        const parentTransformer = this.getParentTransformer();
        const parentMatrix = parentTransformer
            ? parentTransformer.getGlobalTransformMatrix()
            : Matrix.identity(3);
        const isSvg = typeof SVGElement !== 'undefined' && this.element instanceof SVGElement;

        if (isSvg && typeof this.element.getScreenCTM === 'function') {
            const screenCTM = this.element.getScreenCTM();
            if (screenCTM) {
                const screenMatrix = Matrix.fromDOMMatrix(screenCTM, false);
                this._layoutMatrix = parentMatrix.inverse
                    .multiply(screenMatrix)
                    .multiply(this.getVisualTransformMatrix().inverse);
                return;
            }
        }

        const matrixWithoutLayout = parentMatrix.multiply(this.getVisualTransformMatrix());
        const rect = this.element.getBoundingClientRect();
        const width = this.element.offsetWidth || this.element.clientWidth || 0;
        const height = this.element.offsetHeight || this.element.clientHeight || 0;
        const corners = [
            [0, 0],
            [width, 0],
            [0, height],
            [width, height]
        ].map(([x, y]) => ({
            x: (matrixWithoutLayout.a * x) + (matrixWithoutLayout.c * y) + matrixWithoutLayout.tx,
            y: (matrixWithoutLayout.b * x) + (matrixWithoutLayout.d * y) + matrixWithoutLayout.ty
        }));
        const expectedLeft = Math.min(...corners.map(point => point.x));
        const expectedTop = Math.min(...corners.map(point => point.y));
        const deltaX = rect.left - expectedLeft;
        const deltaY = rect.top - expectedTop;
        const parentInverse = parentMatrix.inverse;
        const layoutX = (parentInverse.a * deltaX) + (parentInverse.c * deltaY);
        const layoutY = (parentInverse.b * deltaX) + (parentInverse.d * deltaY);

        this._layoutMatrix = Matrix.identity(3);
        this._layoutMatrix.translate(layoutX, layoutY);
    }

    /**
     * Reapplies all transforms again. This function should be used when any of the transforms in the transform
     * chain changed.
     * 
     * @memberOf TransformStack
     */
    reapplyTransforms(updateElementsTransform = true) {
        let matrix = Matrix.identity(3);

        if (this.element.renderTransform) {
            this.element.renderTransform.apply(matrix);
        }
        this._transforms.apply(matrix);

        this.elementMatrix = matrix;

        if (updateElementsTransform) {
            // Update element transform.
            return this.updateElement();
        }

        return Promise.resolve(this.elementMatrix);
    }

    /**
     * Merge render transform to main transform and reset
     * render transform on success.
     * 
     * @memberOf Transformer
     */
    complete() {
        if (this.element.renderTransform) {
            const matrix = this.getLocalTransformMatrix();
            this._matrixTransform.update(matrix);
            this.element.renderTransform.reset();
            this.elementMatrix = matrix;
        }
    }

    /**
     * Returns the current local matrix, including temporary render transforms.
     */
    getLocalTransformMatrix(includeRenderTransform = true) {
        const matrix = Matrix.identity(3);

        if (includeRenderTransform && this.element.renderTransform) {
            this.element.renderTransform.apply(matrix);
        }
        this._transforms.apply(matrix);

        return matrix;
    }

    /**
     * Returns the local matrix with the CSS transform origin applied.
     */
    getVisualTransformMatrix(includeRenderTransform = true) {
        this.refreshTransformOrigin();
        const transform = new MatrixTransform(
            this.getLocalTransformMatrix(includeRenderTransform)
        );
        transform.centerPoint.x = this._transformOrigin.x;
        transform.centerPoint.y = this._transformOrigin.y;

        const matrix = Matrix.identity(3);
        transform.apply(matrix);
        return matrix;
    }

    /**
     * Returns the combined forward matrix for the transformed element hierarchy.
     */
    getGlobalTransformMatrix(includeCurrentRenderTransform = true) {
        let matrix = Matrix.identity(3);

        this.getTransformHierarchy().forEach(({ transformer }) => {
            matrix = matrix.multiply(transformer._layoutMatrix);
            matrix = matrix.multiply(transformer.getVisualTransformMatrix(
                transformer !== this || includeCurrentRenderTransform
            ));
        });

        return matrix;
    }

    /**
     * Updates the element's transform matrix.
     * 
     * @returns A promise resolved when element updated successfully.
     * 
     * @memberOf TransformStack
     */
    updateElement() {
        if (this._updatePromise) {
            return this._updatePromise;
        }

        this._updatePromise = new Promise((resolve, reject) => {
            this._rejectUpdate = reject;
            this._animationFrameId = window.requestAnimationFrame(() => {
                try {
                    const updateElementTransform = () => {
                        const elementTransform = this.elementMatrix.toCss();
                        this.setCssTransform(elementTransform);
                    };

                    if (typeof this.callback === 'function') {
                        if (this.callback.call(this, this.elementMatrix)) {
                            updateElementTransform();
                        }
                    } else {
                        updateElementTransform();
                    }

                    resolve(this.elementMatrix);
                } catch (error) {
                    reject(error);
                } finally {
                    this._updatePromise = null;
                    this._rejectUpdate = null;
                    this._animationFrameId = null;
                }
            });
        });

        return this._updatePromise;
    }

    /**
     * Sets the element's transform also compensating for various vendor prefixes.
     * 
     * @param {any} cssTansform The CSS transform.
     * 
     * @memberOf TransformStack
     */
    setCssTransform(cssTransform) {
        if (typeof SVGElement !== 'undefined' && this.element instanceof SVGElement) {
            this.element.style.transform = cssTransform;
        } else if (this.element.nodeType === 1) {
            this.element.style.webkitTransform = cssTransform;
            this.element.style.mozTransform = cssTransform;
            this.element.style.msTransform = cssTransform;
            this.element.style.oTransform = cssTransform;
            this.element.style.transform = cssTransform;
        }
    }

    /**
     * tbd.
     * 
     * @returns
     * 
     * @memberOf Transformer
     */
    getTransformHierarchy() {
        const allTransformers = [];

        // Also collect transforms of parents.
        let parent = this.element;
        do {
            if (parent.transformer) {
                allTransformers.push({
                    transformer: parent.transformer,
                    renderTransform: parent.renderTransform
                });
            }
        }
        while ((parent = parent.parentElement) !== null);

        // Reverse transform order to start with root transform.
        allTransformers.reverse();

        return allTransformers;
    }

    /**
     * Returns the closest ancestor transformer, if any.
     */
    getParentTransformer() {
        let parent = this.element.parentElement;

        while (parent) {
            if (parent.transformer) {
                return parent.transformer;
            }
            parent = parent.parentElement;
        }

        return null;
    }

    /**
     * tbd.
     * 
     * @returns
     *
     * @memberOf Transformer
     */
    getAncesterElementWithoutTransformer() {
        let parent = this.element;
        do {
            if (!parent.transformer) {
                return parent;
            }
        }
        while ((parent = parent.parentElement) !== null);

        return window.document.body;
    }

    /**
     * tbd.
     * 
     * @param {any} m
     * 
     * @memberOf Transformer
     */
    applyToLocalTransform(m, type = null) {
        if (!type) {
            m.multiplyBy(this.getLocalTransformMatrix());
            return;
        }

        this._transforms.apply(m, type);

        if (this.element.renderTransform) {
            this.element.renderTransform.apply(m, type);
        }
    }

    /**
     * tbd.
     * 
     * @param {any} m
     * 
     * @memberOf Transformer
     */
    applyToGlobalTransform(m, type = null) {
        if (!type) {
            m.multiplyBy(this.getGlobalTransformMatrix().inverse);
            return;
        }

        const allTransformers = this.getTransformHierarchy();

        allTransformers.forEach(({
          transformer,
            renderTransform
        }) => {

            // Undo main transforms.
            if (transformer) {
                transformer._transforms.unapply(m, type);
            }

            // Undo render transforms.
            if (renderTransform) {
                renderTransform.unapply(m, type);
            }
        });
    }

    /**
     * tbd.
     * 
     * @param {any} m
     * 
     * @memberOf Transformer
     */
    unapplyFromGlobalTransform(m, type = null) {
        if (!type) {
            m.multiplyBy(this.getGlobalTransformMatrix());
            return;
        }

        const allTransformers = this.getTransformHierarchy();

        allTransformers.forEach(({
          transformer,
            renderTransform
        }) => {

            // Apply render transforms.
            if (renderTransform) {
                renderTransform.apply(m, type);
            }

            // Apply main transforms.
            if (transformer) {
                transformer._transforms.apply(m, type);
            }
        });
    }

    /**
     * Converts a point from global coordinates to local coordinates.
     * 
     * @param {Point} point The point with global x- and y-coordinates.
     * @returns The point with local x- and y-coordinates.
     * 
     * @memberOf TransformStack
     */
    fromGlobalToLocal(point) {

        if (!(point instanceof Point)) {
            throw new Error(`point needs to be of instance ${Point.name}`);
        }

        let m = Matrix.identity(3);
        m.translate(point.x, point.y);

        this.applyToGlobalTransform(m);

        return new Point(m.tx, m.ty);
    }

    /**
     * Converts a global point to the raw coordinate space used by CSS transform matrices.
     */
    fromGlobalToRender(point) {
        const localPoint = this.fromGlobalToLocal(point);
        return new Point(
            localPoint.x - this._transformOrigin.x,
            localPoint.y - this._transformOrigin.y
        );
    }

    /**
     * Converts a point from local coordinates to global coordinates.
     * 
     * @param {any} point The point with local x- and y-coordinates.
     * @returns The point with global x- and y-coordinates.
     * 
     * @memberOf TransformStack
     */
    fromLocalToGlobal(point) {

        if (!(point instanceof Point)) {
            throw new Error(`point needs to be of instance ${Point.name}`);
        }

        let m = Matrix.identity(3);
        m.translate(point.x, point.y);

        this.unapplyFromGlobalTransform(m);

        return new Point(m.tx, m.ty);
    }

    /**
     * Converts a delta point from global coordinates to local coordinates.
     * 
     * @param {any} point The delta point with global x- and y-coordinates.
     * @returns The delta point with local x- and y-coordinates.
     * 
     * @memberOf TransformStack
     * 
     * @see TransformStack#fromGlobalToLocal
     */
    fromGlobalToLocalDelta(deltaPoint, includeCurrentRenderTransform = true) {

        if (!(deltaPoint instanceof Point)) {
            throw new Error(`delta point needs to be of instance ${Point.name}`);
        }

        const inverse = this.getGlobalTransformMatrix(includeCurrentRenderTransform).inverse;
        const x = (inverse.a * deltaPoint.x) + (inverse.c * deltaPoint.y);
        const y = (inverse.b * deltaPoint.x) + (inverse.d * deltaPoint.y);

        return new Point(x, y);
    }

    /**
     * tbd.
     * 
     * @readonly
     * 
     * @memberOf Transformer
     */
    get localRotation() {
        return this.getLocalTransformMatrix().angle;
    }

    /**
     * tbd.
     * 
     * @readonly
     * 
     * @memberOf Transformer
     */
    get globalRotation() {
        return this.getGlobalTransformMatrix().angle;
    }

    /**
     * tbd.
     * 
     * @readonly
     * 
     * @memberOf Transformer
     */
    get localScale() {
        const matrix = this.getLocalTransformMatrix();
        return new Point(
            Math.hypot(matrix.a, matrix.b),
            Math.hypot(matrix.c, matrix.d)
        );
    }

    /**
     * tbd.
     * 
     * @readonly
     * 
     * @memberOf Transformer
     */
    get globalScale() {
        const matrix = this.getGlobalTransformMatrix();
        return new Point(
            Math.hypot(matrix.a, matrix.b),
            Math.hypot(matrix.c, matrix.d)
        );
    }

    /**
     * tbd.
     * 
     * @memberOf Transformer
     */
    destroy() {
        if (this._destroyed) {
            return;
        }

        this._destroyed = true;

        if (this._animationFrameId !== null) {
            window.cancelAnimationFrame(this._animationFrameId);
            this._animationFrameId = null;
        }

        if (this._rejectUpdate) {
            const rejectUpdate = this._rejectUpdate;
            this._rejectUpdate = null;
            this._updatePromise = null;
            rejectUpdate(new Error(`Transformer was destroyed`));
        }

        if (this._debugElement && this._debugElement.parentNode) {
            this._debugElement.parentNode.removeChild(this._debugElement);
        }

        if (this.element && this.element.transformer === this) {
            delete this.element.transformer;
        }

        this.callback = null;
        this._debugElement = null;
        this._layoutMatrix = null;
        this._matrixTransform = null;
        this._transforms = null;
    }
}
