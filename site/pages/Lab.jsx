import { useEffect, useRef, useState } from 'react';
import { TransformScene, bind, interact, matrix as matrixUtils } from '../../src/index.js';
import { Band, DemoShell, MatrixPlate, Readout, ifChanged, useTicker } from '../chrome.jsx';
import { boot, el } from '../demos/scene.js';
import './cluster-d.css';

import ownSource from './Lab.jsx?raw';

/**
 * 01 · Transform Lab.
 *
 * The inspection instrument for the whole library: a mixed HTML/SVG hierarchy on the
 * bench, a tree to pick any node, and readouts that are all computed from the live
 * transformers — decomposed pose, composed matrix, gesture pivot, local against
 * global. Two destructive-sounding instruments are the honest ones: a drift meter
 * that decomposes and recomposes the selection ten thousand times, and a benchmark
 * that times fromLocalToGlobal in observed mode against a managed TransformScene.
 */

const SVG_NS = 'http://www.w3.org/2000/svg';

function svg(tag, attrs = {}) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const key in attrs) node.setAttribute(key, attrs[key]);
    return node;
}

/** A patent-drawing gear: alternating tooth radii around a hub. */
function gearPoints(cx, cy, inner, outer, teeth) {
    const pts = [];
    const steps = teeth * 2;
    for (let i = 0; i < steps; i++) {
        const r = i % 2 ? inner : outer;
        const a = (i / steps) * Math.PI * 2;
        pts.push(`${(cx + Math.cos(a) * r).toFixed(2)},${(cy + Math.sin(a) * r).toFixed(2)}`);
    }
    return pts.join(' ');
}

const TREE = [
    { id: 'plateA', label: 'plate A', kind: 'html div', depth: 0 },
    { id: 'asm', label: 'assembly', kind: 'svg g', depth: 1 },
    { id: 'rotor', label: 'rotor', kind: 'svg g', depth: 2 },
    { id: 'plateB', label: 'plate B', kind: 'html div', depth: 0 },
    { id: 'gauge', label: 'gauge', kind: 'svg g', depth: 1 }
];

