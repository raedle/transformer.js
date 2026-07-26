import { useEffect, useRef, useState } from 'react';
import { interact } from '../../src/index.js';
import { Band, DemoShell, Readout, ifChanged, useTicker } from '../chrome.jsx';
import { boot, el, spiral } from '../demos/scene.js';

import './cluster-a.css';
import ownSource from './CustomRenderer.jsx?raw';

/**
 * 04 · Custom Renderer.
 *
 * The library never insists on CSS. interact()'s callback runs once per composed
 * frame with the element matrix; returning falsy SUPPRESSES the CSS write for that
 * frame. Here every one of 150 objects does exactly that — the DOM holds only
 * invisible input proxies, and one canvas draws the whole field from the matrices.
 *
 * Per frame, one loop: pack every proxy's elementAffine into a single reused
 * Float64Array (six floats per object), cull by screen position computed FROM the
 * affine — never by reading layout — and stroke the survivors as instrument glyphs.
 */

const COUNT = 150;
const PROXY = 56;          // Hit-plate size in px; glyphs are drawn about its centre.
const HALF = PROXY / 2;
const SPACING = 52;        // Phyllotaxis spacing — wide enough that the field
                           // overhangs the stage and the cull counter reads > 0.

export function CustomRenderer({ page }) {
    const stageRef = useRef(null);
    const statsRef = useRef({ suppressed: 0, drawn: 0, culled: 0, ms: 0 });
    const [live, setLive] = useState({});

    useEffect(() => {
        const stage = stageRef.current;
        const stats = statsRef.current;
        stats.suppressed = 0;
        stats.ms = 0;

        const canvas = el('canvas', 'cren-canvas');
        stage.appendChild(canvas);
        const ctx = canvas.getContext('2d');

        // Canvas tokens: custom properties hold unresolved light-dark() pairs, so a
        // probe element resolves them into concrete colours for fillStyle.
        const probe = el('i', '', 'display:none');
        probe.style.color = 'var(--cm-coral)';
        stage.appendChild(probe);

        const view = { w: 0, h: 0, dpr: Math.min(window.devicePixelRatio || 1, 2) };
        const size = () => {
            view.w = stage.clientWidth;
            view.h = stage.clientHeight;
            canvas.width = Math.round(view.w * view.dpr);
            canvas.height = Math.round(view.h * view.dpr);
        };
        size();
        const observer = new ResizeObserver(size);
        observer.observe(stage);

        // The proxies: invisible hit plates, laid out by left/top, each one a full
        // interact() target. Their ONLY job is input — the callback returns false,
        // so the library composes matrices but never writes a CSS transform.
        const cx = view.w / 2;
        const cy = view.h / 2;
        const objects = [];
        for (let i = 0; i < COUNT; i++) {
            const spot = spiral(i, SPACING);
            const proxy = el('div', 'cren-proxy');
            proxy.dataset.i = i;
            const object = {
                node: proxy,
                x: cx + spot.x,
                y: cy + spot.y,
                kind: i % 4,
                label: i % 10 === 0 ? `OBJ-${String(i).padStart(3, '0')}` : null,
                t: null
            };
            proxy.style.left = `${object.x - HALF}px`;
            proxy.style.top = `${object.y - HALF}px`;
            stage.appendChild(proxy);
            objects.push(object);
        }

        let disposed = false;
        boot(async () => {
            const transformers = await Promise.all(objects.map((object) =>
                interact(object.node, {
                    // The demonstrated feature: count the frame, refuse the write.
                    callback: () => {
                        stats.suppressed++;
                        return false;
                    }
                })
            ));
            if (disposed) {
                transformers.forEach((t) => t.destroy());
                return;
            }
            transformers.forEach((t, i) => {
                objects[i].t = t;
                // Compose once so elementAffine exists before the first paint.
                t.reapplyTransforms();
            });
        }, () => disposed);

        // After a gesture ends, move the committed translation into left/top so the
        // hit plate follows its glyph. Pure bookkeeping between two frames: the
        // anchor is layout + M·centre, and shifting (dx,dy) from M.e/f into layout
        // leaves it bit-identical — rotation and scale stay in the matrix.
        const rebase = (proxy) => {
            const t = proxy.transformer;
            if (!t || !t._translateTransform) return;
            const dx = t._translateTransform.x;
            const dy = t._translateTransform.y;
            if (!dx && !dy) return;
            const object = objects[+proxy.dataset.i];
            object.x += dx;
            object.y += dy;
            proxy.style.left = `${object.x - HALF}px`;
            proxy.style.top = `${object.y - HALF}px`;
            t._translateTransform.set(0, 0);
            t.reapplyTransforms();
        };

        // Deferred a tick so interact()'s own pointerup has folded the render layer
        // (complete()) before the committed translation is read.
        const onUp = (event) => {
            const proxy = event.target.closest && event.target.closest('.cren-proxy');
            if (!proxy) return;
            setTimeout(() => { if (!disposed) rebase(proxy); }, 0);
        };
        // Wheel zoom pivots at the cursor, which complete() folds into the committed
        // translation once the wheel goes quiet (150 ms) — rebase just after that.
        let wheelTimer = 0;
        const onWheel = (event) => {
            const proxy = event.target.closest && event.target.closest('.cren-proxy');
            if (!proxy) return;
            clearTimeout(wheelTimer);
            wheelTimer = setTimeout(() => { if (!disposed) rebase(proxy); }, 240);
        };
        stage.addEventListener('pointerup', onUp);
        stage.addEventListener('pointercancel', onUp);
        stage.addEventListener('wheel', onWheel, { passive: true });

        // The packed matrix buffer: six float64 per object, reused every frame.
        const buffer = new Float64Array(COUNT * 6);
        stats.bytes = buffer.byteLength;

        const glyph = (kind) => {
            ctx.beginPath();
            switch (kind) {
                case 0: // gauge
                    ctx.arc(0, 0, 16, 0, Math.PI * 2);
                    ctx.moveTo(0, -16); ctx.lineTo(0, -12);
                    ctx.moveTo(0, 0); ctx.lineTo(9, -8);
                    break;
                case 1: // plate
                    ctx.rect(-16, -11, 32, 22);
                    ctx.moveTo(-16, -3); ctx.lineTo(16, -3);
                    ctx.moveTo(-11, 5); ctx.lineTo(2, 5);
                    break;
                case 2: // knob
                    ctx.arc(0, 0, 13, 0, Math.PI * 2);
                    ctx.moveTo(0, -13); ctx.lineTo(0, -18);
                    ctx.moveTo(13, 0); ctx.lineTo(17, 0);
                    ctx.moveTo(-13, 0); ctx.lineTo(-17, 0);
                    break;
                default: // valve
                    ctx.moveTo(-15, 0); ctx.lineTo(15, 0);
                    ctx.moveTo(0, -15); ctx.lineTo(0, 15);
                    ctx.moveTo(6, 0);
                    ctx.arc(0, 0, 6, 0, Math.PI * 2);
            }
            ctx.stroke();
        };

        let raf = 0;
        const frame = () => {
            const started = performance.now();
            const dpr = view.dpr;
            const w = view.w;
            const h = view.h;

            // PACK. a,b,c,d straight from elementAffine; e,f replaced by the screen
            // anchor: layout origin plus the affine applied to the plate centre. No
            // getBoundingClientRect anywhere — layout is our own arithmetic.
            for (let i = 0; i < COUNT; i++) {
                const object = objects[i];
                const j = i * 6;
                const m = object.t && object.t.elementAffine;
                if (m) {
                    buffer[j] = m[0]; buffer[j + 1] = m[1];
                    buffer[j + 2] = m[2]; buffer[j + 3] = m[3];
                    buffer[j + 4] = (object.x - HALF) + m[0] * HALF + m[2] * HALF + m[4];
                    buffer[j + 5] = (object.y - HALF) + m[1] * HALF + m[3] * HALF + m[5];
                } else {
                    buffer[j] = 1; buffer[j + 1] = 0; buffer[j + 2] = 0; buffer[j + 3] = 1;
                    buffer[j + 4] = object.x; buffer[j + 5] = object.y;
                }
            }

            // DRAW. Cull from the packed buffer, stroke the survivors.
            const style = getComputedStyle(stage);
            const ink = style.color;
            const accent = getComputedStyle(probe).color;

            ctx.setTransform(1, 0, 0, 1, 0, 0);
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.lineWidth = 1.2;
            ctx.font = '9px ui-monospace, SFMono-Regular, Menlo, monospace';
            ctx.textAlign = 'center';

            let drawn = 0;
            let culled = 0;
            for (let i = 0; i < COUNT; i++) {
                const j = i * 6;
                const a = buffer[j], b = buffer[j + 1];
                const x = buffer[j + 4], y = buffer[j + 5];
                const pad = 34 * Math.hypot(a, b) + 14;
                if (x < -pad || x > w + pad || y < -pad || y > h + pad) {
                    culled++;
                    continue;
                }
                drawn++;
                const object = objects[i];
                ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
                ctx.translate(x, y);
                ctx.transform(a, b, buffer[j + 2], buffer[j + 3], 0, 0);
                ctx.strokeStyle = object.label ? accent : ink;
                glyph(object.kind);
                if (object.label) {
                    ctx.fillStyle = accent;
                    ctx.fillText(object.label, 0, 28);
                }
            }

            stats.drawn = drawn;
            stats.culled = culled;
            stats.ms = stats.ms * 0.9 + (performance.now() - started) * 0.1;
            raf = requestAnimationFrame(frame);
        };
        raf = requestAnimationFrame(frame);

        return () => {
            disposed = true;
            cancelAnimationFrame(raf);
            clearTimeout(wheelTimer);
            observer.disconnect();
            stage.removeEventListener('pointerup', onUp);
            stage.removeEventListener('pointercancel', onUp);
            stage.removeEventListener('wheel', onWheel, { passive: true });
            objects.forEach((object) => {
                if (object.t) object.t.destroy();
                object.node.remove();
            });
            probe.remove();
            canvas.remove();
        };
    }, []);

    useTicker(() => {
        const stats = statsRef.current;
        setLive(ifChanged({
            drawn: stats.drawn ?? 0,
            culled: stats.culled ?? 0,
            suppressed: stats.suppressed,
            bytes: stats.bytes ? `${stats.bytes.toLocaleString()} B` : '—',
            ms: `${stats.ms.toFixed(2)} ms`
        }));
    });

    return (
        <DemoShell
            page={page}
            stageRef={stageRef}
            source={{ 'CustomRenderer.jsx': ownSource }}
            rail={
                <>
                    <section>
                        <h4>Input without pixels</h4>
                        <p className="cm-note">
                            Every glyph is canvas ink over an invisible DOM proxy. Drag one —
                            pointer capture and the transform maths are the library&apos;s,
                            the paint is ours. Wheel zooms a glyph about the cursor;
                            alt+wheel rotates it.
                        </p>
                    </section>
                    <section>
                        <h4>Suppressed writes</h4>
                        <p className="cm-note">
                            The interact() callback returns <code>false</code> every frame,
                            so the library composes <code>elementAffine</code> but never
                            touches <code>style.transform</code>. The counter is one per
                            composed frame per object.
                        </p>
                        <Readout rows={[
                            ['css writes skipped', live.suppressed ?? '—', true]
                        ]} />
                    </section>
                    <section>
                        <h4>Frame</h4>
                        <Readout rows={[
                            ['objects', COUNT],
                            ['drawn', live.drawn ?? '—'],
                            ['culled', live.culled ?? '—'],
                            ['matrix buffer', live.bytes ?? '—'],
                            ['pack + draw', live.ms ?? '—', true]
                        ]} />
                    </section>
                </>
            }
            docs={
                <Band label="04 / Custom Renderer" title="Matrices in, pixels elsewhere" accent={page.accent}>
                    <p>
                        interact()&apos;s callback runs once per composed frame and its
                        return value is a contract: truthy lets the library write{' '}
                        <code>style.transform</code>, falsy suppresses the write. Return{' '}
                        <code>false</code> unconditionally and the DOM element becomes pure
                        input — pointer capture, pinch pivots, wheel-at-cursor zoom all
                        still work, but presentation belongs to whoever reads the matrix.
                        Here that is a single canvas; it could as well be WebGL or a plotter.
                    </p>
                    <p>
                        The render loop treats the 150 transformers as a data source, not a
                        scene graph. Each frame packs every <code>elementAffine</code> into
                        one reused <code>Float64Array</code> — six numbers per object,
                        7,200 bytes total, zero allocation after startup — with e,f replaced
                        by the glyph&apos;s screen anchor: the proxy&apos;s layout position
                        plus the affine applied to its centre. Culling then reads that
                        buffer, never the DOM: an object whose anchor falls outside the
                        canvas (padded by its own scale) is skipped before any canvas state
                        changes. The phyllotaxis field deliberately overhangs the stage so
                        the culled counter is doing real work at rest.
                    </p>
                    <p>
                        One honest wrinkle: with the CSS write suppressed, a dragged
                        proxy&apos;s hit plate would stay behind while its glyph moved. On
                        gesture end — after <code>complete()</code> folds the gesture into
                        the committed stack — the committed translation is transferred into
                        the proxy&apos;s <code>left/top</code> and zeroed, which moves the
                        plate under the glyph without disturbing the composed matrix.
                        Rotation and scale stay in the matrix, where the next gesture&apos;s
                        pivot arithmetic needs them.
                    </p>
                </Band>
            }
        />
    );
}
