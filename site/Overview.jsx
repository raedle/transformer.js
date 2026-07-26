import { useEffect, useRef, useState } from 'react';
import { interact, matrix as matrixUtils } from '../src/index.js';
import Transformer from '../src/transformer.js';
import { Band, Footer, Readout, ifChanged, useGestureCost, useTicker } from './chrome.jsx';
import { GROUPS, PAGES, byGroup } from './registry.js';
import { boot, el } from './demos/scene.js';
import { contourMap, node } from './demos/art.js';
import { mountInstruments } from './demos/instruments.js';

const API = [
    ['interact(element, options)', 'Promise<Transformer>',
        'A Transformer plus input handling: pan, pinch, rotate, wheel — mouse, touch and pen.'],
    ['bind(element, callback, debug)', 'Promise<Transformer>',
        'Transform state only, no input handling.'],
    ['new TransformScene()', 'TransformScene',
        'A managed hierarchy: declared parents, no DOM walks, explicit layout refresh.'],
    ['scene.interact / scene.add', 'Promise<Transformer>',
        'The scene-managed equivalents; pass `parent` to nest.'],
    ['transformer.fromGlobalToLocal(p)', 'DOMPoint',
        'Client coordinates into this element’s local space, through the whole chain.'],
    ['transformer.fromLocalToGlobal(p)', 'DOMPoint',
        'The exact inverse.'],
    ['transformer.fromGlobalToLocalDelta(p)', 'DOMPoint',
        'A vector rather than a point: translation cancels by construction.'],
    ['transformer.localScale / globalScale', 'DOMPoint',
        'Scale for this element alone, or accumulated down the hierarchy.'],
    ['transformer.localRotation / globalRotation', 'number', 'The same, in degrees.'],
    ['transformer.complete()', 'void',
        'Folds the volatile render layer into the committed transform.'],
    ['transformer.destroy()', 'void',
        'Fully reversible: listeners, expandos and imposed styles all removed.'],
    ['matrix.decompose(m)', 'object',
        'Splits any matrix into translate, rotate, scale and shear.']
];

const REACT_API = [
    ['<Transformable as options onTransformer>', 'component',
        'The declarative component. Nest them inside a scene provider and they nest in the scene.'],
    ['useInteract(ref, options)', '{ transformer, ready }',
        'Bind interaction to your own markup; StrictMode-safe lifecycle included.'],
    ['<TransformSceneProvider onScene>', 'component',
        'Owns a managed TransformScene and shares it through context.']
];

/** Fig. 0 — the thesis as a drawing: frames nested in frames, each with its own axes. */
function MastheadFigure() {
    return (
        <svg className="cm-fig0" viewBox="0 0 220 170" aria-hidden>
            <g className="f outer" transform="translate(96 84) rotate(-8)">
                <rect x="-86" y="-62" width="172" height="124" rx="3" />
                <g className="axes"><line x1="-86" y1="-62" x2="-56" y2="-62" /><line x1="-86" y1="-62" x2="-86" y2="-32" /></g>
                <g className="f mid" transform="translate(14 6) rotate(17) scale(0.82)">
                    <rect x="-58" y="-40" width="116" height="80" rx="3" />
                    <g className="axes"><line x1="-58" y1="-40" x2="-32" y2="-40" /><line x1="-58" y1="-40" x2="-58" y2="-14" /></g>
                    <g className="f inner" transform="translate(10 4) rotate(-26) scale(0.72)">
                        <rect x="-34" y="-24" width="68" height="48" rx="2" />
                        <g className="axes"><line x1="-34" y1="-24" x2="-14" y2="-24" /><line x1="-34" y1="-24" x2="-34" y2="-4" /></g>
                        <circle className="dot" cx="0" cy="0" r="2.6" />
                    </g>
                </g>
            </g>
            <text className="cap" x="110" y="164" textAnchor="middle">FIG. 0 — NESTED FRAMES, ONE POINTER</text>
        </svg>
    );
}

