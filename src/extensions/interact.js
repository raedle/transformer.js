import TranslateTransform from '../transforms/translate-transform';
import RotateTransform from '../transforms/rotate-transform';
import ScaleTransform from '../transforms/scale-transform';
import TransformGroup from '../transforms/transform-group';
import GestureRecognizer from '../utils/gesture-recognizer';

import { bind } from './bind';

/**
 * Interact: a Transformer plus input handling.
 *
 * The naming rule across the library: a TRANSFORMER is transform state, INTERACT is
 * that state wired to pan, pinch and rotate input (mouse, touch and pen, via Pointer
 * Events), and TRANSFORMABLE is the declarative React component over both.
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
const interact = (obj, options) => {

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
                    // Fold whatever the render layer holds — a pending wheel increment,
                    // or the accumulation of the gesture so far when the pointer set
                    // changes. Re-latching the pivots below against a NON-empty render
                    // layer would re-pivot everything already accumulated: lifting one
                    // finger after a 100-degree two-finger rotation jumped the element
                    // by the pivot shift. After the fold the start values read from a
                    // fresh layer, and the recognizer's values restart at zero at the
                    // same instant, so the composite stays continuous.
                    commitRender();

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

            // The render layer must never accumulate wheel increments. Re-reading the
            // pivot in local coordinates each notch forms an iteration whose error is
            // amplified by |2 sin(theta/2)| per step for accumulated render angle
            // theta — beyond 1 once theta passes 60 degrees, approaching 2 at 180.
            // Float noise seeds it and doubles every notch: measured, a continuous
            // alt+wheel rotation was exact at 90 notches and 2.7e12 px adrift by 180.
            // Committing BEFORE each increment keeps every step a ~1-degree rotation
            // of a fresh layer (amplification 0.017, unconditionally stable), and the
            // commit itself is the exact idempotent decompose. It also makes switching
            // between zoom and rotate mid-stream exact, since neither mode ever meets
            // the other's accumulation.
            const WHEEL_COMMIT_DELAY = 150;
            let wheelCommitTimer = null;

            const commitRender = () => {
                if (wheelCommitTimer !== null) {
                    clearTimeout(wheelCommitTimer);
                    wheelCommitTimer = null;
                }
                transformer.complete();
            };

            // The trailing timer folds the LAST increment once the wheel goes quiet.
            const scheduleWheelCommit = () => {
                if (wheelCommitTimer !== null) {
                    clearTimeout(wheelCommitTimer);
                }
                wheelCommitTimer = setTimeout(() => {
                    wheelCommitTimer = null;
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

                // Fold everything accumulated so far, then apply this notch as a single
                // increment on a fresh render layer — see the stability note above.
                commitRender();

                // Manipulation factor.
                const manipulationFactor = Math.exp(normalizeWheel(event) * 0.02);

                const pivot = toLocalPivot({ x: event.clientX, y: event.clientY });

                if (event.altKey) {
                    if (!options.rotate) return;

                    rotateTransform.set((manipulationFactor - 1) * 50);
                    rotateTransform.centerPoint.x = pivot.x;
                    rotateTransform.centerPoint.y = pivot.y;
                    transformer.reapplyTransforms();
                    scheduleWheelCommit();

                    return;
                }

                if (!options.pinch) return;

                scaleTransform.set(manipulationFactor, manipulationFactor);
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

export { interact };
