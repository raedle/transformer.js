import { useEffect, useRef, useState } from 'react';
import { interactive, matrix as matrixUtils } from '../src/index.js';
import Transformer from '../src/transformer.js';
import { Band, DEMOS, Footer, Readout, ifChanged, useGestureCost, useTicker } from './chrome.jsx';
import { boot, el } from './demos/scene.js';
import { contourMap, node } from './demos/art.js';
import { mountInstruments } from './demos/instruments.js';

const API = [
    ['interactive(element, options)', 'Promise<Transformer>',
        'Makes an element pan, pinch and rotate. Resolves once bound.'],
    ['bind(element, callback, debug)', 'Promise<Transformer>',
        'Binds a transformer without any gesture handling.'],
    ['transformer.destroy()', 'void',
        'Fully reversible: removes listeners, expandos and imposed styles.'],
    ['transformer.fromGlobalToLocal(point)', 'DOMPoint',
        'Client coordinates into this element’s local space, through the whole chain.'],
    ['transformer.fromLocalToGlobal(point)', 'DOMPoint',
        'The exact inverse.'],
    ['transformer.fromGlobalToLocalDelta(point)', 'DOMPoint',
        'A vector rather than a point: no translation is applied.'],
    ['transformer.localScale / globalScale', 'DOMPoint',
        'Scale for this element alone, or accumulated down the hierarchy.'],
    ['transformer.localRotation / globalRotation', 'number',
        'The same, in degrees.'],
    ['transformer.complete()', 'void',
        'Merges the volatile render layer into the committed transform.'],
    ['matrix.decompose(m)', 'object',
        'Splits a DOMMatrix into translate, rotate, scale and shear.']
];

const OPTIONS = [
    ['pan / pinch / rotate', 'boolean', 'Enable each gesture. All default to true.'],
    ['callback', '(matrix) => boolean',
        'Runs each frame with the composed matrix. Return falsy to veto the CSS write — this is how you constrain a transform.'],
    ['enabled', 'boolean | () => boolean',
        'A predicate is called with the transformer as `this`.'],
    ['debug', 'boolean', 'Renders a visual transform origin.']
];

/** The overview's own scene: small, self-explanatory, and real. */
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
            ['CAPE MERIDIAN', 'basalt sill, 689 m', 232, 150],
            ['THE NEEDLES', 'stack, 412 m', 640, 470]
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
            const worldTransformer = await interactive(world);
            if (disposed) return;
            worldRef.current = worldTransformer;
            worldTransformer._translateTransform.set(
                stage.clientWidth / 2 - 500, stage.clientHeight / 2 - 300
            );
            worldTransformer.reapplyTransforms();
            await Promise.all(notes.map((n) => interactive(n)));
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
                    live · drag the sheet, or a note on it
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

