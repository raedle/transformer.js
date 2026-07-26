import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Transformer from '../src/transformer.js';
import { GROUPS, PAGES, byGroup, byRoute, neighbours } from './registry.js';
import { mountInstruments } from './demos/instruments.js';
import { highlight, langFor } from './code.jsx';
import { Logo } from './logo.jsx';

/**
 * Shared chrome. Every page is assembled from these pieces, which is what makes
 * fifteen different subjects read as one publication.
 */

/* ---- routing ------------------------------------------------------------- */

/** Hash routing, so the built site works from a static host with no rewrite rules. */
export function useRoute() {
    const read = () => window.location.hash.replace(/^#\/?/, '').replace(/\/$/, '') || '';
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

/* ---- colour mode ----------------------------------------------------------- */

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

/* ---- header ----------------------------------------------------------------- */

function NavGroup({ group, route, open, onToggle, onHoverOpen, onHoverClose }) {
    const pages = byGroup(group.id);
    const active = pages.some((p) => p.route === route);

    return (
        <div className="cm-navgroup" data-open={open}
            style={{ '--group-accent': group.accent }}
            onPointerEnter={onHoverOpen} onPointerLeave={onHoverClose}>
            <button className="cm-navgroup-btn" data-active={active}
                aria-expanded={open} onClick={onToggle}>
                {group.label}
                <span className="chev" aria-hidden>▾</span>
            </button>
            {open && (
                <div className="cm-navpanel">
                    <div className="cm-navpanel-head label">{group.label}</div>
                    {pages.map((p) => (
                        <a key={p.route} href={`#/${p.route}`}
                            data-active={p.route === route}
                            style={{ '--accent': p.accent }}>
                            <span className="n">{p.index}</span>
                            <span className="t">{p.title}</span>
                            <span className="d">{p.blurb}</span>
                        </a>
                    ))}
                </div>
            )}
        </div>
    );
}

/** The full-screen menu for small viewports: every page, grouped, one tap away. */
function MobileMenu({ route, onClose }) {
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => { document.body.style.overflow = ''; };
    }, []);

    return (
        <div className="cm-mobilemenu" role="dialog" aria-label="Navigation">
            <a href="#/" data-active={route === ''} className="cm-mm-overview" onClick={onClose}>
                overview
            </a>
            {GROUPS.map((group) => (
                <div key={group.id} className="cm-mm-group" style={{ '--accent': group.accent }}>
                    <div className="cm-mm-head">
                        <span className="cm-swatch" />
                        {group.label}
                    </div>
                    {byGroup(group.id).map((p) => (
                        <a key={p.route} href={`#/${p.route}`}
                            data-active={p.route === route} onClick={onClose}>
                            <span className="n">{p.index}</span>
                            <span className="t">{p.title}</span>
                        </a>
                    ))}
                </div>
            ))}
            <a className="cm-mm-gh" href="https://github.com/raedle/transformer.js">github ↗</a>
        </div>
    );
}

export function Header({ route, mode, onCycleMode }) {
    const [openGroup, setOpenGroup] = useState(null);
    const [menuOpen, setMenuOpen] = useState(false);
    const hoverTimer = useRef(0);
    // Hover-open only where hover exists; on touch the button click does the work.
    const canHover = useMemo(
        () => typeof window.matchMedia === 'function' && window.matchMedia('(hover: hover)').matches,
        []
    );

    const hoverOpen = (id) => {
        if (!canHover) return;
        clearTimeout(hoverTimer.current);
        setOpenGroup(id);
    };
    const hoverClose = () => {
        if (!canHover) return;
        clearTimeout(hoverTimer.current);
        hoverTimer.current = setTimeout(() => setOpenGroup(null), 180);
    };

    // Any navigation or outside click closes the panel.
    useEffect(() => { setOpenGroup(null); setMenuOpen(false); }, [route]);
    useEffect(() => {
        if (!openGroup) return undefined;
        const close = (event) => {
            if (!event.target.closest('.cm-navgroup')) setOpenGroup(null);
        };
        window.addEventListener('pointerdown', close);
        return () => window.removeEventListener('pointerdown', close);
    }, [openGroup]);

    return (
        <header className="cm-header">
            <a className="cm-brand" href="#/">
                <Logo />
                transformer<em>.js</em>
                <span className="v">v{Transformer.version}</span>
            </a>
            <nav className="cm-nav" aria-label="Sections">
                <a href="#/" data-active={route === ''} className="cm-nav-overview">overview</a>
                {GROUPS.map((group) => (
                    <NavGroup key={group.id} group={group} route={route}
                        open={openGroup === group.id}
                        onToggle={() => setOpenGroup(openGroup === group.id ? null : group.id)}
                        onHoverOpen={() => hoverOpen(group.id)}
                        onHoverClose={hoverClose} />
                ))}
            </nav>
            <div className="cm-header-end">
                <a className="cm-gh" href="https://github.com/raedle/transformer.js">github</a>
                <button className="cm-mode" onClick={onCycleMode} title="Cycle colour mode">
                    {mode}
                </button>
                <button className="cm-burger" aria-label="Menu" aria-expanded={menuOpen}
                    onClick={() => setMenuOpen(!menuOpen)}>
                    {menuOpen ? '✕' : '☰'}
                </button>
            </div>
            {menuOpen && <MobileMenu route={route} onClose={() => setMenuOpen(false)} />}
        </header>
    );
}

