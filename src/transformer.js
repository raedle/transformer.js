import { fromElement, rotationOf } from './utils/matrix';
import {
    identity as identityAffine,
    translate as translateAffine,
    multiply as multiplyAffine,
    preMultiply as preMultiplyAffine,
    inverse as inverseAffine,
    copy as copyAffine,
    isInvertible as isInvertibleAffine,
    toDOMMatrix,
    toCss
} from './utils/affine';

// Shared scratch for the layout translations composed in toLocalSpace/toGlobalSpace.
// Both use it strictly within one synchronous loop iteration, never across calls.
const scratch = new Array(6);
const layoutScratch = new Array(6);

// getComputedStyle returns a LIVE declaration: property reads always resolve against
// current style, so one declaration per element can be retained forever. Recreating it
// on every layout refresh was the bulk of that path's cost.
const liveStyles = new WeakMap();

function liveStyle(node) {
    let style = liveStyles.get(node);
    if (!style) {
        style = window.getComputedStyle(node);
        liveStyles.set(node, style);
    }
    return style;
}

/**
 * Exact cache validation for the conversion caches.
 *
 * Compares the version stamps of every transformer in the chain against a stored
 * array, then stores the current ones. This replaces a rolling float hash
 * (key = key * 33 + version), which silently broke at depth: beyond eight levels the
 * key exceeds 2^53 and a leaf-side version bump falls below one ulp — measured as a
 * delta cache that no longer invalidated at K=12. Array comparison is exact at any
 * depth, and costs the same single pass the hash did.
 *
 * @returns {Boolean} True when the stored versions matched (cache still valid).
 */
