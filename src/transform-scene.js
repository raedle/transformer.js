import Transformer from './transformer.js';
import { bind } from './extensions/bind.js';
import { interact } from './extensions/interact.js';

/**
 * A managed transform scene.
 *
 * By default the transform hierarchy IS the DOM: every conversion walks parent
 * elements to find ancestors, and layout offsets are re-measured on every absolute
 * conversion because nothing announces that an ancestor's `left` changed. That
 * observed mode is zero-ceremony and always current, and it is the right default.
 *
 * A scene trades ceremony for guarantees. Members declare their parent explicitly, so
 * no conversion ever walks the DOM; and layout is measured once — at registration and
 * on an explicit {@see TransformScene#refreshLayout} — so no conversion ever reads
 * geometry either. In exchange, the scene must be told when outside layout changes:
 * after a resize, a reflow, or moving a member in the document, call refreshLayout().
 *
 * The topology handed to a scene must mirror the DOM's nesting (a member's declared
 * parent must genuinely contain it), because CSS still composes the rendered
 * transforms along the DOM chain. The scene removes the WALKING, not the geometry.
 *
 * @class TransformScene
 */
export default class TransformScene {

    constructor() {
        // Insertion order is topological: a parent must be registered before its
        // children, which add() enforces. refreshLayout relies on it, since each
        // member measures itself against its parent's already-current frame.
        this._members = [];
        this._layoutValid = false;
        this._destroyed = false;
    }

    /** Number of registered members. */
    get size() {
        return this._members.length;
    }

    /** True once layout has been measured and not invalidated since. */
    get layoutValid() {
        return this._layoutValid;
    }

    /**
     * Binds an element into the scene without input handling.
     *
     * @param {Element} element The element to bind.
     * @param {Object} options `parent` (Element or Transformer, already a member),
     * plus bind's `callback` and `debug`.
     * @returns {Promise<Transformer>}
     *
     * @memberOf TransformScene
     */
    add(element, options = {}) {
        return bind(element, options.callback, options.debug)
            .then((transformer) => this._register(transformer, options.parent));
    }

    /**
     * Binds an element into the scene WITH input handling — the scene-managed
     * equivalent of the top-level `interact()`.
     *
     * @param {Element} element The element to make interactive.
     * @param {Object} options interact()'s options plus `parent`.
     * @returns {Promise<Transformer>}
     *
     * @memberOf TransformScene
     */
    interact(element, options = {}) {
        const { parent, ...rest } = options;
        return interact(element, rest)
            .then((transformer) => this._register(transformer, parent));
    }

    _register(transformer, parent) {
        if (this._destroyed) {
            transformer.destroy();
            throw new Error(`scene has been destroyed`);
        }

        // add()/interact() dedupe to one transformer per element, so a second
        // registration of the same element (React StrictMode replays effects) must be
        // idempotent — pushing twice would strand one entry when remove() splices.
        if (this._members.includes(transformer)) {
            return transformer;
        }

        let parentTransformer = null;

        if (parent) {
            parentTransformer = parent instanceof Transformer ? parent : parent.transformer;

            if (!parentTransformer || !this._members.includes(parentTransformer)) {
                transformer.destroy();
                throw new Error(
                    `parent must already be a member of this scene — add parents before children`
                );
            }
        }

        transformer._scene = this;
        transformer._sceneParent = parentTransformer;
        this._members.push(transformer);

        // Measure the newcomer once, against its parent's already-current frame.
        transformer.refreshLayout();

        return transformer;
    }

    /**
     * Removes a member (and implicitly its scene management; the transformer itself
     * stays bound and falls back to observed mode).
     *
     * @param {Element|Transformer} member The member to remove.
     *
     * @memberOf TransformScene
     */
    remove(member) {
        const transformer = member instanceof Transformer ? member : member.transformer;
        const index = this._members.indexOf(transformer);

        if (index === -1) {
            return;
        }

        // Children of the removed member fall back to observed mode too — a managed
        // chain must not route through an unmanaged link.
        this._members.forEach((candidate) => {
            if (candidate._sceneParent === transformer) {
                candidate._scene = undefined;
                candidate._sceneParent = undefined;
            }
        });

        transformer._scene = undefined;
        transformer._sceneParent = undefined;
        this._members.splice(index, 1);
    }

    /**
     * Re-measures layout for every member, root-first.
     *
     * Call after anything outside the scene moves a member: window resize, container
     * scroll, reflow, reparenting. This is the whole contract of managed mode — the
     * scene never guesses when layout changed, it is told.
     *
     * @memberOf TransformScene
     */
    refreshLayout() {
        for (let i = 0; i < this._members.length; i++) {
            this._members[i].refreshLayout();
        }
        this._layoutValid = true;
    }

    /**
     * Marks layout stale without measuring. The next conversion that needs layout
     * triggers one refreshLayout() pass for the whole scene.
     *
     * @memberOf TransformScene
     */
    invalidateLayout() {
        this._layoutValid = false;
    }

    /**
     * Destroys every member and empties the scene.
     *
     * @memberOf TransformScene
     */
    destroy() {
        // Leaf-first, so no destroyed parent is consulted by a child's teardown.
        for (let i = this._members.length - 1; i >= 0; i--) {
            const member = this._members[i];
            member._scene = undefined;
            member._sceneParent = undefined;
            member.destroy();
        }
        this._members.length = 0;
        this._destroyed = true;
    }
}
