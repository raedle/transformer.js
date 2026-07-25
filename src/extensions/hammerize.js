import TranslateTransform from '../transforms/translate-transform';
import RotateTransform from '../transforms/rotate-transform';
import ScaleTransform from '../transforms/scale-transform';
import TransformGroup from '../transforms/transform-group';

import { bind } from './bind';

const hammerize = (obj, options) => {

    return new Promise((resolve, reject) => {

        // Hammer is loaded separately (script tag or bundler external), so fail with
        // something readable rather than "Cannot read property 'Manager' of undefined".
        const Hammer = window.Hammer;

        if (!Hammer) {
            reject(new Error(`hammerize requires Hammer.js to be loaded (window.Hammer is undefined)`));
            return;
        }

        options = Object.assign({
            pan: true,
            rotate: true,
            pinch: true,
            callback: undefined,
            enabled: true, // boolean or function that returns boolean
            debug: false
        }, options);

        bind(obj, options.callback, options.debug).then((transformer) => {

            // // Alternatively, the transformer API binds the transformer object to the element.
            // const transformer = obj.transformer;

            const hammerManager = new Hammer.Manager(obj);

            // Assigned further down, once the wheel handler exists. Tearing these down
            // matters: their closures retain the transformer, the element and every
            // transform, so leaving them attached kept the whole graph alive and made
            // destroy() a no-op for memory purposes.
            let removeListeners = () => {};

            // override destroy function to also destroy hammer manager
            const _destroy = transformer.destroy;
            transformer.destroy = function () {
                removeListeners();
                hammerManager.destroy();
                _destroy.call(this);
            };

            // Details on hammer.js can be found here: http://hammerjs.github.io
            hammerManager.add(new Hammer.Pan({ threshold: 0, pointers: 0 }));
            hammerManager.add(new Hammer.Rotate({ threshold: 0 })).recognizeWith(hammerManager.get('pan'));
            hammerManager.add(new Hammer.Pinch({ threshold: 0 })).recognizeWith([hammerManager.get('pan'), hammerManager.get('rotate')]);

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
             * Check if event is a valid event.
             *
             * @param {any} event
             * @returns
             */
            const isValidEvent = (event) => {
                let parent = event.target;
                do {
                    if (parent.transformer) {
                        return parent === obj;
                    }
                }
                while ((parent = parent.parentElement) !== null);

                return false;
            };

            // Consume event, so it does not get further propagated.
            const consumeEvent = (event) => {
                event.srcEvent.stopPropagation();
            };

            // The center point, which is returned by hammer.js, is in screen coordinates. The following function
            // will transform these screen coordinates to canvas coordinates and with respect to an element's transform
            // and if necessary according to an element's transform hierarchy.
            const adjustCenterPoint = (point) => {
                let p = new DOMPoint(point.x, point.y);
                return obj.transformer.fromGlobalToLocal(p);
            };

            // Temporary variables.
            let prevPoint = {
                x: 0,
                y: 0
            };
            let prevScale = 1.0;
            let angleOffset = 0;
            let prevAngle = 0;

            hammerManager.on("hammer.input", (event) => {
                if (!isEnabled()) return;
                if (!isValidEvent(event)) return;
                consumeEvent(event);

                if (event.isFinal) {
                    transformer.complete();
                }
            });

            // pan handler
            hammerManager.on('panstart panmove', (event) => {
                if (!isEnabled()) return;

                if (!options.pan) return;

                if (event.type === "panstart") {
                    prevPoint.x = 0;
                    prevPoint.y = 0;
                    return;
                }

                let deltaPoint = new DOMPoint(event.deltaX, event.deltaY);
                deltaPoint = transformer.fromGlobalToLocalDelta(deltaPoint);

                const newX = (translateTransform.x - prevPoint.x) + deltaPoint.x;
                const newY = (translateTransform.y - prevPoint.y) + deltaPoint.y;

                translateTransform.set(newX, newY);
                transformer.reapplyTransforms();

                // update previous point for next panmove
                prevPoint.x = deltaPoint.x;
                prevPoint.y = deltaPoint.y;
            });

            // rotate handler
            hammerManager.on("rotatestart rotatemove", (event) => {
                if (!isEnabled()) return;

                if (!options.rotate) return;

                if (event.type === "rotatestart") {
                    angleOffset = event.rotation;
                    prevAngle = 0;

                    let centerPoint = adjustCenterPoint(event.center);
                    rotateTransform.centerPoint.x = centerPoint.x;
                    rotateTransform.centerPoint.y = centerPoint.y;

                    return;
                }

                // Correct angle offset. Kept local rather than written back onto the
                // Hammer event, which is shared with any other handler for this gesture.
                const rotation = event.rotation - angleOffset;

                const deltaAngle = (rotateTransform.angle - prevAngle) + rotation;

                prevAngle = rotation;

                rotateTransform.set(deltaAngle);
                transformer.reapplyTransforms();
            });

            // scale handler
            hammerManager.on("pinchstart pinchmove", (event) => {
                if (!isEnabled()) return;

                if (!options.pinch) return;

                if (event.type === "pinchstart") {
                    prevScale = event.scale;

                    let centerPoint = adjustCenterPoint(event.center);
                    scaleTransform.centerPoint.x = centerPoint.x;
                    scaleTransform.centerPoint.y = centerPoint.y;

                    return;
                }

                const scaleX = (scaleTransform.x / prevScale) * event.scale;
                const scaleY = (scaleTransform.y / prevScale) * event.scale;

                prevScale = event.scale;

                scaleTransform.set(scaleX, scaleY);
                transformer.reapplyTransforms();
            });

            // A wheel gesture has no end event, so commit once it has gone quiet.
            const WHEEL_COMMIT_DELAY = 150;
            let wheelCommitTimer = null;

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
             *
             * The old code read event.wheelDelta, which is non-standard and absent in
             * Firefox, so the wheel path silently did nothing there.
             */
            const normalizeWheel = (event) => {
                // deltaMode: 0 = pixels, 1 = lines, 2 = pages.
                const perUnit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 100 : 1;

                // Negated so scrolling up zooms in, matching the old wheelDelta sign.
                return -(event.deltaY * perUnit) / 120;
            };

            // Also allow object manipulation using wheel interaction. Hold down the
            // alt/option key to rotate an element; otherwise the wheel scales it.
            //
            // Rotation is bound to alt rather than ctrl on purpose: browsers set
            // ctrlKey on a trackpad pinch, so binding rotate to ctrl (as this used to,
            // contradicting its own comment) turned every pinch-to-zoom into a rotate.
            const onWheel = (event) => {
                if (!isEnabled()) return;
                if (!isValidEvent(event)) return;

                event.preventDefault();
                event.stopPropagation();
                event.stopImmediatePropagation();

                // Manipulation factor.
                const manipulationFactor = Math.exp(normalizeWheel(event) * 0.02);

                // Adjust translate transform to fit zoom point.
                const centerPoint = adjustCenterPoint({
                    x: event.clientX,
                    y: event.clientY
                });

                if (event.altKey) {
                    if (!options.rotate) return;

                    const deltaAngle = -(manipulationFactor - 1) * 50;
                    const angle = (rotateTransform.angle - deltaAngle) % 360;

                    rotateTransform.set(angle);
                    rotateTransform.centerPoint.x = centerPoint.x;
                    rotateTransform.centerPoint.y = centerPoint.y;
                    transformer.reapplyTransforms();
                    scheduleWheelCommit();

                    return;
                }

                if (!options.pinch) return;

                const newScale = scaleTransform.x * manipulationFactor;

                scaleTransform.set(newScale, newScale);
                scaleTransform.centerPoint.x = centerPoint.x;
                scaleTransform.centerPoint.y = centerPoint.y;
                transformer.reapplyTransforms();
                scheduleWheelCommit();
            };

            // passive: false is required, since the handler calls preventDefault.
            obj.addEventListener("wheel", onWheel, { passive: false });

            removeListeners = () => {
                obj.removeEventListener("wheel", onWheel, { passive: false });
                if (wheelCommitTimer !== null) {
                    clearTimeout(wheelCommitTimer);
                    wheelCommitTimer = null;
                }
            };

            // return modified transformer
            resolve(transformer);
        }).catch(reject);
    });
};

export { hammerize };