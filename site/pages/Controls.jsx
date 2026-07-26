import { useEffect, useRef, useState } from 'react';
import {
    RotateTransform, ScaleTransform, SkewTransform, TransformGroup, TranslateTransform,
    bind, matrix as matrixUtils
} from '../../src/index.js';
import { Band, DemoShell, MatrixPlate, Readout, ifChanged, useTicker } from '../chrome.jsx';
import { boot } from '../demos/scene.js';
import { gear, mainspring, node } from '../demos/art.js';

import './cluster-a.css';
import ownSource from './Controls.jsx?raw';

/**
 * 03 · Transform Controls.
 *
 * No gestures on this page — every motion is programmatic, through the same two
 * layers a gesture uses. The COMMITTED layer is the transformer's own T·R·S·K stack,
 * written with set() + reapplyTransforms(). The RENDER layer is a TransformGroup of
 * public primitives assigned to element.renderTransform — the library composes it
 * in front of the committed stack every frame, and complete() folds it down into
 * the committed values through one exact decomposition.
 */

const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

const FLIGHT_MS = 700;

/* Pose presets, expressed relative to the stage centre. */
const PRESETS = [
    { name: 'datum', tx: 0, ty: 0, rot: 0, s: 1, k: 0 },
    { name: 'inspect', tx: -170, ty: 95, rot: -28, s: 2.3, k: 0 },
    { name: 'drafting', tx: 80, ty: -40, rot: 18, s: 0.8, k: 0.35 }
];

function Field({ label, min, max, step, value, onChange, format }) {
    return (
        <div className="ctl-field">
            <label>{label}</label>
            <input type="range" min={min} max={max} step={step} value={value}
                onChange={(event) => onChange(parseFloat(event.target.value))} />
            <output>{format(value)}</output>
        </div>
    );
}

