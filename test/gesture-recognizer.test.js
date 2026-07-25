import { describe, it, expect, afterEach } from 'vitest';
import GestureRecognizer from '../src/utils/gesture-recognizer';
import { el, cleanup } from './helpers';

afterEach(cleanup);

/**
 * PointerEvent is constructible in Chromium, but setPointerCapture rejects synthetic
 * pointer ids, which the recognizer already tolerates.
 */
function pointer(type, { id = 1, x = 0, y = 0, target }) {
    const event = new PointerEvent(type, {
        pointerId: id,
        clientX: x,
        clientY: y,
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

    // Adding a finger mid-gesture must not make the element jump: the recognizer
    // re-bases and folds the accumulated value forward.
    it('keeps delta continuous when a second pointer is added', () => {
        const node = el(null);
        const { events, recognizer } = record(node);

        pointer('pointerdown', { id: 1, x: 0, y: 0, target: node });
        pointer('pointermove', { id: 1, x: 50, y: 0, target: node });

        const beforeAdd = events.move[events.move.length - 1].deltaX;
        expect(beforeAdd).toBeCloseTo(50, 4);

        // Second finger lands; the centre moves, but the reported delta must not.
        pointer('pointerdown', { id: 2, x: 250, y: 0, target: node });

        const afterAdd = events.start[events.start.length - 1].deltaX;
        expect(afterAdd).toBeCloseTo(50, 4);

        recognizer.destroy();
    });

    it('keeps delta continuous when a pointer is removed', () => {
        const node = el(null);
        const { events, recognizer } = record(node);

        pointer('pointerdown', { id: 1, x: 0, y: 0, target: node });
        pointer('pointerdown', { id: 2, x: 100, y: 0, target: node });
        pointer('pointermove', { id: 1, x: 20, y: 0, target: node });
        pointer('pointermove', { id: 2, x: 120, y: 0, target: node });

        const beforeRemove = events.move[events.move.length - 1].deltaX;
        expect(beforeRemove).toBeCloseTo(20, 4);

        pointer('pointerup', { id: 2, x: 120, y: 0, target: node });

        // One finger left; still no jump, and the gesture has not ended.
        expect(events.end).toHaveLength(0);
        expect(events.start[events.start.length - 1].deltaX).toBeCloseTo(20, 4);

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

    it('stops listening after destroy', () => {
        const node = el(null);
        const { events, recognizer } = record(node);

        recognizer.destroy();
        pointer('pointerdown', { x: 0, y: 0, target: node });

        expect(events.start).toHaveLength(0);
    });
});
