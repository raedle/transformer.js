import { describe, it, expect, afterEach } from 'vitest';
import GestureRecognizer from '../src/utils/gesture-recognizer';
import { el, cleanup } from './helpers';

afterEach(cleanup);

/**
 * Dispatches a synthetic PointerEvent straight at the node.
 *
 * IMPORTANT LIMITATION: setPointerCapture with a synthetic pointerId does not throw --
 * it silently no-ops, and hasPointerCapture stays false. So these tests never establish
 * real pointer capture, and the retargeting behaviour that capture provides in
 * production (moves and releases continuing to arrive after the pointer leaves the
 * element) is NOT covered here. Everything below exercises the state machine only;
 * capture itself needs real input, e.g. Playwright/CDP.
 */
function pointer(type, { id = 1, x = 0, y = 0, target, button = 0 }) {
    const event = new PointerEvent(type, {
        pointerId: id,
        clientX: x,
        clientY: y,
        button,
        isPrimary: id === 1,
        bubbles: true,
        cancelable: true
    });
    (target || document).dispatchEvent(event);
    return event;
}

function record(node, options = {}) {
    const events = { start: [], move: [], end: [] };
    const recognizer = new GestureRecognizer(node, {
        onStart: (g) => events.start.push(g),
        onMove: (g) => events.move.push(g),
        onEnd: (g) => events.end.push(g),
        ...options
    });
    return { events, recognizer };
}