export function Controls({ page }) {
    const stageRef = useRef(null);
    const subjectRef = useRef(null);
    const poseRef = useRef(null);
    const centreRef = useRef({ x: 0, y: 0 });
    const flightRef = useRef(0);
    const [sliders, setSliders] = useState({ tx: 0, ty: 0, rot: 0, scale: 1, skew: 0 });
    const [live, setLive] = useState({});

    useEffect(() => {
        const stage = stageRef.current;

        // The subject: a going train, drawn about its own (0,0) so the committed
        // rotate and scale (whose pivots stay at the local origin) turn the movement
        // around the centre wheel's jewel.
        const sheet = node('svg', { class: 'ctl-sheet' });
        const subject = node('g', { class: 'ctl-subject' });
        subject.appendChild(mainspring(-158, 34, 64));
        subject.appendChild(gear(0, 0, 84, 22));
        subject.appendChild(gear(122, -68, 46, 12));

        const origin = node('g', { class: 'ctl-origin' });
        origin.appendChild(node('line', { x1: -14, y1: 0, x2: 14, y2: 0 }));
        origin.appendChild(node('line', { x1: 0, y1: -14, x2: 0, y2: 14 }));
        const originLabel = node('text', { x: 7, y: -7 });
        originLabel.textContent = '0,0';
        origin.appendChild(originLabel);
        subject.appendChild(origin);

        const caption = node('text', { class: 'ctl-caption', x: 0, y: 132, 'text-anchor': 'middle' });
        caption.textContent = 'FIG. 3 — GOING TRAIN';
        subject.appendChild(caption);

        sheet.appendChild(subject);
        stage.appendChild(sheet);

        let disposed = false;
        boot(async () => {
            // bind(), not interact(): the element gets a Transformer but no input
            // handling, so everything that moves it moves through the two code paths
            // this page demonstrates.
            const transformer = await bind(subject);
            if (disposed) return;
            subjectRef.current = transformer;

            const centre = { x: stage.clientWidth / 2, y: stage.clientHeight / 2 };
            centreRef.current = centre;
            transformer._translateTransform.set(centre.x, centre.y);
            transformer.reapplyTransforms();

            // The PUBLIC primitive path: our own group of transform primitives on
            // element.renderTransform. Added skew, scale, rotate, translate because
            // TransformGroup#apply pre-multiplies in insertion order — this order
            // composes to T·R·S·K, the same convention as the committed stack and
            // as matrix.decompose, so complete() folds it losslessly.
            const group = new TransformGroup();
            const skew = new SkewTransform();
            const scale = new ScaleTransform();
            const rotate = new RotateTransform();
            const translate = new TranslateTransform();
            group.add(skew);
            group.add(scale);
            group.add(rotate);
            group.add(translate);
            subject.renderTransform = group;
            poseRef.current = { group, translate, rotate, scale, skew };
        }, () => disposed);

        return () => {
            disposed = true;
            if (flightRef.current) cancelAnimationFrame(flightRef.current);
            if (subjectRef.current) subjectRef.current.destroy();
            sheet.remove();
        };
    }, []);

    const cancelFlight = () => {
        if (flightRef.current) {
            cancelAnimationFrame(flightRef.current);
            flightRef.current = 0;
        }
    };

    /** Reads the composed matrix back into the sliders (relative to stage centre). */
    const syncSliders = () => {
        const t = subjectRef.current;
        if (!t || !t.elementMatrix) return;
        const d = matrixUtils.decompose(t.elementMatrix);
        const centre = centreRef.current;
        setSliders({
            tx: Math.round((d.translateX - centre.x) * 10) / 10,
            ty: Math.round((d.translateY - centre.y) * 10) / 10,
            rot: Math.round(d.rotation * 10) / 10,
            scale: Math.round(d.scaleX * 100) / 100,
            skew: Math.round(d.skewX * 100) / 100
        });
    };

    // Path (b): committed sets. Absolute writes into the transformer's own stack —
    // this is where a gesture's result lives after every complete().
    const applyCommitted = (patch) => {
        cancelFlight();
        const next = { ...sliders, ...patch };
        setSliders(next);
        const t = subjectRef.current;
        if (!t) return;
        const centre = centreRef.current;
        t._translateTransform.set(centre.x + next.tx, centre.y + next.ty);
        t._rotateTransform.set(next.rot);
        t._scaleTransform.set(next.scale, next.scale);
        t._skewTransform.set(next.skew);
        t.reapplyTransforms();
    };

    // Path (a): mutate the public primitives and reapply. Deltas, not absolutes —
    // the render layer is the in-flight layer, exactly as it is during a gesture.
    const nudge = (fn) => () => {
        const t = subjectRef.current;
        const pose = poseRef.current;
        if (!t || !pose) return;
        cancelFlight();
        fn(pose);
        t.reapplyTransforms();
    };

    const fold = () => {
        const t = subjectRef.current;
        if (!t) return;
        cancelFlight();
        t.complete();
        t.reapplyTransforms();
        syncSliders();
    };

    /**
     * Managed transition: the whole flight lives on the render layer. The needed
     * delta is committed⁻¹ · goal, decomposed once; each frame eases it in — scale
     * geometrically (linear zoom reads as a stall), rotation via the decomposition's
     * (-180, 180] range, which is already the shortest path — and complete() folds
     * the landing into the committed stack.
     */
    const flyTo = (preset) => {
        const t = subjectRef.current;
        const pose = poseRef.current;
        if (!t || !pose) return;
        cancelFlight();
        t.complete();

        const centre = centreRef.current;
        const goal = matrixUtils.translation(centre.x + preset.tx, centre.y + preset.ty)
            .multiply(matrixUtils.rotation(preset.rot))
            .multiply(matrixUtils.scaling(preset.s, preset.s))
            .multiply(matrixUtils.shear(preset.k));
        const delta = matrixUtils.decompose(t.elementMatrix.inverse().multiply(goal));

        const started = performance.now();
        const step = () => {
            const k = easeInOut(Math.min(1, (performance.now() - started) / FLIGHT_MS));
            pose.translate.set(delta.translateX * k, delta.translateY * k);
            pose.rotate.set(delta.rotation * k);
            const s = Math.pow(delta.scaleX, k);
            pose.scale.set(s, s);
            pose.skew.set(delta.skewX * k);
            t.reapplyTransforms();
            if (k < 1) {
                flightRef.current = requestAnimationFrame(step);
            } else {
                flightRef.current = 0;
                t.complete();
                t.reapplyTransforms();
                syncSliders();
            }
        };
        flightRef.current = requestAnimationFrame(step);
    };

    useTicker(() => {
        const t = subjectRef.current;
        const pose = poseRef.current;
        if (!t || !t.elementMatrix || !pose) return;
        const d = matrixUtils.decompose(t.elementMatrix);
        const centre = centreRef.current;
        setLive(ifChanged({
            x: (d.translateX - centre.x).toFixed(1),
            y: (d.translateY - centre.y).toFixed(1),
            rot: `${d.rotation.toFixed(2)}°`,
            scale: d.scaleX.toFixed(3),
            skew: d.skewX.toFixed(3),
            dx: pose.translate.x.toFixed(1),
            dy: pose.translate.y.toFixed(1),
            dr: `${pose.rotate.angle.toFixed(2)}°`,
            ds: pose.scale.x.toFixed(3),
            dk: pose.skew.x.toFixed(3),
            matrix: t.elementMatrix
        }));
    });

    return (
        <DemoShell
            page={page}
            stageRef={stageRef}
            source={{ 'Controls.jsx': ownSource }}
            resolveTarget={() => subjectRef.current}
            rail={
                <>
                    <section>
                        <h4>Committed transforms</h4>
                        <p className="cm-note">
                            Absolute writes into the transformer&apos;s own T·R·S·K stack:{' '}
                            <code>set()</code> then <code>reapplyTransforms()</code>.
                        </p>
                        <Field label="x" min={-320} max={320} step={1} value={sliders.tx}
                            onChange={(v) => applyCommitted({ tx: v })} format={(v) => v.toFixed(0)} />
                        <Field label="y" min={-320} max={320} step={1} value={sliders.ty}
                            onChange={(v) => applyCommitted({ ty: v })} format={(v) => v.toFixed(0)} />
                        <Field label="rot" min={-180} max={180} step={1} value={sliders.rot}
                            onChange={(v) => applyCommitted({ rot: v })} format={(v) => `${v.toFixed(0)}°`} />
                        <Field label="scale" min={0.2} max={3.2} step={0.01} value={sliders.scale}
                            onChange={(v) => applyCommitted({ scale: v })} format={(v) => `×${v.toFixed(2)}`} />
                        <Field label="skew" min={-1} max={1} step={0.01} value={sliders.skew}
                            onChange={(v) => applyCommitted({ skew: v })} format={(v) => v.toFixed(2)} />
                    </section>
                    <section>
                        <h4>Render layer · primitives</h4>
                        <p className="cm-note">
                            Public primitives in a <code>TransformGroup</code> on{' '}
                            <code>renderTransform</code>. Deltas stack in front of the
                            committed pose until <code>complete()</code> folds them down.
                        </p>
                        <div className="cm-controls" style={{ marginBottom: 8 }}>
                            <button className="cm-btn" onClick={nudge((p) => p.translate.set(p.translate.x + 40, p.translate.y))}>Δx +40</button>
                            <button className="cm-btn" onClick={nudge((p) => p.rotate.set(p.rotate.angle + 15))}>Δθ +15°</button>
                            <button className="cm-btn" onClick={nudge((p) => p.scale.set(p.scale.x * 1.25, p.scale.y * 1.25))}>×1.25</button>
                            <button className="cm-btn" onClick={nudge((p) => p.scale.set(p.scale.x / 1.25, p.scale.y / 1.25))}>÷1.25</button>
                            <button className="cm-btn" onClick={nudge((p) => p.skew.set(p.skew.x + 0.15))}>shear +0.15</button>
                        </div>
                        <div className="cm-controls" style={{ marginBottom: 8 }}>
                            <button className="cm-btn" onClick={fold}>fold · complete()</button>
                        </div>
                        <Readout rows={[
                            ['Δ translate', live.dx ? `${live.dx}, ${live.dy}` : '—'],
                            ['Δ rotation', live.dr ?? '—'],
                            ['Δ scale', live.ds ?? '—'],
                            ['Δ shear', live.dk ?? '—']
                        ]} />
                    </section>
                    <section>
                        <h4>Managed transitions</h4>
                        <p className="cm-note">
                            Eased flights on the render layer — geometric scale, shortest-path
                            angle — folded with <code>complete()</code> on landing.
                        </p>
                        <div className="cm-controls">
                            {PRESETS.map((preset) => (
                                <button key={preset.name} className="cm-btn"
                                    onClick={() => flyTo(preset)}>
                                    {preset.name}
                                </button>
                            ))}
                        </div>
                    </section>
                    <section>
                        <h4>Decomposed</h4>
                        <Readout rows={[
                            ['translate', live.x ? `${live.x}, ${live.y}` : '—'],
                            ['rotation', live.rot ?? '—'],
                            ['scale', live.scale ?? '—'],
                            ['skew', live.skew ?? '—', true]
                        ]} />
                    </section>
                    <section>
                        <h4>Composed matrix</h4>
                        <MatrixPlate m={live.matrix} />
                    </section>
                </>
            }
            docs={
                <Band label="03 / Transform Controls" title="Two layers, one fold" accent={page.accent}>
                    <p>
                        A transformer keeps two transform stacks. The <b>committed</b> stack
                        is its durable state — translate, rotate, scale and skew objects the
                        library decomposed out of wherever the element last came to rest.
                        Writing it is one call per component: <code>set()</code>, then{' '}
                        <code>reapplyTransforms()</code> to recompose the matrix and schedule
                        the single CSS write. The sliders here do exactly that, which is why
                        they are absolute: they describe a pose, not a motion.
                    </p>
                    <p>
                        The <b>render</b> layer is the same machinery pointed the other way.
                        Any <code>TransformGroup</code> of public primitives —{' '}
                        <code>new TranslateTransform()</code>, <code>RotateTransform</code>,{' '}
                        <code>ScaleTransform</code>, <code>SkewTransform</code> — assigned to{' '}
                        <code>element.renderTransform</code> is composed in front of the
                        committed stack on every frame. That is precisely how a live gesture
                        rides on top of settled state, and <code>complete()</code> is the
                        gesture-end operation: one exact decomposition folds the composite
                        into the committed values and resets the layer. Press <b>fold</b>{' '}
                        after a few nudges and watch the Δ column zero while the committed
                        sliders absorb it — the composed matrix never moves.
                    </p>
                    <p>
                        The pose presets animate through the render layer for the same
                        reason a gesture lives there: the flight is provisional until it
                        lands. The needed delta is <code>committed⁻¹ · goal</code>,
                        decomposed once; each frame eases its components in — scale
                        geometrically, because linear zoom appears to stall at the far end,
                        and rotation along the decomposition&apos;s (−180°, 180°] range,
                        which is already the shortest way round. The landing is a{' '}
                        <code>complete()</code>, so an interrupted flight commits whatever
                        it reached and the next one starts from truth.
                    </p>
                </Band>
            }
        />
    );
}
