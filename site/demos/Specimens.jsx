import { useEffect, useRef, useState } from 'react';
import { interactive, matrix as matrixUtils } from '../../src/index.js';
import { Band, DemoShell, MatrixPlate, Readout, ifChanged, useGestureCost, useTicker } from '../chrome.jsx';
import { boot, el } from './scene.js';
import { ammonite, moth, node as node2, quartz } from './art.js';

import ownSource from './Specimens.jsx?raw';

const CARDS = [
    { t: 'moth', s: 'lepidoptera', draw: moth, box: '-60 -40 120 90', x: -250, y: -110, r: -7 },
    { t: 'ammonite', s: 'cephalopoda', draw: ammonite, box: '-70 -70 140 140', x: 30, y: -160, r: 5 },
    { t: 'quartz', s: 'trigonal', draw: quartz, box: '-40 -46 80 92', x: 250, y: -60, r: 11 },
    { t: 'moth', s: 'noctuidae', draw: moth, box: '-60 -40 120 90', x: -180, y: 110, r: 4 },
    { t: 'ammonite', s: 'ammonoidea', draw: ammonite, box: '-70 -70 140 140', x: 100, y: 140, r: -9 },
    { t: 'quartz', s: 'prismatic', draw: quartz, box: '-40 -46 80 92', x: 320, y: 150, r: 14 }
];

/**
 * 04 · Specimens — multi-touch.
 *
 * Loose cards on a tray. One pointer drags, two pinch and rotate about the midpoint
 * between them. Everything arrives through Pointer Events, so mouse, touch and pen all
 * work with no per-input-type handling and no gesture library.
 */
export function Specimens({ demo }) {
    const stageRef = useRef(null);
    const cardsRef = useRef([]);
    const cost = useGestureCost();
    const [pointers, setPointers] = useState(0);
    const [selected, setSelected] = useState(null);
    const [live, setLive] = useState({});

    useEffect(() => {
        const stage = stageRef.current;
        const tray = el('div', 'tray');
        stage.appendChild(tray);

        const cards = CARDS.map((c, i) => {
            const node = el('div', 'specimen');
            node.style.transform =
                `translate(${c.x}px, ${c.y}px) rotate(${c.r}deg)`;
            const figure = node2('svg', {
                class: 'art-figure', viewBox: c.box, width: '124', height: '86'
            }, [c.draw()]);
            const caption = el('div', 'specimen-caption');
            caption.innerHTML =
                `<b>${c.t}</b><span>${c.s}</span><i>no. ${String(i + 1).padStart(3, '0')}</i>`;
            node.appendChild(figure);
            node.appendChild(caption);
            tray.appendChild(node);
            return { node, meta: c };
        });
        cardsRef.current = cards;

        let disposed = false;
        boot(async () => {
            const trayTransformer = await interactive(tray);
            if (disposed) return;
            trayTransformer._translateTransform.set(
                stage.clientWidth / 2, stage.clientHeight / 2
            );
            trayTransformer.reapplyTransforms();
            await Promise.all(cards.map((c) => interactive(c.node)));
        }, () => disposed);

        const active = new Set();
        const sync = () => setPointers(active.size);
        const down = (event) => {
            active.add(event.pointerId);
            sync();
            const card = event.target.closest('.specimen');
            setSelected(card ? cards.find((c) => c.node === card) || null : null);
        };
        const up = (event) => { active.delete(event.pointerId); sync(); };

        stage.addEventListener('pointerdown', down, true);
        stage.addEventListener('pointerup', up, true);
        stage.addEventListener('pointercancel', up, true);
        stage.addEventListener('lostpointercapture', up, true);

        return () => {
            disposed = true;
            stage.removeEventListener('pointerdown', down, true);
            stage.removeEventListener('pointerup', up, true);
            stage.removeEventListener('pointercancel', up, true);
            stage.removeEventListener('lostpointercapture', up, true);
            cards.forEach((c) => c.node.transformer && c.node.transformer.destroy());
            if (tray.transformer) tray.transformer.destroy();
            tray.remove();
        };
    }, []);

    useTicker(() => {
        const target = selected && selected.node.transformer;
        if (!target || !target.elementMatrix) {
            setLive((l) => {
                const c = cost.read();
                return c === l.cost ? l : { ...l, cost: c };
            });
            return;
        }
        const d = matrixUtils.decompose(target.elementMatrix);
        setLive(ifChanged({
            scale: `${d.scaleX.toFixed(3)}, ${d.scaleY.toFixed(3)}`,
            rotation: `${d.rotation.toFixed(2)}°`,
            skew: d.skewX.toFixed(3),
            cost: cost.read(),
            matrix: target.elementMatrix
        }));
    }, [selected]);

    return (
        <DemoShell
            demo={demo}
            stageRef={stageRef}
            source={{ 'Specimens.jsx': ownSource }}
            rail={
                <>
                    <section>
                        <h4>Input</h4>
                        <Readout rows={[
                            ['pointers down', pointers, pointers >= 2],
                            ['recogniser', 'Pointer Events'],
                            ['dependencies', 'none'],
                            ['gesture', live.cost ?? '—']
                        ]} />
                    </section>
                    <section>
                        <h4>{selected ? selected.meta.t : 'No specimen'}</h4>
                        <Readout rows={[
                            ['scale', live.scale ?? '—'],
                            ['rotation', live.rotation ?? '—'],
                            ['skew', live.skew ?? '—']
                        ]} />
                    </section>
                    <section>
                        <h4>Composed matrix</h4>
                        <MatrixPlate m={live.matrix} />
                    </section>
                </>
            }
            docs={
                <Band label="04 / Specimens" title="Multi-touch without a dependency">
                    <p>
                        One pointer drags a card. Two pinch and rotate it about the midpoint
                        between them. On a trackpad, hold alt and use the wheel to rotate.
                        This all arrives through Pointer Events, which unify mouse, touch and
                        pen behind one API — the library previously needed Hammer.js for it
                        and now has no runtime dependencies at all.
                    </p>
                    <p>
                        Two details matter more than they look. Pointer capture keeps a
                        gesture tracking after the pointer leaves the element, which is what
                        removes the need for window-level listeners. And a{' '}
                        <code>lostpointercapture</code> listener is essential: if an element
                        is removed mid-gesture it receives no <code>pointerup</code> and no{' '}
                        <code>pointercancel</code>, so without it the pointer stays down
                        forever and every later gesture is measured against a phantom finger.
                    </p>
                    <p>
                        Values are reported relative to the most recent gesture start, and a
                        start fires whenever the pointer set changes. Consumers re-latch at
                        that same instant, so adding or lifting a finger mid-pinch does not
                        make the card jump.
                    </p>
                </Band>
            }
        />
    );
}
