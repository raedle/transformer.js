import { useEffect, useRef, useState } from 'react';
import { interact } from '../../src/index.js';
import { Band, DemoShell, Readout, ifChanged, useTicker } from '../chrome.jsx';
import { boot, centreWorld, el, spiral } from '../demos/scene.js';
import { frameTarget } from '../demos/camera.js';
import './cluster-d.css';

import ownSource from './SemanticSignalGarden.jsx?raw';

/**
 * 14 · Semantic Signal Garden.
 *
 * Forty live signals under one camera. Each object renders one of three
 * representations chosen purely by its rendered screen footprint — base width times
 * its own scale times the camera's scale, all read from matrices, never from layout.
 * Small: a marker. Mid: a summary card. Large: a full instrument with an animated
 * sparkline. Hysteresis of ±12% keeps the tiers from flickering at the boundaries,
 * and because every object is itself interactive, wheel-zooming a single flower
 * changes ITS tier without touching the rest of the garden.
 */

const COUNT = 40;
const TIER_SUMMARY = 46;   // footprint px below which an object is a marker
const TIER_FULL = 170;     // footprint px above which it becomes an instrument
const HYST = 1.12;         // ±12% band around each boundary

const CHANNELS = [
    ['flux', 'mWb'], ['coolant', '°C'], ['torque', 'N·m'], ['photon', 'klx'],
    ['hall', 'mT'], ['plasma', 'keV'], ['vibration', 'mm/s'], ['charge', 'µC']
];

