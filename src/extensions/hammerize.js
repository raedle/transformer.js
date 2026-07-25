import Point from '../utils/point';
import TranslateTransform from '../transforms/translate-transform';
import RotateTransform from '../transforms/rotate-transform';
import ScaleTransform from '../transforms/scale-transform';
import TransformGroup from '../transforms/transform-group';

import { bind } from './bind';

const hammerize = (obj, options = {}) => {
    options = Object.assign({
        pan: true,
        rotate: true,
        pinch: true,
        callback: undefined,
        onError: undefined,
        enabled: true,
        debug: false,
        minScale: 0.01,
        maxScale: 100
    }, options);

    if (!Number.isFinite(options.minScale) || options.minScale <= 0
        || !Number.isFinite(options.maxScale) || options.maxScale < options.minScale) {
        return Promise.reject(new Error(`invalid minScale/maxScale options`));
    }

    const HammerApi = options.Hammer || (
        typeof window !== 'undefined' ? window.Hammer : null
    );
    const requiredHammerTypes = ['Manager', 'Pan', 'Rotate', 'Pinch'];
    if (!HammerApi || requiredHammerTypes.some(type => typeof HammerApi[type] !== 'function')) {
        return Promise.reject(new Error(`hammerize requires Hammer.js`));
    }

    const transformerBeforeBind = obj.transformer;
    let createdTransformer = null;
    let hammerManager = null;
    let renderTransform = null;

    return bind(obj, options.callback, options.debug).then(transformer => {
        createdTransformer = transformer;
        if (transformer._hammerIntegration) {
            return transformer;
        }

        hammerManager = new HammerApi.Manager(obj);
        const panRecognizer = new HammerApi.Pan({ threshold: 0, pointers: 0 });
        const rotateRecognizer = new HammerApi.Rotate({ threshold: 0 });
        const pinchRecognizer = new HammerApi.Pinch({ threshold: 0 });

        hammerManager.add(panRecognizer);
        hammerManager.add(rotateRecognizer).recognizeWith(panRecognizer);
        hammerManager.add(pinchRecognizer).recognizeWith([panRecognizer, rotateRecognizer]);

        renderTransform = new TransformGroup();
        const scaleTransform = new ScaleTransform();
        const rotateTransform = new RotateTransform();
        const translateTransform = new TranslateTransform();
        renderTransform.add(scaleTransform);
        renderTransform.add(rotateTransform);
        renderTransform.add(translateTransform);

        obj.scaleTransform = scaleTransform;
        obj.rotateTransform = rotateTransform;
        obj.translateTransform = translateTransform;
        obj.renderTransform = renderTransform;

        const isEnabled = () => {
            if (typeof options.enabled === 'function') {
                return options.enabled.call(transformer);
            }
            return options.enabled;
        };

        const isValidEvent = event => {
            let parent = event.target || (event.srcEvent && event.srcEvent.target);

            while (parent) {
                if (parent.transformer) {
                    return parent === obj;
                }
                parent = parent.parentElement;
            }

            return false;
        };

        const canHandle = event => isEnabled() && isValidEvent(event);

        const consumeEvent = event => {
            if (event.srcEvent && event.srcEvent.stopPropagation) {
                event.srcEvent.stopPropagation();
            }
        };

        const adjustCenterPoint = point => (
            transformer.fromGlobalToRender(new Point(point.x, point.y))
        );

        const getBaseScale = () => {
            const matrix = transformer.getLocalTransformMatrix(false);
            return {
                x: Math.hypot(matrix.a, matrix.b),
                y: Math.hypot(matrix.c, matrix.d)
            };
        };

        const clampScale = (value, baseScale) => Math.min(
            options.maxScale / baseScale,
            Math.max(options.minScale / baseScale, value)
        );

        const requestUpdate = () => {
            transformer.reapplyTransforms().catch(error => {
                if (transformer._destroyed) {
                    return;
                }
                if (typeof options.onError === 'function') {
                    options.onError.call(transformer, error);
                }
            });
        };

        const previousPoint = { x: 0, y: 0 };
        let previousScale = 1;
        let angleOffset = 0;
        let previousAngle = 0;

        hammerManager.on("hammer.input", event => {
            if (!canHandle(event)) {
                return;
            }

            consumeEvent(event);
            if (event.isFinal) {
                transformer.complete();
            }
        });

        hammerManager.on('panstart panmove', event => {
            if (!options.pan || !canHandle(event)) {
                return;
            }

            if (event.type === "panstart") {
                previousPoint.x = 0;
                previousPoint.y = 0;
                return;
            }

            const deltaPoint = transformer.fromGlobalToLocalDelta(
                new Point(event.deltaX, event.deltaY),
                false
            );
            const newX = (translateTransform.x - previousPoint.x) + deltaPoint.x;
            const newY = (translateTransform.y - previousPoint.y) + deltaPoint.y;

            translateTransform.set(newX, newY);
            requestUpdate();
            previousPoint.x = deltaPoint.x;
            previousPoint.y = deltaPoint.y;
        });

        hammerManager.on("rotatestart rotatemove", event => {
            if (!options.rotate || !canHandle(event)) {
                return;
            }

            if (event.type === "rotatestart") {
                angleOffset = event.rotation;
                previousAngle = 0;

                const centerPoint = adjustCenterPoint(event.center);
                rotateTransform.centerPoint.x = centerPoint.x;
                rotateTransform.centerPoint.y = centerPoint.y;
                return;
            }

            const rotation = event.rotation - angleOffset;
            const deltaAngle = (rotateTransform.angle - previousAngle) + rotation;
            previousAngle = rotation;

            rotateTransform.set(deltaAngle);
            requestUpdate();
        });

        hammerManager.on("pinchstart pinchmove", event => {
            if (!options.pinch || !canHandle(event)) {
                return;
            }

            if (event.type === "pinchstart") {
                previousScale = event.scale;

                const centerPoint = adjustCenterPoint(event.center);
                scaleTransform.centerPoint.x = centerPoint.x;
                scaleTransform.centerPoint.y = centerPoint.y;
                return;
            }

            const baseScale = getBaseScale();
            const scaleX = clampScale(
                (scaleTransform.x / previousScale) * event.scale,
                baseScale.x
            );
            const scaleY = clampScale(
                (scaleTransform.y / previousScale) * event.scale,
                baseScale.y
            );
            previousScale = event.scale;

            scaleTransform.set(scaleX, scaleY);
            requestUpdate();
        });

        let wheelEndTimer = null;
        const handleWheel = event => {
            if (!isEnabled()) {
                return;
            }

            const rotate = event.ctrlKey;
            if ((rotate && !options.rotate) || (!rotate && !options.pinch)) {
                return;
            }

            event.preventDefault();
            event.stopPropagation();

            const pageHeight = window.innerHeight || 800;
            const delta = event.deltaMode === 1
                ? event.deltaY * 16
                : event.deltaMode === 2
                    ? event.deltaY * pageHeight
                    : event.deltaY;
            const manipulationFactor = Math.exp(-delta * 0.0002);

            // Preserve the previous wheel delta around its original pivot before
            // starting a new transform around the current cursor position.
            transformer.complete();
            const centerPoint = adjustCenterPoint({
                x: event.clientX,
                y: event.clientY
            });

            if (rotate) {
                const deltaAngle = -(manipulationFactor - 1) * 50;
                rotateTransform.set((rotateTransform.angle - deltaAngle) % 360);
                rotateTransform.centerPoint.x = centerPoint.x;
                rotateTransform.centerPoint.y = centerPoint.y;
            } else {
                const baseScale = getBaseScale();
                scaleTransform.set(
                    clampScale(scaleTransform.x * manipulationFactor, baseScale.x),
                    clampScale(scaleTransform.y * manipulationFactor, baseScale.y)
                );
                scaleTransform.centerPoint.x = centerPoint.x;
                scaleTransform.centerPoint.y = centerPoint.y;
            }

            requestUpdate();
            clearTimeout(wheelEndTimer);
            wheelEndTimer = setTimeout(() => {
                transformer.complete();
                wheelEndTimer = null;
            }, 100);
        };

        obj.addEventListener("wheel", handleWheel, { passive: false });

        const baseDestroy = transformer.destroy.bind(transformer);
        transformer._hammerIntegration = {
            hammerManager,
            renderTransform,
            handleWheel
        };
        transformer.destroy = () => {
            const integration = transformer._hammerIntegration;
            if (integration) {
                hammerManager.destroy();
                obj.removeEventListener("wheel", handleWheel);
                clearTimeout(wheelEndTimer);

                if (obj.renderTransform === renderTransform) {
                    delete obj.renderTransform;
                    delete obj.scaleTransform;
                    delete obj.rotateTransform;
                    delete obj.translateTransform;
                }
                transformer._hammerIntegration = null;
            }
            baseDestroy();
        };

        return transformer;
    }).catch(error => {
        if (hammerManager) {
            hammerManager.destroy();
        }
        if (obj.renderTransform === renderTransform) {
            delete obj.renderTransform;
            delete obj.scaleTransform;
            delete obj.rotateTransform;
            delete obj.translateTransform;
        }
        if (!transformerBeforeBind && obj.transformer === createdTransformer) {
            createdTransformer.destroy();
        }
        throw error;
    });
};

export { hammerize };
