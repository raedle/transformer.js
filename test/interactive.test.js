import { describe, it, expect, afterEach } from 'vitest';
import { interactive } from '../src/extensions/interactive';
import { el, cleanup } from './helpers';

afterEach(cleanup);

function pointer(node, type, id, x, y, extra = {}) {
    node.dispatchEvent(new PointerEvent(type, {
        pointerId: id,
        clientX: x,
        clientY: y,
        button: 0,
        isPrimary: id === 1,
        bubbles: true,
        cancelable: true,
        ...extra
    }));
}

/** Lets the rAF-coalesced write in updateElement actually run. */
function nextFrame() {
    return new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
}

describe('interactive', () => {

    it('pans by the pointer delta', async () => {
        const node = el(null);
        const transformer = await interactive(node);

        pointer(node, 'pointerdown', 1, 100, 100);
        pointer(node, 'pointermove', 1, 150, 130);

        expect(node.translateTransform.x).toBeCloseTo(50, 3);
        expect(node.translateTransform.y).toBeCloseTo(30, 3);

        transformer.destroy();
    });

    // The recognizer reports values relative to the most recent onStart. interactive
    // re-latches its start values at that same moment, so the two must agree -- if the
    // recognizer kept reporting cumulative-from-gesture-start while interactive
    // re-latched from transforms that already contained that accumulation, the
    // gesture-so-far would be applied twice.
    it('does not double-apply the drag so far when a second pointer lands', async () => {
        const node = el(null);
        const transformer = await interactive(node);

        pointer(node, 'pointerdown', 1, 100, 100);
        pointer(node, 'pointermove', 1, 150, 100);
        expect(node.translateTransform.x).toBeCloseTo(50, 3);

        // Second finger lands far away: the centre jumps, but that is not a pan.
        pointer(node, 'pointerdown', 2, 300, 100);
        // Both fingers shift 10px right -> centre moves 10px -> total pan 60.
        pointer(node, 'pointermove', 1, 160, 100);
        pointer(node, 'pointermove', 2, 310, 100);

        // Asserted on the COMPOSITE: the pointer-set change folds the render layer
        // into the committed one, so the ledger moves but the position must not.
        expect(transformer.elementMatrix.e).toBeCloseTo(60, 3);

        transformer.destroy();
    });

    it('does not square the scale when a pointer is lifted and re-lands mid-pinch', async () => {
        const node = el(null);
        const transformer = await interactive(node);

        pointer(node, 'pointerdown', 1, 0, 0);
        pointer(node, 'pointerdown', 2, 100, 0);
        pointer(node, 'pointermove', 2, 200, 0);
        expect(node.scaleTransform.x).toBeCloseTo(2, 3);

        // Lift and re-land one finger, as happens during a long pinch.
        pointer(node, 'pointerup', 1, 0, 0);
        pointer(node, 'pointerdown', 1, 0, 0);
        pointer(node, 'pointermove', 2, 201, 0);

        // Still ~2 on the composite, not 4. (The fold at the pointer-set change moves
        // the accumulation into the committed layer; the render layer restarts fresh.)
        const composite = Math.hypot(transformer.elementMatrix.a, transformer.elementMatrix.b);
        expect(composite).toBeGreaterThan(1.9);
        expect(composite).toBeLessThan(2.1);

        transformer.destroy();
    });

    it('reports pinch scale and rotation', async () => {
        const node = el(null);
        const transformer = await interactive(node);

        pointer(node, 'pointerdown', 1, 0, 0);
        pointer(node, 'pointerdown', 2, 100, 0);
        pointer(node, 'pointermove', 1, 0, -100);
        pointer(node, 'pointermove', 2, 0, 100);

        expect(node.scaleTransform.x).toBeCloseTo(2, 3);
        expect(node.rotateTransform.angle).toBeCloseTo(90, 2);

        transformer.destroy();
    });

    // complete() used to re-read the DOM via getComputedStyle. The rAF that writes the
    // transform is still pending when pointerup arrives in the same task, so it read
    // the PREVIOUS frame and committed that -- silently discarding the gesture.
    it('commits the gesture even when pointerup precedes the pending frame', async () => {
        const node = el(null);
        const transformer = await interactive(node);

        // All in one task: no frame runs between the move and the release.
        pointer(node, 'pointerdown', 1, 0, 0);
        pointer(node, 'pointermove', 1, 50, 0);
        pointer(node, 'pointerup', 1, 50, 0);

        await nextFrame();

        expect(transformer._translateTransform.x).toBeCloseTo(50, 3);
        expect(node.translateTransform.x).toBeCloseTo(0, 3);

        transformer.destroy();
    });

    it('does not start a gesture from a non-primary mouse button', async () => {
        const node = el(null);
        const transformer = await interactive(node);

        pointer(node, 'pointerdown', 1, 0, 0, { button: 2, pointerType: 'mouse' });
        pointer(node, 'pointermove', 1, 120, 0);

        expect(node.translateTransform.x).toBeCloseTo(0, 3);

        transformer.destroy();
    });

    it('respects enabled: false', async () => {
        const node = el(null);
        const transformer = await interactive(node, { enabled: false });

        pointer(node, 'pointerdown', 1, 0, 0);
        pointer(node, 'pointermove', 1, 80, 40);

        expect(node.translateTransform.x).toBeCloseTo(0, 3);

        transformer.destroy();
    });

    it('honours the callback veto by suppressing the CSS write', async () => {
        const node = el(null);
        const transformer = await interactive(node, { callback: () => false });

        pointer(node, 'pointerdown', 1, 0, 0);
        pointer(node, 'pointermove', 1, 40, 0);

        await nextFrame();

        // The model moved, the DOM did not.
        expect(node.translateTransform.x).toBeCloseTo(40, 3);
        expect(window.getComputedStyle(node).transform).toBe('none');

        transformer.destroy();
    });

    /**
     * Wheel increments must never accumulate in the render layer. Re-reading the
     * pivot in local coordinates per notch is an iteration whose error is amplified
     * by |2 sin(theta/2)| per step — past 1 at 60 degrees of accumulation, near 2 at
     * 180. Before the commit-per-increment fix, a continuous rotation was exact at
     * 90 notches and 2.7e12 px adrift by 180: "the object starts to translate".
     */
    it('keeps the cursor point welded through a full wheel rotation', async () => {
        const node = el(null);
        node.style.width = '120px';
        node.style.height = '80px';
        const transformer = await interactive(node);

        const cursor = new DOMPoint(90, 25);
        const material = transformer.fromGlobalToLocal(cursor);

        for (let i = 0; i < 360; i++) {
            node.dispatchEvent(new WheelEvent('wheel', {
                clientX: cursor.x, clientY: cursor.y, deltaY: -120, altKey: true,
                bubbles: true, cancelable: true
            }));
        }

        const now = transformer.fromLocalToGlobal(material);
        expect(Math.hypot(now.x - cursor.x, now.y - cursor.y)).toBeLessThan(0.1);

        transformer.destroy();
    });

    it('keeps the cursor point welded when wheel switches from rotate to zoom', async () => {
        const node = el(null);
        node.style.width = '120px';
        node.style.height = '80px';
        const transformer = await interactive(node);

        const cursor = new DOMPoint(90, 25);
        const material = transformer.fromGlobalToLocal(cursor);
        const wheel = (alt) => node.dispatchEvent(new WheelEvent('wheel', {
            clientX: cursor.x, clientY: cursor.y, deltaY: -120, altKey: alt,
            bubbles: true, cancelable: true
        }));

        for (let i = 0; i < 60; i++) wheel(true);   // rotate ~60 degrees
        for (let i = 0; i < 20; i++) wheel(false);  // then zoom, no alt

        const now = transformer.fromLocalToGlobal(material);
        expect(Math.hypot(now.x - cursor.x, now.y - cursor.y)).toBeLessThan(0.1);

        transformer.destroy();
    });

    // Lifting a finger fires onStart, which re-latches the pivots. Against a render
    // layer still holding a 100-degree rotation, that re-pivoted the whole
    // accumulation and the element jumped. The fold makes the transition seamless.
    it('does not jump when a finger lifts after a large rotation', async () => {
        const node = el(null);
        node.style.width = '120px';
        node.style.height = '80px';
        const transformer = await interactive(node);

        pointer(node, 'pointerdown', 1, 40, 40);
        pointer(node, 'pointerdown', 2, 140, 40);
        for (let step = 1; step <= 10; step++) {
            const a = (step * 10 * Math.PI) / 180;
            pointer(node, 'pointermove', 2, 40 + Math.cos(a) * 100, 40 + Math.sin(a) * 100);
        }

        const material = transformer.fromGlobalToLocal(new DOMPoint(60, 60));
        const before = transformer.fromLocalToGlobal(material);

        pointer(node, 'pointerup', 2, 40, 140);

        const after = transformer.fromLocalToGlobal(material);
        expect(Math.hypot(after.x - before.x, after.y - before.y)).toBeLessThan(0.1);

        pointer(node, 'pointerup', 1, 40, 40);
        transformer.destroy();
    });

    it('tears down listeners on destroy', async () => {
        const node = el(null);
        const transformer = await interactive(node);

        transformer.destroy();

        pointer(node, 'pointerdown', 1, 0, 0);
        pointer(node, 'pointermove', 1, 90, 0);

        expect(node.translateTransform).toBeUndefined();
    });
});
