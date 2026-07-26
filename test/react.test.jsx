import { describe, it, expect, afterEach } from 'vitest';
import { StrictMode, createElement as h, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import {
    Transformable,
    TransformSceneProvider,
    useInteract
} from '../src/react.js';

const roots = [];

function mount(node) {
    const host = document.createElement('div');
    document.body.appendChild(host);
    const root = createRoot(host);
    root.render(node);
    roots.push({ root, host });
    return host;
}

afterEach(() => {
    roots.splice(0).forEach(({ root, host }) => {
        root.unmount();
        host.remove();
    });
});

/** Bindings resolve through deferred bind() + effects; give them a couple of ticks. */
function settle(times = 12) {
    let p = Promise.resolve();
    for (let i = 0; i < times; i++) {
        p = p.then(() => new Promise((r) => setTimeout(r, 0)));
    }
    return p;
}

describe('react bindings', () => {

    it('Transformable binds under StrictMode and reports the transformer', async () => {
        let received = null;

        const host = mount(h(StrictMode, null,
            h(Transformable, {
                className: 'subject',
                onTransformer: (t) => { received = t; }
            }, 'card')
        ));

        await settle();

        const element = host.querySelector('.subject');
        expect(element).not.toBeNull();
        expect(element.transformer).toBeDefined();
        expect(received).toBe(element.transformer);
    });

    it('unmount destroys the transformer and its expandos', async () => {
        const host = mount(h(Transformable, { className: 'subject' }));
        await settle();

        const element = host.querySelector('.subject');
        expect(element.transformer).toBeDefined();

        const { root } = roots[roots.length - 1];
        root.unmount();
        await settle(2);

        expect(element.transformer).toBeUndefined();
        expect(element.renderTransform).toBeUndefined();
    });

    it('useInteract exposes the live transformer', async () => {
        let seen = null;

        function Probe() {
            const ref = useRef(null);
            const { transformer, ready } = useInteract(ref);
            if (ready) seen = transformer;
            return h('div', { ref, className: 'probe' });
        }

        const host = mount(h(StrictMode, null, h(Probe)));
        await settle();

        expect(seen).not.toBeNull();
        expect(seen.element).toBe(host.querySelector('.probe'));
    });

    it('nested Transformables join a scene with declared parents', async () => {
        let scene = null;

        mount(h(StrictMode, null,
            h(TransformSceneProvider, { onScene: (s) => { scene = s; } },
                h(Transformable, { className: 'outer' },
                    h(Transformable, { className: 'inner' })
                )
            )
        ));

        // The inner waits for the outer to become a member, so allow extra ticks.
        await settle(12);

        expect(scene).not.toBeNull();
        expect(scene.size).toBe(2);

        const outer = document.querySelector('.outer').transformer;
        const inner = document.querySelector('.inner').transformer;

        expect(inner._scene).toBe(scene);
        expect(inner.getParentTransformer()).toBe(outer);

        // The managed chain resolves without any DOM walk.
        const chain = inner.getTransformHierarchy();
        expect(chain.map((entry) => entry.transformer)).toEqual([outer, inner]);
    });
});
