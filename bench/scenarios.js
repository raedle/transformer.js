/**
 * Benchmark scenarios.
 *
 * Loaded into the page by bench/run.mjs, which drives them with Playwright. Kept
 * separate from the runner so the same scenarios can be run by hand in a browser.
 *
 * Every scenario returns a number in the unit named by its `unit` field. Scenarios
 * must be self-contained and leave the stage empty, so ordering never matters.
 */
(function () {
    const T = window.Transformer;
    const stage = document.getElementById('stage');

    function reset() {
        stage.innerHTML = '';
    }

    /** A chain of `depth` nested elements, every one of them a transformer. */
    function chain(depth, css = 'translate(2px,1px) rotate(3deg) scale(1.01)') {
        reset();
        let parent = stage;
        const nodes = [];
        for (let i = 0; i < depth; i++) {
            const node = document.createElement('div');
            node.className = 'obj';
            node.style.transform = css;
            parent.appendChild(node);
            nodes.push(node);
            parent = node;
        }
        return nodes;
    }

    /** `count` sibling elements in normal flow — the realistic bulk-bind case. */
    function siblings(count) {
        reset();
        const nodes = [];
        for (let i = 0; i < count; i++) {
            const node = document.createElement('div');
            node.className = 'obj';
            node.style.transform = `translate(${(i % 60) * 30}px, ${Math.floor(i / 60) * 30}px)`;
            stage.appendChild(node);
            nodes.push(node);
        }
        return nodes;
    }

    function pointer(node, type, id, x, y) {
        node.dispatchEvent(new PointerEvent(type, {
            pointerId: id, clientX: x, clientY: y,
            button: type === 'pointerdown' ? 0 : -1,
            isPrimary: id === 1, bubbles: true, cancelable: true
        }));
    }

    /** Median of `runs` timed passes, each of `iterations` operations. */
    function timed(runs, iterations, body, warmup) {
        if (warmup) {
            for (let i = 0; i < Math.min(iterations, 200); i++) warmup(i);
        }
        const samples = [];
        for (let r = 0; r < runs; r++) {
            const t0 = performance.now();
            for (let i = 0; i < iterations; i++) body(i);
            samples.push((performance.now() - t0) / iterations * 1000); // microseconds
        }
        samples.sort((a, b) => a - b);
        return samples[Math.floor(samples.length / 2)];
    }

    const scenarios = {};

    // --- one-finger drag, by transformer nesting depth K -------------------------
    [1, 2, 5, 16, 64].forEach((K) => {
        scenarios[`drag.K${K}`] = {
            unit: 'us/frame',
            async run() {
                const nodes = chain(K);
                await Promise.all(nodes.map((n) => T.interactive(n)));
                const leaf = nodes[nodes.length - 1];
                pointer(leaf, 'pointerdown', 1, 100, 100);
                const move = (i) => pointer(leaf, 'pointermove', 1, 100 + (i % 50), 100);
                const result = timed(5, 2000, move, move);
                pointer(leaf, 'pointerup', 1, 100, 100);
                reset();
                return result;
            }
        };
    });

    // --- two-finger pinch + rotate ----------------------------------------------
    [1, 5].forEach((K) => {
        scenarios[`pinch.K${K}`] = {
            unit: 'us/frame',
            async run() {
                const nodes = chain(K);
                await Promise.all(nodes.map((n) => T.interactive(n)));
                const leaf = nodes[nodes.length - 1];
                pointer(leaf, 'pointerdown', 1, 100, 100);
                pointer(leaf, 'pointerdown', 2, 200, 100);
                const move = (i) => {
                    const a = 100 + (i % 40);
                    pointer(leaf, 'pointermove', 1, a, 100);
                    pointer(leaf, 'pointermove', 2, 300 - a, 100 + (i % 40));
                };
                const result = timed(5, 1000, move, move) / 2; // two moves per iteration
                pointer(leaf, 'pointerup', 1, 100, 100);
                pointer(leaf, 'pointerup', 2, 200, 100);
                reset();
                return result;
            }
        };
    });

    // --- coordinate conversion in isolation --------------------------------------
    [1, 8, 32].forEach((K) => {
        scenarios[`delta.K${K}`] = {
            unit: 'us/call',
            async run() {
                const nodes = chain(K);
                await Promise.all(nodes.map((n) => T.interactive(n)));
                const t = nodes[nodes.length - 1].transformer;
                const p = new DOMPoint(3, 7);
                const body = () => t.fromGlobalToLocalDelta(p);
                const result = timed(5, 5000, body, body);
                reset();
                return result;
            }
        };
        scenarios[`toLocal.K${K}`] = {
            unit: 'us/call',
            async run() {
                const nodes = chain(K);
                await Promise.all(nodes.map((n) => T.interactive(n)));
                const t = nodes[nodes.length - 1].transformer;
                const p = new DOMPoint(120, 90);
                const body = () => t.fromGlobalToLocal(p);
                const result = timed(5, 5000, body, body);
                reset();
                return result;
            }
        };
    });

    // --- compose + write path (no coordinate conversion) --------------------------
    scenarios['compose'] = {
        unit: 'us/call',
        async run() {
            const nodes = chain(1);
            await Promise.all(nodes.map((n) => T.interactive(n)));
            const t = nodes[0].transformer;
            const body = () => t.reapplyTransforms(false);
            const result = timed(5, 5000, body, body);
            reset();
            return result;
        }
    };

    // --- bulk initialization ------------------------------------------------------
    [250, 1000, 4000].forEach((N) => {
        scenarios[`init.N${N}`] = {
            unit: 'ms',
            async run() {
                const nodes = siblings(N);
                const t0 = performance.now();
                await Promise.all(nodes.map((n) => T.interactive(n)));
                const ms = performance.now() - t0;
                reset();
                return ms;
            }
        };
    });

    // --- group move: one parent, M passive descendants (proposal 9) ----------------
    [10, 100, 1000].forEach((M) => {
        scenarios[`groupMove.M${M}`] = {
            unit: 'us/frame',
            async run() {
                reset();
                const root = document.createElement('div');
                root.className = 'obj';
                stage.appendChild(root);
                for (let i = 0; i < M; i++) {
                    const child = document.createElement('div');
                    child.className = 'obj';
                    child.style.transform = `translate(${i % 40}px, ${Math.floor(i / 40)}px)`;
                    root.appendChild(child);
                }
                await T.interactive(root);
                pointer(root, 'pointerdown', 1, 50, 50);
                const move = (i) => pointer(root, 'pointermove', 1, 50 + (i % 30), 50);
                const result = timed(5, 1000, move, move);
                pointer(root, 'pointerup', 1, 50, 50);
                reset();
                return result;
            }
        };
    });

    // --- many transformers moving in the same frame (proposal 8: culling) ---------
    [50, 500].forEach((N) => {
        scenarios[`manyActive.N${N}`] = {
            unit: 'us/frame',
            async run() {
                const nodes = siblings(N);
                await Promise.all(nodes.map((n) => T.interactive(n)));
                const transformers = nodes.map((n) => n.transformer);
                const body = (i) => {
                    for (const t of transformers) {
                        t._translateTransform.set(i % 20, 0);
                        t.reapplyTransforms(false);
                    }
                };
                const result = timed(3, 40, body, body);
                reset();
                return result;
            }
        };
    });

    window.__bench = {
        list: () => Object.keys(scenarios),
        unit: (name) => scenarios[name].unit,
        run: (name) => scenarios[name].run()
    };
})();
