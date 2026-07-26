import { useEffect, useRef, useState } from 'react';
import { interact } from '../../src/index.js';
import { Band, DemoShell, MatrixPlate, Readout, ifChanged, useTicker } from '../chrome.jsx';
import { boot, el } from '../demos/scene.js';

import './cluster-a.css';
import ownSource from './Constellation.jsx?raw';

/**
 * 05 · Nested Constellation.
 *
 * One Transformer is the camera; 50,000 particles never touch the DOM at all. The
 * camera is a transparent div filling the stage — interact() gives it pan, pinch,
 * wheel zoom and rotation, its callback returns false so the div itself never
 * moves, and every frame the canvas is drawn from camera.elementAffine. The
 * particles live in typed arrays: two Float32Arrays for position, one class byte
 * for size and brightness, partitioned by class so each brightness level draws as
 * one batch with a single fillStyle.
 */

const N = 50000;
const WORLD_W = 4400;      // World extent the constellation is generated into.
const WORLD_H = 2800;
const RADII = [0.8, 1.5, 2.6];   // Base radius per class, in screen px at scale 1.
const ALPHA = [0.38, 0.66, 0.95];

/** Deterministic PRNG (mulberry32), so a reload gives the same sky. */
function mulberry32(seed) {
    let s = seed >>> 0;
    return () => {
        s = (s + 0x6d2b79f5) | 0;
        let t = Math.imul(s ^ (s >>> 15), 1 | s);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

/**
 * Clusters plus sprinkle, then a partition by class so the draw loop gets three
 * contiguous ranges instead of a per-particle branch on style.
 */
function generate() {
    const rand = mulberry32(20260725);
    const clusters = [];
    for (let k = 0; k < 16; k++) {
        clusters.push({
            x: (rand() - 0.5) * (WORLD_W - 700),
            y: (rand() - 0.5) * (WORLD_H - 500),
            sigma: 60 + rand() * 190
        });
    }

    const rawX = new Float32Array(N);
    const rawY = new Float32Array(N);
    const rawClass = new Uint8Array(N);
    const counts = [0, 0, 0];

    for (let i = 0; i < N; i++) {
        if (rand() < 0.8) {
            const cluster = clusters[(rand() * clusters.length) | 0];
            // Sum of three uniforms ≈ gaussian; plenty for a star field.
            rawX[i] = cluster.x + (rand() + rand() + rand() - 1.5) * cluster.sigma * 1.6;
            rawY[i] = cluster.y + (rand() + rand() + rand() - 1.5) * cluster.sigma * 1.6;
        } else {
            rawX[i] = (rand() - 0.5) * WORLD_W;
            rawY[i] = (rand() - 0.5) * WORLD_H;
        }
        const q = rand();
        rawClass[i] = q < 0.75 ? 0 : q < 0.96 ? 1 : 2;
        counts[rawClass[i]]++;
    }

    const px = new Float32Array(N);
    const py = new Float32Array(N);
    const starts = [0, counts[0], counts[0] + counts[1]];
    const cursor = starts.slice();
    for (let i = 0; i < N; i++) {
        const at = cursor[rawClass[i]]++;
        px[at] = rawX[i];
        py[at] = rawY[i];
    }

    return { px, py, starts, ends: [starts[1], starts[2], N] };
}

export function Constellation({ page }) {
    const stageRef = useRef(null);
    const cameraRef = useRef(null);
    const statsRef = useRef({ drawn: 0, culled: 0, ms: 0, scale: 1 });
    const modeRef = useRef('screen');
    const forceRef = useRef(true);
    const [mode, setMode] = useState('screen');
    const [live, setLive] = useState({});

    useEffect(() => {
        const stage = stageRef.current;
        const stats = statsRef.current;
        const { px, py, starts, ends } = generate();

        const canvas = el('canvas', 'const-canvas');
        const cameraNode = el('div', 'const-camera');
        stage.append(canvas, cameraNode);
        const ctx = canvas.getContext('2d');

        // Resolves light-dark() tokens into concrete colours for the canvas.
        const probe = el('i', '', 'display:none');
        probe.style.color = 'var(--cm-coral)';
        stage.appendChild(probe);

        const view = { w: 0, h: 0, dpr: Math.min(window.devicePixelRatio || 1, 2) };
        const size = () => {
            view.w = stage.clientWidth;
            view.h = stage.clientHeight;
            canvas.width = Math.round(view.w * view.dpr);
            canvas.height = Math.round(view.h * view.dpr);
            forceRef.current = true;
        };
        size();
        const observer = new ResizeObserver(size);
        observer.observe(stage);

        const fitWorld = (camera) => {
            const fit = Math.min(view.w / (WORLD_W + 300), view.h / (WORLD_H + 300));
            camera._translateTransform.set(view.w / 2, view.h / 2);
            camera._rotateTransform.set(0);
            camera._scaleTransform.set(fit, fit);
            camera._skewTransform.set(0);
            camera.reapplyTransforms();
        };

        let disposed = false;
        boot(async () => {
            // The one interact() on the page. Returning false keeps the camera div
            // pinned over the stage — pan it 10,000 px and the hit area stays put,
            // only the matrix moves.
            const camera = await interact(cameraNode, { callback: () => false });
            if (disposed) return;
            cameraRef.current = camera;
            fitWorld(camera);
        }, () => disposed);

        const draw = (m) => {
            const started = performance.now();
            const w = view.w;
            const h = view.h;
            const dpr = view.dpr;
            const a = m[0], b = m[1], c = m[2], d = m[3], e = m[4], f = m[5];
            const scale = Math.hypot(a, b) || 1e-12;
            const worldMode = modeRef.current === 'world';

            // Cull in WORLD space: invert the camera affine once, map the four
            // viewport corners (the camera may be rotated), and compare raw typed
            // array values against the padded bounds. Two comparisons beat four
            // multiplies for every off-screen particle.
            const det = a * d - b * c;
            const ia = d / det, ib = -b / det, ic = -c / det, id = a / det;
            const ie = -(ia * e + ic * f), iff = -(ib * e + id * f);
            let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
            for (let k = 0; k < 4; k++) {
                const sx = (k & 1) ? w : 0;
                const sy = (k & 2) ? h : 0;
                const wx = ia * sx + ic * sy + ie;
                const wy = ib * sx + id * sy + iff;
                if (wx < minX) minX = wx;
                if (wx > maxX) maxX = wx;
                if (wy < minY) minY = wy;
                if (wy > maxY) maxY = wy;
            }
            const pad = ((worldMode ? RADII[2] * scale : RADII[2]) + 2) / scale;
            minX -= pad; maxX += pad; minY -= pad; maxY += pad;

            // Device-space transform folded with dpr so the loop is six multiplies
            // and one fillRect per visible particle, at integer coordinates.
            const A = a * dpr, B = b * dpr, C = c * dpr, D = d * dpr;
            const E = e * dpr, F = f * dpr;

            ctx.setTransform(1, 0, 0, 1, 0, 0);
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            const ink = getComputedStyle(stage).color;
            const accent = getComputedStyle(probe).color;

            let drawn = 0;
            for (let k = 0; k < 3; k++) {
                // Render-level scaling: SCREEN mode keeps the radius in screen px —
                // a star is a star at any zoom; WORLD mode multiplies by the camera
                // scale, so stars grow and shrink like scenery.
                let s = 2 * RADII[k] * (worldMode ? scale : 1) * dpr;
                let alpha = ALPHA[k];
                if (s < 1) {
                    // Sub-pixel sizes fade rather than pop: keep a 1px quad and put
                    // the remainder into alpha.
                    alpha *= s;
                    s = 1;
                } else {
                    s = Math.round(s);
                }
                const half = s / 2;
                ctx.globalAlpha = alpha;
                ctx.fillStyle = k === 2 ? accent : ink;
                const to = ends[k];
                for (let i = starts[k]; i < to; i++) {
                    const x = px[i], y = py[i];
                    if (x < minX || x > maxX || y < minY || y > maxY) continue;
                    ctx.fillRect((A * x + C * y + E - half) | 0, (B * x + D * y + F - half) | 0, s, s);
                    drawn++;
                }
            }
            ctx.globalAlpha = 1;

            stats.drawn = drawn;
            stats.culled = N - drawn;
            stats.scale = scale;
            const dt = performance.now() - started;
            stats.ms = stats.ms ? stats.ms * 0.85 + dt * 0.15 : dt;
        };

        // One rAF loop. A static camera redraws nothing (the affine is compared
        // number for number), except a slow heartbeat so a colour-mode change is
        // eventually picked up.
        const prev = new Float64Array(6);
        let frames = 0;
        let raf = 0;
        const frame = () => {
            const camera = cameraRef.current;
            if (camera && camera.elementAffine) {
                const m = camera.elementAffine;
                frames++;
                let changed = forceRef.current || frames % 45 === 0;
                for (let i = 0; i < 6 && !changed; i++) {
                    if (m[i] !== prev[i]) changed = true;
                }
                if (changed) {
                    draw(m);
                    for (let i = 0; i < 6; i++) prev[i] = m[i];
                    forceRef.current = false;
                }
            }
            raf = requestAnimationFrame(frame);
        };
        raf = requestAnimationFrame(frame);

        return () => {
            disposed = true;
            cancelAnimationFrame(raf);
            observer.disconnect();
            if (cameraRef.current) cameraRef.current.destroy();
            [canvas, cameraNode, probe].forEach((node) => node.remove());
        };
    }, []);

    const setScaling = (next) => {
        modeRef.current = next;
        forceRef.current = true;
        setMode(next);
    };

    const reframe = () => {
        const camera = cameraRef.current;
        const stage = stageRef.current;
        if (!camera || !stage) return;
        const fit = Math.min(stage.clientWidth / (WORLD_W + 300), stage.clientHeight / (WORLD_H + 300));
        camera._translateTransform.set(stage.clientWidth / 2, stage.clientHeight / 2);
        camera._rotateTransform.set(0);
        camera._scaleTransform.set(fit, fit);
        camera._skewTransform.set(0);
        camera.reapplyTransforms();
    };

    useTicker(() => {
        const stats = statsRef.current;
        const camera = cameraRef.current;
        const worldMode = modeRef.current === 'world';
        setLive(ifChanged({
            drawn: stats.drawn.toLocaleString(),
            culled: stats.culled.toLocaleString(),
            ms: `${stats.ms.toFixed(2)} ms`,
            zoom: `×${stats.scale.toFixed(3)}`,
            radius: worldMode
                ? `${RADII[1]} × ${stats.scale.toFixed(2)} = ${(RADII[1] * stats.scale).toFixed(2)} px`
                : `${RADII[1].toFixed(1)} px, fixed`,
            matrix: camera && camera.elementMatrix
        }));
    });

    return (
        <DemoShell
            page={page}
            stageRef={stageRef}
            source={{ 'Constellation.jsx': ownSource }}
            resolveTarget={() => cameraRef.current}
            rail={
                <>
                    <section>
                        <h4>Camera</h4>
                        <p className="cm-note">
                            Drag to pan, wheel to zoom at the cursor, alt+wheel to rotate.
                            All of it lands on ONE transformer over a transparent div; the
                            50,000 particles below are Float32Array entries, not elements.
                        </p>
                        <div className="cm-controls">
                            <button className="cm-btn" onClick={reframe}>reframe</button>
                        </div>
                    </section>
                    <section>
                        <h4>Render-level scaling</h4>
                        <p className="cm-note">
                            Screen: particle radius is constant in screen pixels — zoom
                            changes spacing, never dot size (a star chart). World: radius
                            scales with the camera — dots are scenery and vanish with
                            distance.
                        </p>
                        <div className="cm-controls">
                            <button className="cm-btn" data-active={mode === 'screen'}
                                onClick={() => setScaling('screen')}>screen px</button>
                            <button className="cm-btn" data-active={mode === 'world'}
                                onClick={() => setScaling('world')}>world units</button>
                        </div>
                    </section>
                    <section>
                        <h4>Frame</h4>
                        <Readout rows={[
                            ['particles', N.toLocaleString()],
                            ['drawn', live.drawn ?? '—'],
                            ['culled', live.culled ?? '—'],
                            ['mid radius', live.radius ?? '—'],
                            ['zoom', live.zoom ?? '—'],
                            ['draw (ema)', live.ms ?? '—', true]
                        ]} />
                    </section>
                    <section>
                        <h4>Camera matrix</h4>
                        <MatrixPlate m={live.matrix} />
                    </section>
                </>
            }
            docs={
                <Band label="05 / Nested Constellation" title="One transformer, fifty thousand points" accent={page.accent}>
                    <p>
                        The library&apos;s cost model is deliberately lopsided: gesture
                        arithmetic is a few microseconds per move regardless of scene size,
                        so the way to a big scene is to give the library ONE element and
                        keep the population somewhere cheaper. Here the camera is a
                        transparent div filling the stage. interact() wires pan, pinch,
                        wheel-at-cursor zoom and rotation to it; the callback returns{' '}
                        <code>false</code>, so the div never moves and its hit area can
                        never be panned out from under the user. The particles are three
                        typed arrays — x, y, and a class byte for size and brightness —
                        generated from a fixed seed, clusters plus sprinkle.
                    </p>
                    <p>
                        Culling runs in world space, backwards from the obvious loop.
                        Instead of transforming 50,000 points and testing them against the
                        canvas, the camera affine is inverted once, the four viewport
                        corners are mapped into world coordinates (four corners, because
                        alt+wheel can rotate the camera), and each particle is two
                        comparisons against that padded box before any multiply happens.
                        The draw loop is then three batches — the arrays are partitioned by
                        class at generation — each with one <code>fillStyle</code>, one
                        alpha, integer-coordinate <code>fillRect</code>s, and the camera
                        matrix folded with device-pixel ratio outside the loop. A static
                        camera redraws nothing at all: the affine is compared value for
                        value and the frame skipped.
                    </p>
                    <p>
                        The scaling toggle is the semantic point. A transform camera scales
                        everything, but a renderer that owns its own pixels can choose what
                        &quot;size&quot; means: in <b>screen</b> mode the radius stays in
                        screen pixels and zooming only changes spacing — the right reading
                        for charts, maps and star fields; in <b>world</b> mode the radius
                        multiplies by the camera scale, and sub-pixel sizes fade through
                        alpha rather than popping. Same matrices, same particles — the
                        difference is one multiply, applied at render level rather than in
                        the transform.
                    </p>
                </Band>
            }
        />
    );
}
