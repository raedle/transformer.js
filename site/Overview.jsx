import { useEffect, useRef, useState } from 'react';
import {
    RotateTransform, ScaleTransform, TransformGroup, TransformScene, bind, interact,
    matrix as matrixUtils
} from '../src/index.js';
import Transformer from '../src/transformer.js';
import { Footer, MatrixPlate, ifChanged, useTicker } from './chrome.jsx';
import { CodeBox } from './code.jsx';
import { Logo } from './logo.jsx';
import { GROUPS, byGroup } from './registry.js';
import { boot, el } from './demos/scene.js';
import { node } from './demos/art.js';
import { mountInstruments } from './demos/instruments.js';

/* ================================================================== hero == */

/** The reticle's face: ring, crosshairs, and the centre pivot marker. */
function reticleArt() {
    const art = node('svg', { viewBox: '-50 -50 100 100', class: 'hero-reticle-art' });
    art.appendChild(node('circle', { class: 'ring', cx: 0, cy: 0, r: 32 }));
    art.appendChild(node('circle', { class: 'ring faint', cx: 0, cy: 0, r: 18 }));
    art.appendChild(node('line', { class: 'hair', x1: -44, y1: 0, x2: 44, y2: 0 }));
    art.appendChild(node('line', { class: 'hair', x1: 0, y1: -44, x2: 0, y2: 44 }));
    [0, 90, 180, 270].forEach((deg) => {
        const a = (deg * Math.PI) / 180;
        art.appendChild(node('line', {
            class: 'tick',
            x1: Math.cos(a) * 28, y1: Math.sin(a) * 28,
            x2: Math.cos(a) * 34, y2: Math.sin(a) * 34
        }));
    });
    art.appendChild(node('circle', { class: 'pip', cx: 0, cy: 0, r: 2.6 }));
    return art;
}

const HERO_LABELS = new Map();

const PM_COMMANDS = {
    npm: 'npm install transformer.js',
    pnpm: 'pnpm add transformer.js',
    yarn: 'yarn add transformer.js',
    bun: 'bun add transformer.js'
};

function InstallSwitcher() {
    const [pm, setPm] = useState('npm');
    const [copied, setCopied] = useState(false);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(PM_COMMANDS[pm]);
            setCopied(true);
            setTimeout(() => setCopied(false), 1400);
        } catch { /* clipboard blocked; the command is on screen */ }
    };

    return (
        <div className="cm-install">
            <div className="cm-install-tabs">
                {Object.keys(PM_COMMANDS).map((name) => (
                    <button key={name} className="mono" data-active={pm === name}
                        onClick={() => setPm(name)}>{name}</button>
                ))}
            </div>
            <div className="cm-install-cmd mono">
                <span>{PM_COMMANDS[pm]}</span>
                <button onClick={copy}>{copied ? 'copied' : 'copy'}</button>
            </div>
        </div>
    );
}

/**
 * The calibration surface: three nested transformables in one MANAGED
 * TransformScene — parent, panel, reticle — each independently pannable,
 * zoomable and rotatable. Clicking one selects it (corner brackets, from the
 * instrument layer) and the telemetry strip below reads its live affine matrix.
 */
