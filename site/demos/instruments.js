/**
 * The instrument layer.
 *
 * A crosshair that follows the pointer and reads out its position in the local
 * coordinate space of whatever is under it, and the local axes of the element
 * being dragged, drawn on the element itself.
 *
 * The point is not decoration. Both are the library's own arithmetic made
 * visible: the crosshair coordinates come from fromGlobalToLocal, and the axes
 * are the frame that fromGlobalToLocalDelta divides by.
 *
 * PERFORMANCE CONTRACT. The pointer handlers do nothing but record the latest event;
 * every geometry read (getBoundingClientRect, the coordinate conversions) and every
 * DOM write happens once per frame in a single rAF tick, reads before writes. The
 * first version did all of it per pointermove — at 120Hz, interleaved with React's
 * own text commits, that is a forced synchronous layout per event. It also inflated
 * the "gesture µs/move" readout, which brackets the library's handlers on document
 * and therefore included whatever this layer did in between.
 */

const SVG_NS = 'http://www.w3.org/2000/svg';

function svg(tag, attrs) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const key in attrs) node.setAttribute(key, attrs[key]);
    return node;
}

/**
 * Mounts the instrument overlay onto a stage.
 *
 * @param {Element} stage The demo stage.
 * @param {Function} resolve Given an event, returns the transformer to read against.
 * @returns {Object} { read, destroy } — read() yields the current coordinates.
 */
