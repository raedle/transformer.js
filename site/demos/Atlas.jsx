import { useEffect, useRef, useState } from 'react';
import { interactive, matrix as matrixUtils } from '../../src/index.js';
import { Band, DemoShell, MatrixPlate, Readout, ifChanged, useGestureCost, useTicker } from '../chrome.jsx';
import { boot, el } from './scene.js';
import { contourMap, node } from './art.js';
import { naiveGlobalToLocalDelta } from './instruments.js';

import ownSource from './Atlas.jsx?raw';
import artSource from './art.js?raw';
import instrumentSource from './instruments.js?raw';

const PINS = [
    { id: 'A', label: 'CAPE MERIDIAN', note: 'basalt sill, 689 m', x: 232, y: 150 },
    { id: 'B', label: 'HOLLOW BAY', note: 'sounding 14 fm', x: 470, y: 232 },
    { id: 'C', label: 'THE NEEDLES', note: 'stack, 412 m', x: 640, y: 470 }
];

/**
 * 01 · Atlas — nested transformers, and why they are hard.
 *
 * A survey sheet you can pan and zoom, with field notes pinned onto it. The sheet is
 * a transformer; every note is a transformer inside it.
 *
 * The switch in the rail is the argument for this library. Flip it to "naive" and the
 * notes are dragged with the obvious implementation — read the element's own transform,
 * invert it, ignore its ancestors. Correct while the sheet sits square, and visibly
 * wrong the moment you rotate or zoom it: the note slides out from under the pointer at
 * a rate proportional to how far the sheet has been turned.
 */
