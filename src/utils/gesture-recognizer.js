/**
 * A minimal multi-touch gesture recognizer built on Pointer Events.
 *
 * This replaces the Hammer.js dependency. Pointer Events unify mouse, touch and pen
 * behind one API, so pan/pinch/rotate need no per-input-type handling, and pointer
 * capture keeps a gesture tracking after the pointer leaves the element -- which is
 * what previously required listeners on window.
 *
 * The recognizer emits three callbacks, each receiving a single gesture object:
 *
 *   { pointers, center, deltaX, deltaY, scale, rotation, target, srcEvent }
 *
 * MEASUREMENT CONTRACT: every value is relative to the MOST RECENT `onStart`, not to
 * the first pointer down. `onStart` fires whenever the pointer set changes, so
 * consumers must re-latch their own baseline there -- and because the reported values
 * restart from zero at that same instant, doing so introduces no jump.
 *
 * An earlier version instead reported values cumulative from the first pointer down,
 * folding an accumulated offset forward across pointer-set changes. That is a trap for
 * consumers: any consumer that also re-latches its baseline (the natural thing to do,
 * since the pivot of a two-finger gesture is not the pivot of a one-finger drag) then
 * applies the gesture-so-far twice. It made an element leap 50px when a second finger
 * landed, and squared the scale when a finger was lifted and re-landed mid-pinch.
 *
 * @class GestureRecognizer
 */

const RAD_TO_DEG = 180 / Math.PI;

/**
 * Wraps an angle difference into (-180, 180].
 *
 * atan2 jumps at the +/-180 boundary. Differences are accumulated incrementally and
 * each one normalized, so rotation past a full turn keeps growing rather than wrapping.
 */
function normalizeAngle(degrees) {
    let angle = degrees % 360;
    if (angle > 180) {
        angle -= 360;
    }
    if (angle <= -180) {
        angle += 360;
    }
    return angle;
}

function centerOf(pointers) {
    let x = 0;
    let y = 0;

    pointers.forEach((pointer) => {
        x += pointer.x;
        y += pointer.y;
    });

    return { x: x / pointers.length, y: y / pointers.length };
}

/**
 * Distance and angle between the first two pointers. Meaningless for fewer than two,
 * which callers guard for.
 */
function spanOf(pointers) {
    const dx = pointers[1].x - pointers[0].x;
    const dy = pointers[1].y - pointers[0].y;

    return {
        distance: Math.hypot(dx, dy),
        angle: Math.atan2(dy, dx) * RAD_TO_DEG
    };
}

export default class GestureRecognizer {

    /**
     * @param {Element} element The element to recognize gestures on.
     * @param {Object} options
     * @param {Function} options.onStart Called when a gesture starts, and again
     * whenever the pointer set changes. Re-latch your baseline here.
     * @param {Function} options.onMove Called on every pointer move.
     * @param {Function} options.onEnd Called when the last pointer is released.
     * @param {Function} options.isValidTarget Optional predicate on the pointerdown
     * event. Returning false ignores that pointer entirely.
     */
    constructor(element, options = {}) {
        this.element = element;
        this._onStart = options.onStart || (() => {});
        this._onMove = options.onMove || (() => {});
        this._onEnd = options.onEnd || (() => {});
        this._isValidTarget = options.isValidTarget || (() => true);

        // pointerId -> {x, y}. Insertion order matters: spanOf uses the first two.
        this._pointers = new Map();
        this._origin = null;
        this._target = null;
        this._rotationAccum = 0;
        this._lastAngle = 0;

        this._handleDown = this._handleDown.bind(this);
        this._handleMove = this._handleMove.bind(this);
        this._handleUp = this._handleUp.bind(this);

        element.addEventListener('pointerdown', this._handleDown);
        element.addEventListener('pointermove', this._handleMove);
        element.addEventListener('pointerup', this._handleUp);
        element.addEventListener('pointercancel', this._handleUp);

        // If capture is lost for any reason -- the element is removed from the DOM
        // mid-gesture, or another element takes the pointer -- no pointerup or
        // pointercancel ever arrives. Without this the pointer stays in the map
        // forever, and the next gesture is measured against a phantom finger.
        element.addEventListener('lostpointercapture', this._handleUp);

        // Without this the browser claims touch gestures for scrolling and zooming
        // before they ever reach us.
        this._previousTouchAction = element.style.touchAction;
        element.style.touchAction = 'none';
    }

    /**
     * Number of pointers currently down on this element.
     */
    get pointerCount() {
        return this._pointers.size;
    }