function CalibrationHero() {
    const stageRef = useRef(null);
    const selectedRef = useRef(null);
    const [selected, setSelected] = useState(null);
    const [live, setLive] = useState({});

    useEffect(() => {
        const stage = stageRef.current;

        const parent = el('div', 'hero-obj hero-parent');
        parent.innerHTML = '<b class="mono">01 / PARENT</b>';
        const panel = el('div', 'hero-obj hero-panel');
        panel.innerHTML = '<b class="mono">02 / PANEL</b>';
        const reticle = el('div', 'hero-obj hero-reticle');
        reticle.innerHTML = '<b class="mono">03 / RETICLE</b>';
        reticle.appendChild(reticleArt());

        panel.appendChild(reticle);
        parent.appendChild(panel);
        stage.appendChild(parent);

        HERO_LABELS.set(parent, '01 / parent');
        HERO_LABELS.set(panel, '02 / panel');
        HERO_LABELS.set(reticle, '03 / reticle');

        const instruments = mountInstruments(stage, (event) => {
            const obj = event.target.closest && event.target.closest('.hero-obj');
            return (obj && obj.transformer) || null;
        }, {
            onSelect: (t) => {
                selectedRef.current = t;
                setSelected(t ? HERO_LABELS.get(t.element) : null);
            }
        });

        // One managed scene, parents declared — every drag is real hierarchical
        // coordinate composition, not three independent transforms.
        const scene = new TransformScene();
        let observer = null;
        let disposed = false;
        boot(async () => {
            const pose = (t, deg) => {
                t._rotateTransform.centerPoint.x = t.element.offsetWidth / 2;
                t._rotateTransform.centerPoint.y = t.element.offsetHeight / 2;
                t._rotateTransform.set(deg);
                t.reapplyTransforms();
            };
            const tParent = await scene.interact(parent);
            if (disposed) return;
            pose(tParent, -5);
            const tPanel = await scene.interact(panel, { parent });
            if (disposed) return;
            pose(tPanel, 9);
            const tReticle = await scene.interact(reticle, { parent: panel });
            if (disposed) return;
            pose(tReticle, -17);

            // Managed mode's one obligation: the scene is told when outside
            // layout changes, and the stage resizing is exactly that.
            observer = new ResizeObserver(() => scene.refreshLayout());
            observer.observe(stage);

            instruments.select(tReticle);
        }, () => disposed);

        return () => {
            disposed = true;
            if (observer) observer.disconnect();
            instruments.destroy();
            scene.destroy();
            HERO_LABELS.clear();
            parent.remove();
        };
    }, []);

    useTicker(() => {
        const t = selectedRef.current;
        if (!t || !t.element || !t.elementAffine) {
            setLive(ifChanged({ matrix: null }));
            return;
        }
        const m = t.elementAffine;
        setLive(ifChanged({
            matrix: `a ${m[0].toFixed(3)}  b ${m[1].toFixed(3)}  c ${m[2].toFixed(3)}` +
                `  d ${m[3].toFixed(3)}  e ${m[4].toFixed(1)}  f ${m[5].toFixed(1)}`
        }));
    });

    return (
        <div className="cm-hero-live">
            <div className="cm-hero-stage" ref={stageRef}>
                <span className="cm-axis-x" aria-hidden />
                <span className="cm-axis-y" aria-hidden />
                <div className="cm-hero-hint mono">
                    drag · wheel · alt+wheel — each level moves in its parent&rsquo;s space
                </div>
            </div>
            <div className="cm-hero-status mono">
                <span className="sel">{selected ?? 'click an object'}</span>
                <span className="mx">{live.matrix ?? '—'}</span>
            </div>
        </div>
    );
}

/* ============================================================== scaffolds == */

function Section({ kicker, title, lede, children }) {
    return (
        <section className="cm-sect">
            <div className="cm-sect-head">
                <span className="kicker mono">{kicker}</span>
                <h2>{title}</h2>
                <span className="rule" />
            </div>
            {lede && <p className="cm-sect-lede">{lede}</p>}
            {children}
        </section>
    );
}

function DirectoryGroup({ groupId }) {
    const group = GROUPS.find((g) => g.id === groupId);
    return (
        <div className="cm-dir-group" style={{ '--accent': group.accent }}>
            <div className="cm-index">
                {byGroup(groupId).map((d) => (
                    <a key={d.route} href={`#/${d.route}`} style={{ '--accent': d.accent }}>
                        <span className="n">{d.index}</span>
                        <span className="t">{d.title}</span>
                        <span className="d">{d.blurb}</span>
                    </a>
                ))}
            </div>
        </div>
    );
}

/* ================================================================ metrics == */

const METRICS = [
    ['0', 'runtime dependencies'],
    ['~8 kB', 'gzipped · ESM + UMD'],
    ['50,000', 'objects at 60 fps'],
    ['2·10⁻¹⁶', 'drift per decompose cycle']
];

function Metrics() {
    return (
        <div className="cm-metrics">
            {METRICS.map(([value, label]) => (
                <div key={label} className="cm-metric">
                    <b className="mono">{value}</b>
                    <span>{label}</span>
                </div>
            ))}
        </div>
    );
}

/* =============================================================== features == */