export function SemanticSignalGarden({ page }) {
    const stageRef = useRef(null);
    const cameraRef = useRef(null);
    const countsRef = useRef({ zoom: 1, t0: 0, t1: 0, t2: COUNT });
    const [live, setLive] = useState({});

    useEffect(() => {
        const stage = stageRef.current;
        const world = el('div', 'ssg-world');
        stage.appendChild(world);

        // Theme tokens are light-dark() pairs, which canvas cannot parse. A probe
        // element resolves them to concrete rgb() through the cascade.
        const color = (name, fallback) => {
            const probe = el('i', '', `color:var(${name}, ${fallback});display:none;`);
            stage.appendChild(probe);
            const resolved = getComputedStyle(probe).color;
            probe.remove();
            return resolved || fallback;
        };

        const objects = [];

        for (let i = 0; i < COUNT; i++) {
            const w = 96 + ((i * 29) % 56);
            const h = Math.round(w * 0.68);
            const [channel, unit] = CHANNELS[i % CHANNELS.length];
            const name = `${channel.toUpperCase()}-${String(i + 1).padStart(2, '0')}`;

            const node = el('div', 'ssg-obj', `width:${w}px;height:${h}px;`);
            node.dataset.tier = '1';
            node.innerHTML =
                '<div class="ssg-marker"><i class="tick"></i><i class="dot"></i></div>' +
                `<div class="ssg-card"><b>${name}</b><span class="val mono">—</span>` +
                '<svg class="trend" viewBox="0 0 64 18" preserveAspectRatio="none">' +
                '<polyline points="" /></svg></div>' +
                `<div class="ssg-full"><header>${name} · ${unit}</header><canvas></canvas>` +
                '<div class="stats"><span class="mn"></span><span class="mx"></span>' +
                '<span class="lv"></span></div></div>';
            world.appendChild(node);

            const canvas = node.querySelector('canvas');
            // Fixed bitmap at 1.5× base: representations live in object space and
            // scale with it; only the REPRESENTATION is semantic here, not the ink.
            canvas.width = Math.round(w * 1.5);
            canvas.height = Math.round((h - 40) * 1.5);

            objects.push({
                node, w, h, name, unit,
                tier: 1,
                transformer: null,
                ctx: canvas.getContext('2d'),
                val: node.querySelector('.val'),
                poly: node.querySelector('polyline'),
                mn: node.querySelector('.mn'),
                mx: node.querySelector('.mx'),
                lv: node.querySelector('.lv'),
                // Signal model: two sines and a base line, phase-shifted per object.
                base: 18 + (i % 9) * 4.7,
                a1: 2.2 + (i % 5) * 0.9,
                f1: 0.6 + (i % 7) * 0.21,
                a2: 0.9 + (i % 3) * 0.5,
                f2: 2.1 + (i % 4) * 0.6,
                phase: i * 1.7,
                buf: new Float32Array(120),
                head: 0,
                filled: false
            });
        }

        /* ---- data + rendering loop --------------------------------------------- */

        // Mutable so a colour-mode switch can re-ink the canvases mid-session.
        const ink = {
            violet: color('--cm-violet', '#8a5bc4'),
            faint: color('--cm-rule', '#d8d4c8')
        };

        const advance = (o, t) => {
            const v = o.base +
                o.a1 * Math.sin(t * o.f1 + o.phase) +
                o.a2 * Math.sin(t * o.f2 + o.phase * 2.3) +
                0.35 * Math.sin(t * 9.1 + o.phase * 5);
            o.buf[o.head] = v;
            o.head = (o.head + 1) % o.buf.length;
            if (o.head === 0) o.filled = true;
            o.value = v;
        };

        const stats = (o) => {
            const n = o.filled ? o.buf.length : o.head;
            let min = Infinity, max = -Infinity;
            for (let i = 0; i < n; i++) {
                const v = o.buf[i];
                if (v < min) min = v;
                if (v > max) max = v;
            }
            return { min, max, n };
        };

        const sample = (o, i, n) => o.buf[(o.head - n + i + o.buf.length * 2) % o.buf.length];

        const drawSparkline = (o) => {
            const { ctx } = o;
            const w = ctx.canvas.width, h = ctx.canvas.height;
            const { min, max, n } = stats(o);
            if (n < 2) return;
            const span = (max - min) || 1;
            ctx.clearRect(0, 0, w, h);
            ctx.strokeStyle = ink.faint;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(0, h / 2);
            ctx.lineTo(w, h / 2);
            ctx.stroke();
            ctx.strokeStyle = ink.violet;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            for (let i = 0; i < n; i++) {
                const x = (i / (n - 1)) * w;
                const y = h - 4 - ((sample(o, i, n) - min) / span) * (h - 8);
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();
        };

        const drawTrend = (o) => {
            const { min, max, n } = stats(o);
            if (n < 2) return;
            const span = (max - min) || 1;
            const pts = [];
            const steps = 24;
            for (let i = 0; i < steps; i++) {
                const v = sample(o, Math.floor((i / (steps - 1)) * (n - 1)), n);
                pts.push(`${(i / (steps - 1)) * 64},${16 - ((v - min) / span) * 14}`);
            }
            o.poly.setAttribute('points', pts.join(' '));
        };

        /**
         * Tier selection with hysteresis: crossing a boundary requires overshooting
         * it by 12%, so an object sitting exactly at 46px cannot oscillate between
         * marker and card with every sub-pixel zoom wobble.
         */
        const tierFor = (o, fp) => {
            const t = o.tier;
            if (t === 0) {
                if (fp > TIER_FULL * HYST) return 2;
                if (fp > TIER_SUMMARY * HYST) return 1;
                return 0;
            }
            if (t === 1) {
                if (fp > TIER_FULL * HYST) return 2;
                if (fp < TIER_SUMMARY / HYST) return 0;
                return 1;
            }
            if (fp < TIER_SUMMARY / HYST) return 0;
            if (fp < TIER_FULL / HYST) return 1;
            return 2;
        };

        let raf = 0;
        let frame = 0;
        const tick = (now) => {
            raf = requestAnimationFrame(tick);
            frame++;
            const t = now / 1000;

            if (frame % 90 === 0) {
                ink.violet = color('--cm-violet', '#8a5bc4');
                ink.faint = color('--cm-rule', '#d8d4c8');
            }

            const cam = cameraRef.current;
            const camAffine = cam && cam.elementAffine;
            const camScale = camAffine ? Math.hypot(camAffine[0], camAffine[1]) : 1;

            let t0 = 0, t1 = 0, t2 = 0;

            for (const o of objects) {
                advance(o, t);
                const tr = o.transformer;
                if (!tr || !tr.elementAffine) { t1++; continue; }

                // Footprint from matrices alone: own composed scale × camera scale.
                // No getBoundingClientRect in this loop — that is the culling rule.
                const own = Math.hypot(tr.elementAffine[0], tr.elementAffine[1]);
                const footprint = o.w * own * camScale;
                const tier = tierFor(o, footprint);
                if (tier !== o.tier) {
                    o.tier = tier;
                    o.node.dataset.tier = String(tier);
                }
                if (tier === 0) t0++;
                else if (tier === 1) t1++;
                else t2++;

                if (tier === 2) {
                    drawSparkline(o);
                    if (frame % 12 === 0 || !o.statsReady) {
                        o.statsReady = true;
                        const { min, max } = stats(o);
                        o.mn.textContent = `min ${min.toFixed(1)}`;
                        o.mx.textContent = `max ${max.toFixed(1)}`;
                        o.lv.textContent = `${o.value.toFixed(2)} ${o.unit}`;
                    }
                } else if (tier === 1) {
                    if (frame % 10 === 0 || !o.cardReady) {
                        o.cardReady = true;
                        o.val.textContent = `${o.value.toFixed(2)} ${o.unit}`;
                        drawTrend(o);
                    }
                }
            }

            countsRef.current = { zoom: camScale, t0, t1, t2 };
        };
        raf = requestAnimationFrame(tick);

        /* ---- bind everything ------------------------------------------------------ */

        let disposed = false;
        boot(async () => {
            const camera = await interact(world);
            // Objects rotate too — footprint stays a pure scale question because it
            // reads hypot(a, b), which rotation leaves untouched.
            const transformers = await Promise.all(
                objects.map((o) => interact(o.node))
            );
            if (disposed) {
                transformers.forEach((tr) => tr.destroy());
                camera.destroy();
                return;
            }
            cameraRef.current = camera;
            centreWorld(camera, stage);
            camera._scaleTransform.set(0.55, 0.55);
            camera.reapplyTransforms();

            transformers.forEach((tr, i) => {
                const o = objects[i];
                o.transformer = tr;
                const p = spiral(i, 175);
                tr._translateTransform.set(p.x - o.w / 2, p.y - o.h / 2);
                // A few objects carry their own scale, so tiers are mixed at any
                // camera zoom — an object's own scale counts toward its footprint.
                if (i % 6 === 0) tr._scaleTransform.set(1.55, 1.55);
                else if (i % 7 === 3) tr._scaleTransform.set(0.62, 0.62);
                tr.reapplyTransforms();
            });
        }, () => disposed);

        // Double-click a signal: the camera counter-rotates and zooms until it
        // fills the stage upright — the promoted-instrument view without hunting.
        // Double-click the garden floor to ease back out to everything.
        const gardenBounds = () => {
            let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
            for (const o of objects) {
                const t = o.transformer;
                if (!t || !t._translateTransform) continue;
                const x = t._translateTransform.x;
                const y = t._translateTransform.y;
                minX = Math.min(minX, x); minY = Math.min(minY, y);
                maxX = Math.max(maxX, x + o.w); maxY = Math.max(maxY, y + o.h);
            }
            const margin = 60;
            return {
                x: minX - margin, y: minY - margin,
                width: maxX - minX + 2 * margin, height: maxY - minY + 2 * margin
            };
        };
        const onDblClick = (event) => {
            const camera = cameraRef.current;
            if (!camera) return;
            const viewport = { width: stage.clientWidth, height: stage.clientHeight };
            const node = event.target.closest && event.target.closest('.ssg-obj');
            const hit = node && objects.find((o) => o.node === node);
            if (hit && hit.transformer) {
                frameTarget(camera, hit.transformer, { viewport });
            } else {
                frameTarget(camera, camera, { viewport, bounds: gardenBounds() });
            }
        };
        stage.addEventListener('dblclick', onDblClick);

        return () => {
            disposed = true;
            cancelAnimationFrame(raf);
            stage.removeEventListener('dblclick', onDblClick);
            objects.forEach((o) => {
                if (o.transformer && o.transformer.element) o.transformer.destroy();
            });
            if (cameraRef.current) cameraRef.current.destroy();
            cameraRef.current = null;
            world.remove();
        };
    }, []);

    useTicker(() => {
        const c = countsRef.current;
        setLive(ifChanged({
            zoom: `${c.zoom.toFixed(3)}×`,
            t0: c.t0,
            t1: c.t1,
            t2: c.t2
        }));
    });

    /**
     * Zooms the camera about the stage centre. Valid with rotation too: for
     * M = T·R·S, scaling about c is t' = c + k(t−c) with S' = kS, R untouched.
     */
    const zoomBy = (k) => {
        const cam = cameraRef.current;
        const stage = stageRef.current;
        if (!cam || !stage) return;
        const cx = stage.clientWidth / 2, cy = stage.clientHeight / 2;
        const s = cam._scaleTransform.x * k;
        cam._scaleTransform.set(s, s);
        cam._translateTransform.set(
            cx + (cam._translateTransform.x - cx) * k,
            cy + (cam._translateTransform.y - cy) * k
        );
        cam.reapplyTransforms();
    };

    const reset = () => {
        const cam = cameraRef.current;
        const stage = stageRef.current;
        if (!cam || !stage) return;
        centreWorld(cam, stage);
        cam._rotateTransform.set(0);
        cam._scaleTransform.set(0.55, 0.55);
        cam.reapplyTransforms();
    };

    return (
        <DemoShell
            page={page}
            stageRef={stageRef}
            source={{ 'SemanticSignalGarden.jsx': ownSource }}
            rail={
                <>
                    <section>
                        <h4>Camera</h4>
                        <p className="cm-note">
                            Drag the garden to pan, wheel to zoom, alt+wheel to rotate.
                            Every signal is its own transformable too: drag one aside, wheel
                            over it to grow just that one past its next tier — or
                            double-click it and the camera frames it upright. Double-click
                            the floor to frame back out.
                        </p>
                        <div className="cm-controls" style={{ marginTop: 8 }}>
                            <button className="cm-btn" onClick={() => zoomBy(2)}>zoom ×2</button>
                            <button className="cm-btn" onClick={() => zoomBy(0.5)}>zoom ÷2</button>
                            <button className="cm-btn" onClick={reset}>reset</button>
                        </div>
                    </section>
                    <section>
                        <h4>Tier census</h4>
                        <Readout rows={[
                            ['camera zoom', live.zoom ?? '—', true],
                            ['markers', live.t0 ?? '—'],
                            ['summary cards', live.t1 ?? '—'],
                            ['full instruments', live.t2 ?? '—']
                        ]} />
                    </section>
                    <section>
                        <h4>Thresholds</h4>
                        <Readout rows={[
                            ['marker → card', `${TIER_SUMMARY} px`],
                            ['card → instrument', `${TIER_FULL} px`],
                            ['hysteresis', '±12 %']
                        ]} />
                        <p className="cm-note" style={{ marginTop: 8 }}>
                            Footprint = base width × own scale × camera scale, computed from
                            the matrices every frame. Crossing a boundary requires
                            overshooting it by 12%, so tiers never flicker at rest.
                        </p>
                    </section>
                </>
            }
            docs={
                <Band label="14 / Semantic Signal Garden" title="Representation as a function of screen real estate" accent={page.accent}>
                    <p>
                        Semantic zooming means an object's representation is chosen by how
                        many pixels it currently commands, not by what it is. Each signal
                        here owns three renderings — a marker (a dot and a tick), a summary
                        card (name, value, mini-trend), and a full instrument (animated
                        sparkline with statistics) — and picks one from its <b>footprint</b>:
                        base width × its own composed scale × the camera's scale, both scales
                        read straight from transformer matrices. Nothing in the loop touches
                        layout; forty objects cost the same arithmetic as four.
                    </p>
                    <p>
                        The footprint deliberately multiplies two independent scales. Zooming
                        the camera sweeps the whole garden through the tiers at once — zoom
                        out and the population collapses into markers, zoom in and cards
                        bloom into instruments. But wheel over a single object and only its
                        own scale grows, so one signal can be promoted to a full instrument
                        while its neighbours stay summarised. That is the practical shape of
                        focus-plus-context: detail where you spend magnification, economy
                        everywhere else.
                    </p>
                    <p>
                        The ±12% hysteresis band is not cosmetic. Tier boundaries are exact
                        numbers and zoom is continuous, so an object resting near 46 px would
                        otherwise alternate representations with every sub-pixel wobble of a
                        pinch — a flicker that reads as a bug. Requiring an overshoot to
                        change tier turns each boundary into two: you cross going up at about
                        52 px and back down at about 41 px, and the state between them is
                        simply sticky. Work follows representation, too: only instruments
                        repaint their canvas every frame; cards refresh a few times a second;
                        markers cost nothing at all.
                    </p>
                </Band>
            }
        />
    );
}
