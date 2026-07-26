import { useEffect, useRef, useState } from 'react';
import { interact, matrix as matrixUtils } from '../../src/index.js';
import { Band, DemoShell, MatrixPlate, Readout, ifChanged, useTicker } from '../chrome.jsx';
import { boot, el } from '../demos/scene.js';
import { ammonite, moth, node, quartz } from '../demos/art.js';

import ownSource from './StickerWorkshop.jsx?raw';
import './cluster-b.css';

/**
 * 06 · Sticker Workshop.
 *
 * Direct manipulation with handles. The whole page exists for one conversion:
 * a corner drag arrives as a SCREEN delta, and resizing a rotated sticker with it
 * only works if that delta is first mapped into the sticker's LOCAL axes with
 * fromGlobalToLocalDelta. The naive version — treating screen dx/dy as if they were
 * local — is kept behind a toggle so the failure can be felt, not just read about.
 */

const STICKERS = [
    { name: 'MOTH · TILIAE', art: moth, vb: '-50 -34 100 78', w: 96, h: 75, x: 0.26, y: 0.24, deg: -14 },
    { name: 'AMMONITE', art: ammonite, vb: '-66 -66 132 132', w: 86, h: 86, x: 0.56, y: 0.5, deg: 23 },
    { name: 'QUARTZ · HABIT', art: quartz, vb: '-30 -48 60 92', w: 58, h: 88, x: 0.3, y: 0.58, deg: 8 }
];

/** The sticker's four corners in its own untransformed coordinates. */
const corners = (w, h) => [[0, 0], [w, 0], [w, h], [0, h]];

const clampScale = (s) => Math.min(9, Math.max(0.12, s));

