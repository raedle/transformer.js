import { useEffect, useRef, useState } from 'react';
import { interact, matrix as matrixUtils } from '../../src/index.js';
import { Band, DemoShell, MatrixPlate, Readout, ifChanged, useTicker } from '../chrome.jsx';
import { boot, el } from '../demos/scene.js';

import ownSource from './CanvasFocusAtlas.jsx?raw';
import './cluster-b.css';

/**
 * 08 · Canvas Focus Atlas.
 *
 * The Canvas twin of the DOM atlas. The scene is pure data — nested nodes, each
 * holding a local affine [a, b, c, d, e, f] — drawn through one interact() camera
 * whose callback returns false, so the matrix feeds the canvas instead of CSS.
 * Hit testing, dragging in a parent's space and rotation-aware framing are all
 * the same affine algebra the library applies to DOM elements.
 */

/* ---- plain affine helpers (column-vector, same convention as DOMMatrix) ---- */

const IDENT = [1, 0, 0, 1, 0, 0];

/** translate(x, y) · rotate(deg) · scale(s), built directly from trig. */
const rts = (x, y, deg, s = 1) => {
    const r = deg * Math.PI / 180;
    const c = Math.cos(r) * s;
    const n = Math.sin(r) * s;
    return [c, n, -n, c, x, y];
};

const mul = (p, q) => [
    p[0] * q[0] + p[2] * q[1],
    p[1] * q[0] + p[3] * q[1],
    p[0] * q[2] + p[2] * q[3],
    p[1] * q[2] + p[3] * q[3],
    p[0] * q[4] + p[2] * q[5] + p[4],
    p[1] * q[4] + p[3] * q[5] + p[5]
];

const inv = (m) => {
    const det = m[0] * m[3] - m[1] * m[2];
    const ia = m[3] / det, ib = -m[1] / det, ic = -m[2] / det, id = m[0] / det;
    return [ia, ib, ic, id, -(ia * m[4] + ic * m[5]), -(ib * m[4] + id * m[5])];
};

const apply = (m, x, y) => ({ x: m[0] * x + m[2] * y + m[4], y: m[1] * x + m[3] * y + m[5] });

const degOf = (m) => Math.atan2(m[1], m[0]) * 180 / Math.PI;

const normalizeDeg = (deg) => ((deg % 360) + 540) % 360 - 180;

/* ---- the scene, as data ---------------------------------------------------- */

const SCENE = {
    name: 'FIELD PLAN', kind: 'root', x: -440, y: -280, deg: 0, w: 880, h: 560,
    children: [
        {
            name: 'BENCH A', kind: 'bench', x: 60, y: 64, deg: -10, w: 320, h: 200,
            children: [
                { name: 'MOTH · CA1', kind: 'moth', x: 28, y: 46, deg: 16, w: 118, h: 100 },
                { name: 'AMMONITE · CA2', kind: 'ammonite', x: 178, y: 52, deg: -22, w: 112, h: 112 }
            ]
        },
        {
            name: 'BENCH B', kind: 'bench', x: 470, y: 250, deg: 12, w: 320, h: 200,
            children: [
                { name: 'QUARTZ · CB1', kind: 'quartz', x: 36, y: 44, deg: -14, w: 88, h: 122 },
                { name: 'MOTH · CB2', kind: 'moth', x: 168, y: 56, deg: 27, w: 118, h: 100 }
            ]
        },
        { name: 'LOOSE FIND · CQ', kind: 'quartz', x: 150, y: 372, deg: -30, w: 88, h: 122 }
    ]
};

const MONO = "'SF Mono', ui-monospace, Menlo, monospace";

/* ---- specimen artwork, drawn in node-local coordinates --------------------- */

