import { useEffect, useRef, useState } from 'react';
import Transformer from '../../src/transformer.js';
import { matrix as matrixUtils } from '../../src/index.js';
import { Band, DemoShell, MatrixPlate, Readout } from '../chrome.jsx';
import { el } from './scene.js';

import ownSource from './Caliper.jsx?raw';

const SUBJECTS = [
    ['translate', 'translate(40px, 24px)'],
    ['rotate + uniform', 'translate(30px,20px) rotate(30deg) scale(2)'],
    ['non-uniform', 'translate(30px,20px) rotate(30deg) scale(2, 0.5)'],
    ['sheared', 'rotate(-25deg) scale(1.5, 0.4) skewX(15deg)'],
    ['reflected', 'rotate(35deg) scale(-2, 1)']
];
const CYCLES = [100, 10000, 100000];

/**
 * 06 · Caliper — decomposition.
 *
 * An instrument rather than a toy. It takes a matrix apart into translate, rotate,
 * scale and shear, puts it back together, and repeats — then reports how far the
 * result has drifted. The decomposition is an exact idempotent, so the answer is zero,
 * and the point of the demo is that you can check rather than take that on trust.
 */
export function Caliper({ demo }) {
    const stageRef = useRef(null);
    const specimenRef = useRef(null);
    const [subject, setSubject] = useState(SUBJECTS[2]);
    const [cycles, setCycles] = useState(CYCLES[1]);
    const [result, setResult] = useState(null);
    const [running, setRunning] = useState(false);

    useEffect(() => {
        const stage = stageRef.current;
        const rig = el('div', 'caliper-rig');
        const specimen = el('div', 'caliper-specimen');
        specimen.style.transform = subject[1];
        specimen.innerHTML = '<span>specimen</span>';
        rig.appendChild(specimen);
        stage.appendChild(rig);
        specimenRef.current = specimen;
        setResult(null);
        return () => { rig.remove(); };
    }, [subject]);

    const measure = () => {
        const specimen = specimenRef.current;
        if (!specimen) return;
        setRunning(true);

        // Deferred a frame so the button paints its pressed state before the main
        // thread is occupied.
        requestAnimationFrame(() => {
            const transformer = new Transformer(specimen);
            const before = transformer.fromLocalToGlobal(new DOMPoint(1000, 1000));
            const source = transformer.elementMatrix;
            const started = performance.now();

            for (let i = 0; i < cycles; i++) {
                transformer.reapplyTransforms(false);
                transformer.refreshTransforms(transformer.elementMatrix);
            }

            const elapsed = performance.now() - started;
            const after = transformer.fromLocalToGlobal(new DOMPoint(1000, 1000));
            const final = transformer.elementMatrix;
            const d = matrixUtils.decompose(final);

            let worst = 0;
            const a = source.toFloat64Array();
            const b = final.toFloat64Array();
            for (let i = 0; i < a.length; i++) {
                worst = Math.max(worst, Math.abs(a[i] - b[i]));
            }

            transformer.destroy();
            setResult({
                drift: Math.hypot(after.x - before.x, after.y - before.y),
                worst,
                perCycle: (elapsed / cycles * 1000).toFixed(2),
                elapsed: elapsed.toFixed(0),
                decomposition: d,
                matrix: final
            });
            setRunning(false);
        });
    };

    const fmt = (n) => (n === 0 ? '0 (exact)' : n.toExponential(2));

    return (
        <DemoShell
            demo={demo}
            stageRef={stageRef}
            source={{ 'Caliper.jsx': ownSource }}
            rail={
                <>
                    <section>
                        <h4>Specimen</h4>
                        <div className="cm-controls">
                            {SUBJECTS.map((s) => (
                                <button key={s[0]} className="cm-btn"
                                    data-active={s[0] === subject[0]}
                                    onClick={() => setSubject(s)}>{s[0]}</button>
                            ))}
                        </div>
                    </section>
                    <section>
                        <h4>Cycles</h4>
                        <div className="cm-controls">
                            {CYCLES.map((c) => (
                                <button key={c} className="cm-btn" data-active={c === cycles}
                                    onClick={() => setCycles(c)}>
                                    {c.toLocaleString()}
                                </button>
                            ))}
                            <button className="cm-btn" onClick={measure} disabled={running}>
                                {running ? 'measuring…' : 'run'}
                            </button>
                        </div>
                    </section>
                    <section>
                        <h4>Drift</h4>
                        <Readout rows={[
                            ['point at r=1414', result ? `${fmt(result.drift)} px` : '—', true],
                            ['worst component', result ? fmt(result.worst) : '—'],
                            ['per cycle', result ? `${result.perCycle} µs` : '—'],
                            ['total', result ? `${result.elapsed} ms` : '—']
                        ]} />
                    </section>
                    <section>
                        <h4>Decomposition</h4>
                        <Readout rows={result ? [
                            ['translate x', result.decomposition.translateX.toFixed(3)],
                            ['translate y', result.decomposition.translateY.toFixed(3)],
                            ['rotate', `${result.decomposition.rotation.toFixed(4)}°`],
                            ['scale x', result.decomposition.scaleX.toFixed(6)],
                            ['scale y', result.decomposition.scaleY.toFixed(6)],
                            ['skew x', result.decomposition.skewX.toFixed(6)]
                        ] : [['—', '—']]} />
                    </section>
                    <section>
                        <h4>Composed matrix</h4>
                        <MatrixPlate m={result && result.matrix} />
                    </section>
                </>
            }
            docs={
                <Band label="06 / Caliper" title="Decomposition, and whether it drifts">
                    <p>
                        Every gesture that ends puts an element&rsquo;s matrix through a
                        decomposition and a recomposition. A user who drags a thousand times
                        runs that cycle a thousand times, so whether it is stable is not an
                        academic question. Run the instrument and read the answer: the error
                        after a hundred thousand cycles is bit-identical to the error after
                        one. The map reaches its fixed point immediately.
                    </p>
                    <p>
                        That holds because the decomposition is exact.{' '}
                        <code>M = T · R · S · K</code> with the shear taken as{' '}
                        <code>(ac + bd) / scaleX²</code> and scaleY from the determinant, so
                        it is signed and reflections survive. Try the sheared and reflected
                        specimens: both round-trip. An earlier version recomposed as{' '}
                        <code>T · S · R</code> and had no shear term at all, which silently
                        mangled anything that was not uniformly scaled.
                    </p>
                    <p>
                        The divisor is the part worth staring at. Using the determinant
                        instead of scaleX² passes for pure skew, pure reflection, and rotation
                        with uniform scale — because those three coincide in all of them. It
                        is wrong in general, and only a specimen combining rotation,
                        non-uniform scale and shear exposes it.
                    </p>
                </Band>
            }
        />
    );
}
