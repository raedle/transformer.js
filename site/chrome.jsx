import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Transformer from '../src/transformer.js';
import { mountInstruments } from './demos/instruments.js';

/**
 * Shared chrome. Every page in the collection is assembled from these, which is what
 * makes six different subjects read as one publication.
 */

/* ---- routing ------------------------------------------------------------- */

/** Hash routing, so the built site works from a static host with no rewrite rules. */
export function useRoute() {
    const read = () => window.location.hash.replace(/^#\/?/, '') || '';
    const [route, setRoute] = useState(read);

    useEffect(() => {
        const onChange = () => {
            setRoute(read());
            window.scrollTo(0, 0);
        };
        window.addEventListener('hashchange', onChange);
        return () => window.removeEventListener('hashchange', onChange);
    }, []);

    return route;
}

/* ---- demo registry ------------------------------------------------------- */

export const DEMOS = [
    {
        slug: 'atlas', index: '01', title: 'Atlas', accent: 'var(--cm-coral)',
        blurb: 'A survey sheet that pans and zooms, with plates nested inside it that move on their own.',
        subject: 'Nested transformers'
    },
    {
        slug: 'plate', index: '02', title: 'Plate', accent: 'var(--cm-cyan)',
        blurb: 'Deep zoom across fourteen orders of magnitude, with a live precision readout.',
        subject: 'Numerical range'
    },
    {
        slug: 'schematic', index: '03', title: 'Schematic', accent: 'var(--cm-green)',
        blurb: 'An SVG drawing where the viewBox scales user units to pixels underneath the gestures.',
        subject: 'SVG and viewBox'
    },
    {
        slug: 'specimens', index: '04', title: 'Specimens', accent: 'var(--cm-yellow)',
        blurb: 'Loose cards on a tray. Two fingers pinch and rotate; one drags.',
        subject: 'Multi-touch'
    },
    {
        slug: 'orrery', index: '05', title: 'Orrery', accent: 'var(--cm-violet)',
        blurb: 'Rings within rings within rings. Depth is nearly free — the readout proves it.',
        subject: 'Hierarchy depth'
    },
    {
        slug: 'caliper', index: '06', title: 'Caliper', accent: 'var(--cm-coral)',
        blurb: 'Decompose a matrix, recompose it ten thousand times, and measure the drift.',
        subject: 'Decomposition'
    }
];

/* ---- header, footer ------------------------------------------------------ */

/**
 * Colour mode lives in App so it can drive Astryx's <Theme mode> prop, which is what
 * actually swaps the tokens. Setting colorScheme alone only affects form controls.
 */
export function useColorMode() {
    const [mode, setMode] = useState(() => localStorage.getItem('cm-mode') || 'system');

    useEffect(() => {
        document.documentElement.style.colorScheme =
            mode === 'system' ? 'light dark' : mode;
        localStorage.setItem('cm-mode', mode);
    }, [mode]);

    const next = { system: 'light', light: 'dark', dark: 'system' };
    return [mode, () => setMode(next[mode])];
}

export function Header({ route, mode, onCycleMode }) {
    return (
        <header className="cm-header">
            <a className="cm-brand" href="#/">
                transformer<em>.js</em>
                <span className="v">v{Transformer.version}</span>
            </a>
            <nav className="cm-nav" aria-label="Sections">
                <a href="#/" data-active={route === ''}>overview</a>
                {DEMOS.map((d) => (
                    <a key={d.slug} href={`#/${d.slug}`} data-active={route === d.slug}>
                        {d.index} {d.title.toLowerCase()}
                    </a>
                ))}
            </nav>
            <div className="cm-header-end">
                <button className="cm-mode" onClick={onCycleMode} title="Cycle colour mode">
                    {mode}
                </button>
            </div>
        </header>
    );
}

export function Footer() {
    return (
        <footer className="cm-footer">
            <span>transformer.js v{Transformer.version}</span>
            <span className="sep">/</span>
            <span>MIT</span>
            <span className="sep">/</span>
            <span>zero runtime dependencies</span>
            <span className="sep">/</span>
            <a href="https://github.com/raedle/transformer.js">source</a>
            <span className="sep">/</span>
            <span>Calibration Manual — set in Avenir Next and SF Mono</span>
        </footer>
    );
}

/* ---- editorial bands ----------------------------------------------------- */

/** A documentation band: label column on the left, prose on the right. */
export function Band({ label, title, children }) {
    return (
        <section className="cm-band">
            <div className="cm-band-head">
                <div className="label">{label}</div>
                {title ? <h2>{title}</h2> : <div />}
            </div>
            <div className="cm-cols">
                <div />
                <div>{children}</div>
            </div>
        </section>
    );
}

/* ---- readouts ------------------------------------------------------------ */

export function Readout({ rows }) {
    return (
        <dl className="readout">
            {rows.map(([k, v, sig]) => (
                <div key={k} style={{ display: 'contents' }}>
                    <dt>{k}</dt>
                    <dd className={sig ? 'sig' : undefined}>{v}</dd>
                </div>
            ))}
        </dl>
    );
}

/** A 2x3 affine printed as a plate. */
export function MatrixPlate({ m }) {
    if (!m) return <pre className="matrix">—</pre>;
    const f = (n, d = 4) => n.toFixed(d).padStart(9);
    return (
        <pre className="matrix">
{`a ${f(m.a)}   c ${f(m.c)}
b ${f(m.b)}   d ${f(m.d)}
e ${f(m.e, 1)}   f ${f(m.f, 1)}`}
        </pre>
    );
}

/* ---- source dialog ------------------------------------------------------- */

/**
 * Every demo exposes its own source. The files are imported raw at build time by the
 * demo modules and handed here, so what you read is exactly what runs.
 */
export function SourceDialog({ files, onClose }) {
    const names = Object.keys(files);
    const [active, setActive] = useState(names[0]);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        const onKey = (event) => event.key === 'Escape' && onClose();
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [onClose]);

    const copy = useCallback(async () => {
        try {
            await navigator.clipboard.writeText(files[active]);
            setCopied(true);
            setTimeout(() => setCopied(false), 1400);
        } catch {
            // Clipboard blocked (insecure origin, permissions). The source is on
            // screen either way, so this is not worth surfacing as an error.
        }
    }, [files, active]);

    return (
        <div className="cm-src-backdrop" onClick={onClose}>
            <div className="cm-src registration" onClick={(e) => e.stopPropagation()}
                role="dialog" aria-modal="true" aria-label="Demo source">
                <div className="cm-src-bar">
                    {names.map((name) => (
                        <button key={name} className="cm-src-tab"
                            data-active={name === active} onClick={() => setActive(name)}>
                            {name}
                        </button>
                    ))}
                    <div style={{ marginLeft: 'auto', display: 'flex', gap: 4 }}>
                        <button className="cm-btn" onClick={copy}>
                            {copied ? 'copied' : 'copy'}
                        </button>
                        <button className="cm-btn" onClick={onClose}>close</button>
                    </div>
                </div>
                <pre>{files[active]}</pre>
            </div>
        </div>
    );
}

