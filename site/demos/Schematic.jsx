import { useEffect, useRef, useState } from 'react';
import { interactive, matrix as matrixUtils } from '../../src/index.js';
import { Band, DemoShell, MatrixPlate, Readout, useGestureCost, useTicker } from '../chrome.jsx';

import { boot } from './scene.js';

import ownSource from './Schematic.jsx?raw';

const SVG_NS = 'http://www.w3.org/2000/svg';
const NODES = [
    { id: 'A', x: 18, y: 20, label: 'intake' },
    { id: 'B', x: 58, y: 16, label: 'pump' },
    { id: 'C', x: 40, y: 50, label: 'manifold' },
    { id: 'D', x: 74, y: 58, label: 'valve' },
    { id: 'E', x: 22, y: 74, label: 'return' }
];
const EDGES = [['A', 'C'], ['B', 'C'], ['C', 'D'], ['C', 'E'], ['D', 'B']];

/**
 * 03 · Schematic — SVG and viewBox.
 *
 * The drawing lives in a 100x100 user-unit viewBox rendered several hundred pixels
 * wide, so there is a scale factor sitting between every node and the screen that no
 * CSS transform mentions. Reading only an element's own transform misses it entirely
 * and every conversion comes out wrong by that factor.
 */
export function Schematic({ demo }) {
    const stageRef = useRef(null);
    const rootRef = useRef(null);
    const cost = useGestureCost();
    const [live, setLive] = useState({});
    const [selected, setSelected] = useState(null);

    useEffect(() => {
        const stage = stageRef.current;
        const svg = document.createElementNS(SVG_NS, 'svg');
        svg.setAttribute('viewBox', '0 0 100 100');
        svg.setAttribute('class', 'schematic');

        const root = document.createElementNS(SVG_NS, 'g');
        svg.appendChild(root);

        const wires = document.createElementNS(SVG_NS, 'g');
        wires.setAttribute('class', 'wires');
        root.appendChild(wires);

        const byId = {};
        NODES.forEach((n) => { byId[n.id] = n; });

        EDGES.forEach(([from, to]) => {
            const line = document.createElementNS(SVG_NS, 'line');
            line.setAttribute('x1', byId[from].x); line.setAttribute('y1', byId[from].y);
            line.setAttribute('x2', byId[to].x); line.setAttribute('y2', byId[to].y);
            wires.appendChild(line);
        });

        const groups = NODES.map((n) => {
            const g = document.createElementNS(SVG_NS, 'g');
            g.setAttribute('class', 'node');
            g.setAttribute('transform', `translate(${n.x},${n.y})`);

            const box = document.createElementNS(SVG_NS, 'rect');
            box.setAttribute('x', -9); box.setAttribute('y', -5.5);
            box.setAttribute('width', 18); box.setAttribute('height', 11);
            box.setAttribute('rx', 1);

            const text = document.createElementNS(SVG_NS, 'text');
            text.setAttribute('text-anchor', 'middle');
            text.setAttribute('dy', '1.2');
            text.textContent = n.label;

            g.appendChild(box); g.appendChild(text);
            root.appendChild(g);
            return { node: g, meta: n };
        });

        stage.appendChild(svg);

        let disposed = false;
        boot(async () => {
            const rootTransformer = await interactive(root);
            if (disposed) return;
            rootRef.current = rootTransformer;
            await Promise.all(groups.map((g) => interactive(g.node)));
        }, () => disposed);

        const onDown = (event) => {
            const g = event.target.closest('g.node');
            setSelected(g ? groups.find((x) => x.node === g) || null : null);
        };
        stage.addEventListener('pointerdown', onDown, true);

        return () => {
            disposed = true;
            stage.removeEventListener('pointerdown', onDown, true);
            groups.forEach((g) => g.node.transformer && g.node.transformer.destroy());
            if (rootRef.current) rootRef.current.destroy();
            svg.remove();
        };
    }, []);

    useTicker(() => {
        const target = selected ? selected.node.transformer : rootRef.current;
        if (!target || !target.elementMatrix) return;
        const d = matrixUtils.decompose(target.elementMatrix);
        setLive({
            unitsPerPixel: (1 / (d.scaleX || 1)).toFixed(4),
            scale: d.scaleX.toFixed(4),
            rotation: `${d.rotation.toFixed(2)}°`,
            cost: cost.read(),
            matrix: target.elementMatrix
        });
    }, [selected]);

    return (
        <DemoShell
            demo={demo}
            stageRef={stageRef}
            source={{ 'Schematic.jsx': ownSource }}
            rail={
                <>
                    <section>
                        <h4>Drawing</h4>
                        <Readout rows={[
                            ['viewBox', '0 0 100 100'],
                            ['nodes', NODES.length],
                            ['edges', EDGES.length],
                            ['selection', selected ? selected.meta.label : 'root']
                        ]} />
                    </section>
                    <section>
                        <h4>Instrument</h4>
                        <Readout rows={[
                            ['local scale', live.scale ?? '—'],
                            ['user units/px', live.unitsPerPixel ?? '—'],
                            ['rotation', live.rotation ?? '—'],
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
                <Band label="03 / Schematic" title="SVG and the viewBox">
                    <p>
                        This drawing is authored in a 100&times;100 user-unit coordinate
                        system and rendered several hundred pixels wide. The viewBox therefore
                        introduces a scale factor between every node and the screen that no
                        CSS transform mentions — and which a naive reading of an
                        element&rsquo;s own transform misses completely.
                    </p>
                    <p>
                        The library resolves it through <code>getScreenCTM()</code>, which
                        folds in the viewBox, any nested viewports, and ancestor SVG
                        transforms. Layout is treated as a full affine rather than an offset,
                        precisely because SVG contributes scale here where HTML contributes
                        only displacement.
                    </p>
                    <p>
                        One consequence worth knowing: an HTML layout offset is a pure
                        translation and cancels out of a delta, but a viewBox scale does not.
                        Drag a node and the pointer movement is divided by the viewBox factor
                        before it becomes a change in user units.
                    </p>
                </Band>
            }
        />
    );
}
