import { useEffect, useRef, useState } from 'react';
import { interact } from '../../src/index.js';
import { Band, DemoShell, Readout, ifChanged, useTicker } from '../chrome.jsx';
import { boot, el } from '../demos/scene.js';
import { frameTarget } from '../demos/camera.js';
import './cluster-d.css';

import ownSource from './SemanticMediaFocus.jsx?raw';

/**
 * 13 · Semantic Media Focus.
 *
 * Three media containers live inside one interact camera and zoom with it like any
 * scene object. Their CONTENT does not: every frame the world's global scale s is
 * read from the camera matrix, and each inner wrapper is set to scale(1/s) with its
 * width and height grown to base·s. The two cancel on screen — the wrapper's
 * footprint still tracks the container exactly — but the content now lays out at
 * s times the CSS pixels, so text re-wraps, canvases gain resolution, and buttons
 * keep their physical size. Toggle it off and the same content scales like a bitmap.
 */

/** The iframe is a genuinely separate document; its styling is self-contained. */
const READER_DOC = `<!doctype html><html><head><style>
    body { margin: 0; padding: 16px 18px; background: #faf8f3; color: #26241f;
           font: 13px/1.55 Georgia, 'Times New Roman', serif; }
    .kicker { font: 10px/1 ui-monospace, monospace; letter-spacing: .14em;
              text-transform: uppercase; color: #8a5bc4; }
    h1 { margin: 4px 0 8px; font: 600 17px/1.25 'Avenir Next', 'Helvetica Neue', sans-serif; }
    p { margin: 0 0 8px; }
    .cap { margin-top: 10px; padding-top: 6px; border-top: 1px solid #ddd8cc;
           font: 10px/1.5 ui-monospace, monospace; color: #8a857a; }
</style></head><body>
    <span class="kicker">Field manual · §4.2</span>
    <h1>Reading at any magnification</h1>
    <p>This page is a real document inside an <b>iframe</b>. Zoom the world and watch
       the column: the frame around it grows, but this letterform stays at its screen
       size, and the text re-wraps to the wider measure instead of magnifying.</p>
    <p>That is semantic zoom for media — magnification buys the document more room to
       lay itself out, not bigger pixels. Switch the toggle off to see the difference:
       the same paragraph then scales like a photograph of a page.</p>
    <p>Sub-pixel hinting, line breaks and justification are all recomputed by the
       browser each frame, because the wrapper's CSS size really changes.</p>
    <div class="cap">fig. 12 — the container zooms; the letterform does not.</div>
</body></html>`;

