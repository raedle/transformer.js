import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { matrix as matrixUtils } from '../../src/index.js';
import { useInteract } from '../../src/react.js';
import { Band, DemoShell, MatrixPlate, Readout, ifChanged, useTicker } from '../chrome.jsx';

import ownSource from './ReactHooks.jsx?raw';
import './cluster-c.css';

/**
 * 10 · React Hooks.
 *
 * One level below <Transformable>: useInteract(ref, options) binds interaction to
 * markup you own completely. The subject is an instrument dial whose DOM is plain
 * JSX — the hook adds the gesture handling, and the component reads the live
 * transformer back to render FROM library state: the needle counter-rotates by
 * the decomposed rotation so it stays on screen-north while you spin the housing.
 *
 * The other two experiments are about the option contract and the teardown
 * contract. Options are snapshotted when the binding is created, so live
 * enablement is passed as a FUNCTION reading a ref — it flips without rebinding.
 * And unmounting must leave no trace: destroy() removes every element expando,
 * which the rail checks against the exact node that was unmounted.
 */

const TICKS = Array.from({ length: 24 }, (_, i) => i * 15);

function DialCard({ enabled, enabledRef, onBind, onElement }) {
    const ref = useRef(null);
    const { transformer, ready } = useInteract(ref, {
        // A function, not a boolean: interact() snapshots options at bind time,
        // so a predicate reading a ref is what makes the toggle live.
        enabled: () => enabledRef.current
    });
    const [pose, setPose] = useState(null);

    useEffect(() => {
        onElement(ref.current);
        // The element handle is for the page's post-unmount expando check.

    }, []);
    useEffect(() => {
        if (transformer) onBind(transformer);

    }, [transformer]);

    useTicker(() => {
        if (!transformer || !transformer.elementMatrix) return;
        const d = matrixUtils.decompose(transformer.elementMatrix);
        setPose(ifChanged({
            deg: d.rotation,
            scale: d.scaleX,
            x: d.translateX,
            y: d.translateY
        }));
    }, [transformer]);

    const deg = pose ? pose.deg : 0;
    const s = { fill: 'none', stroke: 'var(--cm-rule-strong)', strokeWidth: 1 };

    return (
        <div ref={ref} className="rhk-dial" data-enabled={enabled}
            style={{ left: 'calc(50% - 108px)', top: '22%' }}>
            <header>
                <b>HEADING DIAL</b>
                <span>{ready ? 'useInteract' : 'binding…'}</span>
            </header>
            <svg viewBox="0 0 180 150">
                <circle cx="90" cy="78" r="58" {...s} />
                <circle cx="90" cy="78" r="3" {...s} />
                {TICKS.map((angle) => (
                    <line key={angle} x1="90" y1="20" x2="90"
                        y2={angle % 90 === 0 ? 30 : 25} {...s}
                        transform={`rotate(${angle} 90 78)`} />
                ))}
                {/* Counter-rotated by the element's decomposed rotation: the housing
                    turns with the gesture, the needle holds screen-north. */}
                <g transform={`rotate(${-deg} 90 78)`}>
                    <line x1="90" y1="78" x2="90" y2="26"
                        stroke="var(--cm-cyan)" strokeWidth="1.5" fill="none" />
                    <line x1="90" y1="78" x2="90" y2="100" {...s} />
                    <text x="90" y="14" textAnchor="middle" fill="var(--cm-cyan)"
                        fontFamily="var(--cm-mono)" fontSize="10">N</text>
                </g>
            </svg>
            <div className="rhk-digits">
                <span><i>θ</i>{deg.toFixed(1)}°</span>
                <span><i>s</i>{pose ? pose.scale.toFixed(3) : '1.000'}</span>
                <span><i>x</i>{pose ? pose.x.toFixed(1) : '0.0'}</span>
                <span><i>y</i>{pose ? pose.y.toFixed(1) : '0.0'}</span>
            </div>
        </div>
    );
}

