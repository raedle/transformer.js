import TranslateTransform from '../transforms/translate-transform';
import RotateTransform from '../transforms/rotate-transform';
import ScaleTransform from '../transforms/scale-transform';
import TransformGroup from '../transforms/transform-group';
import GestureRecognizer from '../utils/gesture-recognizer';

import { bind } from './bind';

/**
 * Makes an element interactive: pan, pinch and rotate via mouse, touch or pen.
 *
 * This used to be `hammerize` and required Hammer.js on the page. It now uses the
 * platform's Pointer Events through {@see GestureRecognizer}, so the library has no
 * runtime dependencies at all.
 *
 * @param {Element} obj The element to make interactive.
 * @param {Object} options
 * @param {Boolean} options.pan Enable panning (default true).
 * @param {Boolean} options.rotate Enable rotation (default true).
 * @param {Boolean} options.pinch Enable pinch/wheel scaling (default true).
 * @param {Function} options.callback Invoked with the element matrix on every frame.
 * Returning a falsy value suppresses the CSS write for that frame, which is how a
 * transform is constrained.
 * @param {Boolean|Function} options.enabled Boolean, or a predicate invoked with the
 * transformer as `this`.
 * @param {Boolean} options.debug Render a visual transform origin.
 * @returns {Promise<Transformer>} Resolves with the element's transformer.
 */