const FEATURES = [
    {
        title: 'Nesting is the point',
        text: 'Most drag-and-drop code breaks the moment a parent is rotated or ' +
            'zoomed, because a screen delta is no longer an element delta. ' +
            'transformer.js converts every gesture through the whole ancestor ' +
            'chain — transforms, layout offsets, scroll, even SVG viewBox scaling — ' +
            'so a child dragged inside a spun, zoomed container still tracks the ' +
            'pointer exactly. Pinch pivots latch in the right coordinate space too.',
        code: `const world = await interact(document.querySelector('.world'));

for (const card of document.querySelectorAll('.world .card')) {
    await interact(card);   // nested — that's it
}

// rotate and zoom the world, then drag a card:
// it follows the pointer exactly, through every
// parent transform on the way up`,
        label: 'nested.js'
    },
    {
        title: 'Two layers, one exact fold',
        text: 'Every element carries a committed transform and a volatile render ' +
            'layer. Gestures mutate the render layer; complete() folds it into the ' +
            'committed one through an exact T·R·S·K decomposition, so the element ' +
            'never moves at the seam and error never accumulates — a continuous ' +
            'wheel rotation stays numerically stable forever.',
        code: `// during a gesture: the render layer moves, state doesn't
element.renderTransform = myTransformGroup;
transformer.reapplyTransforms();

// gesture end: fold the layer down — exactly
transformer.complete();

const pose = matrix.decompose(transformer.elementMatrix);
// { translateX, translateY, rotation, scaleX, scaleY, skewX }`,
        label: 'layers.js'
    },
    {
        title: 'Bring your own renderer',
        text: 'The CSS write is a default, not a contract. Return falsy from the ' +
            'callback and the library composes matrices without touching the DOM — ' +
            'the element becomes pure input with pointer capture and pivot ' +
            'arithmetic intact, and Canvas or WebGL draws from elementAffine. ' +
            'That is how one camera moves 50,000 particles at 60 fps.',
        code: `const t = await interact(proxy, {
    callback: () => false   // suppress the CSS write
});

(function frame() {
    const [a, b, c, d, e, f] = t.elementAffine;
    ctx.setTransform(a * dpr, b * dpr, c * dpr, d * dpr, e * dpr, f * dpr);
    drawGlyph(ctx);
    requestAnimationFrame(frame);
})();`,
        label: 'renderer.js'
    },
    {
        title: 'Observed by default, managed at scale',
        text: 'Out of the box the hierarchy is the DOM: ancestors are discovered by ' +
            'walking parents and layout is re-measured per conversion — zero ' +
            'ceremony, always current. A TransformScene trades that ceremony for ' +
            'guarantees: declared parents, no DOM walks, layout measured once. ' +
            'Conversions run 20–40× faster on deep and wide structures, measured ' +
            'live in the Transform Lab.',
        code: `const scene = new TransformScene();

const root = await scene.add(worldElement);
const leaf = await scene.interact(cardElement, { parent: root });

// conversions never walk the DOM, never read layout
leaf.fromLocalToGlobal(new DOMPoint(0, 0));

// the one obligation: tell it when outside layout changes
window.addEventListener('resize', () => scene.refreshLayout());`,
        label: 'scene.js'
    }
];

function FeatureRows() {
    return FEATURES.map((f, i) => (
        <div key={f.title} className="cm-feature" data-flip={i % 2 === 1}>
            <div className="cm-feature-text">
                <h3>{f.title}</h3>
                <p>{f.text}</p>
            </div>
            <div className="cm-feature-visual">
                <CodeBox code={f.code} label={f.label} />
            </div>
        </div>
    ));
}

/* ============================================================== api demos == */

/** interact(): one card, full gesture surface, decomposed pose below. */
function ApiDemoInteract() {
    const stageRef = useRef(null);
    const tRef = useRef(null);
    const [live, setLive] = useState({});

    useEffect(() => {
        const stage = stageRef.current;
        const card = el('div', 'api-card');
        card.innerHTML = '<b class="mono">SPEC 01</b><i class="cx"></i><i class="cy"></i>';
        stage.appendChild(card);

        let disposed = false;
        boot(async () => {
            const t = await interact(card);
            if (disposed) { t.destroy(); return; }
            t._translateTransform.set(stage.clientWidth / 2 - 46, stage.clientHeight / 2 - 46);
            t._rotateTransform.centerPoint.x = 46;
            t._rotateTransform.centerPoint.y = 46;
            t._rotateTransform.set(-9);
            t.reapplyTransforms();
            tRef.current = t;
        }, () => disposed);

        return () => {
            disposed = true;
            if (tRef.current) tRef.current.destroy();
            card.remove();
        };
    }, []);

    useTicker(() => {
        const t = tRef.current;
        if (!t || !t.elementMatrix) return;
        const d = matrixUtils.decompose(t.elementMatrix);
        setLive(ifChanged({
            xy: `${d.translateX.toFixed(0)}, ${d.translateY.toFixed(0)}`,
            rot: `${d.rotation.toFixed(1)}°`,
            scale: `${d.scaleX.toFixed(2)}×`
        }));
    });

    return (
        <div className="cm-api-demo">
            <div className="cm-api-stage" ref={stageRef}>
                <span className="hint mono">drag · wheel · alt+wheel — live</span>
            </div>
            <div className="cm-api-readout mono">
                <span><i>x, y</i><b>{live.xy ?? '—'}</b></span>
                <span><i>θ</i><b>{live.rot ?? '—'}</b></span>
                <span><i>scale</i><b>{live.scale ?? '—'}</b></span>
            </div>
        </div>
    );
}