export function Atlas({ demo }) {
    const stageRef = useRef(null);
    const worldRef = useRef(null);
    const pinsRef = useRef([]);
    const naiveRef = useRef(false);
    const cost = useGestureCost();

    const [naive, setNaive] = useState(false);
    const [live, setLive] = useState({});
    const [selected, setSelected] = useState(null);

    // Read through a ref so flipping the switch takes effect mid-gesture rather than
    // on the next remount.
    naiveRef.current = naive;

    useEffect(() => {
        const stage = stageRef.current;
        const world = el('div', 'atlas-world');

        const sheet = node('svg', {
            class: 'art-sheet', viewBox: '0 0 1000 620', width: '1000', height: '620'
        }, [contourMap()]);
        world.appendChild(sheet);

        const pins = PINS.map((meta) => {
            const pin = el('div', 'field-note');
            pin.style.transform = `translate(${meta.x}px, ${meta.y}px)`;
            pin.innerHTML =
                `<span class="tick"></span><b>${meta.label}</b><i>${meta.note}</i>`;
            world.appendChild(pin);
            return { node: pin, meta };
        });
        pinsRef.current = pins;
        stage.appendChild(world);

        let disposed = false;

        boot(async () => {
            const worldTransformer = await interactive(world);
            if (disposed) return;
            worldRef.current = worldTransformer;
            worldTransformer._translateTransform.set(
                stage.clientWidth / 2 - 500, stage.clientHeight / 2 - 310
            );
            worldTransformer.reapplyTransforms();

            await Promise.all(pins.map((pin) => interactive(pin.node, {
                // The comparison lives here: same gesture, different arithmetic.
                callback() { return true; },
                pan: true
            })));

            if (disposed) return;

            // Swap in the naive conversion for the pins only. The library still runs
            // the gesture; only the global->local step is replaced.
            pins.forEach((pin) => {
                const transformer = pin.node.transformer;
                const correct = transformer.fromGlobalToLocalDelta.bind(transformer);
                transformer.fromGlobalToLocalDelta = (delta) => (
                    naiveRef.current
                        ? naiveGlobalToLocalDelta(pin.node, delta)
                        : correct(delta)
                );
            });
        }, () => disposed);

        const onDown = (event) => {
            const pin = event.target.closest('.field-note');
            setSelected(pin ? pins.find((p) => p.node === pin) || null : null);
        };
        stage.addEventListener('pointerdown', onDown, true);

        return () => {
            disposed = true;
            stage.removeEventListener('pointerdown', onDown, true);
            pins.forEach((p) => p.node.transformer && p.node.transformer.destroy());
            if (worldRef.current) worldRef.current.destroy();
            world.remove();
        };
    }, []);

    useTicker(() => {
        const w = worldRef.current;
        if (!w || !w.elementMatrix) return;
        const d = matrixUtils.decompose(w.elementMatrix);
        const target = selected ? selected.node.transformer : w;
        setLive(ifChanged({
            zoom: `${d.scaleX.toFixed(3)}×`,
            rotation: `${d.rotation.toFixed(1)}°`,
            cost: cost.read(),
            matrix: target && target.elementMatrix
        }));
    }, [selected]);

    const skew = (() => {
        const w = worldRef.current;
        if (!w || !w.elementMatrix) return 0;
        return Math.abs(matrixUtils.decompose(w.elementMatrix).rotation);
    })();

    return (
        <DemoShell
            demo={demo}
            stageRef={stageRef}
            resolveTarget={(event) => {
                const pin = event.target.closest && event.target.closest('.field-note');
                if (pin && pin.transformer) return pin.transformer;
                return worldRef.current;
            }}
            source={{
                'Atlas.jsx': ownSource,
                'art.js': artSource,
                'instruments.js': instrumentSource
            }}
            rail={
                <>
                    <section className="cm-compare" data-naive={naive}>
                        <h4>Coordinate maths</h4>
                        <div className="cm-switch">
                            <button className="cm-btn" data-active={!naive}
                                onClick={() => setNaive(false)}>transformer.js</button>
                            <button className="cm-btn" data-active={naive}
                                onClick={() => setNaive(true)}>naive</button>
                        </div>
                        <p className="cm-note">
                            {naive
                                ? 'Inverting only the note’s own transform. Rotate the sheet, then drag a note — it slides away from the pointer.'
                                : 'Composing the whole ancestor chain. The note stays welded to the pointer at any rotation or zoom.'}
                        </p>
                        {naive && skew > 6 && (
                            <p className="cm-warn">
                                sheet rotated {skew.toFixed(0)}° — error is now visible
                            </p>
                        )}
                    </section>
                    <section>
                        <h4>Sheet</h4>
                        <Readout rows={[
                            ['zoom', live.zoom ?? '—'],
                            ['rotation', live.rotation ?? '—'],
                            ['notes', PINS.length],
                            ['depth', '2'],
                            ['gesture', live.cost ?? '—', true]
                        ]} />
                    </section>
                    <section>
                        <h4>{selected ? selected.meta.label : 'Survey sheet'}</h4>
                        <MatrixPlate m={live.matrix} />
                    </section>
                </>
            }
            docs={
                <Band label="01 / Atlas" title="Why nesting is the hard part">
                    <p>
                        Dragging one element is arithmetic anybody can write: take the pointer
                        delta, invert the element&rsquo;s transform, apply. It works, and it
                        keeps working right up until that element sits inside something else
                        that is itself rotated or scaled.
                    </p>
                    <p>
                        Flip the switch to <b>naive</b>, rotate the sheet forty degrees, and
                        drag a field note. The note travels at an angle to your pointer,
                        because the inverse of the note&rsquo;s own transform says nothing
                        about the sheet beneath it. Flip back and it welds to the pointer
                        again. That is the entire value of this library in one control.
                    </p>
                    <p>
                        Doing it properly means composing every transform between the element
                        and the screen, in the right order, and inverting the result — plus
                        the layout offsets in between, which no CSS transform mentions. The
                        crosshair reads live coordinates in the local space of whatever is
                        under it; grab something and its own axes are drawn on it.
                    </p>
                </Band>
            }
        />
    );
}