    _handleDown(event) {
        // Only the primary button starts a gesture. A right-click drag would otherwise
        // pan the element, and the context menu then swallows the pointerup, leaving
        // the pointer stuck down forever.
        if (event.button > 0) {
            return;
        }

        if (!this._isValidTarget(event)) {
            return;
        }

        // Keep the gesture from also reaching an ancestor transformable.
        event.stopPropagation();

        // Capture so moves and the release still arrive here once the pointer leaves
        // the element. This is what removes the need for window-level listeners.
        if (this.element.setPointerCapture) {
            try {
                this.element.setPointerCapture(event.pointerId);
            } catch {
                // Capture is best-effort; a stale pointerId simply means no capture.
            }
        }

        if (this._pointers.size === 0) {
            this._target = event.target;
        }

        this._pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

        this._snapshotOrigin();
        this._onStart(this._measure(event));
    }

    _handleMove(event) {
        if (!this._pointers.has(event.pointerId)) {
            return;
        }

        // Browsers align pointermove dispatch to the display refresh and stash the
        // raw input samples in getCoalescedEvents(). Rotation is accumulated
        // incrementally with each step normalized into (-180, 180], so it has to see
        // every sample: fed only the dispatched events, a two-finger span turning
        // more than 180 degrees between two dispatches wraps the wrong way and the
        // element spins backwards. At 120Hz that needs an impossible twist — but
        // after a dropped frame or a paused tab it needs an entirely ordinary one.
        // (Untrusted events return an empty list, so tests exercise the same path
        // via the fallback.)
        const samples = typeof event.getCoalescedEvents === 'function'
            ? event.getCoalescedEvents()
            : [];

        if (samples.length === 0) {
            samples.push(event);
        }

        for (let i = 0; i < samples.length; i++) {
            const sample = samples[i];
            this._pointers.set(event.pointerId, { x: sample.clientX, y: sample.clientY });

            if (this._pointers.size >= 2) {
                const { angle } = spanOf([...this._pointers.values()]);
                this._rotationAccum += normalizeAngle(angle - this._lastAngle);
                this._lastAngle = angle;
            }
        }

        this._onMove(this._measure(event));
    }

    _handleUp(event) {
        if (!this._pointers.has(event.pointerId)) {
            return;
        }

        // Measure while the pointer is still counted, so the final gesture reflects
        // where the interaction actually ended.
        const gesture = this._measure(event);

        this._pointers.delete(event.pointerId);
        this._releaseCapture(event.pointerId);

        if (this._pointers.size === 0) {
            this._origin = null;
            this._target = null;
            this._onEnd(gesture);
            return;
        }

        // Fingers remain. Re-base against what is still down and let the consumer
        // re-latch; the reported values restart from zero, so nothing jumps.
        this._snapshotOrigin();
        this._onStart(this._measure(event));
    }

    _releaseCapture(pointerId) {
        if (!this.element.releasePointerCapture || !this.element.hasPointerCapture) {
            return;
        }

        try {
            if (this.element.hasPointerCapture(pointerId)) {
                this.element.releasePointerCapture(pointerId);
            }
        } catch {
            // Already released, or never captured.
        }
    }

    /**
     * Snapshots the reference arrangement. Everything reported until the next snapshot
     * is measured against this, so all values restart from zero here.
     */
    _snapshotOrigin() {
        const pointers = [...this._pointers.values()];
        const span = pointers.length >= 2 ? spanOf(pointers) : { distance: 0, angle: 0 };

        this._origin = {
            center: centerOf(pointers),
            distance: span.distance,
            count: pointers.length
        };

        this._lastAngle = span.angle;
        this._rotationAccum = 0;
    }

    _measure(srcEvent) {
        const pointers = [...this._pointers.values()];
        const origin = this._origin;
        const center = centerOf(pointers);

        // Scale needs two pointers both now and at the origin to mean anything.
        const pinching = pointers.length >= 2 && origin.count >= 2 && origin.distance > 0;

        return {
            pointers: pointers.length,
            center,
            deltaX: center.x - origin.center.x,
            deltaY: center.y - origin.center.y,
            scale: pinching ? spanOf(pointers).distance / origin.distance : 1,
            rotation: this._rotationAccum,
            target: this._target,
            srcEvent
        };
    }

    /**
     * Detaches every listener and restores the touch-action this element had.
     *
     * @memberOf GestureRecognizer
     */
    destroy() {
        this.element.removeEventListener('pointerdown', this._handleDown);
        this.element.removeEventListener('pointermove', this._handleMove);
        this.element.removeEventListener('pointerup', this._handleUp);
        this.element.removeEventListener('pointercancel', this._handleUp);
        this.element.removeEventListener('lostpointercapture', this._handleUp);

        this._pointers.forEach((_, pointerId) => this._releaseCapture(pointerId));

        this.element.style.touchAction = this._previousTouchAction;

        this._pointers.clear();
        this._origin = null;
        this._target = null;
    }
}