/** Conversions: a tilted card, and the pointer read in its local space, live. */
function ApiDemoConvert() {
    const stageRef = useRef(null);
    const tRef = useRef(null);
    const pointerRef = useRef(null);
    const [live, setLive] = useState({});

    useEffect(() => {
        const stage = stageRef.current;
        const card = el('div', 'api-card convert');
        card.innerHTML = '<b class="mono">LOCAL SPACE</b><i class="cx"></i><i class="cy"></i>';
        stage.appendChild(card);

        const onMove = (event) => {
            pointerRef.current = { x: event.clientX, y: event.clientY };
        };
        const onLeave = () => { pointerRef.current = null; };
        stage.addEventListener('pointermove', onMove);
        stage.addEventListener('pointerleave', onLeave);

        let disposed = false;
        boot(async () => {
            const t = await interact(card);
            if (disposed) { t.destroy(); return; }
            t._translateTransform.set(stage.clientWidth / 2 - 46, stage.clientHeight / 2 - 46);
            t._rotateTransform.centerPoint.x = 46;
            t._rotateTransform.centerPoint.y = 46;
            t._rotateTransform.set(28);
            t._scaleTransform.set(1.15, 1.15);
            t.reapplyTransforms();
            tRef.current = t;
        }, () => disposed);

        return () => {
            disposed = true;
            stage.removeEventListener('pointermove', onMove);
            stage.removeEventListener('pointerleave', onLeave);
            if (tRef.current) tRef.current.destroy();
            card.remove();
        };
    }, []);

    useTicker(() => {
        const t = tRef.current;
        const stage = stageRef.current;
        const pointer = pointerRef.current;
        if (!t || !t.element || !stage) return;

        let global = '—';
        let local = '—';
        if (pointer) {
            const rect = stage.getBoundingClientRect();
            global = `${(pointer.x - rect.left).toFixed(0)}, ${(pointer.y - rect.top).toFixed(0)}`;
            try {
                const p = t.fromGlobalToLocal(new DOMPoint(pointer.x, pointer.y));
                local = `${p.x.toFixed(0)}, ${p.y.toFixed(0)}`;
            } catch { /* singular mid-gesture */ }
        }
        setLive(ifChanged({ global, local, rot: `${t.globalRotation.toFixed(0)}°` }));
    });

    return (
        <div className="cm-api-demo">
            <div className="cm-api-stage" ref={stageRef}>
                <span className="hint mono">move the pointer — the card is θ {live.rot ?? '28°'}</span>
            </div>
            <div className="cm-api-readout mono">
                <span><i>global</i><b>{live.global ?? '—'}</b></span>
                <span><i>fromGlobalToLocal</i><b className="sig">{live.local ?? '—'}</b></span>
            </div>
        </div>
    );
}