/** The hero: a live nested scene — the sheet is a Transformer, so is every note. */
function Hero() {
    const stageRef = useRef(null);
    const worldRef = useRef(null);
    const cost = useGestureCost();
    const [live, setLive] = useState({});

    useEffect(() => {
        const stage = stageRef.current;
        const world = el('div', 'atlas-world');

        const sheet = node('svg', {
            class: 'art-sheet', viewBox: '0 0 1000 620', width: '1000', height: '620'
        }, [contourMap()]);
        world.appendChild(sheet);

        const notes = [
            ['CAPE MERIDIAN', 'nested transformer', 232, 150],
            ['THE NEEDLES', 'drag me on my own', 640, 470]
        ].map(([label, note, x, y]) => {
            const pin = el('div', 'field-note');
            pin.style.transform = `translate(${x}px, ${y}px)`;
            pin.innerHTML = `<span class="tick"></span><b>${label}</b><i>${note}</i>`;
            world.appendChild(pin);
            return pin;
        });

        stage.appendChild(world);

        let disposed = false;
        boot(async () => {
            const worldTransformer = await interact(world);
            if (disposed) return;
            worldRef.current = worldTransformer;
            worldTransformer._translateTransform.set(
                stage.clientWidth / 2 - 500, stage.clientHeight / 2 - 300
            );
            worldTransformer.reapplyTransforms();
            await Promise.all(notes.map((n) => interact(n)));
        }, () => disposed);

        const instruments = mountInstruments(stage, (event) => {
            const pin = event.target.closest && event.target.closest('.field-note');
            if (pin && pin.transformer) return pin.transformer;
            return worldRef.current;
        });

        return () => {
            disposed = true;
            instruments.destroy();
            notes.forEach((n) => n.transformer && n.transformer.destroy());
            if (worldRef.current) worldRef.current.destroy();
            world.remove();
        };
    }, []);

    useTicker(() => {
        const w = worldRef.current;
        if (!w || !w.elementMatrix) return;
        const d = matrixUtils.decompose(w.elementMatrix);
        setLive(ifChanged({
            zoom: `${d.scaleX.toFixed(3)}×`,
            rotation: `${d.rotation.toFixed(1)}°`,
            cost: cost.read()
        }));
    });

    return (
        <div className="cm-hero">
            <div className="cm-stage" ref={stageRef} style={{ '--accent': 'var(--cm-coral)' }}>
                <div className="cm-stage-tag">
                    <span className="cm-swatch" />
                    live · drag the sheet · drag a note · wheel zooms · alt+wheel rotates
                </div>
                <div className="cm-hero-readout">
                    <Readout rows={[
                        ['zoom', live.zoom ?? '—'],
                        ['rotation', live.rotation ?? '—'],
                        ['gesture', live.cost ?? '—', true]
                    ]} />
                </div>
                <div className="cm-hero-install mono">
                    <span>npm install transformer.js</span>
                </div>
            </div>
        </div>
    );
}

function Directory() {
    return GROUPS.map((group) => (
        <div key={group.id} className="cm-dir-group" style={{ '--accent': group.accent }}>
            <div className="cm-dir-head">
                <span className="cm-swatch" />
                <h3>{group.label}</h3>
                <span className="rule" />
            </div>
            <div className="cm-index">
                {byGroup(group.id).map((d) => (
                    <a key={d.route} href={`#/${d.route}`} style={{ '--accent': d.accent }}>
                        <span className="n">{d.index}</span>
                        <span className="t">{d.title}</span>
                        <span className="d">{d.blurb}</span>
                    </a>
                ))}
            </div>
        </div>
    ));
}

