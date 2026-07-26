/**
 * The instrument layer.
 *
 * A crosshair that follows the pointer and reads out its position in the local
 * coordinate space of whatever is under it; the local axes of the element being
 * dragged, drawn on the element itself; and a fading trace of the pointer path.
 *
 * The point is not decoration. Every one of these is the library's own arithmetic
 * made visible: the crosshair coordinates come from fromGlobalToLocal, the axes are
 * the frame that fromGlobalToLocalDelta divides by, and the trace shows a path that
 * stays straight in local space even while the world beneath it rotates.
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
export function mountInstruments(stage, resolve) {
    const layer = svg('svg', { class: 'cm-instr' });
    const trace = svg('polyline', { class: 'cm-instr-trace' });
    const axisX = svg('line', { class: 'cm-instr-axis x' });
    const axisY = svg('line', { class: 'cm-instr-axis y' });
    const originDot = svg('circle', { class: 'cm-instr-origin', r: '2.5' });
    layer.append(trace, axisX, axisY, originDot);

    const cross = document.createElement('div');
    cross.className = 'cm-instr-cross';
    cross.innerHTML = '<i></i><i></i><b></b>';
    const label = cross.querySelector('b');

    stage.append(layer, cross);

    const state = { local: null, global: null, target: null };
    const points = [];
    let raf = 0;

    const hideAxes = () => {
        axisX.style.opacity = axisY.style.opacity = originDot.style.opacity = '0';
    };
    hideAxes();

    /** Draws the target's local x and y axes, in client coordinates. */
    const drawAxes = () => {
        const t = state.target;
        if (!t || !t.element || !t.element.isConnected) { hideAxes(); return; }

        const rect = stage.getBoundingClientRect();
        const toStage = (p) => ({ x: p.x - rect.left, y: p.y - rect.top });

        try {
            const o = toStage(t.fromLocalToGlobal(new DOMPoint(0, 0)));
            const x = toStage(t.fromLocalToGlobal(new DOMPoint(56, 0)));
            const y = toStage(t.fromLocalToGlobal(new DOMPoint(0, 56)));

            axisX.setAttribute('x1', o.x); axisX.setAttribute('y1', o.y);
            axisX.setAttribute('x2', x.x); axisX.setAttribute('y2', x.y);
            axisY.setAttribute('x1', o.x); axisY.setAttribute('y1', o.y);
            axisY.setAttribute('x2', y.x); axisY.setAttribute('y2', y.y);
            originDot.setAttribute('cx', o.x); originDot.setAttribute('cy', o.y);
            axisX.style.opacity = axisY.style.opacity = originDot.style.opacity = '1';
        } catch {
            // A singular matrix mid-gesture is not worth interrupting the demo for.
            hideAxes();
        }
    };

    const onMove = (event) => {
        const rect = stage.getBoundingClientRect();
        const sx = event.clientX - rect.left;
        const sy = event.clientY - rect.top;

        cross.style.transform = `translate(${sx}px, ${sy}px)`;
        cross.dataset.on = 'true';

        const t = state.target || resolve(event);
        state.global = { x: event.clientX, y: event.clientY };

        if (t && t.element && t.element.isConnected) {
            try {
                const local = t.fromGlobalToLocal(new DOMPoint(event.clientX, event.clientY));
                state.local = local;
                label.textContent =
                    `${local.x.toFixed(1)}, ${local.y.toFixed(1)}`;
            } catch {
                state.local = null;
            }
        }

        if (state.target) {
            points.push(sx, sy);
            // A short tail: long enough to read the path, short enough not to smear.
            if (points.length > 120) points.splice(0, points.length - 120);
            trace.setAttribute('points', points.join(' '));
        }
    };

    const onDown = (event) => {
        state.target = resolve(event);
        points.length = 0;
        trace.setAttribute('points', '');
        trace.style.opacity = '1';
    };

    const onUp = () => {
        state.target = null;
        hideAxes();
        trace.style.opacity = '0';
    };

    const onLeave = () => { cross.dataset.on = 'false'; };

    stage.addEventListener('pointermove', onMove);
    stage.addEventListener('pointerdown', onDown, true);
    stage.addEventListener('pointerleave', onLeave);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);

    const tick = () => {
        if (state.target) drawAxes();
        raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return {
        read: () => state,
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
