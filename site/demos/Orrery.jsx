import { useEffect, useRef, useState } from 'react';
import { interactive, matrix as matrixUtils } from '../../src/index.js';
import { Band, DemoShell, MatrixPlate, Readout, ifChanged, useGestureCost, useTicker } from '../chrome.jsx';
import { boot, el } from './scene.js';
import { node as art } from './art.js';

import ownSource from './Orrery.jsx?raw';

const DEPTHS = [4, 12, 32];

// Named for the first few rings so the assembly reads as a mechanism rather than
// a stack of circles. Beyond these it is simply "ring n".
const BODIES = ['sol', 'mercury', 'venus', 'terra', 'luna', 'mars', 'phobos', 'ceres'];

/**
 * 05 · Orrery — hierarchy depth.
 *
 * Rings within rings, each one a transformer parented to the last. Drag any ring and
 * everything inside it follows, because that is simply how nested transforms compose.
 * The readout reports what the depth actually costs per frame.
 */
export function Orrery({ demo }) {
    const stageRef = useRef(null);
    const leafRef = useRef(null);
    const cost = useGestureCost();
    const [depth, setDepth] = useState(DEPTHS[1]);
    const [live, setLive] = useState({});
    const [bind, setBind] = useState('—');

    useEffect(() => {
        const stage = stageRef.current;
        const root = el('div', 'orrery-root');
        stage.appendChild(root);

        const rings = [];
        let parent = root;

        // The hub: everything orbits this.
        root.appendChild(art('svg', {
            class: 'orrery-hub', viewBox: '-20 -20 40 40', width: '40', height: '40'
        }, [
            art('circle', { class: 'sol', cx: 0, cy: 0, r: 9 }),
            art('circle', { class: 'corona', cx: 0, cy: 0, r: 15 })
        ]));

        for (let i = 0; i < depth; i++) {
            const ring = el('div', 'ring');
            const size = 92 - (i * 78 / depth);
            ring.style.width = ring.style.height = `${size}%`;
            ring.style.transform = `rotate(${(i * 360 / depth) % 360}deg)`;

            const arm = el('div', 'arm');
            const bead = el('div', 'bead');
            const tag = el('span', 'body-tag');
            tag.textContent = BODIES[i + 1] || `ring ${i + 1}`;
            arm.appendChild(bead);
            arm.appendChild(tag);
            ring.appendChild(arm);

            parent.appendChild(ring);
            rings.push(ring);
            parent = ring;
        }

        let disposed = false;
        boot(async () => {
            const started = performance.now();
            const rootTransformer = await interactive(root);
            if (disposed) return;
            rootTransformer._translateTransform.set(
                stage.clientWidth / 2 - 190, stage.clientHeight / 2 - 190
            );
            rootTransformer.reapplyTransforms();
            await Promise.all(rings.map((r) => interactive(r)));
            if (disposed) return;
            setBind(`${(performance.now() - started).toFixed(0)} ms`);
            leafRef.current = rings[rings.length - 1].transformer;
        }, () => disposed);

        return () => {
            disposed = true;
            rings.forEach((r) => r.transformer && r.transformer.destroy());
            if (root.transformer) root.transformer.destroy();
            root.remove();
        };
    }, [depth]);

    useTicker(() => {
        const leaf = leafRef.current;
        if (!leaf || !leaf.elementMatrix) return;
        const d = matrixUtils.decompose(leaf.elementMatrix);
        setLive(ifChanged({
            globalRotation: `${leaf.globalRotation.toFixed(2)}°`,
            globalScale: leaf.globalScale.x.toFixed(4),
            localRotation: `${d.rotation.toFixed(2)}°`,
            cost: cost.read(),
            matrix: leaf.elementMatrix
        }));
    }, [depth]);

    return (
        <DemoShell
            demo={demo}
            stageRef={stageRef}
            source={{ 'Orrery.jsx': ownSource }}
            rail={
                <>
                    <section>
                        <h4>Assembly</h4>
                        <div className="cm-controls">
                            {DEPTHS.map((d) => (
                                <button key={d} className="cm-btn" data-active={d === depth}
                                    onClick={() => setDepth(d)}>{d} deep</button>
                            ))}
                        </div>
                    </section>
                    <section>
                        <h4>Chain</h4>
                        <Readout rows={[
                            ['nesting depth', depth],
                            ['transformers', depth + 1],
                            ['bind time', bind],
                            ['gesture', live.cost ?? '—', true]
                        ]} />
                    </section>
                    <section>
                        <h4>Innermost ring</h4>
                        <Readout rows={[
                            ['local rotation', live.localRotation ?? '—'],
                            ['global rotation', live.globalRotation ?? '—'],
                            ['global scale', live.globalScale ?? '—']
                        ]} />
                    </section>
                    <section>
                        <h4>Composed matrix</h4>
                        <MatrixPlate m={live.matrix} />
                    </section>
                </>
            }
            docs={
                <Band label="05 / Orrery" title="What depth costs">
                    <p>
                        Each ring is parented to the one outside it. Drag any of them and
                        everything within follows — not because the library arranges it, but
                        because that is how nested CSS transforms compose. Moving a bound
                        parent is O(1) in its descendants for the same reason.
                    </p>
                    <p>
                        Depth is not free, but it is close. A gesture costs roughly 2.7&nbsp;µs
                        per frame at one level and about 17&nbsp;µs at sixty-four, because the
                        composed inverse used for coordinate conversion is cached and keyed on
                        version stamps carried by every transformer in the chain. The key
                        deliberately excludes the dragged element&rsquo;s own render layer,
                        which is what changes every single frame.
                    </p>
                    <p>
                        The distinction that matters: transformer nesting costs about
                        31&nbsp;µs per level to compose, while raw DOM depth costs about
                        13&nbsp;ns. They differ by a factor of 2,400, so walking to the
                        document root is not worth optimising and composing the chain is.
                    </p>
                </Band>
            }
        />
    );
}