/** The strip under the header on every demo page: where you are, and prev/next. */
export function SubNav({ page }) {
    const group = GROUPS.find((g) => g.id === page.group);
    const { prev, next } = neighbours(page);

    return (
        <div className="cm-subnav" style={{ '--accent': page.accent }}>
            <span className="cm-subnav-crumb">
                <i className="cm-swatch" />
                <span className="label">{group.label}</span>
                <b>{page.index}</b> {page.title}
            </span>
            <span className="cm-subnav-steps">
                {prev
                    ? <a href={`#/${prev.route}`} title={prev.title}>← {prev.index}</a>
                    : <span className="dim">←</span>}
                <a href="#/" title="Overview">index</a>
                {next
                    ? <a href={`#/${next.route}`} title={next.title}>{next.index} →</a>
                    : <span className="dim">→</span>}
            </span>
        </div>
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
        </footer>
    );
}

/* ---- editorial bands ----------------------------------------------------- */

/** A documentation band: number + label column on the left, prose on the right. */
export function Band({ label, title, children, accent }) {
    return (
        <section className="cm-band" style={accent ? { '--accent': accent } : undefined}>
            <div className="cm-band-head">
                <div className="label cm-band-label">{label}</div>
                {title ? <h2>{title}</h2> : <div />}
            </div>
            <div className="cm-cols">
                <div className="cm-band-rule" />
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
 * page modules and handed here, so what you read is exactly what runs.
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

    const html = useMemo(() => highlight(files[active], langFor(active)), [files, active]);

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
                <pre><code dangerouslySetInnerHTML={{ __html: html }} /></pre>
            </div>
        </div>
    );
}

/* ---- demo shell ---------------------------------------------------------- */

/**
 * The frame every demo shares: subnav strip, full-height stage on the left, fixed
 * inspector rail on the right, documentation band underneath, compact footer.
 */
export function DemoShell({ page, stageRef, rail, docs, source, resolveTarget, instruments = true }) {
    const [showSource, setShowSource] = useState(false);

    const resolveRef = useRef(resolveTarget);
    resolveRef.current = resolveTarget;

    useEffect(() => {
        const stage = stageRef.current;
        if (!stage || !instruments) return undefined;

        const mounted = mountInstruments(stage, (event) => {
            if (resolveRef.current) return resolveRef.current(event);
            let element = event.target;
            while (element && element !== stage) {
                if (element.transformer) return element.transformer;
                element = element.parentElement || element.parentNode;
            }
            return null;
        });

        return () => mounted.destroy();
         
    }, [stageRef, instruments]);

    return (
        <>
            <SubNav page={page} />
            <div className="cm-demo" style={{ '--accent': page.accent }}>
                <div className="cm-stage" ref={stageRef}>
                    <div className="cm-stage-tag">
                        <span className="cm-swatch" />
                        {page.index} · {page.title}
                    </div>
                </div>
                <aside className="cm-rail">
                    {rail}
                    {source && (
                        <section>
                            <h4>Source</h4>
                            <div className="cm-controls">
                                <button className="cm-btn" onClick={() => setShowSource(true)}>
                                    view source
                                </button>
                            </div>
                        </section>
                    )}
                </aside>
            </div>

            <div className="cm-page">{docs}</div>
            <Footer />

            {showSource && source && (
                <SourceDialog files={source} onClose={() => setShowSource(false)} />
            )}
        </>
    );
}

/* ---- shared hooks ---------------------------------------------------------- */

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

export { PAGES, GROUPS, byRoute };
