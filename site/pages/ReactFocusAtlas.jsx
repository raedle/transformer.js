import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { matrix as matrixUtils } from '../../src/index.js';
import { Transformable } from '../../src/react.js';
import { Band, DemoShell, MatrixPlate, Readout, ifChanged, useTicker } from '../chrome.jsx';
import { frameTarget } from '../demos/camera.js';

import ownSource from './ReactFocusAtlas.jsx?raw';
import './cluster-c.css';

/**
 * 12 · React Focus Atlas.
 *
 * The focus-atlas pattern, declared in React: the camera world is the outer
 * <Transformable>, survey sectors nest inside it, chart plates nest inside those —
 * two levels of rotated nesting, every level individually draggable because the
 * innermost transformable under the pointer wins its own gesture. Double-click a
 * plate and frameTarget() animates the camera's committed transforms until the
 * plate fills the viewport upright: rotation-aware framing, meaning the camera
 * counter-rotates by the plate's rotation within the world.
 *
 * The two synthetic contacts are the compact form of the Gestures page's pucks:
 * they dispatch REAL PointerEvents at the focused plate, so a scripted pinch or
 * orbit exercises exactly the code path a device would.
 */

const PLATE = { width: 150 };
const WORLD_CENTRE = { x: 1160, y: 750 };

const ATLAS = [
    {
        name: 'SECTOR A', x: 680, y: 420, width: 460, height: 340, rotation: 8,
        plates: [
            { name: 'A1', glyph: 'orbits', x: 44, y: 62, rotation: -12 },
            { name: 'A2', glyph: 'poly', x: 252, y: 178, rotation: 24 }
        ]
    },
    {
        name: 'SECTOR B', x: 1240, y: 740, width: 440, height: 320, rotation: -14,
        plates: [
            { name: 'B1', glyph: 'comet', x: 40, y: 58, rotation: 16 },
            { name: 'B2', glyph: 'cluster', x: 236, y: 164, rotation: -21 }
        ]
    }
];

/** Chart-plate artwork: single-weight strokes, star-atlas register. */
function PlateArt({ glyph }) {
    const s = { fill: 'none', stroke: 'var(--cm-cyan)', strokeWidth: 1.1 };
    const dot = { fill: 'var(--cm-cyan)', stroke: 'none' };
    switch (glyph) {
        case 'orbits':
            return (
                <svg viewBox="0 0 148 76">
                    <circle cx="74" cy="38" r="9" {...s} />
                    <ellipse cx="74" cy="38" rx="30" ry="12" {...s} transform="rotate(-16 74 38)" />
                    <circle cx="47" cy="49" r="2" {...dot} />
                    <circle cx="103" cy="28" r="2" {...dot} />
                </svg>
            );
        case 'poly':
            return (
                <svg viewBox="0 0 148 76">
                    <polyline points="28,56 54,24 78,42 104,18 122,44" {...s} />
                    {[[28, 56], [54, 24], [78, 42], [104, 18], [122, 44]].map(([x, y]) => (
                        <circle key={`${x}${y}`} cx={x} cy={y} r="2.4" {...dot} />
                    ))}
                </svg>
            );
        case 'comet':
            return (
                <svg viewBox="0 0 148 76">
                    <circle cx="104" cy="30" r="6" {...s} />
                    <path d="M 98 34 L 34 60 M 100 26 L 42 44 M 106 36 L 52 66" {...s} />
                </svg>
            );
        default: // cluster
            return (
                <svg viewBox="0 0 148 76">
                    <circle cx="74" cy="38" r="26" {...s} strokeDasharray="3 4" />
                    {[[62, 30], [80, 24], [88, 44], [70, 50], [58, 44], [78, 36]].map(([x, y]) => (
                        <circle key={`${x}${y}`} cx={x} cy={y} r="2" {...dot} />
                    ))}
                </svg>
            );
    }
}

