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
export function mountInstruments(stage, resolve) {
    const layer = svg('svg', { class: 'cm-instr' });
    const axisX = svg('line', { class: 'cm-instr-axis x' });
    const axisY = svg('line', { class: 'cm-instr-axis y' });
    const originDot = svg('circle', { class: 'cm-instr-origin', r: '2.5' });
    layer.append(axisX, axisY, originDot);

    const cross = document.createElement('div');
    cross.className = 'cm-instr-cross';
    cross.innerHTML = '<i></i><i></i><b></b>';
    const label = cross.querySelector('b');

    stage.append(layer, cross);

    const state = { local: null, global: null, target: null };
    let selectedElement = null;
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
     * Sticky selection: the last object grabbed keeps an outline, so it is always
     * clear which thing the readouts describe. Elements that fill the stage (a
     * camera plane, a world container) are exempt — outlining the whole stage
     * reads as a broken border, not a selection.
     */
    const select = (transformer) => {
        const element = transformer && transformer.element;
        if (selectedElement === element) return;
        if (selectedElement) delete selectedElement.dataset.cmSelected;
        selectedElement = null;
        if (!element || !(element instanceof HTMLElement)) return;

        const stageRect = stage.getBoundingClientRect();
        const rect = element.getBoundingClientRect();
        if (rect.width * rect.height >= stageRect.width * stageRect.height * 0.8) return;

        element.dataset.cmSelected = 'true';
        selectedElement = element;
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

    const tick = () => {
        raf = requestAnimationFrame(tick);

        const dragging = !!state.target;
        if (!dirty && !dragging) return;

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
    };
    raf = requestAnimationFrame(tick);

    return {
        read: () => state,
        destroy() {
            cancelAnimationFrame(raf);
            if (selectedElement) delete selectedElement.dataset.cmSelected;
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