function validateVersions(store, hierarchy, self, skipOwnRender) {
    const count = hierarchy.length * 2;
    let valid = store.versions.length === count;

    for (let i = 0; i < hierarchy.length; i++) {
        const transformer = hierarchy[i].transformer;
        const committed = transformer._committedVersion;
        const render = (skipOwnRender && transformer === self)
            ? -1
            : transformer._renderVersion;

        if (valid &&
            (store.versions[i * 2] !== committed || store.versions[i * 2 + 1] !== render)) {
            valid = false;
        }

        store.versions[i * 2] = committed;
        store.versions[i * 2 + 1] = render;
    }

    store.versions.length = count;
    return valid;
}
import TranslateTransform from './transforms/translate-transform';
import RotateTransform from './transforms/rotate-transform';
import ScaleTransform from './transforms/scale-transform';
import SkewTransform from './transforms/skew-transform';
import TransformGroup from './transforms/transform-group';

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
        // Substituted at build time by Vite's `define`. The fallback keeps this
        // working when the source is consumed directly as ESM (tests, bundlers).
        return typeof PKG_VERSION !== 'undefined' ? PKG_VERSION : 'dev';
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
    constructor(element, callback, debug = false, initialMatrix = null) {

        // Element needs to be in DOM to get its clientWidth and clientHeight.
        if (!element.parentElement) {
            throw new Error(`Element has no parent element. Is the element in the DOM?`);
        }

        // Check if callback is set and if it is a function.
        if (callback && typeof callback !== "function") {
            throw new Error(`callback needs to be a function`);
        }

        this.element = element;
        this.element.transformer = this;
        this.callback = callback;
        this.updateInProgress = false;

        // Version stamps for cache validation. Kept separate because the delta cache
        // must survive this element's own render-layer changes (which happen every
        // frame of its own gesture) while still invalidating on anything else.
        this._committedVersion = 0;
        this._renderVersion = 0;

        // Read BEFORE writing any style below. getComputedStyle forces a style/layout
        // flush, and the writes that follow invalidate layout — interleaving the two
        // across many elements is what made bulk binding quadratic. bind() batches all
        // reads across pending elements and passes the result in as initialMatrix, in
        // which case no read happens here at all.
        let matrix = initialMatrix || this.getTransformMatrix();

        // Remember what we are about to overwrite, so destroy() can put it back.
        this._previousStyle = {
            position: element.style.position,
            transformOrigin: element.style.transformOrigin
        };

        // Set once here rather than on every frame in setCssTransform. Transforms are
        // composed around the element's origin, so the origin has to sit at (0,0,0).
        //
        // transform-origin is set !important because every pivot computation assumes
        // it: a stylesheet rule that wins over the inline value would silently offset
        // every rotation and scale, with nothing to detect it. Re-asserting it per
        // frame instead would reintroduce the style churn this constructor exists to
        // avoid.
        this.element.style.position = "absolute";
        this.element.style.setProperty("transform-origin", "0 0 0", "important");

        this._skewTransform = SkewTransform.from(matrix);
        this._scaleTransform = ScaleTransform.from(matrix);
        this._rotateTransform = RotateTransform.from(matrix);
        this._translateTransform = TranslateTransform.from(matrix);

        // TransformGroup#apply pre-multiplies in insertion order, so the composite is
        // last-added * ... * first-added. This order therefore yields T*R*S*K, which
        // is the decomposition in utils/matrix#decompose and matches how CSS composes
        // a transform list. The previous order (rotate, scale, translate) produced
        // T*S*R, which only agrees when the scale is uniform -- so any element with
        // non-uniform scale plus rotation was corrupted on every gesture end.
        const transformGroup = new TransformGroup();
        transformGroup.add(this._skewTransform);
        transformGroup.add(this._scaleTransform);
        transformGroup.add(this._rotateTransform);
        transformGroup.add(this._translateTransform);

        this._transforms = transformGroup;

        // Maps this element's layout position into its nearest bound ancestor's frame.
        // A full affine rather than a translation, because SVG contributes SCALE here:
        // a viewBox maps user units to pixels, and that mapping sits between an element
        // and its ancestors exactly like an HTML layout offset does.
        //
        // Computed on demand by refreshLayoutChain, never in this constructor: reading
        // geometry here would sit immediately after the style writes above, and that
        // read-after-write is what made bulk binding quadratic (measured 10 -> 298 ms
        // for 1000 elements).
        this._layoutAffine = identityAffine();

        if (debug) {

            let visualTransformOrigin = this.element.querySelector(':scope > .transform-origin-point');

            if (!visualTransformOrigin) {
                // Create visual transform origin
                visualTransformOrigin = document.createElement("transient");
                visualTransformOrigin.setAttribute("class", "transform-origin-point");

                // append debug element as first child of element
                element.insertBefore(visualTransformOrigin, element.firstElementChild);

                // Only tracked when we created it, so destroy() never removes a node
                // that was already in the consumer's markup.
                this._debugElement = visualTransformOrigin;
            }
        }
    }

    /**
     * Get transform matrix from element transform.
     * 
     * @returns Element transform matrix.
     * 
     * @memberOf Transformer
     */
    getTransformMatrix() {
        return fromElement(this.element);
    }

    /**
     * Refresh transfroms from element transform.
     * 
     * @memberOf Transformer
     */
    refreshTransforms(matrix = this.getTransformMatrix()) {
        this._committedVersion++;

        // The decomposition below is origin-pivot by construction, so any
        // centerPoint still set on a committed transform (a caller posing about an
        // element's centre, say) must be cleared with it — recomposing the same
        // values about a leftover pivot yields a DIFFERENT matrix, off by
        // (I − M)·c, which surfaced as elements jumping at gesture start.
        this._translateTransform.centerPoint.x = 0;
        this._translateTransform.centerPoint.y = 0;
        this._rotateTransform.centerPoint.x = 0;
        this._rotateTransform.centerPoint.y = 0;
        this._scaleTransform.centerPoint.x = 0;
        this._scaleTransform.centerPoint.y = 0;
        this._skewTransform.centerPoint.x = 0;
        this._skewTransform.centerPoint.y = 0;

        this._translateTransform.update(matrix);
        this._rotateTransform.update(matrix);
        this._scaleTransform.update(matrix);
        this._skewTransform.update(matrix);
    }

    /**
     * Refreshes the layout offset of every transformer from the root down to this one.
     *
     * Root-first, because each level measures itself against its parent's already
     * current global matrix. Called only from the absolute point conversions -- delta
     * conversion does not need it, since layout is a pure translation and cancels out
     * of a vector.
     *
     * @memberOf Transformer
     */
    /**
     * Refreshes layout only when the chain contains SVG.
     *
     * For HTML the layout mapping is a pure translation, which cancels out of a vector,
     * so the delta path can use whatever value was last measured at gesture start. SVG
     * contributes scale through its viewBox and genuinely needs to be current -- but
     * measuring on every move would put a geometry read back in the hot path.
     *
     * @memberOf Transformer
     */
    refreshLayoutChainIfSvg() {
        if (this.element instanceof SVGElement) {
            this.refreshLayoutChain();
        }
    }

    refreshLayoutChain() {
        // Managed mode's whole point: layout was measured at registration and is
        // re-measured only when the scene is told something changed. Observed mode
        // must re-measure every time, because nothing announces layout changes.
        if (this._scene) {
            if (!this._scene.layoutValid) {
                this._scene.refreshLayout();
            }
            return;
        }

        const { transformers } = this.walkHierarchy();

        for (let i = 0; i < transformers.length; i++) {
            transformers[i].transformer.refreshLayout();
        }
    }

    /**
     * Recomputes this element's layout offset relative to its nearest bound ancestor.
     *
     * Everything between two transformers — an element's own left/top, a positioned
     * wrapper, ordinary flow position — displaces it, and CSS transforms say nothing
     * about that. Composing only the transforms and subtracting a single outer
     * rectangle (what this used to do) is exact only when every element sits at its
     * container's origin. Otherwise a point conversion was off by the accumulated
     * layout offset: 50px for an element with explicit left/top, 200px with a
     * positioned wrapper between two transformers.
     *
     * The offset is recovered rather than read: predict where the element's border box
     * would land under transforms alone, compare with where it actually is, and the
     * difference is layout. Layout can only translate, never rotate or scale, so two
     * numbers capture it exactly.
     *
     * @memberOf Transformer
     */
    refreshLayout() {
        const parentTransformer = this.getParentTransformer();

        if (this.element instanceof SVGElement) {
            this.refreshSvgLayout(parentTransformer);
            return;
        }

        const boundary = parentTransformer ? parentTransformer.element : null;

        // offsetLeft/offsetTop are LAYOUT positions: transforms do not affect them.
        // That matters more than it looks. The obvious alternative -- predict where the
        // border box should be from the composed matrix and diff against
        // getBoundingClientRect -- is racy, because the CSS write is deferred to a
        // frame. Mid-gesture the DOM is a frame behind the model, and the pending
        // render transform gets misattributed as layout, which moved a dragged element
        // by 134px in a nested scene.
        //
        // They are also ROUNDED: CSSOM defines them as integers, so a fractional
        // offset loses up to half a pixel per level. For absolutely positioned nodes
        // the unrounded value is recoverable from computed left/top plus margin --
        // both resolve to used pixel values, and for position:absolute the containing
        // block is the same padding edge that offsetLeft measures from. Static and
        // relative nodes have no sub-pixel API, so the rounded value is the best
        // available there.
        let x = 0;
        let y = 0;
        let node = this.element;
        let fixed = false;

        while (node && node !== boundary) {
            const style = liveStyle(node);
            const position = style.position;

            if (position === 'fixed') {
                fixed = true;
            }

            const left = (position === 'absolute' || position === 'fixed')
                ? parseFloat(style.left) : NaN;
            const top = (position === 'absolute' || position === 'fixed')
                ? parseFloat(style.top) : NaN;

            if (Number.isFinite(left) && Number.isFinite(top)) {
                x += left + (parseFloat(style.marginLeft) || 0);
                y += top + (parseFloat(style.marginTop) || 0);
            } else {
                x += node.offsetLeft;
                y += node.offsetTop;
            }

            node = node.offsetParent;

            // Both branches above measure from the offsetParent's PADDING edge, but
            // transforms (and this affine) are anchored at border-box origins, so the
            // offsetParent's border sits between the two and must be added back --
            // computed values, not clientLeft/Top, which are rounded to integers.
            if (node) {
                const parentStyle = liveStyle(node);
                x += parseFloat(parentStyle.borderLeftWidth) || 0;
                y += parseFloat(parentStyle.borderTopWidth) || 0;
            }
        }

        // Scroll. offsetLeft is measured inside the offsetParent's padding edge and
        // knows nothing about scrolling, so every scrollable ancestor between the
        // element and its boundary shifts the element on screen without appearing in
        // the offset chain at all -- a panel scrolled 140px put every conversion off
        // by 140px. The walk runs up to AND INCLUDING the boundary, because the
        // boundary's own scroll moves its children within its frame; when there is no
        // boundary it reaches documentElement, whose scrollLeft IS window.scrollX.
        // A fixed-position element does not move with scroll, so it skips this.
        if (!fixed) {
            for (let n = this.element.parentElement; n; n = n.parentElement) {
                x -= n.scrollLeft;
                y -= n.scrollTop;
                if (n === boundary) {
                    break;
                }
            }
        }

        this.commitLayout(translateAffine(x, y, layoutScratch));
    }

    /**
     * Stores a freshly measured layout affine, bumping the version stamp only when it
     * actually changed so the delta cache is not invalidated every gesture start.
     *
     * @param {Array} next The newly measured affine.
     *
     * @memberOf Transformer
     */
    commitLayout(next) {
        const current = this._layoutAffine;

        for (let i = 0; i < 6; i++) {
            if (current[i] !== next[i]) {
                copyAffine(next, current);
                this._committedVersion++;
                return;
            }
        }
    }

    /**
     * Layout for SVG, where offsetLeft and offsetParent do not exist.
     *
     * getScreenCTM gives the element's local space mapped all the way to client
     * pixels, folding in the viewBox, any nested viewports, and ancestor SVG
     * transforms. Everything in that chain except this element's own transform and its
     * bound ancestors is layout, so:
     *
     *     layout = parent^-1 * screenCTM * own^-1
     *
     * Without this an SVG element inside a viewBox was converted at the wrong scale
     * entirely -- a viewBox of 0 0 100 100 rendered at 400px reported a scale of 1
     * instead of 4.
     *
     * @param {Transformer|null} parentTransformer The nearest bound ancestor.
     *
     * @memberOf Transformer
     */
    refreshSvgLayout(parentTransformer) {
        const screenCTM = typeof this.element.getScreenCTM === 'function'
            ? this.element.getScreenCTM()
            : null;

        if (!screenCTM) {
            // Detached, or display:none. Leave the previous value rather than
            // poisoning the chain with NaN.
            return;
        }

        const own = identityAffine();
        this.applyLocalTransforms(own);

        if (!isInvertibleAffine(own)) {
            return;
        }

        const parentAffine = parentTransformer
            ? parentTransformer.getGlobalAffine()
            : identityAffine();

        if (!isInvertibleAffine(parentAffine)) {
            return;
        }

        const screen = [
            screenCTM.a, screenCTM.b, screenCTM.c,
            screenCTM.d, screenCTM.e, screenCTM.f
        ];

        this.commitLayout(multiplyAffine(
            multiplyAffine(inverseAffine(parentAffine), screen),
            inverseAffine(own),
            layoutScratch
        ));
    }

    /**
     * The nearest ancestor element carrying a transformer, or null.
     *
     * @returns {Transformer|null}
     *
     * @memberOf Transformer
     */
    getParentTransformer() {
        // Scene-managed: the parent was declared, not discovered.
        if (this._scene) {
            return this._sceneParent;
        }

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
     * This element's local space mapped all the way to client coordinates.
     *
     * @returns {Array} A six-number affine.
     *
     * @memberOf Transformer
     */
    getGlobalAffine() {
        const m = identityAffine();
        this.toGlobalSpace(m);
        return m;
    }

    /**
     * Reapplies all transforms again. This function should be used when any of the transforms in the transform
     * chain changed.
     * 
     * @memberOf TransformStack
     */
    reapplyTransforms(updateElementsTransform = true) {
        // Composed in a reusable six-number buffer. This runs every frame of every
        // gesture; the DOMMatrix version allocated 15 matrices per call.
        const affine = identityAffine(this._affineScratch || (this._affineScratch = new Array(6)));

        if (this.element.renderTransform) {
            this.element.renderTransform.apply(affine);
        }
        this._transforms.apply(affine);

        this._renderVersion++;
        this.elementAffine = affine;

        // Public, and handed to the user callback, so it stays a DOMMatrix — one
        // allocation per frame rather than per operation.
        this.elementMatrix = toDOMMatrix(affine);

        if (updateElementsTransform) {
            // Update element transform.
            return this.updateElement();
        } else {
            return Promise.resolve(this.elementMatrix);
        }
    }

    /**
     * Merge render transform to main transform and reset
     * render transform on success.
     * 
     * @memberOf Transformer
     */
    complete() {
        if (this.element.renderTransform) {
            // Commit from the matrix last composed, NOT by re-reading the DOM.
            // reapplyTransforms defers its write to a frame, and pointerup usually
            // arrives in the same task as the final pointermove — so getComputedStyle
            // here returns the PREVIOUS frame's transform. Committing that and then
            // resetting the render layer silently discarded the whole gesture, and a
            // gesture short enough to fit in one frame was lost entirely.
            this.refreshTransforms(this.elementMatrix || this.getTransformMatrix());
            this.element.renderTransform.reset();
        }
    }

    /**
     * Updates the element's transform matrix.
     * 
     * @returns A promise resolved when element updated successfully.
     * 
     * @memberOf TransformStack
     */
    updateElement() {

        // An update is already scheduled for the next frame. Hand back that same
        // promise rather than a new one that never settles — callers (bind, and every
        // gesture handler via reapplyTransforms) await this, so dropping it on the
        // floor would hang them forever. The frame reads elementMatrix when it runs,
        // so coalesced callers all resolve with the latest matrix.
        if (this.updateInProgress) {
            return this._pendingUpdate;
        }

        // Set before scheduling, so a call made later in this same tick is coalesced.
        this.updateInProgress = true;

        this._pendingUpdate = new Promise((resolve) => {

            this._pendingFrame = window.requestAnimationFrame(() => {

                this._pendingFrame = null;

                // destroy() may have run while this frame was queued. Everything below
                // touches this.element, which destroy() deletes.
                if (this._destroyed) {
                    resolve(null);
                    return;
                }

                // The flags must be cleared even if the user callback throws. They used
                // to be reset on the success path only, so a single bad frame left
                // updateInProgress stuck true — every later update then returned the
                // same never-settling promise and the element froze permanently.
                try {
                    const updateElementTransform = () => {
                        this.setCssTransform(toCss(this.elementAffine));
                    };

                    if (typeof this.callback === 'function') {
                        if (this.callback.call(this, this.elementMatrix)) {
                            updateElementTransform();
                        }
                    } else {
                        updateElementTransform();
                    }
                } finally {
                    this.updateInProgress = false;
                    this._pendingUpdate = null;

                    resolve(this.elementMatrix);
                }
            });
        });

        return this._pendingUpdate;
    }

    /**
     * Sets the element's transform also compensating for various vendor prefixes.
     * 
     * @param {any} cssTansform The CSS transform.
     * 
     * @memberOf TransformStack
     */
    setCssTransform(cssTransform) {

        if (this.element instanceof SVGElement) {
            cssTransform === "none" ? this.element.removeAttribute("transform") : this.element.setAttribute("transform", cssTransform);
        } else if (this.element.nodeType === 1) {
            this.element.style.transform = cssTransform;
        }
    }

    /**
     * Collects every transformer from the root of the document down to this element.
     *
     * @returns {Array} Entries of {transformer, renderTransform}, root first.
     *
     * @memberOf Transformer
     */
    getTransformHierarchy() {
        return this.walkHierarchy().transformers;
    }

    /**
     * Walks from this element to the document root once, collecting both things the
     * coordinate conversions need: every transformer on the way up, and the nearest
     * ancestor that has none.
     *
     * These used to be two separate methods walking the same chain, so converting a
     * single point traversed the DOM twice.
     *
     * @returns {Object} {transformers, ancestor} — transformers root-first.
     *
     * @memberOf Transformer
     */
    walkHierarchy() {
        const transformers = [];
        let ancestor = null;

        // Scene-managed: follow the declared parent links instead of walking the DOM.
        // Built leaf-first then reversed — the same root-first contract as the walk.
        if (this._scene) {
            for (let t = this; t; t = t._sceneParent) {
                transformers.push({
                    transformer: t,
                    renderTransform: t.element.renderTransform
                });
            }

            transformers.reverse();

            return { transformers, ancestor: window.document.body };
        }

        let parent = this.element;
        do {
            if (parent.transformer) {
                transformers.push({
                    transformer: parent.transformer,
                    renderTransform: parent.renderTransform
                });
            } else if (ancestor === null) {
                ancestor = parent;
            }
        }
        while ((parent = parent.parentElement) !== null);

        // Reverse transform order to start with root transform.
        transformers.reverse();

        return {
            transformers,
            ancestor: ancestor || window.document.body
        };
    }

    /**
     * Finds the nearest ancestor (including this element) that has no transformer.
     *
     * That element defines the untransformed frame the library measures against.
     *
     * @returns {Element} The nearest untransformed ancestor.
     *
     * @memberOf Transformer
     */
    getAncestorElementWithoutTransformer() {
        return this.walkHierarchy().ancestor;
    }

    /**
     * tbd.
     * 
     * @param {any} m
     * 
     * @memberOf Transformer
     */
    applyLocalTransforms(m, type = null) {
        // Render transform first, then the committed transforms — the same order as
        // reapplyTransforms (which is what actually reaches the DOM) and the inverse
        // of what toLocalSpace unapplies. This used to run the two the other way
        // round, so localScale/localRotation disagreed with what was rendered
        // whenever a gesture was in flight.
        if (this.element.renderTransform) {
            this.element.renderTransform.apply(m, type);
        }

        this._transforms.apply(m, type);
    }

    /**
     * Converts a matrix from global space into this element's local space, by
     * unapplying every transform between the document root and this element.
     *
     * Named for what it produces. (It is implemented with unapply() calls, because
     * undoing the ancestors' transforms is what moves you *into* local space.)
     *
     * @param {DOMMatrix} m The matrix to convert, mutated in place.
     * @param {Function} type Optional transform subclass to restrict the operation to.
     *
     * @memberOf Transformer
     */
    toLocalSpace(m, type = null, hierarchy = null) {
        const allTransformers = hierarchy || this.getTransformHierarchy();

        allTransformers.forEach(({
          transformer,
            renderTransform
        }) => {

            // Undo the layout mapping first: local->parent is L * M, so the inverse
            // unwinds L before the transforms.
            if (transformer && !type) {
                preMultiplyAffine(m, inverseAffine(transformer._layoutAffine, scratch));
            }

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
     * Converts a matrix from this element's local space into global space, by
     * applying every transform between the document root and this element.
     *
     * The exact inverse of {@see Transformer#toLocalSpace}.
     *
     * @param {DOMMatrix} m The matrix to convert, mutated in place.
     * @param {Function} type Optional transform subclass to restrict the operation to.
     *
     * @memberOf Transformer
     */
    toGlobalSpace(m, type = null, hierarchy = null) {
        // getTransformHierarchy returns root-first. Each step pre-multiplies, so
        // iterating root-first here would build leaf*...*root — while the inverse of
        // toLocalSpace (which builds leaf^-1*...*root^-1) requires root*...*leaf.
        // Walk leaf-to-root so the two are true inverses.
        const allTransformers = (hierarchy || this.getTransformHierarchy()).slice().reverse();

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

            // Then the layout mapping, which sits outside them.
            if (transformer && !type) {
                preMultiplyAffine(m, transformer._layoutAffine);
            }
        });
    }

    /**
     * Converts a point from global coordinates to local coordinates.
     *
     * @param {DOMPoint} point The point with global x- and y-coordinates.
     * @returns {DOMPoint} The point with local x- and y-coordinates.
     *
     * @memberOf TransformStack
     */
    fromGlobalToLocal(point) {

        if (!(point instanceof DOMPointReadOnly)) {
            throw new Error(`point needs to be of instance DOMPoint`);
        }

        const inverse = this.composedGlobalInverse();

        return new DOMPoint(
            inverse[0] * point.x + inverse[2] * point.y + inverse[4],
            inverse[1] * point.x + inverse[3] * point.y + inverse[5]
        );
    }

    /**
     * The full local-to-client affine — every transform and layout offset between
     * this element and the screen — cached against the version stamps of the chain.
     *
     * Layout is re-measured on every call (there is no event for "an ancestor's
     * left changed"), but commitLayout only bumps a version when the measured value
     * actually differs, so a static scene recomposes nothing. The instruments layer
     * converts several points per frame; all but the first hit this cache.
     *
     * @returns {Array} A six-number affine. Owned by this transformer — do not mutate.
     *
     * @memberOf Transformer
     */
    composedGlobalAffine() {
        this.refreshLayoutChain();

        const hierarchy = this.walkHierarchy().transformers;
        const store = this._globalStore ||
            (this._globalStore = { versions: [], affine: null, inverse: null });

        // Own render version INCLUDED here: absolute conversions compose this
        // element's render transform, unlike the delta path.
        const valid = validateVersions(store, hierarchy, this, false);

        if (!store.affine || !valid) {
            store.affine = identityAffine(store.affine || new Array(6));
            this.toGlobalSpace(store.affine, null, hierarchy);
            store.inverse = null;
        }

        return store.affine;
    }

    /** The inverse of {@see composedGlobalAffine}, cached alongside it. */
    composedGlobalInverse() {
        const affine = this.composedGlobalAffine();
        const store = this._globalStore;

        if (!store.inverse) {
            store.inverse = inverseAffine(affine, new Array(6));
        }

        return store.inverse;
    }

    /**
     * Converts a point from local coordinates to global coordinates.
     *
     * @param {DOMPoint} point The point with local x- and y-coordinates.
     * @returns {DOMPoint} The point with global x- and y-coordinates.
     *
     * @memberOf TransformStack
     */
    fromLocalToGlobal(point) {

        if (!(point instanceof DOMPointReadOnly)) {
            throw new Error(`point needs to be of instance DOMPoint`);
        }

        const affine = this.composedGlobalAffine();

        return new DOMPoint(
            affine[0] * point.x + affine[2] * point.y + affine[4],
            affine[1] * point.x + affine[3] * point.y + affine[5]
        );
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
    fromGlobalToLocalDelta(deltaPoint) {

        if (!(deltaPoint instanceof DOMPointReadOnly)) {
            throw new Error(`delta point needs to be of instance DOMPoint`);
        }

        // Layout matters to a delta only when it is more than a translation, i.e. SVG,
        // where the viewBox contributes scale. Refreshing bumps the version stamp when
        // it actually changed, so the cache below invalidates correctly.
        this.refreshLayoutChainIfSvg();

        // A delta is a vector: only the linear part of the ancestor transforms applies
        // to it, never any translation. Two separate traps here, both previously hit:
        //
        // 1. Carrying the delta as a matrix translation and reading e/f transforms it
        //    as a POINT. Transform.unapply conjugates by the centre point (C·T⁻¹·C⁻¹),
        //    which carries translation, so the pivot offset leaked into the result —
        //    a 100px finger move became an 80px element move mid-pinch.
        // 2. Unapplying Scale and Rotate in two separate passes composes them in the
        //    wrong order. The inverse of T·R·S·K is K⁻¹·S⁻¹·R⁻¹, which needs ONE pass.
        //
        // So: transform the origin and the delta point through the same matrix and take
        // the difference. That cancels every translation, whatever its source, and the
        // single pass keeps the composition order right.
        // walkHierarchy's buffer, iterated immediately — getTransformHierarchy would
        // copy it defensively, and this path runs every frame of every gesture.
        const hierarchy = this.walkHierarchy().transformers;

        // Validated against the exact version stamps of every transformer in the
        // chain. Deliberately excludes THIS element's render version: the composite
        // below skips its own render transform, so a gesture on this element cannot
        // invalidate its own cache — which is exactly the case that repeats every
        // frame.
        const store = this._deltaStore || (this._deltaStore = { versions: [], affine: null });
        const valid = validateVersions(store, hierarchy, this, true);
        let m = store.affine;

        if (!m || !valid) {
            m = store.affine = identityAffine(m || new Array(6));

            hierarchy.forEach(({
              transformer,
                renderTransform
            }) => {

                if (transformer) {
                    // Undo the layout mapping before the transforms, matching
                    // toLocalSpace. For HTML this is a pure translation and cancels out
                    // of the differencing below; for SVG it carries the viewBox scale,
                    // which does not.
                    preMultiplyAffine(m, inverseAffine(transformer._layoutAffine, scratch));
                    transformer._transforms.unapply(m);
                }

                // Skip our OWN render transform. The render composite is T·R·S with the
                // translation OUTERMOST, so the value we are about to write is expressed
                // in the frame outside our own render scale and rotation — dividing by
                // them here would double-count. An ancestor's render transform is
                // different: it genuinely sits between us and the screen while its
                // gesture is in flight.
                if (renderTransform && transformer !== this) {
                    renderTransform.unapply(m);
                }
            });
        }

        // Transform the origin and the delta through the same affine and difference
        // them, so every translation cancels by construction.
        const originX = m[4];
        const originY = m[5];
        const movedX = m[0] * deltaPoint.x + m[2] * deltaPoint.y + m[4];
        const movedY = m[1] * deltaPoint.x + m[3] * deltaPoint.y + m[5];

        return new DOMPoint(movedX - originX, movedY - originY);
    }

    /**
     * This element's own rotation, in degrees, ignoring its ancestors.
     *
     * @readonly
     * @returns {Number} The local rotation in degrees.
     *
     * @memberOf Transformer
     */
    get localRotation() {
        const m = identityAffine();
        this.applyLocalTransforms(m, RotateTransform);
        return rotationOf({ a: m[0], b: m[1] });
    }

    /**
     * This element's rotation in global space, accumulated down the hierarchy.
     *
     * @readonly
     * @returns {Number} The global rotation in degrees.
     *
     * @memberOf Transformer
     */
    get globalRotation() {
        const m = identityAffine();
        // toGlobalSpace, not toLocalSpace: the latter UNAPPLIES the hierarchy, so it
        // returned the inverse — a 30deg parent over a 20deg child reported -50.
        this.toGlobalSpace(m, RotateTransform);
        return rotationOf({ a: m[0], b: m[1] });
    }

    /**
     * This element's own scale, ignoring its ancestors.
     *
     * @readonly
     * @returns {DOMPoint} The local scale as x/y.
     *
     * @memberOf Transformer
     */
    get localScale() {
        const m = identityAffine();
        this.applyLocalTransforms(m, ScaleTransform);
        // Only scale transforms were applied, so a and d are the scale factors.
        return new DOMPoint(m[0], m[3]);
    }

    /**
     * This element's scale in global space, accumulated down the hierarchy.
     *
     * @readonly
     * @returns {DOMPoint} The global scale as x/y.
     *
     * @memberOf Transformer
     */
    get globalScale() {
        const m = identityAffine();
        // toGlobalSpace, not toLocalSpace — see globalRotation. A scale-2 parent over a
        // scale-3 child reported (0.167, 0.167) instead of (6, 6).
        this.toGlobalSpace(m, ScaleTransform);
        return new DOMPoint(m[0], m[3]);
    }

    /**
     * Unbinds this transformer from its element and releases everything it holds.
     *
     * After this the element can be passed to bind()/interactive() again and will get a
     * fresh instance. Previously destroy() dropped only its own four fields, leaving
     * element.transformer in place — so bind() short-circuited on it and handed back
     * the destroyed instance forever.
     *
     * The element's current `transform` is deliberately left alone: it represents
     * where the user actually put the element. Only the styles this class imposed
     * (position, transform-origin) are restored.
     *
     * @memberOf Transformer
     */
    destroy() {
        const element = this.element;

        // A frame may already be queued. Its callback dereferences this.element, which
        // is deleted below, so cancel it and mark the instance dead — the guard in
        // updateElement covers the case where the frame has already been dequeued.
        this._destroyed = true;

        // A destroyed transformer must never linger in a scene's member list —
        // the scene's next refreshLayout() would dereference this.element.
        if (this._scene) {
            this._scene.remove(this);
        }

        if (this._pendingFrame !== null && this._pendingFrame !== undefined) {
            window.cancelAnimationFrame(this._pendingFrame);
            this._pendingFrame = null;
        }

        if (element) {
            // Remove the debug node, but only if this instance created it.
            if (this._debugElement && this._debugElement.parentElement === element) {
                element.removeChild(this._debugElement);
            }

            if (this._previousStyle) {
                element.style.position = this._previousStyle.position;
                element.style.removeProperty("transform-origin");
                if (this._previousStyle.transformOrigin) {
                    element.style.transformOrigin = this._previousStyle.transformOrigin;
                }
            }

            // Drop every expando. These are what create the element <-> instance
            // reference cycle, and what made re-binding impossible.
            delete element.transformer;
            delete element.transformerBinding;
            delete element.renderTransform;
            delete element.scaleTransform;
            delete element.rotateTransform;
            delete element.translateTransform;
        }

        delete this._debugElement;
        delete this._previousStyle;
        delete this._skewTransform;
        delete this._scaleTransform;
        delete this._rotateTransform;
        delete this._translateTransform;
        delete this._transforms;
        delete this._deltaStore;
        delete this._globalStore;
        delete this._pendingUpdate;
        delete this.callback;
        delete this.element;
    }
}