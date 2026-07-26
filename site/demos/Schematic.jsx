import { useEffect, useRef, useState } from 'react';
import { interactive, matrix as matrixUtils } from '../../src/index.js';
import { Band, DemoShell, MatrixPlate, Readout, ifChanged, useGestureCost, useTicker } from '../chrome.jsx';

import { boot } from './scene.js';
import { gear, mainspring, node as art } from './art.js';

import ownSource from './Schematic.jsx?raw';

const SVG_NS = 'http://www.w3.org/2000/svg';
// An exploded watch movement, in user units inside a 100x100 viewBox.
const PARTS = [
    { id: 'BAR', x: 27, y: 30, label: 'mainspring barrel', kind: 'barrel', r: 15 },
    { id: 'CEN', x: 55, y: 26, label: 'centre wheel', kind: 'gear', r: 11, teeth: 24 },
    { id: 'THR', x: 72, y: 44, label: 'third wheel', kind: 'gear', r: 8, teeth: 18 },
    { id: 'ESC', x: 58, y: 62, label: 'escape wheel', kind: 'gear', r: 6.5, teeth: 15 },
    { id: 'BAL', x: 32, y: 68, label: 'balance', kind: 'balance', r: 12 }
];
const EDGES = [['BAR', 'CEN'], ['CEN', 'THR'], ['THR', 'ESC'], ['ESC', 'BAL']];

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
        PARTS.forEach((n) => { byId[n.id] = n; });

        // Leader lines between meshing parts, as an exploded plate would carry.
        EDGES.forEach(([from, to]) => {
            const line = document.createElementNS(SVG_NS, 'line');
            line.setAttribute('x1', byId[from].x); line.setAttribute('y1', byId[from].y);
            line.setAttribute('x2', byId[to].x); line.setAttribute('y2', byId[to].y);
            wires.appendChild(line);
        });

        const groups = PARTS.map((n) => {
            const g = document.createElementNS(SVG_NS, 'g');
            g.setAttribute('class', 'part');
            g.setAttribute('transform', `translate(${n.x},${n.y})`);

            if (n.kind === 'barrel') {
                g.appendChild(mainspring(0, 0, n.r));
            } else if (n.kind === 'balance') {
                g.appendChild(art('circle', { class: 'rim', cx: 0, cy: 0, r: n.r }));
                g.appendChild(art('circle', { class: 'rim', cx: 0, cy: 0, r: n.r * 0.62 }));
                for (let i = 0; i < 4; i++) {
                    const a = (i / 4) * Math.PI * 2 + 0.4;
                    g.appendChild(art('line', {
                        class: 'spoke',
                        x1: Math.cos(a) * n.r * 0.1, y1: Math.sin(a) * n.r * 0.1,
                        x2: Math.cos(a) * n.r, y2: Math.sin(a) * n.r
                    }));
                }
                g.appendChild(art('circle', { class: 'jewel', cx: 0, cy: 0, r: 1.6 }));
            } else {
                g.appendChild(gear(0, 0, n.r, n.teeth));
            }

            const tag = document.createElementNS(SVG_NS, 'text');
            tag.setAttribute('text-anchor', 'middle');
            tag.setAttribute('y', n.r + 6);
            tag.textContent = n.label;
            g.appendChild(tag);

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
            const g = event.target.closest('g.part');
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
        setLive(ifChanged({
            unitsPerPixel: (1 / (d.scaleX || 1)).toFixed(4),
            scale: d.scaleX.toFixed(4),
            rotation: `${d.rotation.toFixed(2)}°`,
            cost: cost.read(),
            matrix: target.elementMatrix
        }));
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
                            ['parts', PARTS.length],
                            ['meshes', EDGES.length],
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