export function mountInstruments(stage, resolve, { onSelect } = {}) {
    const layer = svg('svg', { class: 'cm-instr' });
    const axisX = svg('line', { class: 'cm-instr-axis x' });
    const axisY = svg('line', { class: 'cm-instr-axis y' });
    const originDot = svg('circle', { class: 'cm-instr-origin', r: '2.5' });
    // Four corner brackets mark the selected object, drawn in stage space from the
    // object's own corners via fromLocalToGlobal — so they rotate and scale with it.
    const brackets = [0, 1, 2, 3].map(() => svg('path', { class: 'cm-instr-bracket' }));
    layer.append(axisX, axisY, originDot, ...brackets);

    const cross = document.createElement('div');
    cross.className = 'cm-instr-cross';
    cross.innerHTML = '<i></i><i></i><b></b>';
    const label = cross.querySelector('b');

    stage.append(layer, cross);

    const state = { local: null, global: null, target: null };
    let selected = null;
    let lastEvent = null;
    let dirty = false;
    let lastLabel = '';
    let raf = 0;

    const hideAxes = () => {
        axisX.style.opacity = axisY.style.opacity = originDot.style.opacity = '0';
    };
    hideAxes();

    /* ---- handlers: record only -------------------------------------------- */

    const onMove = (event) => {
        lastEvent = event;
        dirty = true;
    };

    /**
     * Sticky selection: the last object grabbed keeps its corner brackets until
     * something else — or the empty stage — is clicked. Elements that fill the
     * stage (a camera plane, a world container) are exempt: bracketing the whole
     * stage reads as a broken border, not a selection.
     */
    const select = (transformer) => {
        let next = transformer || null;
        const element = next && next.element;
        if (element) {
            const stageRect = stage.getBoundingClientRect();
            const rect = element.getBoundingClientRect();
            if (rect.width * rect.height >= stageRect.width * stageRect.height * 0.8) {
                next = null;
            }
        }
        if (next === selected) return;
        selected = next;
        if (onSelect) onSelect(selected);
    };

    const onDown = (event) => {
        state.target = resolve(event);
        select(state.target);
        lastEvent = event;
        dirty = true;
    };

    const onUp = () => {
        state.target = null;
        hideAxes();
    };

    const onLeave = () => { cross.dataset.on = 'false'; };

    stage.addEventListener('pointermove', onMove);
    stage.addEventListener('pointerdown', onDown, true);
    stage.addEventListener('pointerleave', onLeave);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);

    /* ---- per-frame: reads, then writes ------------------------------------- */

    /** Draws the target's local x and y axes, in stage coordinates. */
    const drawAxes = (rect) => {
        const t = state.target;
        if (!t || !t.element || !t.element.isConnected) { hideAxes(); return; }

        try {
            const origin = t.fromLocalToGlobal(new DOMPoint(0, 0));
            const xTip = t.fromLocalToGlobal(new DOMPoint(56, 0));
            const yTip = t.fromLocalToGlobal(new DOMPoint(0, 56));

            axisX.setAttribute('x1', origin.x - rect.left);
            axisX.setAttribute('y1', origin.y - rect.top);
            axisX.setAttribute('x2', xTip.x - rect.left);
            axisX.setAttribute('y2', xTip.y - rect.top);
            axisY.setAttribute('x1', origin.x - rect.left);
            axisY.setAttribute('y1', origin.y - rect.top);
            axisY.setAttribute('x2', yTip.x - rect.left);
            axisY.setAttribute('y2', yTip.y - rect.top);
            originDot.setAttribute('cx', origin.x - rect.left);
            originDot.setAttribute('cy', origin.y - rect.top);
            axisX.style.opacity = axisY.style.opacity = originDot.style.opacity = '1';
        } catch {
            // A singular matrix mid-gesture is not worth interrupting the demo for.
            hideAxes();
        }
    };

    const hideBrackets = () => brackets.forEach((b) => b.setAttribute('d', ''));

    /** The selected object's four corners, bracketed in stage coordinates. */
    const drawBrackets = (rect) => {
        const t = selected;
        const element = t && t.element;
        if (!element || !element.isConnected) { hideBrackets(); return; }

        let w; let h; let ox = 0; let oy = 0;
        if (element instanceof HTMLElement) {
            w = element.offsetWidth;
            h = element.offsetHeight;
        } else if (typeof element.getBBox === 'function') {
            const box = element.getBBox();
            ox = box.x; oy = box.y; w = box.width; h = box.height;
        } else {
            hideBrackets();
            return;
        }
        if (!w || !h) { hideBrackets(); return; }

        try {
            const local = [[ox, oy], [ox + w, oy], [ox + w, oy + h], [ox, oy + h]];
            const pts = local.map(([x, y]) => {
                const p = t.fromLocalToGlobal(new DOMPoint(x, y));
                return { x: p.x - rect.left, y: p.y - rect.top };
            });
            // Brackets sit slightly OUTSIDE the corner, pushed along both edges.
            const pad = 4;
            for (let i = 0; i < 4; i++) {
                const c = pts[i];
                const prev = pts[(i + 3) % 4];
                const next = pts[(i + 1) % 4];
                const leg = (from, to, length) => {
                    const dx = to.x - from.x;
                    const dy = to.y - from.y;
                    const d = Math.hypot(dx, dy) || 1;
                    return { x: (dx / d) * length, y: (dy / d) * length };
                };
                const a = leg(c, prev, Math.min(13, Math.hypot(prev.x - c.x, prev.y - c.y) * 0.3));
                const b = leg(c, next, Math.min(13, Math.hypot(next.x - c.x, next.y - c.y) * 0.3));
                const off = { x: -(a.x + b.x), y: -(a.y + b.y) };
                const norm = Math.hypot(off.x, off.y) || 1;
                const cx = c.x + (off.x / norm) * pad;
                const cy = c.y + (off.y / norm) * pad;
                brackets[i].setAttribute('d',
                    `M ${cx + a.x} ${cy + a.y} L ${cx} ${cy} L ${cx + b.x} ${cy + b.y}`);
            }
        } catch {
            hideBrackets();
        }
    };

    const tick = () => {
        raf = requestAnimationFrame(tick);

        const dragging = !!state.target;
        if (!dirty && !dragging && !selected) return;

        // One geometry read per frame, before any write this layer makes.
        const rect = stage.getBoundingClientRect();

        if (lastEvent && dirty) {
            dirty = false;
            const sx = lastEvent.clientX - rect.left;
            const sy = lastEvent.clientY - rect.top;

            cross.style.transform = `translate(${sx}px, ${sy}px)`;
            cross.dataset.on = 'true';

            const t = state.target || resolve(lastEvent);
            state.global = { x: lastEvent.clientX, y: lastEvent.clientY };

            if (t && t.element && t.element.isConnected) {
                try {
                    state.local = t.fromGlobalToLocal(
                        new DOMPoint(lastEvent.clientX, lastEvent.clientY)
                    );
                    const text =
                        `${state.local.x.toFixed(1)}, ${state.local.y.toFixed(1)}`;
                    if (text !== lastLabel) {
                        lastLabel = text;
                        label.textContent = text;
                    }
                } catch {
                    state.local = null;
                }
            }
        }

        if (dragging) drawAxes(rect);
        drawBrackets(rect);
    };
    raf = requestAnimationFrame(tick);

    return {
        read: () => state,
        select,
        destroy() {
            cancelAnimationFrame(raf);
            stage.removeEventListener('pointermove', onMove);
            stage.removeEventListener('pointerdown', onDown, true);
            stage.removeEventListener('pointerleave', onLeave);
            window.removeEventListener('pointerup', onUp);
            window.removeEventListener('pointercancel', onUp);
            layer.remove();
            cross.remove();
        }
    };
}

/**
 * The naive conversion this library exists to replace.
 *
 * It does what an obvious implementation does: read the element's OWN transform and
 * invert it, ignoring every ancestor. That is correct for a single unnested element
 * and wrong the moment anything above it is scaled or rotated — which is precisely
 * the failure the comparison toggle demonstrates.
 */
export function naiveGlobalToLocalDelta(element, deltaPoint) {
    const own = new DOMMatrix(window.getComputedStyle(element).transform);
    const determinant = own.a * own.d - own.b * own.c;

    if (!determinant) return new DOMPoint(deltaPoint.x, deltaPoint.y);

    return new DOMPoint(
        (own.d * deltaPoint.x - own.c * deltaPoint.y) / determinant,
        (own.a * deltaPoint.y - own.b * deltaPoint.x) / determinant
    );
}

/** Eases a displayed number toward its target so readouts settle like instruments. */
export function makeSettler(initial = 0) {
    let current = initial;
    return (target) => {
        if (!Number.isFinite(target)) return current;
        current += (target - current) * 0.22;
        if (Math.abs(target - current) < 1e-4) current = target;
        return current;
    };
}