export function ReactHooks({ page }) {
    const stageRef = useRef(null);
    const [stageEl, setStageEl] = useState(null);

    const [mounted, setMounted] = useState(true);
    const [enabled, setEnabled] = useState(true);
    const enabledRef = useRef(true);

    const transformerRef = useRef(null);
    const lastElementRef = useRef(null);
    const [binds, setBinds] = useState(0);
    const [live, setLive] = useState({});

    useEffect(() => { setStageEl(stageRef.current); }, []);

    const toggleEnabled = () => {
        enabledRef.current = !enabledRef.current;
        setEnabled(enabledRef.current);
    };

    useTicker(() => {
        const element = lastElementRef.current;
        const t = transformerRef.current;
        const alive = t && !t._destroyed;
        const d = alive && t.elementMatrix ? matrixUtils.decompose(t.elementMatrix) : null;
        // The three expandos bind()/interact() put on the element; destroy()
        // deletes all of them, which is exactly what this row verifies.
        const expandos = element
            ? ['transformer', 'transformerBinding', 'renderTransform']
                .filter((key) => key in element)
            : null;
        setLive(ifChanged({
            rotation: d ? `${d.rotation.toFixed(2)}°` : '—',
            scale: d ? d.scaleX.toFixed(3) : '—',
            translate: d ? `${d.translateX.toFixed(1)}, ${d.translateY.toFixed(1)}` : '—',
            connected: element ? String(element.isConnected) : '—',
            expandos: expandos === null ? '—'
                : (expandos.length ? expandos.join(', ') : 'cleared'),
            state: t ? (alive ? 'live' : 'destroyed') : '—',
            matrix: alive ? t.elementMatrix : null
        }));
    });

    const layer = (
        <div className="rx-layer">
            {mounted && (
                <DialCard
                    enabled={enabled}
                    enabledRef={enabledRef}
                    onBind={(t) => {
                        if (transformerRef.current !== t) {
                            transformerRef.current = t;
                            setBinds((n) => n + 1);
                        }
                    }}
                    onElement={(element) => { lastElementRef.current = element; }} />
            )}
        </div>
    );

    return (
        <>
            <DemoShell
                page={page}
                stageRef={stageRef}
                source={{ 'ReactHooks.jsx': ownSource }}
                rail={
                    <>
                        <section>
                            <h4>useInteract(ref, options)</h4>
                            <p className="cm-note">
                                The dial's DOM is the component's own JSX; the hook binds
                                pan, pinch and rotate to the ref and returns the live
                                transformer. Drag it, wheel-zoom it, alt-wheel it.
                            </p>
                            <div className="cm-controls">
                                <button className="cm-btn" data-active={enabled}
                                    onClick={toggleEnabled}>
                                    {enabled ? 'enabled' : 'disabled'}
                                </button>
                                <button className="cm-btn" onClick={() => setMounted((m) => !m)}>
                                    {mounted ? 'unmount' : 'remount'}
                                </button>
                            </div>
                        </section>
                        <section>
                            <h4>Decomposed pose</h4>
                            <Readout rows={[
                                ['rotation', live.rotation ?? '—'],
                                ['scale', live.scale ?? '—'],
                                ['translate', live.translate ?? '—'],
                                ['bindings so far', binds || '—', true]
                            ]} />
                        </section>
                        <section>
                            <h4>Cleanup check</h4>
                            <p className="cm-note">
                                Rows read from the LAST dial element, even after unmount:
                                destroy() must delete every expando the binding added.
                            </p>
                            <Readout rows={[
                                ['element connected', live.connected ?? '—'],
                                ['element expandos', live.expandos ?? '—', live.expandos === 'cleared'],
                                ['transformer', live.state ?? '—']
                            ]} />
                        </section>
                        <section>
                            <h4>Composed matrix</h4>
                            <MatrixPlate m={live.matrix} />
                        </section>
                    </>
                }
                docs={
                    <Band label="10 / React Hooks" title="Your markup, its gestures" accent={page.accent}>
                        <p>
                            <code>useInteract(ref, options)</code> is the layer under{' '}
                            <code>&lt;Transformable&gt;</code>: point it at any element you
                            render and it resolves to <code>{'{ transformer, ready }'}</code>.
                            The dial demonstrates the direction of data flow that makes this
                            safe — React renders the housing, the library writes the
                            element's <code>transform</code>, and the component reads the
                            decomposed pose back each frame to draw the needle
                            counter-rotated. The needle holding screen-north while the
                            housing spins is <code>matrix.decompose</code> running against
                            the live element matrix, not a second source of truth.
                        </p>
                        <p>
                            Options are snapshotted when the binding is created — the hook
                            deliberately does not rebind on every options-object identity
                            change, or every render would tear the gesture down. Anything
                            that must vary afterwards is therefore passed as a function:{' '}
                            <code>enabled: () =&gt; enabledRef.current</code> is evaluated
                            per event, so the toggle in the rail flips interaction live
                            while the transformer, its pose and its element all stay put.
                        </p>
                        <p>
                            Unmounting runs the other half of the contract. The hook's
                            cleanup destroys the transformer (refcounted, so StrictMode's
                            double effect pass in development does not destroy the instance
                            the second pass owns), and <code>destroy()</code> deletes every
                            expando it planted — <code>transformer</code>,{' '}
                            <code>transformerBinding</code>, <code>renderTransform</code> —
                            and restores the styles it imposed. The rail keeps a handle on
                            the unmounted node and shows the check going to{' '}
                            <i>cleared</i>; remounting binds a fresh transformer to a fresh
                            element, which is why the binding counter advances.
                        </p>
                    </Band>
                }
            />
            {stageEl && createPortal(layer, stageEl)}
        </>
    );
}