describe('GestureRecognizer', () => {

    it('reports a single-pointer drag as a delta', () => {
        const node = el(null);
        const { events, recognizer } = record(node);

        pointer('pointerdown', { x: 10, y: 10, target: node });
        pointer('pointermove', { x: 40, y: 25, target: node });
        pointer('pointerup', { x: 40, y: 25, target: node });

        expect(events.start).toHaveLength(1);
        expect(events.move[0].deltaX).toBeCloseTo(30, 4);
        expect(events.move[0].deltaY).toBeCloseTo(15, 4);
        expect(events.move[0].pointers).toBe(1);
        expect(events.end).toHaveLength(1);

        recognizer.destroy();
    });

    it('reports pinch scale from two pointers', () => {
        const node = el(null);
        const { events, recognizer } = record(node);

        // Start 100px apart, end 200px apart -> scale 2.
        pointer('pointerdown', { id: 1, x: 0, y: 0, target: node });
        pointer('pointerdown', { id: 2, x: 100, y: 0, target: node });
        pointer('pointermove', { id: 2, x: 200, y: 0, target: node });

        const last = events.move[events.move.length - 1];
        expect(last.pointers).toBe(2);
        expect(last.scale).toBeCloseTo(2, 4);

        recognizer.destroy();
    });

    it('reports rotation in degrees from two pointers', () => {
        const node = el(null);
        const { events, recognizer } = record(node);

        pointer('pointerdown', { id: 1, x: 0, y: 0, target: node });
        pointer('pointerdown', { id: 2, x: 100, y: 0, target: node });
        // Swing the second pointer to straight down -> +90 degrees.
        pointer('pointermove', { id: 2, x: 0, y: 100, target: node });

        const last = events.move[events.move.length - 1];
        expect(last.rotation).toBeCloseTo(90, 3);

        recognizer.destroy();
    });

    // atan2 jumps at +/-180. Rotation is accumulated incrementally so a gesture that
    // passes the boundary keeps growing instead of wrapping to a negative angle.
    it('accumulates rotation past 180 degrees without wrapping', () => {
        const node = el(null);
        const { events, recognizer } = record(node);

        pointer('pointerdown', { id: 1, x: 0, y: 0, target: node });
        pointer('pointerdown', { id: 2, x: 100, y: 0, target: node });

        // Walk around the circle in 45-degree steps, a full turn plus a quarter.
        for (let step = 1; step <= 9; step++) {
            const angle = (step * 45 * Math.PI) / 180;
            pointer('pointermove', {
                id: 2,
                x: Math.cos(angle) * 100,
                y: Math.sin(angle) * 100,
                target: node
            });
        }

        const last = events.move[events.move.length - 1];
        expect(last.rotation).toBeCloseTo(405, 2);

        recognizer.destroy();
    });

    // Values are measured from the most recent onStart. Adding a finger fires a new
    // onStart, so the delta restarts at zero rather than reporting the centre jump
    // caused by the new finger landing. Consumers re-latch at that same instant, so the
    // element does not move -- see test/interactive.test.js for that end-to-end.
    it('restarts the delta at zero when a second pointer is added', () => {
        const node = el(null);
        const { events, recognizer } = record(node);

        pointer('pointerdown', { id: 1, x: 0, y: 0, target: node });
        pointer('pointermove', { id: 1, x: 50, y: 0, target: node });

        const beforeAdd = events.move[events.move.length - 1].deltaX;
        expect(beforeAdd).toBeCloseTo(50, 4);

        // Second finger lands 250px away, moving the centre a long way. The reported
        // delta must NOT include that jump -- it is not a pan.
        pointer('pointerdown', { id: 2, x: 250, y: 0, target: node });

        expect(events.start[events.start.length - 1].deltaX).toBeCloseTo(0, 4);

        // And a genuine 10px move of both fingers (50->60 and 250->260) reads as 10,
        // not as 10 plus the 50 already travelled.
        pointer('pointermove', { id: 1, x: 60, y: 0, target: node });
        pointer('pointermove', { id: 2, x: 260, y: 0, target: node });
        expect(events.move[events.move.length - 1].deltaX).toBeCloseTo(10, 4);

        recognizer.destroy();
    });

    it('restarts the delta at zero when a pointer is removed', () => {
        const node = el(null);
        const { events, recognizer } = record(node);

        pointer('pointerdown', { id: 1, x: 0, y: 0, target: node });
        pointer('pointerdown', { id: 2, x: 100, y: 0, target: node });
        pointer('pointermove', { id: 1, x: 20, y: 0, target: node });
        pointer('pointermove', { id: 2, x: 120, y: 0, target: node });

        const beforeRemove = events.move[events.move.length - 1].deltaX;
        expect(beforeRemove).toBeCloseTo(20, 4);

        pointer('pointerup', { id: 2, x: 120, y: 0, target: node });

        // One finger left; the gesture has not ended, and measurement restarts.
        expect(events.end).toHaveLength(0);
        expect(events.start[events.start.length - 1].deltaX).toBeCloseTo(0, 4);

        recognizer.destroy();
    });

    it('ends only when the last pointer is released', () => {
        const node = el(null);
        const { events, recognizer } = record(node);

        pointer('pointerdown', { id: 1, x: 0, y: 0, target: node });
        pointer('pointerdown', { id: 2, x: 100, y: 0, target: node });
        pointer('pointerup', { id: 1, x: 0, y: 0, target: node });

        expect(events.end).toHaveLength(0);

        pointer('pointerup', { id: 2, x: 100, y: 0, target: node });

        expect(events.end).toHaveLength(1);

        recognizer.destroy();
    });

    it('treats pointercancel as a release', () => {
        const node = el(null);
        const { events, recognizer } = record(node);

        pointer('pointerdown', { x: 5, y: 5, target: node });
        pointer('pointercancel', { x: 5, y: 5, target: node });

        expect(events.end).toHaveLength(1);

        recognizer.destroy();
    });

    it('ignores pointers rejected by isValidTarget', () => {
        const node = el(null);
        const { events, recognizer } = record(node, { isValidTarget: () => false });

        pointer('pointerdown', { x: 0, y: 0, target: node });
        pointer('pointermove', { x: 50, y: 50, target: node });

        expect(events.start).toHaveLength(0);
        expect(events.move).toHaveLength(0);

        recognizer.destroy();
    });

    it('sets touch-action and restores it on destroy', () => {
        const node = el(null);
        node.style.touchAction = 'pan-y';

        const recognizer = new GestureRecognizer(node, {});
        expect(node.style.touchAction).toBe('none');

        recognizer.destroy();
        expect(node.style.touchAction).toBe('pan-y');
    });

    // Without a lostpointercapture listener, an element removed from the DOM mid-gesture
    // never receives pointerup OR pointercancel, so the pointer stays in the map
    // forever and the next gesture is measured against a phantom finger.
    it('treats lostpointercapture as a release', () => {
        const node = el(null);
        const { events, recognizer } = record(node);

        pointer('pointerdown', { x: 5, y: 5, target: node });
        expect(recognizer.pointerCount).toBe(1);

        node.dispatchEvent(new PointerEvent('lostpointercapture', {
            pointerId: 1,
            bubbles: true
        }));

        expect(recognizer.pointerCount).toBe(0);
        expect(events.end).toHaveLength(1);

        recognizer.destroy();
    });

    // A right-drag would otherwise pan the element, and the context menu then swallows
    // the pointerup, leaving the pointer stuck down and poisoning every later gesture.
    it('ignores non-primary mouse buttons', () => {
        const node = el(null);
        const { events, recognizer } = record(node);

        pointer('pointerdown', { x: 0, y: 0, target: node, button: 2 });
        pointer('pointermove', { x: 100, y: 0, target: node });

        expect(events.start).toHaveLength(0);
        expect(recognizer.pointerCount).toBe(0);

        recognizer.destroy();
    });

    it('clears its target reference when the gesture ends', () => {
        const node = el(null);
        const { recognizer } = record(node);

        pointer('pointerdown', { x: 0, y: 0, target: node });
        pointer('pointerup', { x: 0, y: 0, target: node });

        expect(recognizer._target).toBeNull();

        recognizer.destroy();
    });

    // Rotation is accumulated per sample with each step normalized into (-180, 180].
    // Fed only dispatched events, a span turning more than 180 degrees between two
    // dispatches wraps the wrong way: +200 reads as -160 and the element spins
    // backwards. Real input after a dropped frame produces exactly this; the raw
    // samples arrive via getCoalescedEvents, which synthetic events let us shadow.
    it('accumulates rotation through coalesced samples across a >180-degree jump', () => {
        const node = el(null);
        const { events, recognizer } = record(node);

        pointer('pointerdown', { id: 1, x: 0, y: 0, target: node });
        pointer('pointerdown', { id: 2, x: 100, y: 0, target: node });

        // One dispatched move, carrying the intermediate samples of a +200-degree
        // swing. Without them the shortcut through -160 wins.
        const steps = [50, 100, 150, 200];
        const samples = steps.map((deg) => {
            const a = (deg * Math.PI) / 180;
            return new PointerEvent('pointermove', {
                pointerId: 2,
                clientX: Math.cos(a) * 100,
                clientY: Math.sin(a) * 100
            });
        });
        const move = new PointerEvent('pointermove', {
            pointerId: 2,
            clientX: samples[samples.length - 1].clientX,
            clientY: samples[samples.length - 1].clientY,
            bubbles: true,
            cancelable: true
        });
        Object.defineProperty(move, 'getCoalescedEvents', { value: () => samples });
        node.dispatchEvent(move);

        const last = events.move[events.move.length - 1];
        expect(last.rotation).toBeCloseTo(200, 2);

        recognizer.destroy();
    });

    it('stops listening after destroy', () => {
        const node = el(null);
        const { events, recognizer } = record(node);

        recognizer.destroy();
        pointer('pointerdown', { x: 0, y: 0, target: node });

        expect(events.start).toHaveLength(0);
    });
});