/** The stack: nudge the render layer with public primitives, fold with complete(). */
function ApiDemoStack() {
    const stageRef = useRef(null);
    const tRef = useRef(null);
    const poseRef = useRef(null);
    const [live, setLive] = useState({});

    useEffect(() => {
        const stage = stageRef.current;
        const card = el('div', 'api-card');
        card.innerHTML = '<b class="mono">STACK</b><i class="cx"></i><i class="cy"></i>';
        stage.appendChild(card);

        let disposed = false;
        boot(async () => {
            const t = await bind(card);
            if (disposed) { t.destroy(); return; }
            t._translateTransform.set(stage.clientWidth / 2 - 46, stage.clientHeight / 2 - 46);
            t.reapplyTransforms();

            // Public primitives on the render layer: first added composes rightmost,
            // so scale-then-rotate reads R·S in front of the committed pose.
            const group = new TransformGroup();
            const scale = new ScaleTransform();
            const rotate = new RotateTransform();
            group.add(scale);
            group.add(rotate);
            card.renderTransform = group;
            poseRef.current = { rotate, scale };
            tRef.current = t;
        }, () => disposed);

        return () => {
            disposed = true;
            if (tRef.current) tRef.current.destroy();
            card.remove();
        };
    }, []);

    const nudge = (fn) => () => {
        const t = tRef.current;
        const pose = poseRef.current;
        if (!t || !pose) return;
        fn(pose);
        t.reapplyTransforms();
    };

    const fold = () => {
        const t = tRef.current;
        if (!t) return;
        t.complete();
        t.reapplyTransforms();
    };

    useTicker(() => {
        const t = tRef.current;
        const pose = poseRef.current;
        if (!t || !t.elementMatrix || !pose) return;
        setLive(ifChanged({
            dr: `${pose.rotate.angle.toFixed(0)}°`,
            ds: `${pose.scale.x.toFixed(2)}×`,
            matrix: t.elementMatrix
        }));
    });

    return (
        <div className="cm-api-demo">
            <div className="cm-api-stage" ref={stageRef}>
                <div className="cm-api-tools">
                    <button className="cm-btn" onClick={nudge((p) => p.rotate.set(p.rotate.angle + 15))}>Δθ +15°</button>
                    <button className="cm-btn" onClick={nudge((p) => p.scale.set(p.scale.x * 1.15, p.scale.y * 1.15))}>×1.15</button>
                    <button className="cm-btn" onClick={nudge((p) => p.scale.set(p.scale.x / 1.15, p.scale.y / 1.15))}>÷1.15</button>
                    <button className="cm-btn" onClick={fold}>complete()</button>
                </div>
            </div>
            <div className="cm-api-readout mono">
                <span><i>render Δθ</i><b>{live.dr ?? '—'}</b></span>
                <span><i>render Δs</i><b>{live.ds ?? '—'}</b></span>
                <span className="wide"><MatrixPlate m={live.matrix} /></span>
            </div>
        </div>
    );
}

/* ========================================================== api reference == */

const API_CLUSTERS = [
    {
        title: 'Hold something',
        rows: [
            ['interact(element, options)',
                'A Transformer plus input handling: pan, pinch, rotate, wheel zoom at the cursor, alt+wheel rotation — mouse, touch and pen. Options: pan, pinch, rotate, callback, enabled, debug.'],
            ['bind(element, callback?)',
                'Transform state only, no input handling — for programmatic motion and custom input.'],
            ['transformer.complete()',
                'Folds the volatile render layer into the committed transform, exactly.'],
            ['transformer.destroy()',
                'Fully reversible: listeners, expandos and imposed styles all removed.']
        ],
        demo: <ApiDemoInteract />
    },
    {
        title: 'Convert coordinates',
        rows: [
            ['fromGlobalToLocal(point)',
                'Client coordinates into this element’s local space, through every ancestor transform, layout offset, scroll and SVG viewBox on the way.'],
            ['fromLocalToGlobal(point)', 'The exact inverse.'],
            ['fromGlobalToLocalDelta(point)',
                'Converts a vector rather than a point: translation cancels by construction, only the linear part applies.'],
            ['localScale · globalScale', 'Scale for this element alone, or accumulated down the chain.'],
            ['localRotation · globalRotation', 'The same, in degrees.']
        ],
        demo: <ApiDemoConvert />
    },
    {
        title: 'Compose transforms',
        rows: [
            ['element.renderTransform',
                'Any TransformGroup of public primitives — TranslateTransform, RotateTransform, ScaleTransform, SkewTransform — composed in front of the committed stack every frame.'],
            ['transformer.reapplyTransforms()',
                'Recomposes the matrix and schedules the single CSS write for the next frame.'],
            ['matrix.decompose(m)',
                'Splits any matrix into translate, rotation, scaleX, scaleY (signed) and skewX — idempotent, so folding never drifts.']
        ],
        demo: <ApiDemoStack />
    },
    {
        title: 'Manage a scene',
        rows: [
            ['new TransformScene()',
                'A managed hierarchy: members declare their parent, so conversions never walk the DOM — and layout is measured once, not per conversion.'],
            ['scene.add / scene.interact(el, { parent })',
                'The managed equivalents of bind() and interact(). Parents before children.'],
            ['scene.refreshLayout()',
                'Re-measures every member, root first. The one obligation of managed mode: call it when something outside the scene moves.'],
            ['scene.invalidateLayout()',
                'Marks layout stale without measuring; the next conversion that needs it triggers one refresh.'],
            ['scene.destroy()', 'Destroys every member, leaf first.']
        ],
        code: `const scene = new TransformScene();
const root = await scene.add(worldEl);
const card = await scene.interact(cardEl, { parent: root });

card.fromLocalToGlobal(new DOMPoint(0, 0));   // pure arithmetic
window.addEventListener('resize', () => scene.refreshLayout());`
    },
    {
        title: 'React',
        rows: [
            ['<Transformable as options onTransformer ref>',
                'The declarative component. Keyed updates, refs and StrictMode lifecycle handled; nest them inside a scene provider and they nest in the scene.'],
            ['useInteract(ref, options)',
                'Bind interaction to your own markup: { transformer, ready }, cleanup included.'],
            ['<TransformSceneProvider onScene>',
                'Owns a managed TransformScene and shares it through context.']
        ],
        code: `import { Transformable, TransformSceneProvider }
    from 'transformer.js/react';

<TransformSceneProvider>
    <Transformable className="frame">
        <Transformable className="card">
            drag me — I live in my parent's space
        </Transformable>
    </Transformable>
</TransformSceneProvider>`
    }
];

