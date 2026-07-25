import '../assets/style.css';
import './style.css';
import { bind, TransformGroup, ScaleTransform, RotateTransform, TranslateTransform } from '../../src/index';

/**
 * Basic example.
 *
 * The only example that does not use Hammer.js: it drives a transformer directly
 * from mouse events, which is the smallest illustration of how the two transform
 * layers fit together.
 *
 *  - `renderTransform` is the volatile layer. Gesture handlers mutate it and call
 *    reapplyTransforms() to redraw.
 *  - `complete()` merges that layer into the committed transform and resets it.
 *    It must be called when the gesture ends, or the change is never committed.
 */
document.addEventListener("DOMContentLoaded", function () {

    // get all objects in the document
    const objects = document.querySelectorAll(".object");

    // make all objects interactive
    Array.prototype.forEach.call(objects, (obj) => {

        bind(obj, null, true).then((transformer) => {

            // The volatile layer the drag writes into. Order matters: this must match
            // the order Transformer composes its committed transforms in.
            const renderTransform = new TransformGroup();
            const scaleTransform = obj.scaleTransform = new ScaleTransform();
            const rotateTransform = obj.rotateTransform = new RotateTransform();
            const translateTransform = obj.translateTransform = new TranslateTransform();
            renderTransform.add(scaleTransform);
            renderTransform.add(rotateTransform);
            renderTransform.add(translateTransform);
            obj.renderTransform = renderTransform;

            let dragOrigin = null;

            const onMouseMove = (event) => {
                if (!dragOrigin) return;

                // Deltas arrive in global pixels and have to be converted into this
                // element's local space before they mean anything.
                const delta = transformer.fromGlobalToLocalDelta(
                    new DOMPoint(event.clientX - dragOrigin.x, event.clientY - dragOrigin.y)
                );

                translateTransform.set(delta.x, delta.y);
                transformer.reapplyTransforms();
            };

            const onMouseUp = () => {
                if (!dragOrigin) return;
                dragOrigin = null;

                // Commit, then stop listening. Registering these only for the duration
                // of a drag avoids a permanent capture-phase window listener per
                // object, which is what this example used to install.
                transformer.complete();
                window.removeEventListener("mousemove", onMouseMove);
                window.removeEventListener("mouseup", onMouseUp);
            };

            obj.addEventListener("mousedown", (event) => {
                // Only the innermost transformable under the pointer should react.
                if (event.target !== obj) return;

                event.preventDefault();
                event.stopPropagation();

                dragOrigin = { x: event.clientX, y: event.clientY };

                window.addEventListener("mousemove", onMouseMove);
                window.addEventListener("mouseup", onMouseUp);
            });

        }).catch((error) => {
            console.error('failed to make object interactive', error);
        });
    });
});
