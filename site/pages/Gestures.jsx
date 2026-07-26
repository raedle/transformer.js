import { useEffect, useRef, useState } from 'react';
import { interact, matrix as matrixUtils } from '../../src/index.js';
import { Band, DemoShell, MatrixPlate, Readout, ifChanged, useGestureCost, useTicker } from '../chrome.jsx';
import { boot, el } from '../demos/scene.js';

import ownSource from './Gestures.jsx?raw';

/**
 * 02 · Native Gestures.
 *
 * Everything arrives through Pointer Events, so mouse, touch and pen need no
 * per-device code. The synthetic contacts are the iOS-simulator trick with one
 * upgrade: the pivot is draggable, so two-contact gestures can orbit any point —
 * not just their own midpoint.
 *
 * The contacts dispatch REAL PointerEvents at the subject. Nothing here talks to the
 * library through a private channel; if the pucks can drive it, your test harness can.
 */
export function Gestures({ page }) {
    const stageRef = useRef(null);
    const subjectRef = useRef(null);
    const contactsRef = useRef(null);
    const cost = useGestureCost();
    const [live, setLive] = useState({});
    const [engaged, setEngaged] = useState(false);
    const [pointers, setPointers] = useState(0);

    useEffect(() => {
        const stage = stageRef.current;

        const subject = el('div', 'gesture-subject');
        subject.innerHTML = '<b>SPECIMEN</b><span>mouse · touch · pen · synthetic</span>' +
            '<i class="cx"></i><i class="cy"></i>';
        stage.appendChild(subject);

        // The pivot marker and the two contact pucks live on the stage layer, not in
        // the subject — they are instruments, not scene objects.
        const pivot = el('div', 'gesture-pivot');
        pivot.innerHTML = '<i></i><i></i><span>pivot</span>';
        const contactA = el('div', 'gesture-contact');
        contactA.textContent = '1';
        const contactB = el('div', 'gesture-contact');
        contactB.textContent = '2';
        stage.append(pivot, contactA, contactB);

        const state = {
            pivot: { x: 0, y: 0 },
            contacts: [
                { node: contactA, id: 101, x: 0, y: 0 },
                { node: contactB, id: 102, x: 0, y: 0 }
            ],
            engaged: false,
            orbit: 0
        };
        contactsRef.current = state;

        const centre = () => ({ x: stage.clientWidth / 2, y: stage.clientHeight / 2 });

        const place = () => {
            const c = centre();
            state.pivot = { x: c.x, y: c.y - 10 };
            state.contacts[0].x = c.x - 90; state.contacts[0].y = c.y - 10;
            state.contacts[1].x = c.x + 90; state.contacts[1].y = c.y - 10;
            render();
        };

        const render = () => {
            pivot.style.transform = `translate(${state.pivot.x}px, ${state.pivot.y}px)`;
            state.contacts.forEach((contact) => {
                contact.node.style.transform = `translate(${contact.x}px, ${contact.y}px)`;
            });
        };

        /** Sends a real PointerEvent from a synthetic contact into the subject. */
        const dispatch = (type, contact) => {
            const rect = stage.getBoundingClientRect();
            subject.dispatchEvent(new PointerEvent(type, {
                pointerId: contact.id,
                pointerType: 'touch',
                clientX: rect.left + contact.x,
                clientY: rect.top + contact.y,
                button: type === 'pointerdown' ? 0 : -1,
                isPrimary: contact.id === 101,
                bubbles: true,
                cancelable: true
            }));
        };

        state.engage = () => {
            state.contacts.forEach((contact) => dispatch('pointerdown', contact));
            state.engaged = true;
            setEngaged(true);
        };
        state.release = () => {
            state.contacts.forEach((contact) => dispatch('pointerup', contact));
            state.engaged = false;
            setEngaged(false);
        };
        state.moveContacts = () => {
            if (state.engaged) state.contacts.forEach((c) => dispatch('pointermove', c));
        };

        // Orbit both contacts about the PIVOT — because the library pinches and
        // rotates about the contact midpoint, keeping that midpoint on the pivot is
        // exactly what makes the pivot configurable.
        state.orbitBy = (degrees) => {
            const rad = degrees * Math.PI / 180;
            const cos = Math.cos(rad), sin = Math.sin(rad);
            state.contacts.forEach((contact) => {
                const dx = contact.x - state.pivot.x;
                const dy = contact.y - state.pivot.y;
                contact.x = state.pivot.x + cos * dx - sin * dy;
                contact.y = state.pivot.y + sin * dx + cos * dy;
            });
            render();
            state.moveContacts();
        };
        state.spreadBy = (factor) => {
            state.contacts.forEach((contact) => {
                contact.x = state.pivot.x + (contact.x - state.pivot.x) * factor;
                contact.y = state.pivot.y + (contact.y - state.pivot.y) * factor;
            });
            render();
            state.moveContacts();
        };

        // Pucks and pivot drag with plain pointer handling on the stage layer.
        const draggable = (node, point, after) => {
            node.addEventListener('pointerdown', (event) => {
                event.stopPropagation();
                node.setPointerCapture(event.pointerId);
                const move = (ev) => {
                    const rect = stage.getBoundingClientRect();
                    point.x = ev.clientX - rect.left;
                    point.y = ev.clientY - rect.top;
                    render();
                    if (after) after();
                };
                const up = () => {
                    node.removeEventListener('pointermove', move);
                    node.removeEventListener('pointerup', up);
                };
                node.addEventListener('pointermove', move);
                node.addEventListener('pointerup', up);
            });
        };
        draggable(pivot, state.pivot);
        state.contacts.forEach((contact) => draggable(contact.node, contact, state.moveContacts));

        let disposed = false;
        boot(async () => {
            const transformer = await interact(subject);
            if (disposed) return;
            subjectRef.current = transformer;
            transformer._translateTransform.set(
                stage.clientWidth / 2 - 110, stage.clientHeight / 2 - 70
            );
            transformer.reapplyTransforms();
            place();
        }, () => disposed);

        return () => {
            disposed = true;
            if (state.engaged) state.release();
            if (subjectRef.current) subjectRef.current.destroy();
            [subject, pivot, contactA, contactB].forEach((n) => n.remove());
        };
    }, []);

    useTicker(() => {
        const t = subjectRef.current;
        if (!t || !t.elementMatrix) return;
        const d = matrixUtils.decompose(t.elementMatrix);
        setLive(ifChanged({
            scale: d.scaleX.toFixed(3),
            rotation: `${d.rotation.toFixed(2)}°`,
            x: d.translateX.toFixed(1),
            y: d.translateY.toFixed(1),
            cost: cost.read(),
            matrix: t.elementMatrix
        }));
    });

    const act = (fn) => () => {
        const state = contactsRef.current;
        if (!state) return;
        if (!state.engaged) state.engage();
        fn(state);
    };

    return (
        <DemoShell
            page={page}
            stageRef={stageRef}
            source={{ 'Gestures.jsx': ownSource }}
            resolveTarget={() => subjectRef.current}
            rail={
                <>
                    <section>
                        <h4>Real input</h4>
                        <p className="cm-note">
                            Drag the specimen. Wheel zooms about the cursor; alt+wheel
                            rotates. On a touch screen, two fingers pinch and rotate about
                            their midpoint. (Trackpad pinch arrives as ctrl+wheel and zooms.)
                        </p>
                    </section>
                    <section>
                        <h4>Synthetic contacts</h4>
                        <p className="cm-note">
                            Two draggable contacts and a draggable pivot — like a device
                            simulator, but the pivot goes anywhere. Engage, then drag a puck,
                            or use the stepped gestures below.
                        </p>
                        <div className="cm-controls" style={{ marginBottom: 8 }}>
                            <button className="cm-btn" data-active={engaged}
                                onClick={() => {
                                    const s = contactsRef.current;
                                    if (s) (s.engaged ? s.release() : s.engage());
                                }}>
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
                        <h4>Reading</h4>
                        <Readout rows={[
                            ['pointers', pointers || (engaged ? 2 : 0)],
                            ['scale', live.scale ?? '—'],
                            ['rotation', live.rotation ?? '—'],
                            ['translate', live.x ? `${live.x}, ${live.y}` : '—'],
                            ['gesture', live.cost ?? '—', true]
                        ]} />
                    </section>
                    <section>
                        <h4>Composed matrix</h4>
                        <MatrixPlate m={live.matrix} />
                    </section>
                </>
            }
            docs={
                <Band label="02 / Native Gestures" title="One input model" accent={page.accent}>
                    <p>
                        Pointer Events unify mouse, touch and pen, so the library carries no
                        per-device code and no gesture dependency. Pointer capture keeps a drag
                        alive outside the element; <code>lostpointercapture</code> keeps a
                        removed element from leaving a phantom finger behind; coalesced events
                        keep rotation exact across dropped frames.
                    </p>
                    <p>
                        The synthetic contacts dispatch <b>real</b>{' '}
                        <code>PointerEvent</code>s — the same objects a device produces. That
                        is worth copying for tests: if two divs can drive a pinch, so can your
                        harness. And because the library pivots two-contact gestures about the
                        contact <b>midpoint</b>, orbiting both contacts around the draggable
                        pivot marker is all it takes to rotate or scale about any point you
                        like.
                    </p>
                    <p>
                        Wheel rotation is bound to <b>alt</b> rather than ctrl deliberately:
                        browsers deliver trackpad pinch-to-zoom as ctrl+wheel, so binding
                        rotate there would turn every trackpad zoom into a spin.
                    </p>
                </Band>
            }
        />
    );
}
