import { describe, it, expect, afterEach } from 'vitest';
import Transformer from '../src/transformer';
import TransformScene from '../src/transform-scene';
import { el, cleanup } from './helpers';

afterEach(cleanup);

describe('TransformScene', () => {

    it('managed conversions agree with observed mode', async () => {
        // Same geometry twice: one observed, one managed. Every conversion must agree.
        const buildDom = (host) => {
            const root = el('rotate(25deg) scale(1.4)', host);
            const child = el('translate(35px, -12px) rotate(-40deg)', root);
            return { root, child };
        };

        const observedHost = el(null);
        const observed = buildDom(observedHost);
        new Transformer(observed.root);
        const observedChild = new Transformer(observed.child);

        const managedHost = el(null);
        const managed = buildDom(managedHost);
        const scene = new TransformScene();
        const managedRoot = await scene.add(managed.root);
        const managedChild = await scene.add(managed.child, { parent: managedRoot });

        try {
            const probe = new DOMPoint(18, 27);
            const a = observedChild.fromLocalToGlobal(probe);
            const b = managedChild.fromLocalToGlobal(probe);

            // Hosts sit at different document positions; compare RELATIVE to each host.
            const ha = observedHost.getBoundingClientRect();
            const hb = managedHost.getBoundingClientRect();

            expect(b.x - hb.left).toBeCloseTo(a.x - ha.left, 2);
            expect(b.y - hb.top).toBeCloseTo(a.y - ha.top, 2);

            const da = observedChild.fromGlobalToLocalDelta(new DOMPoint(60, 20));
            const db = managedChild.fromGlobalToLocalDelta(new DOMPoint(60, 20));
            expect(db.x).toBeCloseTo(da.x, 4);
            expect(db.y).toBeCloseTo(da.y, 4);
        } finally {
            scene.destroy();
        }
    });

    it('never walks the DOM for the hierarchy', async () => {
        const rootEl = el(null);
        const childEl = el(null, rootEl);
        const scene = new TransformScene();
        const root = await scene.add(rootEl);
        const child = await scene.add(childEl, { parent: root });

        try {
            const chain = child.getTransformHierarchy();
            expect(chain.length).toBe(2);
            expect(chain[0].transformer).toBe(root);
            expect(chain[1].transformer).toBe(child);
            expect(child.getParentTransformer()).toBe(root);
        } finally {
            scene.destroy();
        }
    });

    // The managed contract: layout is measured at registration and on explicit
    // refresh, never per conversion. Moving a member without telling the scene keeps
    // the OLD layout — that staleness is the documented trade, not a bug — and
    // refreshLayout() (or invalidateLayout + next conversion) picks up the change.
    it('holds layout until told, then refreshes on demand', async () => {
        const node = el(null);
        node.style.left = '40px';
        node.style.top = '10px';

        const scene = new TransformScene();
        const transformer = await scene.add(node);

        try {
            const before = transformer.fromLocalToGlobal(new DOMPoint(0, 0));

            // Outside layout change the scene was not told about.
            node.style.left = '140px';

            const stale = transformer.fromLocalToGlobal(new DOMPoint(0, 0));
            expect(stale.x).toBeCloseTo(before.x, 3);   // deliberately stale

            scene.invalidateLayout();
            const fresh = transformer.fromLocalToGlobal(new DOMPoint(0, 0));
            expect(fresh.x).toBeCloseTo(before.x + 100, 3);
        } finally {
            scene.destroy();
        }
    });

    it('rejects a child whose parent is not yet a member', async () => {
        const parentEl = el(null);
        const childEl = el(null, parentEl);
        const scene = new TransformScene();

        try {
            await expect(scene.add(childEl, { parent: parentEl }))
                .rejects.toThrow(/parent must already be a member/);
        } finally {
            scene.destroy();
        }
    });

    it('falls back to observed mode when removed from the scene', async () => {
        const rootEl = el('rotate(30deg)');
        const childEl = el(null, rootEl);
        const scene = new TransformScene();
        const root = await scene.add(rootEl);
        const child = await scene.add(childEl, { parent: root });

        scene.remove(root);

        try {
            // Both fell back (a managed chain must not route through an unmanaged
            // link) — and observed mode still finds the parent through the DOM.
            expect(child.getParentTransformer()).toBe(root);
            const delta = child.fromGlobalToLocalDelta(new DOMPoint(100, 0));
            expect(Math.hypot(delta.x, delta.y)).toBeCloseTo(100, 2);
        } finally {
            scene.destroy();
            root.destroy();
            child.destroy();
        }
    });

    it('destroy() tears down every member', async () => {
        const rootEl = el(null);
        const childEl = el(null, rootEl);
        const scene = new TransformScene();
        const root = await scene.add(rootEl);
        await scene.add(childEl, { parent: root });

        scene.destroy();

        expect(rootEl.transformer).toBeUndefined();
        expect(childEl.transformer).toBeUndefined();
        expect(scene.size).toBe(0);
    });

    // React StrictMode replays effects, so the same element gets add()ed twice and
    // bind() dedupes to one transformer. Registration must be idempotent — a double
    // push left one entry behind after remove(), and the stranded (later destroyed)
    // transformer crashed the scene's next refreshLayout().
    it('registers an element only once, however often it is added', async () => {
        const element = el(null);
        const scene = new TransformScene();

        const first = await scene.add(element);
        const second = await scene.add(element);

        try {
            expect(second).toBe(first);
            expect(scene.size).toBe(1);

            scene.remove(first);
            expect(scene.size).toBe(0);
        } finally {
            scene.destroy();
            first.destroy();
        }
    });

    it('drops a directly destroyed member from the scene', async () => {
        const rootEl = el(null);
        const childEl = el(null, rootEl);
        const scene = new TransformScene();
        const root = await scene.add(rootEl);
        await scene.add(childEl, { parent: root });

        // Destroying a member without telling the scene must still unregister it —
        // otherwise refreshLayout() dereferences the destroyed element.
        childEl.transformer.destroy();

        expect(scene.size).toBe(1);
        expect(() => scene.refreshLayout()).not.toThrow();

        scene.destroy();
    });
});