export function ReactFocusAtlas({ page }) {
    const stageRef = useRef(null);
    const [stageEl, setStageEl] = useState(null);

    const cameraRef = useRef(null);
    const platesRef = useRef(new Map());
    const [focused, setFocused] = useState(null);
    const [engaged, setEngaged] = useState(false);
    const [live, setLive] = useState({});

    useEffect(() => { setStageEl(stageRef.current); }, []);

    /* ---- camera ---------------------------------------------------------- */

    const resetCamera = () => {
        const camera = cameraRef.current;
        const stage = stageRef.current;
        if (!camera || camera._destroyed || !stage) return;
        const s = 0.62;
        camera._scaleTransform.set(s, s);
        camera._rotateTransform.set(0);
        camera._skewTransform.set(0);
        camera._translateTransform.set(
            stage.clientWidth / 2 - s * WORLD_CENTRE.x,
            stage.clientHeight / 2 - s * WORLD_CENTRE.y
        );
        camera.reapplyTransforms();
        setFocused(null);
    };

    const onCamera = (transformer) => {
        cameraRef.current = transformer;
        resetCamera();
    };

    /** Committed initial pose for sectors and plates: rotation about their origin. */
    const posed = (rotation, register) => (transformer) => {
        if (register) register(transformer);
        transformer._rotateTransform.set(rotation);
        transformer.reapplyTransforms();
    };

    const focus = (name) => {
        const camera = cameraRef.current;
        const plate = platesRef.current.get(name);
        const stage = stageRef.current;
        if (!camera || !plate || plate._destroyed || !stage) return;
        setFocused(name);
        frameTarget(camera, plate, {
            viewport: { width: stage.clientWidth, height: stage.clientHeight }
        });
    };

    /* ---- synthetic contacts ------------------------------------------------ */

    const contactsRef = useRef(null);
    if (!contactsRef.current) {
        contactsRef.current = {
            contacts: [
                { id: 201, x: 0, y: 0, node: null },
                { id: 202, x: 0, y: 0, node: null }
            ],
            engaged: false
        };
    }
    const state = contactsRef.current;

    state.render = () => {
        state.contacts.forEach((contact) => {
            if (contact.node) {
                contact.node.style.transform = `translate(${contact.x}px, ${contact.y}px)`;
            }
        });
    };

    /** The gesture subject: the focused plate's element, else the world. */
    state.target = () => {
        const plate = focused === null ? null : platesRef.current.get(focused);
        if (plate && !plate._destroyed && plate.element) return plate;
        return cameraRef.current;
    };

    state.dispatch = (type, contact) => {
        const target = state.target();
        const stage = stageRef.current;
        if (!target || !target.element || !stage) return;
        const rect = stage.getBoundingClientRect();
        target.element.dispatchEvent(new PointerEvent(type, {
            pointerId: contact.id,
            pointerType: 'touch',
            clientX: rect.left + contact.x,
            clientY: rect.top + contact.y,
            button: type === 'pointerdown' ? 0 : -1,
            isPrimary: contact.id === 201,
            bubbles: true,
            cancelable: true
        }));
    };

    state.engage = () => {
        const stage = stageRef.current;
        const target = state.target();
        // Land the contacts on the subject: its centre in stage coordinates.
        let cx = stage.clientWidth / 2;
        let cy = stage.clientHeight / 2;
        if (target && target !== cameraRef.current) {
            const rect = stage.getBoundingClientRect();
            const centre = target.fromLocalToGlobal(new DOMPoint(
                target.element.offsetWidth / 2, target.element.offsetHeight / 2
            ));
            cx = centre.x - rect.left;
            cy = centre.y - rect.top;
        }
        state.contacts[0].x = cx - 70; state.contacts[0].y = cy;
        state.contacts[1].x = cx + 70; state.contacts[1].y = cy;
        state.render();
        state.contacts.forEach((contact) => state.dispatch('pointerdown', contact));
        state.engaged = true;
        setEngaged(true);
    };
    state.release = () => {
        state.contacts.forEach((contact) => state.dispatch('pointerup', contact));
        state.engaged = false;
        setEngaged(false);
    };
    state.moveContacts = () => {
        if (state.engaged) state.contacts.forEach((c) => state.dispatch('pointermove', c));
    };
    state.orbitBy = (degrees) => {
        const mid = {
            x: (state.contacts[0].x + state.contacts[1].x) / 2,
            y: (state.contacts[0].y + state.contacts[1].y) / 2
        };
        const rad = degrees * Math.PI / 180;
        const cos = Math.cos(rad), sin = Math.sin(rad);
        state.contacts.forEach((contact) => {
            const dx = contact.x - mid.x;
            const dy = contact.y - mid.y;
            contact.x = mid.x + cos * dx - sin * dy;
            contact.y = mid.y + sin * dx + cos * dy;
        });
        state.render();
        state.moveContacts();
    };
    state.spreadBy = (factor) => {
        const mid = {
            x: (state.contacts[0].x + state.contacts[1].x) / 2,
            y: (state.contacts[0].y + state.contacts[1].y) / 2
        };
        state.contacts.forEach((contact) => {
            contact.x = mid.x + (contact.x - mid.x) * factor;
            contact.y = mid.y + (contact.y - mid.y) * factor;
        });
        state.render();
        state.moveContacts();
    };

    // Park the pucks somewhere visible once the portal has rendered them, and
    // release any engaged contacts on the way out.
    useEffect(() => {
        if (!stageEl) return undefined;
        const stage = stageRef.current;
        state.contacts[0].x = stage.clientWidth / 2 - 70;
        state.contacts[1].x = stage.clientWidth / 2 + 70;
        state.contacts[0].y = state.contacts[1].y = stage.clientHeight - 60;
        state.render();
        return () => {
            if (state.engaged) state.release();
        };

    }, [stageEl]);

    const dragPuck = (contact) => (event) => {
        event.stopPropagation();
        const node = event.currentTarget;
        try {
            node.setPointerCapture(event.pointerId);
        } catch {
            // Synthetic pointerdowns (tests driving the pucks) have no active
            // pointer to capture; the move/up listeners below still work.
        }
        const move = (ev) => {
            const rect = stageRef.current.getBoundingClientRect();
            contact.x = ev.clientX - rect.left;
            contact.y = ev.clientY - rect.top;
            state.render();
            state.moveContacts();
        };
        const up = () => {
            node.removeEventListener('pointermove', move);
            node.removeEventListener('pointerup', up);
        };
        node.addEventListener('pointermove', move);
        node.addEventListener('pointerup', up);
    };

    const act = (fn) => () => {
        if (!state.engaged) state.engage();
        fn(state);
    };

    /* ---- readouts ---------------------------------------------------------- */

    useTicker(() => {
        const camera = cameraRef.current;
        const cd = camera && !camera._destroyed && camera.elementMatrix
            ? matrixUtils.decompose(camera.elementMatrix) : null;
        const plate = focused === null ? null : platesRef.current.get(focused);
        let theta = '—';
        let delta = '—';
        if (plate && !plate._destroyed && plate.element && stageRef.current) {
            const rect = stageRef.current.getBoundingClientRect();
            // The element's own box, not an assumed size: frameTarget frames the
            // real offsetWidth/Height, so the assertion must measure the same.
            const centre = plate.fromLocalToGlobal(new DOMPoint(
                plate.element.offsetWidth / 2, plate.element.offsetHeight / 2
            ));
            theta = `${plate.globalRotation.toFixed(2)}°`;
            delta = `${(centre.x - rect.left - rect.width / 2).toFixed(1)}, ` +
                `${(centre.y - rect.top - rect.height / 2).toFixed(1)}`;
        }
        setLive(ifChanged({
            scale: cd ? cd.scaleX.toFixed(3) : '—',
            rotation: cd ? `${cd.rotation.toFixed(2)}°` : '—',
            translate: cd ? `${cd.translateX.toFixed(0)}, ${cd.translateY.toFixed(0)}` : '—',
            theta,
            delta,
            matrix: cd ? camera.elementMatrix : null
        }));
    });

    /* ---- stage ------------------------------------------------------------- */

    const layer = (
        <div className="rx-layer">
            <Transformable className="rfa-world" onTransformer={onCamera}>
                <i className="rfa-datum">ATLAS DATUM 0,0 — CAMERA WORLD</i>
                {ATLAS.map((sector) => (
                    <Transformable
                        key={sector.name}
                        className="rfa-sector"
                        onTransformer={posed(sector.rotation)}
                        style={{
                            left: sector.x, top: sector.y,
                            width: sector.width, height: sector.height
                        }}>
                        <i className="rfa-tab">{sector.name}</i>
                        {sector.plates.map((plate) => (
                            <Transformable
                                key={plate.name}
                                className="rfa-plate"
                                data-focused={focused === plate.name}
                                onTransformer={posed(plate.rotation, (t) => {
                                    platesRef.current.set(plate.name, t);
                                })}
                                onDoubleClick={(event) => {
                                    event.stopPropagation();
                                    focus(plate.name);
                                }}
                                style={{ left: plate.x, top: plate.y, width: PLATE.width }}>
                                <header>
                                    <b>PLATE {plate.name}</b>
                                    <span>dblclick</span>
                                </header>
                                <PlateArt glyph={plate.glyph} />
                            </Transformable>
                        ))}
                    </Transformable>
                ))}
            </Transformable>
            {state.contacts.map((contact, i) => (
                <div key={contact.id} className="rfa-contact"
                    ref={(node) => { contact.node = node; }}
                    onPointerDown={dragPuck(contact)}>
                    {i + 1}
                </div>
            ))}
        </div>
    );

    return (
        <>
            <DemoShell
                page={page}
                stageRef={stageRef}
                source={{ 'ReactFocusAtlas.jsx': ownSource }}
                rail={
                    <>
                        <section>
                            <h4>Focus navigation</h4>
                            <p className="cm-note">
                                Pan and zoom the world; sectors and plates drag on their
                                own. Double-click a plate: the camera counter-rotates and
                                zooms until it fills the viewport upright — global θ reads
                                ~0 when the flight lands.
                            </p>
                            <div className="cm-controls">
                                <button className="cm-btn" onClick={resetCamera}>reset camera</button>
                            </div>
                        </section>
                        <section>
                            <h4>Synthetic contacts</h4>
                            <p className="cm-note">
                                Two draggable pucks dispatching real PointerEvents at the
                                focused plate (the world when nothing is focused). Engage
                                lands them on the subject.
                            </p>
                            <div className="cm-controls" style={{ marginBottom: 8 }}>
                                <button className="cm-btn" data-active={engaged}
                                    onClick={() => (state.engaged ? state.release() : state.engage())}>
                                    {engaged ? 'release contacts' : 'engage contacts'}
                                </button>
                            </div>
                            <div className="cm-controls">
                                <button className="cm-btn" onClick={act((s) => s.orbitBy(-12))}>⟲ 12°</button>
                                <button className="cm-btn" onClick={act((s) => s.orbitBy(12))}>⟳ 12°</button>
                                <button className="cm-btn" onClick={act((s) => s.spreadBy(1.15))}>spread ×1.15</button>
                                <button className="cm-btn" onClick={act((s) => s.spreadBy(1 / 1.15))}>pinch ÷1.15</button>
                            </div>
                        </section>
                        <section>
                            <h4>Camera</h4>
                            <Readout rows={[
                                ['scale', live.scale ?? '—'],
                                ['rotation', live.rotation ?? '—'],
                                ['translate', live.translate ?? '—']
                            ]} />
                        </section>
                        <section>
                            <h4>Focused plate</h4>
                            <Readout rows={[
                                ['plate', focused ?? '—'],
                                ['global θ', live.theta ?? '—', focused !== null],
                                ['centre Δ', live.delta ?? '—']
                            ]} />
                            <MatrixPlate m={live.matrix} />
                        </section>
                    </>
                }
                docs={
                    <Band label="12 / React Focus Atlas" title="Framing through the hierarchy" accent={page.accent}>
                        <p>
                            Three levels of <code>&lt;Transformable&gt;</code> nest by
                            nothing more than JSX nesting: world › sector › plate, each
                            with its own rotation and its own gestures. Outside a scene
                            provider the transform hierarchy is simply the DOM, so the
                            camera's matrix reaches every descendant through CSS while
                            the library's conversions walk the same chain in reverse —
                            and only the innermost transformable under the pointer reacts,
                            which is why dragging a plate never drags its sector.
                        </p>
                        <p>
                            <code>frameTarget(camera, plate, {'{ viewport }'})</code> is
                            the library's own arithmetic: the plate's frame relative to
                            the world is world⁻¹ · plate, both taken from{' '}
                            <code>composedGlobalAffine()</code>. Decomposing that relative
                            matrix gives the rotation the camera must counter-rotate by
                            and the scale that fits the plate's bounds into the padded
                            viewport; the flight animates the camera's committed
                            transforms and lands with the plate centred and screen-upright.
                            The rail's <i>global θ</i> and <i>centre Δ</i> rows are the
                            assertion, computed from live transformer state — they read
                            ~0 after every flight, whatever the plate's nested rotation.
                        </p>
                        <p>
                            The contact pucks dispatch genuine <code>PointerEvent</code>s
                            at the focused plate, so a scripted orbit or spread runs the
                            identical recognizer path a touch screen would — pinching the
                            plate two levels deep still scales about the contact midpoint
                            because every gesture centre is converted into the plate's
                            local space through the full ancestor chain. If two absolutely
                            positioned divs can drive it, so can your test harness.
                        </p>
                    </Band>
                }
            />
            {stageEl && createPortal(layer, stageEl)}
        </>
    );
}
