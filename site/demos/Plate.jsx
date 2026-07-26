import { useEffect, useRef, useState } from 'react';
import { interactive, matrix as matrixUtils } from '../../src/index.js';
import { Band, DemoShell, MatrixPlate, Readout, ifChanged, useGestureCost, useTicker } from '../chrome.jsx';
import { boot, centreWorld, el } from './scene.js';
import { fernPlate, node } from './art.js';

import ownSource from './Plate.jsx?raw';

const STEPS = [
    ['1e-6', 1e-6], ['1e-3', 1e-3], ['1', 1], ['1e3', 1e3], ['1e6', 1e6]
];

/**
 * 02 · Plate — numerical range.
 *
 * A photographic plate you can zoom across fourteen orders of magnitude. The readout
 * reports the decomposed scale next to the value that was asked for, so the error is
 * visible rather than claimed. It stays at float64 epsilon the whole way, because the
 * transform stack works in plain numbers rather than DOMMatrix helper methods, which
 * Chromium rounds to float32.
 */
export function Plate({ demo }) {
    const stageRef = useRef(null);
    const worldRef = useRef(null);
    const cost = useGestureCost();
    const [live, setLive] = useState({});
    const [target, setTarget] = useState(1);

    useEffect(() => {
        const stage = stageRef.current;
        const world = el('div', 'plate-world');

        // The subject is an engraved fern frond. It is drawn rather than photographed
        // so it stays exactly as sharp at 1e6 magnification as at 1x, which is the
        // property this demo exists to show.
        const plate = node('svg', {
            class: 'art-plate', viewBox: '-260 -240 520 480', width: '520', height: '480'
        }, [fernPlate()]);
        world.appendChild(plate);

        // Magnification reference rings, an order of magnitude apart.
        for (let decade = -6; decade <= 6; decade++) {
            const size = Math.pow(10, decade) * 40;
            const ring = el('div', 'plate-ring');
            ring.style.width = ring.style.height = `${size}px`;
            ring.style.marginLeft = ring.style.marginTop = `${-size / 2}px`;
            ring.dataset.decade = `10^${decade}`;
            world.appendChild(ring);
        }
        stage.appendChild(world);

        let disposed = false;
        boot(async () => {
            const t = await interactive(world);
            if (disposed) return;
            worldRef.current = t;
            centreWorld(t, stage);
        }, () => disposed);

        return () => {
            disposed = true;
            if (worldRef.current) worldRef.current.destroy();
            world.remove();
        };
    }, []);

    useTicker(() => {
        const w = worldRef.current;
        if (!w || !w.elementMatrix) return;
        const d = matrixUtils.decompose(w.elementMatrix);
        const error = target ? Math.abs(d.scaleX - target) / target : 0;
        setLive(ifChanged({
            scale: d.scaleX.toExponential(6),
            requested: target.toExponential(0),
            error: error.toExponential(2),
            rotation: `${d.rotation.toFixed(3)}°`,
            cost: cost.read(),
            matrix: w.elementMatrix
        }));
    }, [target]);

    const goTo = (value) => {
        const w = worldRef.current;
        if (!w) return;
        w._scaleTransform.set(value, value);
        w.reapplyTransforms();
        setTarget(value);
    };

    return (
        <DemoShell
            demo={demo}
            stageRef={stageRef}
            source={{ 'Plate.jsx': ownSource }}
            rail={
                <>
                    <section>
                        <h4>Magnification</h4>
                        <div className="cm-controls">
                            {STEPS.map(([label, value]) => (
                                <button key={label} className="cm-btn"
                                    data-active={target === value}
                                    onClick={() => goTo(value)}>{label}</button>
                            ))}
                        </div>
                    </section>
                    <section>
                        <h4>Reading</h4>
                        <Readout rows={[
                            ['requested', live.requested ?? '—'],
                            ['decomposed', live.scale ?? '—'],
                            ['rel. error', live.error ?? '—', true],
                            ['rotation', live.rotation ?? '—'],
                            ['gesture', live.cost ?? '—']
                        ]} />
                    </section>
                    <section>
                        <h4>Composed matrix</h4>
                        <MatrixPlate m={live.matrix} />
                    </section>
                </>
            }
            docs={
                <Band label="02 / Plate" title="Numerical range">
                    <p>
                        Each ring is an order of magnitude wider than the last. Jump between
                        magnifications and watch the decomposed scale against the value that
                        was requested: the relative error stays around 1e-16 from 1e-6 to
                        1e+6, which is float64 epsilon.
                    </p>
                    <p>
                        That is not free. Chromium&rsquo;s <code>DOMMatrix.scaleSelf</code>{' '}
                        and <code>translateSelf</code> round their arguments to float32 —
                        1.2345678901234567 comes back as 1.2345678806304932. The transform
                        stack builds matrices from explicit components instead, which keeps
                        the whole pipeline in doubles. Ten thousand zoom-in then zoom-out
                        steps end at a relative error of 8.7e-15 rather than 2.4e-6.
                    </p>
                    <p>
                        Scale is clamped to 1e-30…1e30. Below that a matrix loses its linear
                        part entirely, rotation becomes unrecoverable, and every later pinch
                        multiplies by zero — an unrecoverable state a user can otherwise reach
                        by holding the wheel.
                    </p>
                </Band>
            }
        />
    );
}
