import { useEffect, useRef, useState } from 'react';
import { interact } from '../src/index.js';
import Transformer from '../src/transformer.js';
import { Band, Footer, ifChanged, useGestureCost, useTicker } from './chrome.jsx';
import { CodeBox } from './code.jsx';
import { GROUPS, PAGES, byGroup } from './registry.js';
import { boot, el } from './demos/scene.js';
import { node } from './demos/art.js';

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

/** The crosshair target the innermost frame carries — a small shooting target. */
function targetArt() {
    const art = node('svg', { viewBox: '-50 -50 100 100', class: 'hero-target-art' });
    [38, 26, 14].forEach((r) => {
        art.appendChild(node('circle', { class: 'ring', cx: 0, cy: 0, r }));
    });
    art.appendChild(node('line', { class: 'hair', x1: -46, y1: 0, x2: 46, y2: 0 }));
    art.appendChild(node('line', { class: 'hair', x1: 0, y1: -46, x2: 0, y2: 46 }));
    // Tick marks make the target's own rotation readable.
    [0, 90, 180, 270].forEach((deg) => {
        const a = (deg * Math.PI) / 180;
        art.appendChild(node('line', {
            class: 'tick',
            x1: Math.cos(a) * 30, y1: Math.sin(a) * 30,
            x2: Math.cos(a) * 34, y2: Math.sin(a) * 34
        }));
    });
    art.appendChild(node('circle', { class: 'pip', cx: 0, cy: 0, r: 2.4 }));
    return art;
}

/**
 * The hero: three nested transformers, live. Two frames tilted against each other,
 * and a crosshair target inside both — drag any level, wheel-zoom, alt+wheel rotate.
 * The status bar below reads the target's composed state and the pointer's position
 * in the target's own coordinate space, straight from the library.
 */
function HeroTarget() {
    const stageRef = useRef(null);
    const targetRef = useRef(null);
    const pointerRef = useRef(null);
    const cost = useGestureCost();
    const [live, setLive] = useState({});

    useEffect(() => {
        const stage = stageRef.current;

        const outer = el('div', 'hero-frame outer');
        outer.innerHTML = '<b class="mono">FRAME A</b>';
        const mid = el('div', 'hero-frame mid');
        mid.innerHTML = '<b class="mono">FRAME B</b>';
        const target = el('div', 'hero-target');
        target.appendChild(targetArt());

        mid.appendChild(target);
        outer.appendChild(mid);
        stage.appendChild(outer);

        const onMove = (event) => {
            pointerRef.current = { x: event.clientX, y: event.clientY };
        };
        const onLeave = () => { pointerRef.current = null; };
        stage.addEventListener('pointermove', onMove);
        stage.addEventListener('pointerleave', onLeave);

        let disposed = false;
        const made = [];
        boot(async () => {
            const pose = (t, deg) => {
                t._rotateTransform.set(deg);
                t.reapplyTransforms();
            };
            // Parents before children, so each child measures a settled ancestor.
            const tOuter = await interact(outer);
            if (disposed) { tOuter.destroy(); return; }
            made.push(tOuter);
            pose(tOuter, -7);

            const tMid = await interact(mid);
            if (disposed) { tMid.destroy(); return; }
            made.push(tMid);
            pose(tMid, 14);

            const tTarget = await interact(target);
            if (disposed) { tTarget.destroy(); return; }
            made.push(tTarget);
            pose(tTarget, -22);
            targetRef.current = tTarget;
        }, () => disposed);

        return () => {
            disposed = true;
            stage.removeEventListener('pointermove', onMove);
            stage.removeEventListener('pointerleave', onLeave);
            made.reverse().forEach((t) => t.destroy());
            outer.remove();
        };
    }, []);

    useTicker(() => {
        const t = targetRef.current;
        if (!t || !t.element) return;

        let local = '—';
        const pointer = pointerRef.current;
        if (pointer) {
            try {
                const p = t.fromGlobalToLocal(new DOMPoint(pointer.x, pointer.y));
                local = `${p.x.toFixed(0)}, ${p.y.toFixed(0)}`;
            } catch { /* singular mid-gesture; skip a frame */ }
        }

        setLive(ifChanged({
            rotation: `${t.globalRotation.toFixed(1)}°`,
            zoom: `${t.globalScale.x.toFixed(2)}×`,
            local,
            cost: cost.read()
        }));
    });

    return (
        <div className="cm-hero-live">
            <div className="cm-hero-stage" ref={stageRef}>
                <div className="cm-hero-hint mono">
                    drag any frame · wheel zooms · alt+wheel rotates
                </div>
            </div>
            <div className="cm-hero-status mono">
                <span><i>target θ</i><b>{live.rotation ?? '—'}</b></span>
                <span><i>zoom</i><b>{live.zoom ?? '—'}</b></span>
                <span><i>pointer → target</i><b>{live.local ?? '—'}</b></span>
                <span><i>gesture</i><b className="sig">{live.cost ?? '—'}</b></span>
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
                <section className="cm-masthead">
                    <div className="cm-masthead-grid">
                        <div className="cm-masthead-copy">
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
                            <div className="cm-hero-install mono">
                                <span>npm install transformer.js</span>
                            </div>
                        </div>
                        <HeroTarget />
                    </div>
                </section>
            </div>

            <div className="cm-page">
                <Band label="§1" title="Install and hold something">
                    <CodeBox lang="bash" label="shell" code={'npm install transformer.js'} />
                    <CodeBox lang="javascript" label="app.js" code={`import { interact } from 'transformer.js';

const transformer = await interact(document.querySelector('.card'), {
    pan: true, pinch: true, rotate: true,
    // return falsy to veto a frame's CSS write — this is how you constrain
    callback: (matrix) => Math.hypot(matrix.a, matrix.b) < 8
});

transformer.destroy();   // fully reversible`} />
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