export function StickerWorkshop({ page }) {
    const stageRef = useRef(null);
    const selectedRef = useRef(null);
    const modeRef = useRef('local');
    const [selected, setSelected] = useState(null);
    const [mode, setMode] = useState('local');
    const [live, setLive] = useState({});
    modeRef.current = mode;

    useEffect(() => {
        const stage = stageRef.current;
        const made = [];

        // Selection chrome: outline + stem in one SVG, five handle divs. All of it
        // sits on the stage layer and is positioned each frame from the sticker's
        // corners via fromLocalToGlobal — instruments, not scene objects.
        const chrome = node('svg', { class: 'stk-chrome stk-hidden' });
        const outline = node('polygon', { class: 'stk-outline' });
        const stem = node('line', { class: 'stk-stem' });
        chrome.append(outline, stem);
        const handles = [0, 1, 2, 3].map((i) => {
            const h = el('div', 'stk-handle stk-hidden');
            h.dataset.corner = i;
            return h;
        });
        const rotHandle = el('div', 'stk-handle stk-rot stk-hidden');
        stage.append(chrome, ...handles, rotHandle);

        const select = (item) => {
            selectedRef.current = item;
            setSelected(item ? item.name : null);
            made.forEach((m) => { m.card.dataset.selected = m === item; });
        };

        /**
         * Corner drag. The delta is converted into the sticker's local space, the
         * new corner vector is compared against the old one, and the ratio becomes a
         * render-layer scale about the OPPOSITE corner (centerPoint = anchor), so
         * the anchor stays put while the dragged corner follows the pointer.
         */
        const beginResize = (event, index) => {
            const item = selectedRef.current;
            if (!item || !item.card.transformer) return;
            event.stopPropagation();
            event.preventDefault();

            const handle = event.currentTarget;
            handle.setPointerCapture(event.pointerId);

            const t = item.card.transformer;
            t.complete(); // fold anything pending so the render layer starts fresh

            const pts = corners(item.card.offsetWidth, item.card.offsetHeight);
            const anchor = pts[(index + 2) % 4];
            const v0 = { x: pts[index][0] - anchor[0], y: pts[index][1] - anchor[1] };

            const scaleT = item.card.scaleTransform;
            scaleT.centerPoint.x = anchor[0];
            scaleT.centerPoint.y = anchor[1];

            const startX = event.clientX;
            const startY = event.clientY;

            const move = (ev) => {
                const dx = ev.clientX - startX;
                const dy = ev.clientY - startY;
                // THE conversion. fromGlobalToLocalDelta divides the screen vector by
                // the linear part of every frame between screen and sticker (and it
                // excludes the sticker's own render layer, so this mapping is stable
                // for the whole drag). The naive branch is the classic mistake:
                // screen axes used as if they were the sticker's axes.
                const d = modeRef.current === 'local'
                    ? t.fromGlobalToLocalDelta(new DOMPoint(dx, dy))
                    : { x: dx, y: dy };
                scaleT.set(
                    clampScale((v0.x + d.x) / v0.x),
                    clampScale((v0.y + d.y) / v0.y)
                );
                t.reapplyTransforms();
            };
            const up = () => {
                handle.removeEventListener('pointermove', move);
                handle.removeEventListener('pointerup', up);
                handle.removeEventListener('pointercancel', up);
                t.complete(); // fold the render scale into the committed transforms
            };
            handle.addEventListener('pointermove', move);
            handle.addEventListener('pointerup', up);
            handle.addEventListener('pointercancel', up);
        };

        /**
         * Rotate drag: angle about the sticker's centre, on the render layer.
         *
         * The pointer direction from the centre is pulled into LOCAL space with
         * fromGlobalToLocalDelta before taking the angle. A screen-angle delta only
         * equals a local-angle delta while the committed scale is uniform; after a
         * one-axis resize the two diverge, and the local angle is the one that
         * keeps the handle under the pointer.
         */
        const beginRotate = (event) => {
            const item = selectedRef.current;
            if (!item || !item.card.transformer) return;
            event.stopPropagation();
            event.preventDefault();

            rotHandle.setPointerCapture(event.pointerId);

            const t = item.card.transformer;
            t.complete();

            const w = item.card.offsetWidth;
            const h = item.card.offsetHeight;
            const rotT = item.card.rotateTransform;
            rotT.centerPoint.x = w / 2;
            rotT.centerPoint.y = h / 2;

            // The centre is the fixed point of the rotation, so latch it once.
            const centre = t.fromLocalToGlobal(new DOMPoint(w / 2, h / 2));
            const localAngle = (ev) => {
                const d = t.fromGlobalToLocalDelta(
                    new DOMPoint(ev.clientX - centre.x, ev.clientY - centre.y)
                );
                return Math.atan2(d.y, d.x);
            };
            const a0 = localAngle(event);

            const move = (ev) => {
                rotT.set((localAngle(ev) - a0) * 180 / Math.PI);
                t.reapplyTransforms();
            };
            const up = () => {
                rotHandle.removeEventListener('pointermove', move);
                rotHandle.removeEventListener('pointerup', up);
                rotHandle.removeEventListener('pointercancel', up);
                t.complete();
            };
            rotHandle.addEventListener('pointermove', move);
            rotHandle.addEventListener('pointerup', up);
            rotHandle.addEventListener('pointercancel', up);
        };

        handles.forEach((h, i) => h.addEventListener('pointerdown', (ev) => beginResize(ev, i)));
        rotHandle.addEventListener('pointerdown', beginRotate);

        const onStagePointerDown = (event) => {
            if (event.target === stage) select(null);
        };
        stage.addEventListener('pointerdown', onStagePointerDown);

        // Chrome placement, once per frame: read the four corners through
        // fromLocalToGlobal and write outline, handles and the offset rotate handle.
        let chromeShown = false;
        const showChrome = (on) => {
            if (on === chromeShown) return;
            chromeShown = on;
            [chrome, ...handles, rotHandle].forEach((n) => n.classList.toggle('stk-hidden', !on));
        };

        let raf = 0;
        const tick = () => {
            raf = requestAnimationFrame(tick);
            const item = selectedRef.current;
            const t = item && item.card.transformer;
            if (!t || !item.card.isConnected) { showChrome(false); return; }

            const rect = stage.getBoundingClientRect();
            const pts = corners(item.card.offsetWidth, item.card.offsetHeight).map(([x, y]) => {
                const p = t.fromLocalToGlobal(new DOMPoint(x, y));
                return { x: p.x - rect.left, y: p.y - rect.top };
            });

            outline.setAttribute('points', pts.map((p) => `${p.x},${p.y}`).join(' '));
            pts.forEach((p, i) => {
                handles[i].style.transform = `translate(${p.x}px, ${p.y}px)`;
            });

            // Rotate handle: 30 screen px outward from the top edge's midpoint, away
            // from the centre. Radial rather than edge-normal on purpose: under a
            // non-uniform scale the two differ, and radial keeps the handle exactly
            // on the ray the rotation math tracks.
            const mid = { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 };
            const ctr = { x: (pts[0].x + pts[2].x) / 2, y: (pts[0].y + pts[2].y) / 2 };
            const ox = mid.x - ctr.x;
            const oy = mid.y - ctr.y;
            const len = Math.hypot(ox, oy) || 1;
            const hx = mid.x + (ox / len) * 30;
            const hy = mid.y + (oy / len) * 30;
            stem.setAttribute('x1', mid.x);
            stem.setAttribute('y1', mid.y);
            stem.setAttribute('x2', hx);
            stem.setAttribute('y2', hy);
            rotHandle.style.transform = `translate(${hx}px, ${hy}px)`;

            showChrome(true);
        };
        raf = requestAnimationFrame(tick);

        let disposed = false;
        boot(async () => {
            for (const spec of STICKERS) {
                const card = el('div', 'stk-card');
                const art = node('svg', { viewBox: spec.vb, width: spec.w, height: spec.h });
                art.appendChild(spec.art());
                const label = document.createElement('b');
                label.textContent = spec.name;
                card.append(art, label);
                stage.appendChild(card);

                // Handles own resize and rotation, so the sticker itself only pans.
                const t = await interact(card, { pinch: false, rotate: false });
                if (disposed) { t.destroy(); card.remove(); return; }

                t._translateTransform.set(stage.clientWidth * spec.x, stage.clientHeight * spec.y);
                t._rotateTransform.set(spec.deg);
                t.reapplyTransforms();

                const item = { card, name: spec.name };
                card.addEventListener('pointerdown', () => select(item));
                made.push(item);
            }
        }, () => disposed);

        return () => {
            disposed = true;
            cancelAnimationFrame(raf);
            stage.removeEventListener('pointerdown', onStagePointerDown);
            made.forEach((m) => {
                if (m.card.transformer) m.card.transformer.destroy();
                m.card.remove();
            });
            [chrome, ...handles, rotHandle].forEach((n) => n.remove());
        };
    }, []);

    useTicker(() => {
        const item = selectedRef.current;
        const t = item && item.card.transformer;
        if (!t || !t.elementMatrix) return;
        const d = matrixUtils.decompose(t.elementMatrix);
        setLive(ifChanged({
            translate: `${d.translateX.toFixed(1)}, ${d.translateY.toFixed(1)}`,
            rotation: `${d.rotation.toFixed(2)}°`,
            scale: `${d.scaleX.toFixed(3)} × ${d.scaleY.toFixed(3)}`,
            skew: d.skewX.toFixed(4),
            matrix: t.elementMatrix
        }));
    });

    return (
        <DemoShell
            page={page}
            stageRef={stageRef}
            source={{ 'StickerWorkshop.jsx': ownSource }}
            rail={
                <>
                    <section>
                        <h4>Workshop</h4>
                        <p className="cm-note">
                            Click a sticker to select it, drag to move. Corner handles
                            resize about the opposite corner; the offset handle rotates
                            about the centre. Rotate one first, then resize — the corner
                            keeps following the pointer.
                        </p>
                    </section>
                    <section>
                        <h4>Resize delta space</h4>
                        <div className="cm-switch">
                            <button className="cm-btn" data-active={mode === 'local'}
                                onClick={() => setMode('local')}>local (library)</button>
                            <button className="cm-btn" data-active={mode === 'naive'}
                                onClick={() => setMode('naive')}>naive (screen)</button>
                        </div>
                        <p className="cm-note">
                            Local mode converts the corner drag with{' '}
                            <code>fromGlobalToLocalDelta</code>. Naive mode feeds the raw
                            screen delta straight into the scale — correct at 0°, visibly
                            wrong on any rotated sticker.
                        </p>
                        {mode === 'naive' && (
                            <p className="cm-warn">NAIVE — corners disobey under rotation</p>
                        )}
                    </section>
                    <section>
                        <h4>Selected pose</h4>
                        <Readout rows={[
                            ['sticker', selected ?? '—'],
                            ['translate', selected ? live.translate ?? '—' : '—'],
                            ['rotation', selected ? live.rotation ?? '—' : '—', true],
                            ['scale', selected ? live.scale ?? '—' : '—'],
                            ['skew', selected ? live.skew ?? '—' : '—']
                        ]} />
                    </section>
                    <section>
                        <h4>Composed matrix</h4>
                        <MatrixPlate m={selected ? live.matrix : null} />
                    </section>
                </>
            }
            docs={
                <Band label="06 / Sticker Workshop" title="Resize in the object's own frame" accent={page.accent}>
                    <p>
                        The selection chrome never lives inside the sticker. Outline and
                        handles sit on the stage layer and are placed every frame by pushing
                        the sticker's four corners through <code>fromLocalToGlobal</code> —
                        the exact arithmetic the library uses for its own conversions, drawn
                        where you can see it. That is also why the chrome tracks perfectly
                        during a pan: it reads the same composed matrix the renderer writes.
                    </p>
                    <p>
                        A corner drag arrives as a screen-space vector. The obvious
                        implementation applies it directly — grow width by <code>dx</code>,
                        height by <code>dy</code> — which is correct only while the sticker's
                        axes happen to coincide with the screen's. Rotate the sticker 30° and
                        that same <code>dx</code> is part width, part height in the sticker's
                        frame; feeding it to one axis makes the corner slide off the pointer
                        and the shape lurch or shear. <code>fromGlobalToLocalDelta</code>{' '}
                        multiplies the vector by the inverse linear part of every frame
                        between the screen and the sticker, so the drag resizes along the
                        sticker's own axes and the dragged corner follows the pointer
                        exactly, at any rotation. The toggle in the rail keeps the naive
                        version around to compare.
                    </p>
                    <p>
                        The scale itself goes on the render layer with{' '}
                        <code>centerPoint</code> set to the opposite corner, so the anchor is
                        the fixed point of the gesture; <code>complete()</code> folds it into
                        the committed transforms on release. Rotation works the same way
                        about the centre. Plain dragging stays with <code>interact()</code>,
                        with <code>pinch</code> and <code>rotate</code> disabled so the
                        handles own those axes.
                    </p>
                </Band>
            }
        />
    );
}