export function SemanticMediaFocus({ page }) {
    const stageRef = useRef(null);
    const worldRef = useRef(null);
    const modeRef = useRef({ on: true });
    const applyRef = useRef(null);
    const scaleRef = useRef(1);
    const [semantic, setSemantic] = useState(true);
    const [live, setLive] = useState({});

    useEffect(() => {
        const stage = stageRef.current;
        const world = el('div', 'smf-world');
        stage.appendChild(world);

        const containers = [];

        const mkBox = (x, y, w, h, headHtml) => {
            const box = el('div', 'smf-box',
                `left:${x}px;top:${y}px;width:${w}px;height:${h}px;`);
            const inner = el('div', 'smf-inner', `width:${w}px;height:${h}px;`);
            const head = el('div', 'smf-head');
            head.innerHTML = headHtml;
            const body = el('div', 'smf-body');
            inner.append(head, body);
            box.appendChild(inner);
            world.appendChild(box);
            const c = { box, inner, body, w, h, lastS: -1, lastMode: null };
            containers.push(c);
            return c;
        };

        /* ---- (a) reader: iframe srcdoc --------------------------------------- */

        const reader = mkBox(30, 30, 300, 220,
            'READER<span class="dim">iframe · srcdoc</span>');
        const frame = el('iframe', 'smf-frame');
        frame.setAttribute('title', 'reader document');
        frame.srcdoc = READER_DOC;
        reader.body.appendChild(frame);

        /* ---- (b) signal scope: animated canvas -------------------------------- */

        const scope = mkBox(370, 58, 272, 186,
            'SIGNAL SCOPE<span class="dim">canvas · 60 fps</span>');
        const scopeCanvas = el('canvas', 'smf-canvas');
        scope.body.appendChild(scopeCanvas);

        /* ---- (c) audio console: waveform + working controls -------------------- */

        const console3 = mkBox(110, 296, 330, 164,
            'AUDIO CONSOLE<span class="dim">drawn waveform</span>');
        const waveCanvas = el('canvas', 'smf-canvas');
        console3.body.appendChild(waveCanvas);

        const ctl = el('div', 'smf-ctl');
        const play = { playing: false, pos: 0, markers: [] };
        const btn = (label, onClick) => {
            const b = el('button', 'cm-btn');
            b.textContent = label;
            // A press on a control must not start a world pan underneath it.
            b.addEventListener('pointerdown', (e) => e.stopPropagation());
            b.addEventListener('click', onClick);
            ctl.appendChild(b);
            return b;
        };
        const playBtn = btn('play', () => {
            play.playing = !play.playing;
            playBtn.textContent = play.playing ? 'pause' : 'play';
        });
        btn('stop', () => {
            play.playing = false;
            play.pos = 0;
            playBtn.textContent = 'play';
        });
        btn('mark', () => play.markers.push(play.pos));
        btn('clear', () => { play.markers.length = 0; });
        const clock = el('span', 'clock mono');
        clock.textContent = '0.0 s';
        ctl.appendChild(clock);
        console3.inner.appendChild(ctl);

        // Deterministic pseudo-waveform, so the drawing is stable across frames.
        const wave = Array.from({ length: 96 }, (_, i) => {
            const r = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
            return 0.18 + 0.82 * (0.55 * r + 0.45 * Math.abs(Math.sin(i * 0.24)));
        });

        /* ---- semantic counter-scaling ----------------------------------------- */

        // The whole trick, in one place: wrapper scale 1/s, wrapper size base·s.
        // s is the container's EFFECTIVE scale — camera × its own — so zooming a
        // single container with the wheel reflows its content just like zooming
        // the whole world does.
        const apply = (worldScale) => {
            const on = modeRef.current.on;
            for (const c of containers) {
                const affine = c.transformer && c.transformer.elementAffine;
                const own = affine ? Math.hypot(affine[0], affine[1]) : 1;
                const s = worldScale * own;
                if (on === c.lastMode && Math.abs(s - c.lastS) < s * 0.002) continue;
                if (on) {
                    c.inner.style.width = `${c.w * s}px`;
                    c.inner.style.height = `${c.h * s}px`;
                    c.inner.style.transform = `scale(${1 / s})`;
                } else {
                    c.inner.style.width = `${c.w}px`;
                    c.inner.style.height = `${c.h}px`;
                    c.inner.style.transform = '';
                }
                c.lastS = s;
                c.lastMode = on;
            }
        };
        applyRef.current = apply;

        /* ---- drawing loop ------------------------------------------------------ */

        // Canvas colours come from the theme tokens, which are light-dark() pairs
        // canvas cannot parse — a probe element resolves them to concrete rgb().
        // Re-read occasionally so a colour-mode switch does not leave stale ink.
        let colors = null;
        let frameCount = 0;
        const readColors = () => {
            const get = (name, fallback) => {
                const probe = el('i', '', `color:var(${name}, ${fallback});display:none;`);
                stage.appendChild(probe);
                const resolved = getComputedStyle(probe).color;
                probe.remove();
                return resolved || fallback;
            };
            colors = {
                violet: get('--cm-violet', '#8a5bc4'),
                faint: get('--cm-rule', '#d8d4c8'),
                dim: get('--color-text-tertiary', '#8a857a'),
                ink: get('--color-text', '#26241f')
            };
        };
        readColors();

        // Bitmap sizes are derived from our own numbers (base, s, mode) — never from
        // layout reads — so the loop stays off the layout path entirely.
        const fit = (canvas, cssW, cssH) => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const w = Math.min(2400, Math.max(2, Math.round(cssW * dpr)));
            const h = Math.min(1600, Math.max(2, Math.round(cssH * dpr)));
            if (canvas.width !== w || canvas.height !== h) {
                canvas.width = w;
                canvas.height = h;
            }
            return canvas.getContext('2d');
        };

        const drawScope = (t) => {
            const s = modeRef.current.on ? scaleRef.current : 1;
            const ctx = fit(scopeCanvas, scope.w * s, (scope.h - 26) * s);
            const w = scopeCanvas.width, h = scopeCanvas.height;
            ctx.clearRect(0, 0, w, h);
            ctx.strokeStyle = colors.faint;
            ctx.lineWidth = 1;
            for (let i = 1; i < 5; i++) {
                const y = (h / 5) * i;
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(w, y);
                ctx.stroke();
            }
            ctx.strokeStyle = colors.violet;
            ctx.lineWidth = Math.max(1, w / 500);
            ctx.beginPath();
            for (let x = 0; x <= w; x += 2) {
                const u = x / w * 10;
                const y = h * (0.5 +
                    0.24 * Math.sin(u * 2.2 + t * 2.1) +
                    0.11 * Math.sin(u * 5.3 - t * 3.3) +
                    0.05 * Math.sin(u * 13 + t * 7));
                if (x === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();
        };

        const drawConsole = (dt) => {
            if (play.playing) play.pos = (play.pos + dt / 12) % 1;
            const s = modeRef.current.on ? scaleRef.current : 1;
            const ctx = fit(waveCanvas, console3.w * s, (console3.h - 26 - 34) * s);
            const w = waveCanvas.width, h = waveCanvas.height;
            ctx.clearRect(0, 0, w, h);
            const barW = w / wave.length;
            for (let i = 0; i < wave.length; i++) {
                const v = wave[i] * h * 0.86;
                ctx.fillStyle = (i / wave.length) <= play.pos ? colors.violet : colors.dim;
                ctx.globalAlpha = (i / wave.length) <= play.pos ? 1 : 0.45;
                ctx.fillRect(i * barW + barW * 0.2, (h - v) / 2, barW * 0.6, v);
            }
            ctx.globalAlpha = 1;
            for (const m of play.markers) {
                ctx.fillStyle = colors.ink;
                ctx.fillRect(m * w - 1, 0, 2, h);
            }
            ctx.fillStyle = colors.violet;
            ctx.fillRect(play.pos * w - 1, 0, 2, h);
            const label = `${(play.pos * 12).toFixed(1)} s`;
            if (clock.textContent !== label) clock.textContent = label;
        };

        let raf = 0;
        let last = performance.now();
        const tick = (now) => {
            raf = requestAnimationFrame(tick);
            const dt = Math.min(0.05, (now - last) / 1000);
            last = now;
            if (++frameCount % 40 === 0) readColors();
            drawScope(now / 1000);
            drawConsole(dt);
        };
        raf = requestAnimationFrame(tick);

        /* ---- the camera --------------------------------------------------------- */

        let disposed = false;
        boot(async () => {
            const camera = await interact(world, {
                callback: (m) => {
                    // hypot(a, b) is the camera's global scale, rotation included;
                    // the counter-scale is applied before the CSS write so content
                    // and camera land in the same frame.
                    scaleRef.current = Math.hypot(m.a, m.b);
                    apply(scaleRef.current);
                    return true;
                }
            });
            if (disposed) {
                camera.destroy();
                return;
            }
            worldRef.current = camera;
            // Centre the arrangement (content bbox roughly 30..642 × 30..460).
            camera._translateTransform.set(
                stage.clientWidth / 2 - 336, stage.clientHeight / 2 - 245
            );
            camera.reapplyTransforms();

            // Each container is itself interactive — drag it aside, wheel-zoom it,
            // alt+wheel rotate it, all independent of the world. Its callback
            // re-runs the counter-scale so zooming ONE container reflows its
            // content the same way zooming the world does.
            for (const c of containers) {
                c.transformer = await interact(c.box, {
                    callback: () => {
                        if (applyRef.current) applyRef.current(scaleRef.current);
                        return true;
                    }
                });
                if (disposed) return;
            }
        }, () => disposed);

        const viewport = () => ({ width: stage.clientWidth, height: stage.clientHeight });
        const WORLD_BOUNDS = { x: 10, y: 10, width: 650, height: 470 };

        const onDblClick = (event) => {
            const camera = worldRef.current;
            if (!camera) return;
            const box = event.target.closest && event.target.closest('.smf-box');
            const hit = box && containers.find((c) => c.box === box);
            if (hit && hit.transformer) {
                frameTarget(camera, hit.transformer, { viewport: viewport() });
            } else {
                // Background: ease back out to the whole arrangement, upright.
                frameTarget(camera, camera, { viewport: viewport(), bounds: WORLD_BOUNDS });
            }
        };
        stage.addEventListener('dblclick', onDblClick);

        return () => {
            disposed = true;
            cancelAnimationFrame(raf);
            stage.removeEventListener('dblclick', onDblClick);
            containers.forEach((c) => c.transformer && c.transformer.destroy());
            if (worldRef.current) worldRef.current.destroy();
            worldRef.current = null;
            applyRef.current = null;
            world.remove();
        };
    }, []);

    useTicker(() => {
        const s = scaleRef.current;
        const on = modeRef.current.on;
        setLive(ifChanged({
            zoom: `${s.toFixed(3)}×`,
            counter: on ? `scale(1/${s.toFixed(3)})` : 'off',
            reader: `${Math.round(300 * s)} × ${Math.round(220 * s)} px`,
            scope: `${Math.round(272 * s)} × ${Math.round(186 * s)} px`,
            console: `${Math.round(330 * s)} × ${Math.round(164 * s)} px`
        }));
    });

    const toggle = () => {
        const next = !modeRef.current.on;
        modeRef.current.on = next;
        setSemantic(next);
        if (applyRef.current) applyRef.current(scaleRef.current);
    };

    return (
        <DemoShell
            page={page}
            stageRef={stageRef}
            source={{ 'SemanticMediaFocus.jsx': ownSource }}
            rail={
                <>
                    <section>
                        <h4>Camera</h4>
                        <p className="cm-note">
                            Drag to pan, wheel zooms at the cursor, alt+wheel rotates —
                            and every container is independently draggable, zoomable and
                            rotatable too. Double-click a container to frame it upright;
                            double-click the background to frame back out. Zooming one
                            container reflows just that container&apos;s content.
                        </p>
                        <Readout rows={[
                            ['world zoom', live.zoom ?? '—', true],
                            ['inner counter-scale', live.counter ?? '—']
                        ]} />
                    </section>
                    <section>
                        <h4>Semantic zoom</h4>
                        <p className="cm-note">
                            On: wrapper gets scale(1/s) and base·s CSS pixels, so content
                            reflows to the container's screen footprint. Off: content simply
                            scales — text and controls magnify like a bitmap.
                        </p>
                        <div className="cm-controls" style={{ marginTop: 8 }}>
                            <button className="cm-btn" data-active={semantic} onClick={toggle}>
                                {semantic ? 'semantic zoom: on' : 'semantic zoom: off'}
                            </button>
                        </div>
                    </section>
                    <section>
                        <h4>Container footprints</h4>
                        <Readout rows={[
                            ['reader', live.reader ?? '—'],
                            ['scope', live.scope ?? '—'],
                            ['console', live.console ?? '—']
                        ]} />
                        <p className="cm-note" style={{ marginTop: 8 }}>
                            Footprint = base size × world scale, in screen px. With semantic
                            zoom on, each inner wrapper is given exactly this many CSS pixels.
                        </p>
                    </section>
                </>
            }
            docs={
                <Band label="13 / Semantic Media Focus" title="Containers zoom; content reflows" accent={page.accent}>
                    <p>
                        The geometry is one cancellation. A container of base size{' '}
                        <code>w × h</code> under a camera at scale <code>s</code> occupies{' '}
                        <code>w·s × h·s</code> screen pixels. Give its inner wrapper{' '}
                        <code>transform: scale(1/s)</code> and a CSS size of{' '}
                        <code>w·s × h·s</code>, and the wrapper's rendered footprint is that
                        size divided by s and multiplied by s again — identical to the
                        container's. What changed is the layout input: the content now has s
                        times the CSS pixels to arrange itself in, at an effective screen
                        density of exactly one CSS pixel per device-independent pixel. The
                        scale is read from the camera's matrix in its interact callback —{' '}
                        <code>hypot(a, b)</code> — and applied before the frame's CSS write,
                        so the container and its counter-scaled content always land together.
                    </p>
                    <p>
                        The three containers cover three kinds of media. The reader is a real
                        subdocument (<code>iframe srcdoc</code>): grown wrappers resize the
                        iframe, and the browser re-runs line breaking inside it, so zooming in
                        literally buys a wider measure rather than fatter glyphs. The scope
                        re-targets its canvas bitmap to the wrapper's pixel size every frame,
                        so the trace stays hairline-sharp at any magnification. The console
                        keeps working controls at constant physical size — a button is as
                        pressable at world zoom 4 as at 1 — which is the property that makes
                        deep-zoom interfaces usable at all.
                    </p>
                    <p>
                        The toggle exists because the failure mode is invisible until you see
                        both. With semantic zoom off, nothing breaks — the content is simply
                        multiplied by the camera like any scene object, and at 4× the text is
                        a blur of huge letters showing the same three words per line. Semantic
                        zooming is the difference between magnifying pixels and granting space.
                    </p>
                </Band>
            }
        />
    );
}
