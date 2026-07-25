import { useEffect, useRef, useState } from 'react';
import { interactive, matrix as matrixUtils } from '../../src/index.js';
import { Band, DemoShell, MatrixPlate, Readout, useGestureCost, useTicker } from '../chrome.jsx';
import { boot, centreWorld, cull, el, spiral } from './scene.js';

import ownSource from './Atlas.jsx?raw';
import sceneSource from './scene.js?raw';

const COUNTS = [120, 1200, 6000];

/**
 * 01 · Atlas — nested transformers.
 *
 * A survey sheet that pans and zooms, with plates on it that move independently. The
 * sheet is a transformer; every plate is a transformer inside it. Grab the paper and
 * the whole survey moves; grab a plate and only that plate does. No hit-testing code
 * is involved — the library resolves to the innermost transformable under the pointer.
 */
export function Atlas({ demo }) {
    const stageRef = useRef(null);
    const worldRef = useRef(null);
    const itemsRef = useRef([]);
    const cost = useGestureCost();

    const [count, setCount] = useState(COUNTS[1]);
    const [stats, setStats] = useState({});
    const [selected, setSelected] = useState(null);

    useEffect(() => {
        const stage = stageRef.current;
        const world = el('div', 'atlas-world');
        stage.appendChild(world);

        let disposed = false;
        const items = [];
        itemsRef.current = items;

        const setup = async () => {
            const worldTransformer = await interactive(world, {
                callback() {
                    // The documented veto hook, used here as a change notification:
                    // re-cull whenever the sheet moves. Returning true lets the write
                    // proceed as normal.
                    setStats((s) => ({ ...s, rendered: cull(items, worldTransformer, stage) }));
                    return true;
                }
            });
            if (disposed) return;
            worldRef.current = worldTransformer;
            centreWorld(worldTransformer, stage);

            for (let i = 0; i < count; i++) {
                const { x, y } = spiral(i, 96);
                const node = el('div', i % 9 === 8 ? 'plate keyed' : 'plate');
                node.style.transform =
                    `translate(${x}px, ${y}px) rotate(${((i * 29) % 25) - 12}deg)`;
                node.innerHTML =
                    `<b>${String(i).padStart(4, '0')}</b><span>sheet ${(i % 7) + 1}</span>`;
                world.appendChild(node);
                items.push({ node, x, y, index: i, shown: true });
            }

            const started = performance.now();
            await Promise.all(items.map((item) => interactive(item.node)));
            if (disposed) return;

            setStats({
                bound: count + 1,
                bind: `${(performance.now() - started).toFixed(0)} ms`,
                rendered: cull(items, worldTransformer, stage)
            });
        };

        boot(setup, () => disposed);

        const onDown = (event) => {
            const plate = event.target.closest('.plate');
            setSelected(plate ? items.find((i) => i.node === plate) || null : null);
        };
        stage.addEventListener('pointerdown', onDown, true);

        return () => {
            disposed = true;
            stage.removeEventListener('pointerdown', onDown, true);
            items.forEach((i) => i.node.transformer && i.node.transformer.destroy());
            if (worldRef.current) worldRef.current.destroy();
            world.remove();
        };
    }, [count]);

    const [live, setLive] = useState({});
    useTicker(() => {
        const w = worldRef.current;
        if (!w || !w.elementMatrix) return;
        const d = matrixUtils.decompose(w.elementMatrix);
        const target = selected ? selected.node.transformer : w;
        setLive({
            zoom: `${d.scaleX.toFixed(3)}×`,
            rotation: `${d.rotation.toFixed(2)}°`,
            cost: cost.read(),
            matrix: target && target.elementMatrix
        });
    }, [selected]);

    return (
        <DemoShell
            demo={demo}
            stageRef={stageRef}
            source={{ 'Atlas.jsx': ownSource, 'scene.js': sceneSource }}
            rail={
                <>
                    <section>
                        <h4>Survey</h4>
                        <Readout rows={[
                            ['transformers', stats.bound ?? '—'],
                            ['rendered', stats.rendered ?? '—'],
                            ['culled', stats.bound ? stats.bound - 1 - (stats.rendered ?? 0) : '—'],
                            ['bind time', stats.bind ?? '—'],
                            ['depth', '2']
                        ]} />
                    </section>
                    <section>
                        <h4>Instrument</h4>
                        <Readout rows={[
                            ['zoom', live.zoom ?? '—'],
                            ['rotation', live.rotation ?? '—'],
                            ['gesture', live.cost ?? '—', true]
                        ]} />
                    </section>
                    <section>
                        <h4>{selected ? `Plate ${String(selected.index).padStart(4, '0')}` : 'Sheet'}</h4>
                        <MatrixPlate m={live.matrix} />
                    </section>
                    <section>
                        <h4>Density</h4>
                        <div className="cm-controls">
                            {COUNTS.map((n) => (
                                <button key={n} className="cm-btn" data-active={n === count}
                                    onClick={() => setCount(n)}>
                                    {n.toLocaleString()}
                                </button>
                            ))}
                        </div>
                    </section>
                </>
            }
            docs={
                <Band label="01 / Atlas" title="Nested transformers">
                    <p>
                        The sheet is a transformer and every plate is a transformer inside it.
                        Zoom the sheet to eight times, rotate it forty degrees, then drag a
                        plate: it stays exactly under the pointer. That requires the
                        global-to-local conversion to compose the whole ancestor chain, which
                        is the case this library exists for and the case that used to be wrong.
                    </p>
                    <p>
                        Pointer arbitration needs no code here. <code>isValidTarget</code>{' '}
                        resolves to the nearest transformer, so grabbing a plate moves the
                        plate and grabbing the paper moves the survey.
                    </p>
                    <p>
                        Raising the density does not change what a gesture costs — the work
                        scales with hierarchy depth, not element count. What it changes is how
                        much the browser has to composite, which is why off-screen plates are
                        culled from world-space coordinates rather than by reading layout.
                    </p>
                </Band>
            }
        />
    );
}
