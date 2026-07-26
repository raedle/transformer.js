import { useEffect, useRef, useState } from 'react';
import { interact, matrix as matrixUtils } from '../../src/index.js';
import { Band, DemoShell, MatrixPlate, Readout, ifChanged, useTicker } from '../chrome.jsx';
import { boot, el } from '../demos/scene.js';
import { frameTarget } from '../demos/camera.js';
import { ammonite, moth, node, quartz } from '../demos/art.js';

import ownSource from './DomFocusAtlas.jsx?raw';
import './cluster-b.css';

/**
 * 07 · DOM Focus Atlas.
 *
 * A world of nested, deliberately rotated plates under one camera transformer.
 * Double-click anything and frameTarget animates the camera until that object
 * fills the stage UPRIGHT: the camera counter-rotates by the target's accumulated
 * rotation within the world, which is what makes the framing rotation-aware.
 */

const REGIONS = [
    {
        name: 'VITRINE A', x: -470, y: -260, deg: -9, w: 300, h: 220,
        specimens: [
            { name: 'MOTH · A1', art: moth, vb: '-50 -34 100 78', w: 88, h: 69, x: 18, y: 52, deg: 12 },
            { name: 'AMMONITE · A2', art: ammonite, vb: '-66 -66 132 132', w: 76, h: 76, x: 158, y: 58, deg: -24 }
        ]
    },
    {
        name: 'VITRINE B', x: 150, y: -250, deg: 14, w: 300, h: 220,
        specimens: [
            { name: 'QUARTZ · B1', art: quartz, vb: '-30 -48 60 92', w: 52, h: 80, x: 24, y: 56, deg: -8 },
            { name: 'MOTH · B2', art: moth, vb: '-50 -34 100 78', w: 88, h: 69, x: 158, y: 66, deg: 31 }
        ]
    },
    {
        name: 'VITRINE C', x: -150, y: 70, deg: -4, w: 300, h: 220,
        specimens: [
            { name: 'AMMONITE · C1', art: ammonite, vb: '-66 -66 132 132', w: 76, h: 76, x: 88, y: 54, deg: 17 }
        ]
    }
];

const LOOSE = [
    { name: 'LOOSE FIND · Q2', art: quartz, vb: '-30 -48 60 92', w: 52, h: 80, x: 250, y: 110, deg: -28 }
];

/**
 * The world's extents in world coordinates, for framing back out. Rotation is
 * ignored (a few degrees changes the box marginally) and a margin absorbs it.
 */
function worldBounds() {
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    const fold = (x, y, w, h) => {
        minX = Math.min(minX, x); minY = Math.min(minY, y);
        maxX = Math.max(maxX, x + w); maxY = Math.max(maxY, y + h);
    };
    REGIONS.forEach((r) => fold(r.x, r.y, r.w, r.h));
    LOOSE.forEach((s) => fold(s.x, s.y, 122, 130));
    const margin = 40;
    return {
        x: minX - margin, y: minY - margin,
        width: maxX - minX + 2 * margin, height: maxY - minY + 2 * margin
    };
}

const normalizeDeg = (deg) => ((deg % 360) + 540) % 360 - 180;

const ALL_NAMES = [
    ...REGIONS.flatMap((r) => [r.name, ...r.specimens.map((s) => s.name)]),
    ...LOOSE.map((s) => s.name)
];

