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

        expect(node.translateTransform.x).toBeCloseTo(60, 3);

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

        // Still ~2, not 4.
        expect(node.scaleTransform.x).toBeGreaterThan(1.9);
        expect(node.scaleTransform.x).toBeLessThan(2.1);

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

    it('tears down listeners on destroy', async () => {
        const node = el(null);
        const transformer = await interactive(node);

        transformer.destroy();

        pointer(node, 'pointerdown', 1, 0, 0);
        pointer(node, 'pointermove', 1, 90, 0);

        expect(node.translateTransform).toBeUndefined();
    });
});