function ApiReference() {
    return API_CLUSTERS.map((cluster, i) => (
        <div key={cluster.title} className="cm-api-cluster" data-flip={i % 2 === 1}>
            <div className="cm-api-ref">
                <h3>{cluster.title}</h3>
                <dl>
                    {cluster.rows.map(([sig, desc]) => (
                        <div key={sig}>
                            <dt className="mono">{sig}</dt>
                            <dd>{desc}</dd>
                        </div>
                    ))}
                </dl>
            </div>
            <div className="cm-api-side">
                {cluster.demo || <CodeBox code={cluster.code} label="example" />}
            </div>
        </div>
    ));
}

/* ================================================================== page == */

export function Overview() {
    return (
        <>
            <section className="cm-masthead-band">
                <div className="cm-page">
                    <div className="cm-masthead-grid">
                        <div className="cm-masthead-copy">
                            <div className="cm-eyebrow label">Dependency-free 2D geometry</div>
                            <h1 className="cm-product">
                                <Logo size={54} />
                                <span>transformer<em>.js</em></span>
                            </h1>
                            <p className="cm-lede">
                                Pan, rotate and scale HTML or SVG objects — nested to any
                                depth, with gesture pivots and coordinate conversions that
                                stay exact through every parent transform.
                            </p>
                            <div className="cm-cta">
                                <a className="cm-btn-primary" href="#/examples/gestures">
                                    Open the demos
                                </a>
                                <button className="cm-btn-ghost" onClick={() => {
                                    const api = document.getElementById('api');
                                    if (api) api.scrollIntoView({ behavior: 'smooth' });
                                }}>
                                    API reference
                                </button>
                            </div>
                            <InstallSwitcher />
                            <div className="cm-meta mono">
                                v{Transformer.version} · MIT · Pointer Events · DOMMatrix
                            </div>
                        </div>
                        <CalibrationHero />
                    </div>
                </div>
            </section>

            <section className="cm-metrics-band">
                <div className="cm-page">
                    <Metrics />
                </div>
            </section>

            <div className="cm-page">
                <Section kicker="§1" title="What it does">
                    <FeatureRows />
                </Section>

                <Section kicker="§2" title="Examples"
                    lede="Every demo is a real scene driven by the library, and every one shows its own source.">
                    <DirectoryGroup groupId="examples" />
                    <h3 className="cm-subhead">Semantic zoom</h3>
                    <DirectoryGroup groupId="semantic" />
                </Section>

                <Section kicker="§3" title="React"
                    lede="First-class bindings under transformer.js/react — 2 kB, React as an optional peer, the core untouched.">
                    <div className="cm-react-intro">
                        <CodeBox label="app.jsx" code={`import { Transformable } from 'transformer.js/react';

export function Board() {
    return (
        <Transformable className="board">
            <Transformable className="card">tilt the board,
                then drag me</Transformable>
        </Transformable>
    );
}`} />
                        <DirectoryGroup groupId="react" />
                    </div>
                </Section>

                <div id="api">
                    <Section kicker="§4" title="API reference"
                        lede="Five clusters cover the whole surface. The examples beside them are live — the readouts come from the library, not from copy.">
                        <ApiReference />
                    </Section>
                </div>
            </div>
            <Footer />
        </>
    );
}