function drawMoth(ctx, colors, hair) {
    for (const s of [-1, 1]) {
        ctx.strokeStyle = colors.ink;
        ctx.lineWidth = hair;
        ctx.beginPath();
        ctx.moveTo(0, -2);
        ctx.bezierCurveTo(s * 14, -26, s * 40, -24, s * 44, -6);
        ctx.bezierCurveTo(s * 46, 8, s * 26, 14, 0, 6);
        ctx.closePath();
        ctx.moveTo(0, 5);
        ctx.bezierCurveTo(s * 16, 10, s * 30, 18, s * 26, 30);
        ctx.bezierCurveTo(s * 22, 38, s * 8, 30, 0, 14);
        ctx.closePath();
        ctx.stroke();

        ctx.strokeStyle = colors.yellow;
        ctx.lineWidth = hair * 0.6;
        ctx.beginPath();
        for (let i = 1; i <= 3; i++) {
            ctx.moveTo(0, 0);
            ctx.lineTo(s * (12 + i * 10), -18 + i * 7);
        }
        ctx.stroke();
    }
    ctx.fillStyle = colors.yellow;
    ctx.beginPath();
    ctx.ellipse(0, 4, 3.2, 15, 0, 0, Math.PI * 2);
    ctx.fill();
}

function drawAmmonite(ctx, colors, hair) {
    ctx.strokeStyle = colors.ink;
    ctx.lineWidth = hair;
    ctx.beginPath();
    for (let i = 0; i <= 260; i++) {
        const a = (i / 260) * Math.PI * 6;
        const r = 2.2 * Math.exp(0.176 * a);
        const x = Math.cos(a) * r;
        const y = Math.sin(a) * r;
        i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.stroke();
    ctx.strokeStyle = colors.yellow;
    ctx.lineWidth = hair * 0.6;
    ctx.beginPath();
    for (let i = 6; i <= 26; i++) {
        const a = (i / 26) * Math.PI * 6;
        const r = 2.2 * Math.exp(0.176 * a);
        ctx.moveTo(Math.cos(a) * r * 0.72, Math.sin(a) * r * 0.72);
        ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.stroke();
}

function drawQuartz(ctx, colors, hair) {
    const poly = (points) => {
        ctx.beginPath();
        points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        ctx.closePath();
    };
    ctx.strokeStyle = colors.ink;
    ctx.lineWidth = hair;
    poly([[-18, -6], [0, -16], [18, -6], [18, 26], [0, 36], [-18, 26]]);
    ctx.stroke();
    poly([[-18, -6], [0, -16], [18, -6], [0, -40]]);
    ctx.stroke();
    ctx.strokeStyle = colors.yellow;
    ctx.lineWidth = hair * 0.6;
    ctx.beginPath();
    ctx.moveTo(-18, -6); ctx.lineTo(0, 4); ctx.lineTo(18, -6);
    ctx.moveTo(0, 4); ctx.lineTo(0, 36);
    ctx.stroke();
}

const ART = {
    moth: { draw: drawMoth, fit: 1 },
    ammonite: { draw: drawAmmonite, fit: 0.8 },
    quartz: { draw: drawQuartz, fit: 1.25 }
};

export function CanvasFocusAtlas({ page }) {
    const stageRef = useRef(null);
    const sceneRef = useRef(null);
    const [focused, setFocused] = useState(null);
    const [landing, setLanding] = useState(null);
    const [live, setLive] = useState({});

    useEffect(() => {
        const stage = stageRef.current;

        const canvas = el('canvas', 'cfa-canvas');
        const overlay = el('div', 'cfa-overlay');
        const probe = el('span', null, 'position:absolute;visibility:hidden;pointer-events:none');
        stage.append(canvas, probe, overlay);
        const ctx = canvas.getContext('2d');

        // Build node objects from the data: local affine, parent link, world slot.
        const flat = [];
        const build = (spec, parent) => {
            const node = {
                name: spec.name, kind: spec.kind, w: spec.w, h: spec.h,
                parent, local: rts(spec.x, spec.y, spec.deg), world: null,
                path: parent ? [...parent.path, spec.name] : [spec.name],
                children: []
            };
            flat.push(node);
            (spec.children || []).forEach((child) => node.children.push(build(child, node)));
            return node;
        };
        const root = build(SCENE, null);

        const computeWorlds = () => {
            for (const node of flat) {
                node.world = node.parent ? mul(node.parent.world, node.local) : node.local;
            }
        };
        computeWorlds();

        const state = { camera: null, selected: null, dragging: false, flight: null, dpr: 1 };
        sceneRef.current = state;

        /* ---- colours, resolved from the live theme tokens ------------------- */

        let colorCache = null;
        const resolveColors = () => {
            probe.style.color = 'var(--cm-coral)';
            const key = getComputedStyle(probe).color;
            if (colorCache && colorCache.key === key) return colorCache;
            const get = (token) => {
                probe.style.color = token;
                return getComputedStyle(probe).color;
            };
            colorCache = {
                key,
                coral: key,
                yellow: get('var(--cm-yellow)'),
                ink: get('var(--color-text)'),
                dim: get('var(--color-text-tertiary)'),
                rule: get('var(--cm-rule-strong)'),
                panel: get('var(--cm-panel)')
            };
            return colorCache;
        };

        /* ---- drawing --------------------------------------------------------- */

        const drawNode = (node, colors, hair, selected) => {
            if (node.kind === 'root') {
                ctx.strokeStyle = colors.rule;
                ctx.lineWidth = hair;
                ctx.strokeRect(0, 0, node.w, node.h);
                // Survey crosses, so motion is legible even between objects.
                ctx.strokeStyle = colors.dim;
                ctx.lineWidth = hair * 0.6;
                ctx.beginPath();
                for (let x = 110; x < node.w; x += 110) {
                    for (let y = 110; y < node.h; y += 110) {
                        ctx.moveTo(x - 4, y); ctx.lineTo(x + 4, y);
                        ctx.moveTo(x, y - 4); ctx.lineTo(x, y + 4);
                    }
                }
                ctx.stroke();
                ctx.fillStyle = colors.dim;
                ctx.font = `10px ${MONO}`;
                ctx.fillText('FIELD PLAN — SHEET 08', 12, 18);
            } else if (node.kind === 'bench') {
                ctx.fillStyle = colors.panel;
                ctx.fillRect(0, 0, node.w, node.h);
                ctx.strokeStyle = colors.rule;
                ctx.lineWidth = hair;
                ctx.strokeRect(0, 0, node.w, node.h);
                ctx.beginPath();
                ctx.moveTo(0, 26); ctx.lineTo(node.w, 26);
                ctx.stroke();
                ctx.fillStyle = colors.coral;
                ctx.font = `10px ${MONO}`;
                ctx.fillText(node.name, 10, 17);
                ctx.fillStyle = colors.dim;
                // Right after the name, where a rotated specimen cannot cover it.
                ctx.fillText(`θ ${degOf(node.local).toFixed(0)}°`,
                    14 + ctx.measureText(node.name).width, 17);
            } else {
                ctx.fillStyle = colors.panel;
                ctx.fillRect(0, 0, node.w, node.h);
                ctx.strokeStyle = colors.rule;
                ctx.lineWidth = hair;
                ctx.strokeRect(0, 0, node.w, node.h);
                ctx.fillStyle = colors.dim;
                ctx.font = `8px ${MONO}`;
                ctx.fillText(node.name, 7, node.h - 7);

                const art = ART[node.kind];
                ctx.save();
                ctx.translate(node.w / 2, node.h / 2 - 4);
                ctx.scale(art.fit, art.fit);
                art.draw(ctx, resolveColors(), hair / art.fit);
                ctx.restore();
            }

            if (selected) {
                ctx.strokeStyle = colors.coral;
                ctx.lineWidth = hair * 1.6;
                ctx.strokeRect(0, 0, node.w, node.h);
                // Corner ticks, outside the box.
                const g = 6;
                ctx.beginPath();
                for (const [cx, cy, sx, sy] of [
                    [0, 0, -1, -1], [node.w, 0, 1, -1], [node.w, node.h, 1, 1], [0, node.h, -1, 1]
                ]) {
                    ctx.moveTo(cx + sx * g, cy); ctx.lineTo(cx + sx * g, cy + sy * g);
                    ctx.lineTo(cx, cy + sy * g);
                }
                ctx.stroke();
            }
        };

        const draw = () => {
            const colors = resolveColors();
            const camAffine = state.camera ? state.camera.elementAffine : IDENT;
            const dpr = state.dpr;
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (const node of flat) {
                const m = mul(camAffine, node.world);
                ctx.setTransform(dpr * m[0], dpr * m[1], dpr * m[2], dpr * m[3], dpr * m[4], dpr * m[5]);
                // Keep strokes at ~1 CSS px whatever the zoom: divide by the
                // composed scale instead of paying a layout read anywhere.
                const hair = 1 / (Math.hypot(m[0], m[1]) || 1);
                drawNode(node, colors, hair, node === state.selected);
            }
        };

        const resize = () => {
            state.dpr = window.devicePixelRatio || 1;
            canvas.width = Math.max(1, Math.round(stage.clientWidth * state.dpr));
            canvas.height = Math.max(1, Math.round(stage.clientHeight * state.dpr));
            draw();
        };
        const ro = new ResizeObserver(resize);
        ro.observe(stage);
        resize();

        /* ---- hit testing and node dragging ----------------------------------- */

        const stagePoint = (event) => {
            const r = stage.getBoundingClientRect();
            return { x: event.clientX - r.left, y: event.clientY - r.top };
        };

        // Deepest node wins: flat is in draw order (parents first), so walk it
        // backwards. The root is skipped — pressing the bare sheet pans the camera.
        const hitTest = (pt) => {
            if (!state.camera) return null;
            for (let i = flat.length - 1; i >= 1; i--) {
                const node = flat[i];
                const local = apply(inv(mul(state.camera.elementAffine, node.world)), pt.x, pt.y);
                if (local.x >= 0 && local.x <= node.w && local.y >= 0 && local.y <= node.h) {
                    return node;
                }
            }
            return null;
        };

        const select = (node) => {
            if (state.selected === node) return;
            state.selected = node;
            setFocused(node ? { name: node.name, path: node.path } : null);
            draw();
        };

        // Runs in the CAPTURE phase, before the camera's gesture recognizer: when a
        // node is hit, state.dragging makes the camera's `enabled` predicate false,
        // so this pointer belongs to the node and never pans the camera.
        const onDown = (event) => {
            if (event.button > 0 || !state.camera) return;
            const hit = hitTest(stagePoint(event));
            if (!hit) { select(null); return; }

            select(hit);
            state.dragging = true;
            overlay.setPointerCapture(event.pointerId);

            // A pointer delta is a VECTOR: map it through the inverse linear part of
            // camera · parentWorld, and the node moves in its parent's space however
            // the parent (or the camera) happens to be rotated and scaled.
            const im = inv(mul(state.camera.elementAffine, hit.parent ? hit.parent.world : IDENT));
            const sx = event.clientX, sy = event.clientY;
            const e0 = hit.local[4], f0 = hit.local[5];

            const move = (ev) => {
                const dx = ev.clientX - sx;
                const dy = ev.clientY - sy;
                hit.local[4] = e0 + im[0] * dx + im[2] * dy;
                hit.local[5] = f0 + im[1] * dx + im[3] * dy;
                computeWorlds();
                draw();
            };
            const up = () => {
                state.dragging = false;
                overlay.removeEventListener('pointermove', move);
                overlay.removeEventListener('pointerup', up);
                overlay.removeEventListener('pointercancel', up);
            };
            overlay.addEventListener('pointermove', move);
            overlay.addEventListener('pointerup', up);
            overlay.addEventListener('pointercancel', up);
        };
        overlay.addEventListener('pointerdown', onDown, true);

        /* ---- rotation-aware framing (the frameTarget maths, on data nodes) ---- */

        const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
        const shortestAngle = (from, to) => {
            let delta = (to - from) % 360;
            if (delta > 180) delta -= 360;
            if (delta < -180) delta += 360;
            return delta;
        };

        const animate = (goal, duration) => {
            const cam = state.camera;
            const from = {
                rotation: cam._rotateTransform.angle,
                scale: cam._scaleTransform.x,
                x: cam._translateTransform.x,
                y: cam._translateTransform.y
            };
            const spin = shortestAngle(from.rotation, goal.rotation);
            if (state.flight) cancelAnimationFrame(state.flight);

            const applyPose = (t) => {
                const k = easeInOut(t);
                cam._rotateTransform.set(from.rotation + spin * k);
                const s = from.scale * Math.pow(goal.scale / from.scale, k);
                cam._scaleTransform.set(s, s);
                cam._translateTransform.set(
                    from.x + (goal.x - from.x) * k,
                    from.y + (goal.y - from.y) * k
                );
                cam.reapplyTransforms(); // the callback repaints the canvas
            };

            if (!duration) { applyPose(1); return Promise.resolve(); }
            return new Promise((resolve) => {
                const started = performance.now();
                const step = () => {
                    const t = Math.min(1, (performance.now() - started) / duration);
                    applyPose(t);
                    if (t < 1) { state.flight = requestAnimationFrame(step); }
                    else { state.flight = null; resolve(); }
                };
                state.flight = requestAnimationFrame(step);
            });
        };

        /** The landing, measured from the REAL end state, not the animation goal. */
        const measureLanding = (node) => {
            const screen = mul(state.camera.elementAffine, node.world);
            const centre = apply(screen, node.w / 2, node.h / 2);
            setLanding({
                dx: (centre.x - stage.clientWidth / 2).toFixed(2),
                dy: (centre.y - stage.clientHeight / 2).toFixed(2),
                rot: normalizeDeg(degOf(screen)).toFixed(3)
            });
        };

        const frameNode = (node, duration = 650) => {
            if (!state.camera) return Promise.resolve();
            const vw = stage.clientWidth, vh = stage.clientHeight;
            const padding = 0.18;

            // Identical to camera.js frameTarget, with the node's composed world
            // affine standing in for world⁻¹ · target.
            const d = matrixUtils.decompose(new DOMMatrix(node.world));
            const centre = apply(node.world, node.w / 2, node.h / 2);
            const fit = Math.min(
                (vw * (1 - padding)) / Math.max(Math.abs(d.scaleX) * node.w, 1),
                (vh * (1 - padding)) / Math.max(Math.abs(d.scaleY) * node.h, 1)
            );
            const angle = -d.rotation;
            const rad = angle * Math.PI / 180;
            const cos = Math.cos(rad), sin = Math.sin(rad);
            const goal = {
                rotation: angle,
                scale: fit,
                x: vw / 2 - fit * (cos * centre.x - sin * centre.y),
                y: vh / 2 - fit * (sin * centre.x + cos * centre.y)
            };
            return animate(goal, duration).then(() => measureLanding(node));
        };

        const onDouble = (event) => {
            const hit = hitTest(stagePoint(event));
            if (hit) { select(hit); frameNode(hit); }
            else { select(null); frameNode(root); }
        };
        overlay.addEventListener('dblclick', onDouble);

        const onKey = (event) => {
            if (event.key === 'Escape') { select(null); frameNode(root); }
        };
        window.addEventListener('keydown', onKey);

        // Test hook: lets a harness reach the data scene the way element.transformer
        // exposes DOM ones. Read-only use; everything here is the live state.
        overlay._atlas = { flat, root, state, frameNode, select };

        let disposed = false;
        boot(async () => {
            const cam = await interact(overlay, {
                callback: () => { draw(); return false; }, // canvas renderer, no CSS write
                enabled: () => !state.dragging
            });
            if (disposed) { cam.destroy(); return; }
            state.camera = cam;
            frameNode(root, 0);
        }, () => disposed);

        return () => {
            disposed = true;
            window.removeEventListener('keydown', onKey);
            if (state.flight) cancelAnimationFrame(state.flight);
            ro.disconnect();
            if (state.camera) state.camera.destroy();
            sceneRef.current = null;
            [canvas, overlay, probe].forEach((n) => n.remove());
        };
    }, []);

    useTicker(() => {
        const state = sceneRef.current;
        const cam = state && state.camera;
        if (!cam || !cam.elementMatrix) return;
        const d = matrixUtils.decompose(cam.elementMatrix);
        const sel = state.selected;
        setLive(ifChanged({
            scale: d.scaleX.toFixed(4),
            rotation: `${d.rotation.toFixed(2)}°`,
            x: d.translateX.toFixed(1),
            y: d.translateY.toFixed(1),
            selLocal: sel ? `${sel.local[4].toFixed(1)}, ${sel.local[5].toFixed(1)}` : '—',
            selDeg: sel ? `${degOf(sel.local).toFixed(2)}°` : '—',
            selWorldDeg: sel ? `${degOf(sel.world).toFixed(2)}°` : '—',
            matrix: cam.elementMatrix
        }));
    });

    return (
        <DemoShell
            page={page}
            stageRef={stageRef}
            source={{ 'CanvasFocusAtlas.jsx': ownSource }}
            rail={
                <>
                    <section>
                        <h4>Field plan</h4>
                        <p className="cm-note">
                            Every object is a data node with a local affine, drawn to
                            canvas through the camera. Drag the sheet to pan; wheel zooms,
                            alt+wheel rotates. Drag an object to move it in its parent's
                            space; double-click frames it upright. Esc or double-click the
                            background frames the whole plan.
                        </p>
                    </section>
                    <section>
                        <h4>Selected node</h4>
                        <Readout rows={[
                            ['breadcrumb', focused ? focused.path.join(' / ') : '—', true],
                            ['local x, y', focused ? live.selLocal ?? '—' : '—'],
                            ['local θ', focused ? live.selDeg ?? '—' : '—'],
                            ['world θ', focused ? live.selWorldDeg ?? '—' : '—']
                        ]} />
                    </section>
                    <section>
                        <h4>Landing</h4>
                        <p className="cm-note">
                            Computed after each flight from camera · world — the same
                            product the renderer and the hit tester use.
                        </p>
                        <Readout rows={[
                            ['Δcentre x', landing ? `${landing.dx} px` : '—'],
                            ['Δcentre y', landing ? `${landing.dy} px` : '—'],
                            ['screen θ', landing ? `${landing.rot}°` : '—', true]
                        ]} />
                    </section>
                    <section>
                        <h4>Camera</h4>
                        <Readout rows={[
                            ['scale', live.scale ?? '—'],
                            ['rotation', live.rotation ?? '—'],
                            ['translate', live.x ? `${live.x}, ${live.y}` : '—']
                        ]} />
                        <div style={{ marginTop: 8 }}>
                            <MatrixPlate m={live.matrix} />
                        </div>
                    </section>
                </>
            }
            docs={
                <Band label="08 / Canvas Focus Atlas" title="One algebra, two renderers" accent={page.accent}>
                    <p>
                        On the DOM atlas the browser owns the scene graph; here it is nine
                        plain objects, each with a six-number local affine built from
                        arithmetic. Everything the DOM page got from the library falls out
                        of two operations on those numbers: composing a node's world matrix
                        (parent · local, down the tree) and inverting it. Rendering is
                        camera · world handed to <code>setTransform</code>; hit testing is
                        the same product inverted, applied to the pointer, and a
                        point-in-rect check in node coordinates — the data-scene equivalent
                        of <code>fromGlobalToLocal</code>.
                    </p>
                    <p>
                        Dragging shows the vector rule. A pointer delta must not pass
                        through a matrix as a point — translations would leak in — so only
                        the inverse linear part of camera · parent-world is applied, and
                        the node moves in its parent's rotated, scaled frame exactly as a
                        nested DOM element does under{' '}
                        <code>fromGlobalToLocalDelta</code>. The camera itself is a real{' '}
                        <code>interact()</code> transformer whose callback returns false:
                        the matrix is kept, the CSS write is suppressed, and the canvas
                        becomes the renderer.
                    </p>
                    <p>
                        Framing is the frameTarget arithmetic from the DOM atlas verbatim —
                        decompose the target's matrix, counter-rotate, fit against the
                        padded viewport, place the centre — with the node's composed world
                        affine standing in for world⁻¹ · target. That interchangeability is
                        the point: the library's coordinate model is affine algebra all the
                        way down, so nothing about it is specific to CSS transforms.
                    </p>
                </Band>
            }
        />
    );
}