/* ---- demo shell ---------------------------------------------------------- */

/**
 * The frame every demo shares: full-height stage on the left, fixed-width inspector
 * rail on the right, documentation band underneath, compact footer.
 */
export function DemoShell({ demo, stageRef, rail, docs, source, resolveTarget }) {
    const [showSource, setShowSource] = useState(false);

    // Every demo gets the instrument layer: the crosshair reads live coordinates in
    // the local space of whatever is under it, and grabbing something draws its own
    // axes on it. Mounted here rather than per demo so the collection behaves alike.
    const resolveRef = useRef(resolveTarget);
    resolveRef.current = resolveTarget;

    useEffect(() => {
        const stage = stageRef.current;
        if (!stage) return undefined;

        const instruments = mountInstruments(stage, (event) => {
            if (resolveRef.current) return resolveRef.current(event);
            // Default: the nearest ancestor of the pointer that carries a transformer.
            let element = event.target;
            while (element && element !== stage) {
                if (element.transformer) return element.transformer;
                element = element.parentElement || element.parentNode;
            }
            return null;
        });

        return () => instruments.destroy();
    }, [stageRef]);

    return (
        <>
            <div className="cm-demo" style={{ '--accent': demo.accent }}>
                <div className="cm-stage" ref={stageRef}>
                    <div className="cm-stage-tag">
                        <span className="cm-swatch" />
                        {demo.index} · {demo.title} · {demo.subject}
                    </div>
                </div>
                <aside className="cm-rail">
                    {rail}
                    <section>
                        <h4>Source</h4>
                        <div className="cm-controls">
                            <button className="cm-btn" onClick={() => setShowSource(true)}>
                                view source
                            </button>
                        </div>
                    </section>
                </aside>
            </div>

            <div className="cm-page">{docs}</div>
            <Footer />

            {showSource && (
                <SourceDialog files={source} onClose={() => setShowSource(false)} />
            )}
        </>
    );
}

/* ---- shared demo helpers ------------------------------------------------- */

/**
 * Functional-update guard: keeps the PREVIOUS state object when nothing changed, so
 * React bails out of the re-render. Without this, every useTicker consumer called
 * setState with a fresh object literal each frame and re-rendered its entire page
 * subtree at display refresh rate — while completely idle.
 */
export function ifChanged(next) {
    return (prev) => {
        if (!prev) return next;
        const prevKeys = Object.keys(prev);
        const nextKeys = Object.keys(next);
        if (prevKeys.length !== nextKeys.length) return next;
        for (const key of nextKeys) {
            if (!Object.is(prev[key], next[key])) return next;
        }
        return prev;
    };
}

/** Frame-paced sampler for the live readouts, so they never drive the gesture cost. */
export function useTicker(fn, deps = []) {
    const saved = useRef(fn);
    saved.current = fn;

    useEffect(() => {
        let raf = 0;
        const tick = () => {
            saved.current();
            raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, deps);
}

/** Measures the library's own per-move cost by bracketing its handlers. */
export function useGestureCost() {
    const state = useRef({ total: 0, count: 0, entered: 0, active: false, value: '—' });

    useEffect(() => {
        const s = state.current;
        const down = () => { s.active = true; };
        const up = () => { s.active = false; };
        // Capture runs before the element-level handlers, bubble runs after, so the
        // difference is time spent inside transformer.js and nothing else.
        const pre = () => { s.entered = performance.now(); };
        const post = (event) => {
            if (!s.active || !event.isPrimary) return;
            s.total += performance.now() - s.entered;
            s.count++;
        };
        document.addEventListener('pointerdown', down, true);
        document.addEventListener('pointerup', up, true);
        document.addEventListener('pointercancel', up, true);
        document.addEventListener('pointermove', pre, true);
        document.addEventListener('pointermove', post);
        return () => {
            document.removeEventListener('pointerdown', down, true);
            document.removeEventListener('pointerup', up, true);
            document.removeEventListener('pointercancel', up, true);
            document.removeEventListener('pointermove', pre, true);
            document.removeEventListener('pointermove', post);
        };
    }, []);

    return useMemo(() => ({
        read() {
            const s = state.current;
            if (s.count) {
                s.value = `${(s.total / s.count * 1000).toFixed(1)} µs`;
                s.total = 0;
                s.count = 0;
            }
            return s.value;
        }
    }), []);
}