export function Lab({ page }) {
    const stageRef = useRef(null);
    const nodesRef = useRef({});
    const [selected, setSelected] = useState('rotor');
    const [live, setLive] = useState({});
    const [drift, setDrift] = useState(null);
    const [bench, setBench] = useState(null);

    useEffect(() => {
        const stage = stageRef.current;

        /* ---- plate A: an HTML plate carrying an SVG drawing ----------------- */

        const plateA = el('div', 'lab-plate');
        plateA.dataset.labId = 'plateA';
        plateA.innerHTML = '<b>PLATE A</b><span>html · svg viewBox 120×90 at 2.1×</span>';

        const svgA = svg('svg', { viewBox: '0 0 120 90', width: 252, height: 189 });
        plateA.appendChild(svgA);

        // The assembly group is itself a transformer: its layout affine carries the
        // viewBox scale (2.1 user units to px), which is exactly what the probe and
        // the conversions have to see through.
        const asm = svg('g', { class: 'lab-g' });
        asm.dataset.labId = 'asm';
        asm.append(
            svg('rect', { class: 'lab-frame', x: 0, y: 0, width: 80, height: 60, rx: 2 }),
            svg('polygon', { class: 'lab-stroke', points: gearPoints(24, 34, 10, 14.5, 9) }),
            svg('circle', { class: 'lab-stroke', cx: 24, cy: 34, r: 4.5 }),
            svg('line', { class: 'lab-tick', x1: 24, y1: 34, x2: 52, y2: 30 })
        );
        const asmLabel = svg('text', { x: 4, y: 8, 'font-size': 5 });
        asmLabel.textContent = 'ASSEMBLY G1';
        asm.appendChild(asmLabel);

        // Third level: a rotor group nested inside the assembly group.
        const rotor = svg('g', { class: 'lab-g' });
        rotor.dataset.labId = 'rotor';
        rotor.append(
            svg('circle', { class: 'lab-frame', cx: 0, cy: 0, r: 13 }),
            svg('line', { class: 'lab-stroke', x1: -11, y1: 0, x2: 11, y2: 0 }),
            svg('line', { class: 'lab-stroke', x1: 0, y1: -11, x2: 0, y2: 11 }),
            svg('line', { class: 'lab-stroke', x1: -7.8, y1: -7.8, x2: 7.8, y2: 7.8 }),
            svg('circle', { class: 'lab-jewel', cx: 0, cy: 0, r: 1.7 })
        );
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            rotor.appendChild(svg('line', {
                class: 'lab-tick',
                x1: Math.cos(a) * 13, y1: Math.sin(a) * 13,
                x2: Math.cos(a) * 15.5, y2: Math.sin(a) * 15.5
            }));
        }
        const rotorLabel = svg('text', { x: -8, y: 21, 'font-size': 4 });
        rotorLabel.textContent = 'ROTOR';
        rotor.appendChild(rotorLabel);
        asm.appendChild(rotor);
        svgA.appendChild(asm);

        /* ---- plate B: a second carrier with a gauge group -------------------- */

        const plateB = el('div', 'lab-plate');
        plateB.dataset.labId = 'plateB';
        plateB.innerHTML = '<b>PLATE B</b><span>html · svg viewBox 100×70 at 2.1×</span>';

        const svgB = svg('svg', { viewBox: '0 0 100 70', width: 210, height: 147 });
        plateB.appendChild(svgB);

        const gauge = svg('g', { class: 'lab-g' });
        gauge.dataset.labId = 'gauge';
        gauge.append(
            svg('circle', { class: 'lab-frame', cx: 30, cy: 26, r: 19 }),
            svg('line', { class: 'lab-stroke', x1: 30, y1: 26, x2: 41, y2: 15 }),
            svg('circle', { class: 'lab-jewel', cx: 30, cy: 26, r: 1.5 })
        );
        for (let i = 0; i <= 10; i++) {
            const a = Math.PI * (0.75 + (i / 10) * 1.5);
            gauge.appendChild(svg('line', {
                class: 'lab-tick',
                x1: 30 + Math.cos(a) * 15.5, y1: 26 + Math.sin(a) * 15.5,
                x2: 30 + Math.cos(a) * 19, y2: 26 + Math.sin(a) * 19
            }));
        }
        const gaugeLabel = svg('text', { x: 18, y: 52, 'font-size': 4.5 });
        gaugeLabel.textContent = 'GAUGE';
        gauge.appendChild(gaugeLabel);
        svgB.appendChild(gauge);

        stage.append(plateA, plateB);

        // Stage-side selection: whatever carries a lab id under the pointer wins,
        // innermost first — the same rule interact() uses for gestures.
        const onSelect = (event) => {
            let node = event.target;
            while (node && node !== stage) {
                if (node.dataset && node.dataset.labId) {
                    setSelected(node.dataset.labId);
                    return;
                }
                node = node.parentElement;
            }
        };
        stage.addEventListener('pointerdown', onSelect, true);

        const pose = (t, x, y, deg, s) => {
            t._translateTransform.set(x, y);
            t._rotateTransform.set(deg);
            t._scaleTransform.set(s, s);
            t.reapplyTransforms();
        };

        let disposed = false;
        boot(async () => {
            const [tA, tAsm, tRot, tB, tG] = await Promise.all([
                interact(plateA), interact(asm), interact(rotor),
                interact(plateB), interact(gauge)
            ]);
            if (disposed) {
                [tA, tAsm, tRot, tB, tG].forEach((t) => t.destroy());
                return;
            }
            nodesRef.current = { plateA: tA, asm: tAsm, rotor: tRot, plateB: tB, gauge: tG };

            const w = stage.clientWidth, h = stage.clientHeight;
            pose(tA, Math.max(24, w * 0.12), Math.max(20, h * 0.1), -7, 1.06);
            pose(tB, w * 0.55, h * 0.46, 6, 0.94);
            // Group poses are in SVG user units, not px — the viewBox maps them.
            pose(tAsm, 8, 12, 9, 0.95);
            pose(tRot, 54, 32, 28, 1);
            pose(tG, 10, 4, -14, 1.05);
        }, () => disposed);

        return () => {
            disposed = true;
            stage.removeEventListener('pointerdown', onSelect, true);
            Object.values(nodesRef.current).forEach((t) => t && t.element && t.destroy());
            nodesRef.current = {};
            plateA.remove();
            plateB.remove();
        };
    }, []);

    // Selection highlight lives on the elements so it survives their transforms.
    useEffect(() => {
        const stage = stageRef.current;
        if (!stage) return;
        stage.querySelectorAll('[data-lab-id]').forEach((node) => {
            node.classList.toggle('lab-node-selected', node.dataset.labId === selected);
        });
    }, [selected]);

    useTicker(() => {
        const t = nodesRef.current[selected];
        if (!t || !t.element || !t.elementMatrix) return;
        const d = matrixUtils.decompose(t.elementMatrix);
        const pivot = t.element.rotateTransform;
        setLive(ifChanged({
            translate: `${d.translateX.toFixed(1)}, ${d.translateY.toFixed(1)}`,
            pivot: pivot
                ? `${pivot.centerPoint.x.toFixed(1)}, ${pivot.centerPoint.y.toFixed(1)}`
                : '—',
            lrot: `${t.localRotation.toFixed(2)}°`,
            grot: `${t.globalRotation.toFixed(2)}°`,
            lscale: t.localScale.x.toFixed(3),
            gscale: t.globalScale.x.toFixed(3),
            matrix: t.elementMatrix
        }));
    });

    /**
     * The drift meter. Ten thousand decompose/recompose round trips on the live
     * selection: refreshTransforms decomposes the composed matrix back into the four
     * committed primitives, reapplyTransforms(false) recomposes them without touching
     * the DOM. Any disagreement between the two accumulates — this measures it.
     */
    const runDrift = () => {
        const t = nodesRef.current[selected];
        if (!t || !t.element) return;

        t.reapplyTransforms(false);
        const base = t.elementAffine.slice();

        const cycles = 10000;
        const started = performance.now();
        for (let i = 0; i < cycles; i++) {
            t.refreshTransforms(t.elementMatrix);
            t.reapplyTransforms(false);
        }
        const ms = performance.now() - started;

        const after = t.elementAffine;
        let worst = 0;
        for (let i = 0; i < 6; i++) {
            worst = Math.max(worst, Math.abs(after[i] - base[i]));
        }
        // Displacement of a point 1000px from the origin, mapped through the delta of
        // the two matrices — component drift expressed as something visible.
        const da = after[0] - base[0], db = after[1] - base[1];
        const dc = after[2] - base[2], dd = after[3] - base[3];
        const de = after[4] - base[4], df = after[5] - base[5];
        const err = (x, y) => Math.hypot(da * x + dc * y + de, db * x + dd * y + df);
        const px = Math.max(err(1000, 0), err(0, 1000));

        // Re-sync the DOM with whatever (invisibly small) state the loop left behind.
        t.reapplyTransforms();

        setDrift({
            node: selected,
            worst: worst === 0 ? '0 (exact)' : worst.toExponential(2),
            px: px === 0 ? '0 (exact)' : px.toExponential(2),
            ms: `${ms.toFixed(1)} ms`
        });
    };

    /**
     * Observed vs managed. Builds each structure twice — once plain bound (the
     * hierarchy is discovered by walking the DOM, layout re-measured per call) and
     * once inside a TransformScene with parents declared — then times
     * fromLocalToGlobal on the leaf. Median of 7 runs × 700 calls after warm-up;
     * nothing here is precomputed or cached across modes.
     */
    const runBench = async () => {
        if (bench && bench.running) return;
        setBench({ running: true });

        const stage = stageRef.current;
        const host = el('div', 'lab-bench-host');
        stage.appendChild(host);
        const nextFrame = () => new Promise((resolve) => requestAnimationFrame(resolve));
        const probe = new DOMPoint(7, 11);

        const measure = (leaf) => {
            for (let i = 0; i < 300; i++) leaf.fromLocalToGlobal(probe);
            const runs = [];
            for (let r = 0; r < 7; r++) {
                const start = performance.now();
                for (let i = 0; i < 700; i++) leaf.fromLocalToGlobal(probe);
                runs.push(((performance.now() - start) * 1000) / 700);
            }
            runs.sort((a, b) => a - b);
            return runs[3];
        };

        // Non-identity poses so the compositions are real work, not identities.
        const poseBench = (t, i) => {
            t._rotateTransform.set(((i * 7) % 26) - 13);
            t._scaleTransform.set(1.02, 1.02);
            t._translateTransform.set(3 + (i % 5), 2 + (i % 3));
        };

        const buildWide = () => {
            const root = el('div', '', 'position:absolute;left:4px;top:4px;width:420px;height:320px;');
            const children = [];
            for (let i = 0; i < 150; i++) {
                const c = el('div', '',
                    `position:absolute;left:${(i % 15) * 26}px;top:${Math.floor(i / 15) * 30}px;width:14px;height:14px;`);
                root.appendChild(c);
                children.push(c);
            }
            host.appendChild(root);
            return { root, children };
        };

        const buildDeep = () => {
            const chain = [];
            let parent = host;
            for (let i = 0; i < 16; i++) {
                const c = el('div', '',
                    `position:absolute;left:7px;top:6px;width:${400 - i * 20}px;height:${340 - i * 18}px;`);
                parent.appendChild(c);
                chain.push(c);
                parent = c;
            }
            return chain;
        };

        const results = {};
        try {
            {
                const { root, children } = buildWide();
                const rootT = await bind(root);
                const ts = await Promise.all(children.map((c) => bind(c)));
                poseBench(rootT, 0);
                ts.forEach(poseBench);
                results.wideObserved = measure(ts[ts.length - 1]);
                ts.forEach((t) => t.destroy());
                rootT.destroy();
                root.remove();
                await nextFrame();
            }
            {
                const { root, children } = buildWide();
                const scene = new TransformScene();
                const rootT = await scene.add(root);
                const ts = await Promise.all(children.map((c) => scene.add(c, { parent: rootT })));
                poseBench(rootT, 0);
                ts.forEach(poseBench);
                results.wideManaged = measure(ts[ts.length - 1]);
                scene.destroy();
                root.remove();
                await nextFrame();
            }
            {
                const chain = buildDeep();
                const ts = [];
                for (const c of chain) ts.push(await bind(c));
                ts.forEach(poseBench);
                results.deepObserved = measure(ts[ts.length - 1]);
                for (let i = ts.length - 1; i >= 0; i--) ts[i].destroy();
                chain[0].remove();
                await nextFrame();
            }
            {
                const chain = buildDeep();
                const scene = new TransformScene();
                const ts = [];
                let parentT = null;
                for (const c of chain) {
                    parentT = await scene.add(c, parentT ? { parent: parentT } : {});
                    ts.push(parentT);
                }
                ts.forEach(poseBench);
                results.deepManaged = measure(ts[ts.length - 1]);
                scene.destroy();
                chain[0].remove();
            }
            setBench({ done: true, ...results });
        } catch (error) {
            setBench({ error: String(error && error.message || error) });
        } finally {
            host.remove();
        }
    };

    const us = (v) => (v === undefined ? '—' : `${v.toFixed(2)} µs`);
    const gain = (a, b) => (a && b ? `×${(a / b).toFixed(1)}` : '—');

    return (
        <DemoShell
            page={page}
            stageRef={stageRef}
            source={{ 'Lab.jsx': ownSource }}
            rail={
                <>
                    <section>
                        <h4>Hierarchy</h4>
                        <p className="cm-note">
                            Three levels: HTML plates carry SVG drawings whose groups are
                            transformers too. Click a node here or on the stage; drag,
                            wheel-zoom or alt-wheel any of them. The stage crosshair reads
                            the pointer in the local space of whatever it hovers.
                        </p>
                        <div className="lab-tree" style={{ marginTop: 8 }}>
                            {TREE.map((n) => (
                                <button key={n.id} data-active={selected === n.id}
                                    style={{ marginLeft: n.depth * 14 }}
                                    onClick={() => setSelected(n.id)}>
                                    {n.depth > 0 ? '└ ' : ''}{n.label}
                                    <span className="k">{n.kind}</span>
                                </button>
                            ))}
                        </div>
                    </section>
                    <section>
                        <h4>Selection</h4>
                        <Readout rows={[
                            ['node', selected, true],
                            ['translate', live.translate ?? '—'],
                            ['pivot (local)', live.pivot ?? '—']
                        ]} />
                        <table className="lab-lg">
                            <thead>
                                <tr><th></th><th>local</th><th>global</th></tr>
                            </thead>
                            <tbody>
                                <tr><th>rotation</th><td>{live.lrot ?? '—'}</td><td>{live.grot ?? '—'}</td></tr>
                                <tr><th>scale</th><td>{live.lscale ?? '—'}</td><td>{live.gscale ?? '—'}</td></tr>
                            </tbody>
                        </table>
                        <MatrixPlate m={live.matrix} />
                    </section>
                    <section>
                        <h4>Numerical drift</h4>
                        <p className="cm-note">
                            Runs 10,000 decompose/recompose cycles on the selection —
                            refreshTransforms(elementMatrix) then reapplyTransforms(false) —
                            and reports the worst matrix-component drift, and what that
                            drift does to a point 1000 px out.
                        </p>
                        <div className="cm-controls" style={{ margin: '8px 0' }}>
                            <button className="cm-btn" onClick={runDrift}>run 10,000 cycles</button>
                        </div>
                        <Readout rows={[
                            ['cycles', drift ? `10000 on ${drift.node}` : '—'],
                            ['worst Δ component', drift ? drift.worst : '—', true],
                            ['drift @ r=1000', drift ? `${drift.px} px` : '—', true],
                            ['elapsed', drift ? drift.ms : '—']
                        ]} />
                    </section>
                    <section>
                        <h4>Observed vs managed</h4>
                        <p className="cm-note">
                            Builds two off-screen structures twice each — WIDE (150
                            siblings, depth 2) and DEEP (a chain of 16) — plain bound
                            (observed) and in a TransformScene with parents declared
                            (managed) — then times fromLocalToGlobal on the leaf. Median
                            of 7 × 700 calls after warm-up, measured now, on this machine.
                        </p>
                        <div className="cm-controls" style={{ margin: '8px 0' }}>
                            <button className="cm-btn" onClick={runBench}>
                                {bench && bench.running ? 'running…' : 'run benchmark'}
                            </button>
                        </div>
                        {bench && bench.error && <p className="cm-warn">{bench.error}</p>}
                        {bench && bench.done && (
                            <table className="lab-bench">
                                <thead>
                                    <tr><th>structure</th><th>observed</th><th>managed</th><th>gain</th></tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>wide 150 · d2</td>
                                        <td>{us(bench.wideObserved)}</td>
                                        <td>{us(bench.wideManaged)}</td>
                                        <td className="g">{gain(bench.wideObserved, bench.wideManaged)}</td>
                                    </tr>
                                    <tr>
                                        <td>deep chain 16</td>
                                        <td>{us(bench.deepObserved)}</td>
                                        <td>{us(bench.deepManaged)}</td>
                                        <td className="g">{gain(bench.deepObserved, bench.deepManaged)}</td>
                                    </tr>
                                </tbody>
                            </table>
                        )}
                    </section>
                </>
            }
            docs={
                <>
                    <Band label="01 / Transform Lab" title="Coordinate spaces on the bench" accent={page.accent}>
                        <p>
                            The specimen is deliberately mixed: an HTML plate is a transformer,
                            the SVG drawing it carries maps user units to pixels through its{' '}
                            <code>viewBox</code>, and groups inside that drawing are
                            transformers again. Between any two transformers sits a <b>layout
                            affine</b> — for HTML a pure translation (offsets, margins,
                            scroll), for SVG a real scale, because a 120-unit viewBox rendered
                            at 252 px multiplies everything below it by 2.1. Every conversion
                            the library does composes those layout affines with the transforms;
                            the crosshair probe on the stage is <code>fromGlobalToLocal</code>{' '}
                            reading the pointer through that whole chain, live.
                        </p>
                        <p>
                            The local/global split in the rail is the practical payoff. The
                            rotor may hold a modest 28° of its own, but its <b>global</b>{' '}
                            rotation folds in the assembly's 9° and the plate's −7°, and its
                            global scale folds in the plate's scale <em>and</em> the viewBox
                            factor. Pivots follow the same rule: a gesture's centre arrives in
                            client pixels and is latched in the element's local space
                            (<code>pivot</code> in the rail), which is why rotating a group inside a
                            rotated, scaled plate still orbits the point under your fingers.
                        </p>
                    </Band>
                    <Band label="01 / Instruments" title="Drift, and the price of walking the DOM" accent={page.accent}>
                        <p>
                            The drift meter is the honesty check. Every gesture end decomposes
                            the composed matrix back into translate·rotate·scale·skew and every
                            frame recomposes them, so if that round trip were even slightly
                            lossy, error would compound with use. Ten thousand cycles amplify
                            whatever loss exists to measurable size; the readout reports the
                            worst matrix component drift and its effect on a point 1000 px from
                            the origin. The values are computed from the live matrices at the
                            moment you press the button — typically at the level of float64
                            round-off, i.e. sub-nanometre at screen scale.
                        </p>
                        <p>
                            The benchmark explains managed scenes better than any prose. In
                            observed mode the transform hierarchy IS the DOM: every conversion
                            walks parent elements to find ancestors, and re-measures layout on
                            the way — <code>offsetLeft</code>, computed styles, scroll offsets —
                            because nothing announces that an ancestor moved. A{' '}
                            <code>TransformScene</code> removes exactly those two costs:
                            members declare their parent, so no conversion walks the DOM, and
                            layout is measured once at registration (and again only on an
                            explicit <code>refreshLayout()</code>), so no conversion reads
                            geometry. The deep chain shows it most clearly — sixteen levels of
                            walking and re-measuring per call against a pointer-chase through
                            sixteen declared parents and a cache check.
                        </p>
                    </Band>
                </>
            }
        />
    );
}
