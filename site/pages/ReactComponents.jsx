import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { matrix as matrixUtils } from '../../src/index.js';
import { Transformable } from '../../src/react.js';
import { Band, DemoShell, MatrixPlate, Readout, ifChanged, useTicker } from '../chrome.jsx';

import ownSource from './ReactComponents.jsx?raw';
import './cluster-c.css';

/**
 * 09 · React Components.
 *
 * The one family of pages where the stage content IS React: the tray of specimen
 * cards is portalled into DemoShell's stage node, and every card is a
 * <Transformable> — React renders the element, the library binds a Transformer to
 * it, and the two never fight because the library writes only `transform` and the
 * style prop never mentions it.
 *
 * Everything on this page is about identity. React keys decide which DOM element
 * survives an update, and the transformer rides on the element — so a keyed
 * shuffle re-slots the cards (left/top, animated by CSS) while every card keeps
 * its transformer, its drag offset and its serial. Remounting with fresh keys is
 * the opposite experiment: all-new elements, all-new transformers.
 */

const HUES = [
    'var(--cm-cyan)', 'var(--cm-coral)', 'var(--cm-green)',
    'var(--cm-violet)', 'var(--cm-yellow)'
];

/** Drawn specimens, patent-drawing register: single-weight strokes, no fills. */
function CardArt({ variant }) {
    const s = { fill: 'none', stroke: 'var(--hue)', strokeWidth: 1.2 };
    switch (variant % 5) {
        case 0: // gear
            return (
                <svg viewBox="0 0 132 66">
                    <circle cx="66" cy="33" r="17" {...s} />
                    <circle cx="66" cy="33" r="6" {...s} />
                    {Array.from({ length: 8 }, (_, i) => (
                        <line key={i} x1="66" y1="10" x2="66" y2="16" {...s}
                            transform={`rotate(${i * 45} 66 33)`} />
                    ))}
                </svg>
            );
        case 1: // moth
            return (
                <svg viewBox="0 0 132 66">
                    <ellipse cx="46" cy="33" rx="17" ry="11" {...s} transform="rotate(-24 46 33)" />
                    <ellipse cx="86" cy="33" rx="17" ry="11" {...s} transform="rotate(24 86 33)" />
                    <line x1="66" y1="18" x2="66" y2="48" {...s} />
                    <path d="M 66 18 Q 58 8 52 6 M 66 18 Q 74 8 80 6" {...s} />
                </svg>
            );
        case 2: // kite
            return (
                <svg viewBox="0 0 132 66">
                    <path d="M 66 6 L 88 26 L 66 50 L 44 26 Z" {...s} />
                    <line x1="44" y1="26" x2="88" y2="26" {...s} />
                    <line x1="66" y1="6" x2="66" y2="50" {...s} />
                    <path d="M 66 50 q -6 5 -2 9 q 5 4 -2 7" {...s} />
                </svg>
            );
        case 3: // coil
            return (
                <svg viewBox="0 0 132 66">
                    <path d="M 30 44 L 40 20 L 54 44 L 68 20 L 82 44 L 96 20 L 104 40" {...s} />
                    <line x1="20" y1="44" x2="30" y2="44" {...s} />
                    <line x1="104" y1="40" x2="114" y2="40" {...s} />
                </svg>
            );
        default: // shell
            return (
                <svg viewBox="0 0 132 66">
                    <path d="M 66 33 m 2 0 a 2 2 0 1 1 -4 0 a 5 5 0 1 1 10 0
                        a 9 9 0 1 1 -18 0 a 14 14 0 1 1 28 0 a 20 20 0 1 1 -40 0" {...s} />
                </svg>
            );
    }
}

/** Slot geometry by array INDEX — so a shuffle visibly re-slots the tray. */
function slotStyle(index) {
    const col = index % 3;
    const row = Math.floor(index / 3);
    return {
        left: `calc(50% + ${(col - 1) * 180 - 74}px)`,
        top: `calc(14% + ${row * 158}px)`
    };
}

