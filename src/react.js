/**
 * React bindings for transformer.js — the `transformer.js/react` entry point.
 *
 * The naming rule: a TRANSFORMER is transform state, INTERACT is that state plus
 * input handling, and TRANSFORMABLE is the declarative React component over both.
 *
 * React is an optional peer dependency of this entry point only; the core library
 * remains dependency-free and this module is never pulled into the core bundle.
 *
 * Written with createElement rather than JSX so the library build needs no JSX
 * transform.
 */
import {
    createContext,
    createElement,
    forwardRef,
    useContext,
    useEffect,
    useImperativeHandle,
    useRef,
    useState
} from 'react';

// Named imports from the package index, so the build can externalize the core onto
// the built ESM bundle name-for-name. A default import of an internal module would be
// rewritten onto transformer.mjs, which has no default export — undefined at runtime.
import { TransformScene, bind, interact } from './index.js';

/**
 * Scene context. `scene` is the shared TransformScene; `parent` is the enclosing
 * Transformable's transformer (null at the top level); `ready` is false while that
 * parent is still binding, because a child may only register with the scene once its
 * declared parent is a member.
 */
const SceneContext = createContext({ scene: null, parent: null, ready: true });

/**
 * Provides a managed TransformScene to every Transformable beneath it.
 *
 * Nesting Transformables inside one another nests them in the scene: each provides
 * itself as `parent` to its children, so dynamic React children join and leave the
 * managed hierarchy as they mount and unmount.
 *
 * @param {Object} props `scene` (optional, an externally owned TransformScene),
 * `onScene` (optional, receives the scene once), `children`.
 */
export function TransformSceneProvider({ scene: external, onScene, children }) {
    const [scene, setScene] = useState(() => external || new TransformScene());

    useEffect(() => {
        // StrictMode mounts, cleans up, and mounts again with the SAME state, so the
        // first pass's cleanup has destroyed the scene the second pass arrives with.
        // Detect that and replace it; consumers re-bind when the identity changes.
        if (!external && scene._destroyed) {
            setScene(new TransformScene());
            return undefined;
        }

        if (onScene) onScene(scene);

        return () => {
            if (!external) scene.destroy();
        };
        // eslint-disable-next-line
    }, [scene]);

    return createElement(
        SceneContext.Provider,
        { value: { scene, parent: null, ready: true } },
        children
    );
}

/** The current scene (or null outside a provider). For advanced use in demos. */
export function useTransformScene() {
    return useContext(SceneContext).scene;
}

/**
 * Binds interaction to a ref'd element and returns the live transformer.
 *
 * StrictMode-safe: React mounts, cleans up, and mounts effects again; bind() defers
 * construction, so the first mount's work lands on a detached element and is
 * discarded here rather than surfacing as an unhandled rejection.
 *
 * @param {Object} ref A React ref to the element.
 * @param {Object} options interact()'s options. Pass `bindOnly: true` for a
 * Transformer with no input handling.
 * @returns {Object} { transformer, ready } — transformer is null until bound.
 */
// Consumers per element. bind() shares one in-flight binding promise across callers,
// so under StrictMode two effect passes receive the SAME transformer — the first
// pass's disposal must not destroy what the second pass now owns. Refcounting is the
// only bookkeeping that survives that sharing.
const consumers = new WeakMap();

export function useInteract(ref, options = {}) {
    const { scene, parent, ready: parentReady } = useContext(SceneContext);
    const [transformer, setTransformer] = useState(null);
    const optionsRef = useRef(options);
    optionsRef.current = options;

    useEffect(() => {
        const element = ref.current;
        // Inside a scene, wait until the enclosing Transformable is a member —
        // a child may not register before its parent.
        if (!element || !parentReady) return undefined;

        let disposed = false;
        consumers.set(element, (consumers.get(element) || 0) + 1);

        const { bindOnly, ...rest } = optionsRef.current;

        const start = scene
            ? (bindOnly
                ? scene.add(element, { ...rest, parent })
                : scene.interact(element, { ...rest, parent }))
            : (bindOnly
                ? bind(element, rest.callback, rest.debug)
                : interact(element, rest));

        start.then((t) => {
            if (disposed) {
                // Destroy only if nobody else is consuming this element's binding —
                // under StrictMode the remounted pass shares the same instance.
                if ((consumers.get(element) || 0) === 0) {
                    if (scene) scene.remove(t);
                    t.destroy();
                }
                return;
            }
            setTransformer(t);
        }).catch((error) => {
            if (disposed) return;
            // A scene torn down between effect passes is the same lifecycle race;
            // the effect re-runs with the replacement scene.
            if (String(error && error.message).includes('scene has been destroyed')) return;
            throw error;
        });

        return () => {
            disposed = true;
            const remaining = (consumers.get(element) || 1) - 1;
            consumers.set(element, remaining);

            if (remaining === 0 && element.transformer) {
                const t = element.transformer;
                if (scene) scene.remove(t);
                t.destroy();
                setTransformer(null);
            }
        };
        // Rebind when the element identity or scene membership changes.
        // eslint-disable-next-line
    }, [ref, scene, parent, parentReady]);

    return { transformer, ready: transformer !== null };
}

/**
 * The declarative component: renders an element and makes it transformable.
 *
 * @param {Object} props
 *   `as`            tag name, default 'div'
 *   `options`       interact()'s options (or { bindOnly: true })
 *   `onTransformer` called once with the transformer when bound
 *   anything else   forwarded to the element
 *
 * The ref (via forwardRef) exposes { element, transformer }. Children rendered
 * inside a scene provider join the scene nested under this component.
 */
export const Transformable = forwardRef(function Transformable(
    { as = 'div', options, onTransformer, children, ...rest },
    ref
) {
    const elementRef = useRef(null);
    const context = useContext(SceneContext);
    const { transformer } = useInteract(elementRef, options || {});

    useImperativeHandle(ref, () => ({
        get element() { return elementRef.current; },
        get transformer() { return transformer; }
    }), [transformer]);

    const notified = useRef(null);
    useEffect(() => {
        if (transformer && onTransformer && notified.current !== transformer) {
            notified.current = transformer;
            onTransformer(transformer);
        }
        // eslint-disable-next-line
    }, [transformer]);

    const child = createElement(as, { ...rest, ref: elementRef }, children);

    // Inside a scene, everything below joins nested under this transformable.
    if (context.scene) {
        return createElement(
            SceneContext.Provider,
            {
                value: {
                    scene: context.scene,
                    parent: transformer,
                    ready: transformer !== null
                }
            },
            child
        );
    }

    return child;
});