export function Overview() {
    return (
        <>
            <div className="cm-page">
                <section className="cm-band cm-masthead">
                    <div className="cm-band-head">
                        <div className="label">Calibration Manual</div>
                        <div>
                            <h1>
                                Affine transformations of HTML and SVG,
                                in arbitrary nested hierarchies.
                            </h1>
                            <p className="cm-lede">
                                transformer.js gives an element pan, pinch and rotate — and
                                keeps the arithmetic honest when those elements are nested
                                inside one another, scaled, rotated, sheared, or reflected.
                                Zero runtime dependencies. Built on Pointer Events and
                                DOMMatrix.
                            </p>
                            <div className="cm-meta mono">
                                v{Transformer.version} · MIT · ~6 kB gzipped ·
                                ESM and UMD · Chromium / Firefox / WebKit
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            <Hero />

            <div className="cm-page">
                <Band label="Install" title="Getting started">
                    <pre className="matrix cm-code">{`npm install transformer.js`}</pre>
                    <pre className="matrix cm-code">{`import { interactive } from 'transformer.js';

const transformer = await interactive(document.querySelector('.card'), {
    pan: true,
    pinch: true,
    rotate: true,
    // Return falsy to veto the CSS write for a frame.
    callback: (matrix) => Math.hypot(matrix.a, matrix.b) < 8
});

transformer.destroy();   // fully reversible`}</pre>
                    <p>
                        Via the UMD build everything hangs off one global. Note that{' '}
                        <code>window.Transformer</code> is the module namespace, so the class
                        itself is <code>Transformer.Transformer</code>.
                    </p>
                </Band>

                <Band label="Model" title="Two layers, one matrix">
                    <div className="cm-grid-2">
                        <div>
                            <h3>Committed and render</h3>
                            <p>
                                Each element carries a committed transform and a volatile
                                render transform. Gesture handlers mutate the render layer and
                                redraw; <code>complete()</code> merges it into the committed
                                one and resets it. The element never moves at the seam.
                            </p>
                        </div>
                        <div>
                            <h3>T · R · S · K</h3>
                            <p>
                                A matrix is decomposed into translate, rotate, scale and
                                shear, with a signed scaleY so reflections survive. The
                                decomposition is an exact idempotent: a hundred thousand
                                round-trips drift by exactly nothing.
                            </p>
                        </div>
                        <div>
                            <h3>The hierarchy is the DOM</h3>
                            <p>
                                There is no scene graph to register with. A transformer&rsquo;s
                                ancestors are found by walking the DOM, and layout offsets
                                between them — an element&rsquo;s own <code>left</code>, a
                                positioned wrapper, an SVG viewBox — are composed in.
                            </p>
                        </div>
                        <div>
                            <h3>Writes are frame-coalesced</h3>
                            <p>
                                Many changes in one frame produce one CSS write. Reads and
                                writes are batched across elements at bind time too, which is
                                what keeps binding ten thousand elements linear rather than
                                quadratic.
                            </p>
                        </div>
                    </div>
                </Band>

                <Band label="Demos" title="Six instruments">
                    <p>
                        Each takes a different subject and palette, and each is a real scene
                        driven by the library rather than a screenshot. The chrome, type,
                        inspector rail and source viewer are shared.
                    </p>
                    <div className="cm-index" style={{ marginTop: 16 }}>
                        {DEMOS.map((d) => (
                            <a key={d.slug} href={`#/${d.slug}`} style={{ '--accent': d.accent }}>
                                <span className="n">{d.index} · {d.subject}</span>
                                <span className="t">{d.title}</span>
                                <span className="d">{d.blurb}</span>
                            </a>
                        ))}
                    </div>
                </Band>

                <Band label="Why" title="Four things that look easy">
                    <p>
                        None of this is difficult in isolation. All of it is difficult
                        together, and each one fails quietly rather than loudly — which is
                        why it is worth someone else having already made the mistakes.
                    </p>
                    <div className="cm-grid-2" style={{ marginTop: 16 }}>
                        {[
                            ['Nested rotation',
                                'Invert the element’s own transform and it works — until it sits inside something rotated. Then it slides away from the pointer at 82px per 120px dragged. See demo 01, which lets you switch the wrong version back on.'],
                            ['Non-uniform scale with shear',
                                'Decompose as T·S·R with no shear term and a sheared, non-uniformly scaled element is mangled on every gesture end. The correct order is T·R·S·K, and the shear divisor is scaleX² — using the determinant passes three test cases and is still wrong.'],
                            ['Pinch pivots',
                                'One scale conjugated by one centre point means moving that pivot re-pivots everything accumulated so far. A 0.02% wheel notch at a new cursor position moved an element 211px before this was fixed.'],
                            ['float32 in DOMMatrix',
                                'Chromium’s translateSelf and scaleSelf round their arguments to float32. Sub-pixel positioning fails above 8.4e6px — well inside a zoomable canvas. Building matrices from components keeps it float64.']
                        ].map(([title, body]) => (
                            <div key={title}>
                                <h3>{title}</h3>
                                <p>{body}</p>
                            </div>
                        ))}
                    </div>
                </Band>

                <Band label="API" title="Surface">
                    <table className="cm-api">
                        <thead>
                            <tr><th>Signature</th><th>Returns</th><th>Description</th></tr>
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

                    <h3 style={{ marginTop: 26 }}>Options</h3>
                    <table className="cm-api">
                        <thead>
                            <tr><th>Option</th><th>Type</th><th>Description</th></tr>
                        </thead>
                        <tbody>
                            {OPTIONS.map(([name, type, desc]) => (
                                <tr key={name}>
                                    <td className="sig"><b>{name}</b></td>
                                    <td className="sig">{type}</td>
                                    <td className="desc">{desc}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </Band>

                <Band label="Measured" title="What it costs">
                    <p>
                        Every figure below comes from <code>npm run bench</code>, which drives
                        the built bundle in headless Chromium. The harness has a ±4% noise
                        floor, established by running an identical build twice.
                    </p>
                    <div className="cm-grid-3" style={{ marginTop: 14 }}>
                        {[
                            ['2.7 µs', 'per gesture frame, one level'],
                            ['16.9 µs', 'per gesture frame, sixty-four levels deep'],
                            ['O(1)', 'gesture cost in element count'],
                            ['~39 ms', 'to bind one thousand elements'],
                            ['0', 'drift over 100,000 decompose cycles'],
                            ['1e-16', 'relative scale error, 1e-6 to 1e+8']
                        ].map(([value, label]) => (
                            <div className="panel registration cm-figure" key={label}>
                                <div className="mono cm-figure-v">{value}</div>
                                <div className="label">{label}</div>
                            </div>
                        ))}
                    </div>
                </Band>
            </div>
            <Footer />
        </>
    );
}