export function ReactComponents({ page }) {
    const stageRef = useRef(null);
    const [stageEl, setStageEl] = useState(null);

    const idSeq = useRef(5);
    const [cards, setCards] = useState([
        { id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }, { id: 5 }
    ]);
    // Bumping the epoch changes every key: same data, all-new elements — the
    // control experiment against the keyed shuffle.
    const [epoch, setEpoch] = useState(0);

    const serialSeq = useRef(0);
    const serials = useRef(new Map());
    // Every transformer onTransformer ever handed out, live or destroyed — the
    // raw material of the leak counters in the rail.
    const seen = useRef([]);
    const specimenRef = useRef(null);
    const logSeq = useRef(0);
    const [log, setLog] = useState([]);
    const [mounts, setMounts] = useState(0);
    const [live, setLive] = useState({});

    // The stage node exists only after DemoShell commits; one state pass later
    // the portal renders the React tray INTO it.
    useEffect(() => { setStageEl(stageRef.current); }, []);

    // StrictMode mounts, cleans up and mounts again: this counts 2 in dev while
    // the transformer counters below stay equal to the card count.
    const mountCount = useRef(0);
    useEffect(() => {
        mountCount.current += 1;
        setMounts(mountCount.current);
    }, []);

    const onCardTransformer = (cardKey, id, transformer) => {
        let serial = serials.current.get(cardKey);
        if (serial === undefined) {
            serial = ++serialSeq.current;
            serials.current.set(cardKey, serial);
        }
        if (!seen.current.includes(transformer)) seen.current.push(transformer);
        const n = ++logSeq.current;
        setLog((prev) => [...prev.slice(-5), {
            n, text: `bind T#${serial} → SPEC ${String(id).padStart(2, '0')}`
        }]);
    };

    const addCard = () => setCards((prev) => [...prev, { id: ++idSeq.current }]);
    const removeCard = () => setCards((prev) => prev.slice(0, -1));
    const shuffle = () => setCards((prev) => {
        const next = [...prev];
        for (let i = next.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [next[i], next[j]] = [next[j], next[i]];
        }
        return next;
    });

    useTicker(() => {
        let alive = 0;
        for (const t of seen.current) if (!t._destroyed) alive++;
        const spec = specimenRef.current;
        const st = spec && spec.transformer;
        const d = st && !st._destroyed && st.elementMatrix
            ? matrixUtils.decompose(st.elementMatrix) : null;
        setLive(ifChanged({
            alive,
            created: seen.current.length,
            destroyed: seen.current.length - alive,
            refElement: spec && spec.element
                ? `<${spec.element.tagName.toLowerCase()} .${spec.element.classList[0]}>` : '—',
            refPose: d
                ? `${d.translateX.toFixed(0)}, ${d.translateY.toFixed(0)} · ×${d.scaleX.toFixed(2)} · ${d.rotation.toFixed(1)}°`
                : '—',
            matrix: st && !st._destroyed ? st.elementMatrix : null
        }));
    });

    const specimenId = cards.length ? Math.min(...cards.map((c) => c.id)) : null;

    const tray = (
        <div className="rx-layer">
            {cards.map((card, index) => {
                const cardKey = `${epoch}:${card.id}`;
                const serial = serials.current.get(cardKey);
                const specimen = card.id === specimenId;
                return (
                    <Transformable
                        key={cardKey}
                        className="rcp-card"
                        data-specimen={specimen}
                        ref={specimen ? specimenRef : undefined}
                        onTransformer={(t) => onCardTransformer(cardKey, card.id, t)}
                        style={{ ...slotStyle(index), '--hue': HUES[card.id % HUES.length] }}>
                        <header>
                            <b>SPEC {String(card.id).padStart(2, '0')}</b>
                            <span>{serial ? `T#${serial}` : '…'}</span>
                        </header>
                        <CardArt variant={card.id} />
                        <footer>{specimen ? 'ref specimen' : 'transformable'}</footer>
                    </Transformable>
                );
            })}
        </div>
    );

    return (
        <>
            <DemoShell
                page={page}
                stageRef={stageRef}
                source={{ 'ReactComponents.jsx': ownSource }}
                rail={
                    <>
                        <section>
                            <h4>Keyed tray</h4>
                            <p className="cm-note">
                                Every card is a draggable <code>&lt;Transformable&gt;</code>.
                                Shuffle re-slots by index — keys keep each element, so serial
                                and drag ride along. Remount issues new keys: all-new
                                elements, all-new serials.
                            </p>
                            <div className="cm-controls">
                                <button className="cm-btn" onClick={addCard}>add</button>
                                <button className="cm-btn" onClick={removeCard}>remove</button>
                                <button className="cm-btn" onClick={shuffle}>shuffle</button>
                                <button className="cm-btn" onClick={() => setEpoch((e) => e + 1)}>
                                    remount (new keys)
                                </button>
                            </div>
                        </section>
                        <section>
                            <h4>Lifecycle</h4>
                            <Readout rows={[
                                ['cards', cards.length],
                                ['transformers live', live.alive ?? '—', true],
                                ['bound total', live.created ?? '—'],
                                ['destroyed', live.destroyed ?? '—'],
                                ['effect mounts', mounts || '—']
                            ]} />
                        </section>
                        <section>
                            <h4>Bind telemetry</h4>
                            <ul className="rcp-log">
                                {log.length
                                    ? log.map((entry) => (
                                        <li key={entry.n}>
                                            <b>{String(entry.n).padStart(2, '0')}</b> {entry.text}
                                        </li>
                                    ))
                                    : <li>waiting for onTransformer…</li>}
                            </ul>
                        </section>
                        <section>
                            <h4>Ref → {'{ element, transformer }'}</h4>
                            <Readout rows={[
                                ['element', live.refElement ?? '—'],
                                ['pose', live.refPose ?? '—']
                            ]} />
                            <MatrixPlate m={live.matrix} />
                        </section>
                    </>
                }
                docs={
                    <Band label="09 / React Components" title="Identity is the key" accent={page.accent}>
                        <p>
                            A <code>&lt;Transformable&gt;</code> renders an ordinary element
                            and binds a Transformer to it after commit. The division of
                            labour is strict: React owns the markup, the attributes and the
                            position in the tree; the library owns <code>transform</code>.
                            Because the style prop never mentions <code>transform</code>,
                            React's diffing never claws back what a gesture wrote — the two
                            reconcile by writing disjoint properties, not by coordinating.
                        </p>
                        <p>
                            The transformer lives on the element, so React keys decide
                            transformer identity. Shuffling the tray reorders the array and
                            re-slots <code>left/top</code>, but each key keeps its DOM node —
                            watch the <code>T#</code> serials stay glued to their specimens,
                            drag offsets intact. The <i>remount</i> button changes every key
                            instead: same data, but React discards the elements, the
                            bindings unwind (destroyed count rises), and fresh serials are
                            issued. Refs expose <code>{'{ element, transformer }'}</code> —
                            the rail reads one card through exactly that handle — and{' '}
                            <code>onTransformer</code> fires once per binding, which is what
                            feeds the telemetry log.
                        </p>
                        <p>
                            This site runs under <code>StrictMode</code>, so in development
                            every effect mounts, unmounts and mounts again — the rail counts
                            those passes. <code>bind()</code> shares one in-flight binding
                            per element and the hook refcounts its consumers, so the first
                            pass's teardown does not destroy the transformer the second pass
                            now owns. Dev StrictMode goes further: it also unmounts and
                            re-runs the effects of keyed children that a reorder MOVED, so
                            in development a shuffle ticks the bound/destroyed counters for
                            exactly the moved cards. The binding absorbs that too —{' '}
                            <code>destroy()</code> leaves the element's committed transform
                            in place and the rebind adopts it, so serial, pose and drag all
                            hold. The invariant to watch is arithmetic: <i>transformers
                            live</i> equals the card count, whatever you do to the tray.
                        </p>
                    </Band>
                }
            />
            {stageEl && createPortal(tray, stageEl)}
        </>
    );
}
