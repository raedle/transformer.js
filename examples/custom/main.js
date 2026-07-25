import '../assets/style.css';
import './style.css';
import { interactive } from '../../src/index';

/**
 * Custom example.
 *
 * Shows the options interactive() accepts rather than re-implementing it. This file
 * used to be a byte-identical copy of examples/index/main.js -- a hand-rolled
 * duplicate of the whole extension, which meant every fix had to be made in four
 * places.
 *
 * Two things are demonstrated:
 *
 *  - `callback`, invoked with the element matrix on every frame. Returning a falsy
 *    value vetoes the CSS write, which is how you constrain a transform.
 *  - `enabled`, which may be a predicate rather than a boolean.
 */
document.addEventListener("DOMContentLoaded", function () {

    // get all objects in the document
    const objects = document.querySelectorAll(".object");

    // make all objects interactive
    Array.prototype.forEach.call(objects, (obj) => {

        interactive(obj, {

            debug: true,

            // Constrain scale to a sensible range. Returning false here suppresses the
            // write for this frame, so the element simply stops growing.
            callback: function (matrix) {
                const scale = Math.hypot(matrix.a, matrix.b);
                return scale > 0.25 && scale < 8;
            },

            // Objects can opt out of interaction entirely; `this` is the transformer.
            enabled: function () {
                return !this.element.classList.contains("locked");
            }
        }).then((transformer) => {
            console.log('transformer ready for', transformer.element);
        }).catch((error) => {
            console.error('failed to make object interactive', error);
        });
    });
});