export function Overview() {
    return (
        <>
            <div className="cm-page">
                <section className="cm-band cm-masthead">
                    <div className="cm-band-head">
                        <div className="label">Calibration Manual</div>
                        <div className="cm-masthead-grid">
                            <div>
                            <h1>
                                Pan, pinch and rotate <em>anything</em> —
                                even inside anything else.
                            </h1>
                            <p className="cm-lede">
                                transformer.js turns HTML and SVG elements into direct-manipulation
                                objects, and keeps the arithmetic honest when they nest: rotate a
                                container, zoom it, shear it — a child dragged inside it still
                                tracks the pointer exactly. Zero runtime dependencies.
                            </p>
                            <div className="cm-meta mono">
                                v{Transformer.version} · MIT · ~8 kB gzipped ·
                                ESM + UMD + React bindings · Pointer Events · DOMMatrix
                            </div>
                            </div>
                            <MastheadFigure />
                        </div>
                    </div>
                </section>
            </div>

            <Hero />

            <div className="cm-page">
                <Band label="§1" title="Install and hold something">
                    <pre className="matrix cm-code">{`npm install transformer.js`}</pre>
                    <pre className="matrix cm-code">{`import { interact } from 'transformer.js';

const transformer = await interact(document.querySelector('.card'), {
    pan: true, pinch: true, rotate: true,
    // return falsy to veto a frame's CSS write — this is how you constrain
    callback: (matrix) => Math.hypot(matrix.a, matrix.b) < 8
});

transformer.destroy();   // fully reversible`}</pre>
                    <p>
                        The naming rule, everywhere: a <b>Transformer</b> is transform state,{' '}
                        <b>interact</b> is that state plus input handling, and{' '}
                        <b>Transformable</b> is the declarative React component over both.
                    </p>
                </Band>

                <Band label="§2" title="The gesture model">
                    <div className="cm-grid-2">
                        <div>
                            <h3>Two layers, one matrix</h3>
                            <p>
                                Every element carries a committed transform and a volatile render
                                transform. Gestures mutate the render layer and redraw;{' '}
                                <code>complete()</code> folds it into the committed one — exactly,
                                via an idempotent decomposition — so the element never moves at
                                the seam.
                            </p>
                        </div>
                        <div>
                            <h3>Pointer Events, no dependency</h3>
                            <p>
                                Mouse, touch and pen arrive through one API. Pointer capture keeps
                                gestures tracking outside the element, coalesced events keep
                                rotation exact across dropped frames, and a stuck pointer cannot
                                poison the next gesture.
                            </p>
                        </div>
                        <div>
                            <h3>Pivots that stay put</h3>
                            <p>
                                Pinch and rotate happen about the gesture&rsquo;s midpoint,
                                converted into the element&rsquo;s local space through the whole
                                ancestor chain. Wheel increments fold before they accumulate,
                                which keeps a continuous rotation numerically stable forever.
                            </p>
                        </div>
                        <div>
                            <h3>T · R · S · K</h3>
                            <p>
                                Matrices decompose into translate, rotate, scale and shear with a
                                signed scaleY, so non-uniform scale, skew and reflections all
                                survive round-trips — drift after 100,000 cycles is exactly zero.
                            </p>
                        </div>
                    </div>
                </Band>

                <Band label="§3" title="Observed or managed">
                    <p>
                        By default the hierarchy <b>is</b> the DOM: ancestors are discovered by
                        walking parents, and layout offsets are re-measured per conversion,
                        because nothing announces that a container moved. Zero ceremony, always
                        current.
                    </p>
                    <p>
                        A <code>TransformScene</code> trades ceremony for guarantees: members
                        declare their parent, so conversions never walk the DOM — and layout is
                        measured once, at registration and on an explicit{' '}
                        <code>refreshLayout()</code>, so conversions never read geometry either.
                        Tell the scene when something outside it moves; in exchange, deep and
                        wide structures convert at pure-arithmetic speed. The{' '}
                        <a href="#/examples/lab">Transform Lab</a> benchmarks the two modes side
                        by side.
                    </p>
                </Band>

                <Band label="§4" title="Coordinate conversion">
                    <p>
                        Everything reduces to three functions.{' '}
                        <code>fromGlobalToLocal</code> carries a client-space point into an
                        element&rsquo;s local space through every ancestor transform, layout
                        offset, scroll offset and SVG viewBox on the way;{' '}
                        <code>fromLocalToGlobal</code> is its exact inverse; and{' '}
                        <code>fromGlobalToLocalDelta</code> converts a <b>vector</b>, so
                        translation cancels by construction and only the linear part applies.
                        The crosshair on every demo stage is <code>fromGlobalToLocal</code>{' '}
                        running live.
                    </p>
                </Band>

                <Band label="§5" title="The demos">
                    <p>
                        Fourteen instruments in three families. Every one is a real scene driven
                        by the library — and every one shows its own source.
                    </p>
                    <Directory />
                </Band>

                <Band label="§6" title="API">
                    <table className="cm-api">
                        <thead>
                            <tr><th>Core</th><th>Returns</th><th>Description</th></tr>
                        </thead>
                        <tbody>
                            {API.map(([sig, ret, desc]) => {
                                const open = sig.indexOf('(');
                                const name = open === -1 ? sig : sig.slice(0, open);
                                const rest = open === -1 ? '' : sig.slice(open);
                                return (
                                    <tr key={sig}>
                                        <td className="sig"><b>{name}</b>{rest}</td>
                                        <td className="sig">{ret}</td>
                                        <td className="desc">{desc}</td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>

                    <h3 style={{ marginTop: 26 }}>transformer.js/react</h3>
                    <table className="cm-api">
                        <tbody>
                            {REACT_API.map(([sig, ret, desc]) => (
                                <tr key={sig}>
                                    <td className="sig"><b>{sig}</b></td>
                                    <td className="sig">{ret}</td>
                                    <td className="desc">{desc}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </Band>
            </div>
            <Footer />
        </>
    );
}