const interactive = (obj, options) => {

    return new Promise((resolve, reject) => {

        options = Object.assign({
            pan: true,
            rotate: true,
            pinch: true,
            callback: undefined,
            enabled: true, // boolean or function that returns boolean
            debug: false
        }, options);

        bind(obj, options.callback, options.debug).then((transformer) => {

            // Create custom render transform for element.
            // !!! Changing any of this code or re-order will effect rendering of element after manipulation.
            const renderTransform = new TransformGroup();
            const scaleTransform = obj.scaleTransform = new ScaleTransform();
            const rotateTransform = obj.rotateTransform = new RotateTransform();
            const translateTransform = obj.translateTransform = new TranslateTransform();
            renderTransform.add(scaleTransform);
            renderTransform.add(rotateTransform);
            renderTransform.add(translateTransform);
            obj.renderTransform = renderTransform;

            /**
             * Returns true if interactions should be allowed, otherwise false.
             */
            const isEnabled = () => {
                if (typeof options.enabled === 'function') {
                    return options.enabled.call(transformer);
                }
                return options.enabled;
            };

            /**
             * Only the innermost transformable under the pointer should react, so an
             * element nested inside another transformable does not drag both.
             */
            const isValidTarget = (event) => {
                if (!isEnabled()) {
                    return false;
                }

                let parent = event.target;
                do {
                    if (parent.transformer) {
                        return parent === obj;
                    }
                }
                while ((parent = parent.parentElement) !== null);

                return false;
            };

            // Gesture centres arrive in client coordinates. They have to be converted
            // into this element's local space before they can be used as a pivot,
            // taking the whole ancestor transform hierarchy into account.
            const toLocalPivot = (point) => transformer.fromGlobalToLocal(
                new DOMPoint(point.x, point.y)
            );

            // Values latched at the start of a gesture, so each move can be expressed
            // relative to where the gesture began.
            let startTranslate = { x: 0, y: 0 };
            let startScale = 1;
            let startAngle = 0;

            const recognizer = new GestureRecognizer(obj, {

                isValidTarget,

                onStart: (gesture) => {
                    // A pending wheel commit must not land in the middle of this
                    // gesture: it resets the render layer, including the pivots latched
                    // just below, while the start values here stay stale.
                    flushWheelCommit();

                    // Re-latched on every pointer-set change, not just the first pointer
                    // down: the pivot of a two-finger gesture is not the pivot of a
                    // one-finger drag. The recognizer measures from this same instant,
                    // so its values restart at zero and nothing jumps.
                    startTranslate = { x: translateTransform.x, y: translateTransform.y };
                    startScale = scaleTransform.x;
                    startAngle = rotateTransform.angle;

                    const pivot = toLocalPivot(gesture.center);

                    scaleTransform.centerPoint.x = pivot.x;
                    scaleTransform.centerPoint.y = pivot.y;
                    rotateTransform.centerPoint.x = pivot.x;
                    rotateTransform.centerPoint.y = pivot.y;
                },

                onMove: (gesture) => {
                    if (!isEnabled()) return;

                    if (options.pan) {
                        // Deltas are client-space; convert to this element's local
                        // space so a rotated or scaled ancestor is accounted for.
                        const delta = transformer.fromGlobalToLocalDelta(
                            new DOMPoint(gesture.deltaX, gesture.deltaY)
                        );

                        translateTransform.set(
                            startTranslate.x + delta.x,
                            startTranslate.y + delta.y
                        );
                    }

                    if (options.pinch && gesture.pointers >= 2) {
                        const scale = startScale * gesture.scale;
                        scaleTransform.set(scale, scale);
                    }

                    if (options.rotate && gesture.pointers >= 2) {
                        rotateTransform.set(startAngle + gesture.rotation);
                    }

                    transformer.reapplyTransforms();
                },

                onEnd: () => {
                    // Merge the render layer into the committed transform.
                    transformer.complete();
                }
            });

            // A wheel gesture has no end event, so commit once it has gone quiet.
            const WHEEL_COMMIT_DELAY = 150;
            let wheelCommitTimer = null;
            let wheelPivot = null;

            /**
             * Commits any pending wheel change immediately.
             *
             * Called before a pointer gesture starts and before the wheel pivot moves.
             * Left to its own timer, it would otherwise fire mid-gesture and reset the
             * render layer -- including the pivots just latched in onStart -- while the
             * consumer still held stale start values.
             */
            const flushWheelCommit = () => {
                if (wheelCommitTimer === null) {
                    return;
                }

                clearTimeout(wheelCommitTimer);
                wheelCommitTimer = null;
                wheelPivot = null;
                transformer.complete();
            };

            const scheduleWheelCommit = () => {
                if (wheelCommitTimer !== null) {
                    clearTimeout(wheelCommitTimer);
                }
                wheelCommitTimer = setTimeout(() => {
                    wheelCommitTimer = null;
                    wheelPivot = null;
                    transformer.complete();
                }, WHEEL_COMMIT_DELAY);
            };

            /**
             * Normalizes a wheel event to roughly +/-1 per notch.
             */
            const normalizeWheel = (event) => {
                // deltaMode: 0 = pixels, 1 = lines, 2 = pages.
                const perUnit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 100 : 1;

                // Negated so scrolling up zooms in.
                return -(event.deltaY * perUnit) / 120;
            };

            // Hold alt/option to rotate; otherwise the wheel scales. Rotation is bound
            // to alt rather than ctrl on purpose: browsers set ctrlKey on a trackpad
            // pinch, so binding rotate to ctrl turns pinch-to-zoom into a rotate.
            const onWheel = (event) => {
                if (!isEnabled()) return;
                if (!isValidTarget(event)) return;

                event.preventDefault();
                event.stopPropagation();

                // The render layer holds ONE scale conjugated by ONE centre point, so
                // moving that centre re-pivots the whole accumulated scale rather than
                // just the new increment. After 20 notches at one point, a single 0.02%
                // notch at a new point moved the element 211px. Commit first, which
                // folds the accumulated scale in at the OLD pivot and resets the render
                // layer to identity, so the new pivot only governs what follows.
                const nextPivot = `${event.clientX},${event.clientY}`;

                if (wheelPivot !== null && wheelPivot !== nextPivot) {
                    flushWheelCommit();
                }

                wheelPivot = nextPivot;

                // Manipulation factor.
                const manipulationFactor = Math.exp(normalizeWheel(event) * 0.02);

                const pivot = toLocalPivot({ x: event.clientX, y: event.clientY });

                if (event.altKey) {
                    if (!options.rotate) return;

                    const deltaAngle = -(manipulationFactor - 1) * 50;

                    rotateTransform.set((rotateTransform.angle - deltaAngle) % 360);
                    rotateTransform.centerPoint.x = pivot.x;
                    rotateTransform.centerPoint.y = pivot.y;
                    transformer.reapplyTransforms();
                    scheduleWheelCommit();

                    return;
                }

                if (!options.pinch) return;

                const newScale = scaleTransform.x * manipulationFactor;

                scaleTransform.set(newScale, newScale);
                scaleTransform.centerPoint.x = pivot.x;
                scaleTransform.centerPoint.y = pivot.y;
                transformer.reapplyTransforms();
                scheduleWheelCommit();
            };

            // passive: false is required, since the handler calls preventDefault.
            obj.addEventListener("wheel", onWheel, { passive: false });

            // Tear everything down with the transformer. These closures retain the
            // transformer, the element and every transform, so leaving them attached
            // would keep the whole graph alive.
            const _destroy = transformer.destroy;
            transformer.destroy = function () {
                obj.removeEventListener("wheel", onWheel, { passive: false });

                if (wheelCommitTimer !== null) {
                    clearTimeout(wheelCommitTimer);
                    wheelCommitTimer = null;
                }

                recognizer.destroy();
                _destroy.call(this);
            };

            // return modified transformer
            resolve(transformer);
        }).catch(reject);
    });
};

export { interactive };