export function DomFocusAtlas({ page }) {
    const stageRef = useRef(null);
    const cameraRef = useRef(null);
    const apiRef = useRef(null);
    const [focused, setFocused] = useState(null);
    const [landing, setLanding] = useState(null);
    const [live, setLive] = useState({});

    useEffect(() => {
        const stage = stageRef.current;

        const camera = el('div', 'dfa-camera');
        const plane = el('div', 'dfa-plane');
        camera.appendChild(plane);
        stage.appendChild(camera);

        const items = new Map(); // name -> { name, path, element }
        const created = [];      // transformers, in creation order

        const viewport = () => ({ width: stage.clientWidth, height: stage.clientHeight });

        const setFocusAttr = (item) => {
            items.forEach((m) => { m.element.dataset.focus = m === item; });
        };

        /** Reads the ACTUAL end pose after a flight: screen centring and rotation. */
        const measureLanding = (item) => {
            // The CSS write is deferred one frame behind the model, so measure after
            // the next frame has committed.
            requestAnimationFrame(() => requestAnimationFrame(() => {
                const t = item.element.transformer;
                if (!t || !stage.isConnected) return;
                const r = item.element.getBoundingClientRect();
                const s = stage.getBoundingClientRect();
                setLanding({
                    dx: ((r.left + r.width / 2) - (s.left + s.width / 2)).toFixed(2),
                    dy: ((r.top + r.height / 2) - (s.top + s.height / 2)).toFixed(2),
                    rot: normalizeDeg(t.globalRotation).toFixed(3)
                });
            }));
        };

        const focus = (item) => {
            const cam = cameraRef.current;
            if (!cam || !item.element.transformer) return;
            setFocused({ name: item.name, path: item.path });
            setFocusAttr(item);
            frameTarget(cam, item.element.transformer, { viewport: viewport() })
                .then(() => measureLanding(item));
        };

        // Framing the camera against ITSELF makes the relative matrix the identity,
        // so explicit world-coordinate bounds frame the whole atlas upright.
        const frameOut = (duration = 650) => {
            const cam = cameraRef.current;
            if (!cam) return;
            setFocused(null);
            setLanding(null);
            setFocusAttr(null);
            frameTarget(cam, cam, { viewport: viewport(), bounds: worldBounds(), duration });
        };

        apiRef.current = {
            focus: (name) => { const item = items.get(name); if (item) focus(item); },
            frameOut: () => frameOut()
        };

        const onKey = (event) => {
            if (event.key === 'Escape') frameOut();
        };
        window.addEventListener('keydown', onKey);
        camera.addEventListener('dblclick', () => frameOut());

        const register = (element, name, path) => {
            const item = { name, path, element };
            items.set(name, item);
            element.addEventListener('dblclick', (event) => {
                event.stopPropagation();
                focus(item);
            });
            return item;
        };

        const buildSpecimen = (spec) => {
            const card = el('div', 'dfa-spec');
            const art = node('svg', { viewBox: spec.vb, width: spec.w, height: spec.h });
            art.appendChild(spec.art());
            const label = document.createElement('b');
            label.textContent = spec.name;
            card.append(art, label);
            return card;
        };

        let disposed = false;
        boot(async () => {
            const cam = await interact(camera);
            if (disposed) { cam.destroy(); return; }
            cameraRef.current = cam;
            created.push(cam);
            cam._translateTransform.set(stage.clientWidth / 2, stage.clientHeight / 2);
            cam.reapplyTransforms();

            const pose = (t, x, y, deg) => {
                t._translateTransform.set(x, y);
                t._rotateTransform.set(deg);
                t.reapplyTransforms();
            };

            for (const region of REGIONS) {
                const plate = el('div', 'dfa-region',
                    `width:${region.w}px;height:${region.h}px`);
                const head = document.createElement('header');
                head.innerHTML = `<b>${region.name}</b><span>θ ${region.deg}°</span>`;
                plate.appendChild(head);
                camera.appendChild(plate);

                const rt = await interact(plate);
                if (disposed) { rt.destroy(); return; }
                created.push(rt);
                pose(rt, region.x, region.y, region.deg);
                register(plate, region.name, ['WORLD', region.name]);

                for (const spec of region.specimens) {
                    const card = buildSpecimen(spec);
                    plate.appendChild(card);
                    const st = await interact(card);
                    if (disposed) { st.destroy(); return; }
                    created.push(st);
                    pose(st, spec.x, spec.y, spec.deg);
                    register(card, spec.name, ['WORLD', region.name, spec.name]);
                }
            }

            for (const spec of LOOSE) {
                const card = buildSpecimen(spec);
                camera.appendChild(card);
                const st = await interact(card);
                if (disposed) { st.destroy(); return; }
                created.push(st);
                pose(st, spec.x, spec.y, spec.deg);
                register(card, spec.name, ['WORLD', spec.name]);
            }

            // Land on the whole-world view immediately; flights start from here.
            frameOut(0);
        }, () => disposed);

        return () => {
            disposed = true;
            window.removeEventListener('keydown', onKey);
            apiRef.current = null;
            cameraRef.current = null;
            // Leaf-first, so no destroyed parent is consulted during teardown.
            created.reverse().forEach((t) => t.destroy());
            camera.remove();
        };
    }, []);

    useTicker(() => {
        const cam = cameraRef.current;
        if (!cam || !cam.elementMatrix) return;
        const d = matrixUtils.decompose(cam.elementMatrix);
        setLive(ifChanged({
            scale: d.scaleX.toFixed(4),
            rotation: `${d.rotation.toFixed(2)}°`,
            x: d.translateX.toFixed(1),
            y: d.translateY.toFixed(1),
            matrix: cam.elementMatrix
        }));
    });

    return (
        <DemoShell
            page={page}
            stageRef={stageRef}
            source={{ 'DomFocusAtlas.jsx': ownSource }}
            rail={
                <>
                    <section>
                        <h4>Atlas</h4>
                        <p className="cm-note">
                            Drag the background to pan the camera; wheel zooms, alt+wheel
                            rotates. Every plate is itself transformable. Double-click any
                            object to frame it upright; Esc or double-click the background
                            frames the whole world again.
                        </p>
                    </section>
                    <section>
                        <h4>Focus</h4>
                        <Readout rows={[
                            ['breadcrumb', focused ? focused.path.join(' / ') : 'WORLD', true]
                        ]} />
                        <div className="dfa-jump" style={{ marginTop: 8 }}>
                            {ALL_NAMES.map((name) => (
                                <button key={name} className="cm-btn"
                                    data-active={focused ? focused.name === name : false}
                                    onClick={() => apiRef.current && apiRef.current.focus(name)}>
                                    {name}
                                </button>
                            ))}
                            <button className="cm-btn"
                                onClick={() => apiRef.current && apiRef.current.frameOut()}>
                                ⌂ whole world
                            </button>
                        </div>
                    </section>
                    <section>
                        <h4>Landing</h4>
                        <p className="cm-note">
                            Measured after each flight, from the element's real screen box
                            and <code>globalRotation</code> — not from the animation's goal.
                        </p>
                        <Readout rows={[
                            ['Δcentre x', landing ? `${landing.dx} px` : '—'],
                            ['Δcentre y', landing ? `${landing.dy} px` : '—'],
                            ['global θ', landing ? `${landing.rot}°` : '—', true]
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
                <Band label="07 / DOM Focus Atlas" title="Rotation-aware framing" accent={page.accent}>
                    <p>
                        The camera is an ordinary transformer on the world container;
                        the vitrines and specimens are transformers nested inside it, each
                        holding its own rotation. Framing a target is pure matrix algebra:
                        the target's frame relative to the world is world⁻¹ · target, both
                        taken from <code>composedGlobalAffine</code>, and decomposing that
                        relative matrix yields the rotation the camera must cancel, the
                        scale that fits the padded viewport, and the centre to move to.
                        Nothing is measured from the screen — the goal pose falls out of
                        the same arithmetic every pointer conversion uses.
                    </p>
                    <p>
                        Rotation-awareness is the part naive "zoom to element" code gets
                        wrong. A specimen at 31° inside a vitrine at 14° is 45° off the
                        screen axis; fitting its axis-aligned bounding box wastes space and
                        leaves it tilted. Here the camera's goal rotation is the negative of
                        the target's accumulated rotation, so the object always lands
                        upright — and the landing readout proves it, reporting the element's
                        real screen-box offset from the stage centre and its{' '}
                        <code>globalRotation</code> after every flight, typically fractions
                        of a pixel and millidegrees.
                    </p>
                    <p>
                        Framing back out reuses the same flight: calling{' '}
                        <code>frameTarget</code> with the camera as its own target makes the
                        relative matrix the identity, so explicit world-coordinate bounds
                        describe the whole atlas and the camera eases home along the same
                        curve — shortest-path rotation, geometric scale interpolation
                        (linear zoom reads as a stall), eased translation.
                    </p>
                </Band>
            }
        />
    );
}
