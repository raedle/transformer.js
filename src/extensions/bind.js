import Transformer from '../transformer';
import { fromElement } from '../utils/matrix';

/**
 * Elements waiting to be bound, flushed together on the next macrotask.
 *
 * Batching is not a micro-optimization here, it removes a quadratic. Constructing a
 * Transformer reads the element's computed transform (which forces a style/layout
 * flush) and then writes position/transform-origin (which invalidates layout). Done
 * one element at a time, every read after the first forces a full re-layout of a
 * document that is being progressively converted to absolute positioning.
 *
 * Measured on 1000 normal-flow elements in Chromium:
 *
 *   interleaved read/write per element   416 ms   (and quadratic: 2000 -> 1723 ms)
 *   reordered to read-then-write         409 ms   (no help — the PREVIOUS element's
 *                                                  write still dirties layout)
 *   all reads, then all writes           2.2 ms   (and linear: 2000 -> 5.6 ms)
 *
 * So the split has to be across elements, not within one constructor.
 */
const pending = [];
let flushScheduled = false;

function flushPending() {
    flushScheduled = false;

    // Take the whole queue. Anything enqueued during the flush lands in the next one.
    const batch = pending.splice(0, pending.length);

    // PHASE 1 — read only. One style/layout flush serves the entire batch.
    batch.forEach((entry) => {
        if (entry.element.transformer) {
            // Bound by an earlier batch, or directly. Nothing to read.
            return;
        }

        try {
            entry.matrix = fromElement(entry.element);
        } catch (error) {
            entry.error = error;
        }
    });

    // PHASE 2 — construct, which writes styles. No reads follow, so none of these
    // writes forces a synchronous re-layout.
    batch.forEach((entry) => {
        if (entry.error) {
            entry.reject(entry.error);
            return;
        }

        if (entry.element.transformer) {
            entry.resolve(entry.element.transformer);
            return;
        }

        try {
            const transformer = new Transformer(
                entry.element,
                entry.callback,
                entry.debug,
                entry.matrix
            );

            transformer.reapplyTransforms().then(
                () => entry.resolve(transformer),
                entry.reject
            );
        } catch (error) {
            // Surface constructor failures (e.g. "Element has no parent element")
            // to the caller instead of leaving an unhandled rejection.
            entry.reject(error);
        }
    });
}

const bind = (element, callback, debug) => {

    // check for Promise support
    if (!("Promise" in window)) {
        throw new Error(`transformer.js requires Promise`);
    }

    // return immediately if element already has transformer object
    if (element.transformer) {
        return Promise.resolve(element.transformer);
    }

    // A bind() for this element may already be in flight. Construction is deferred to
    // the flush below, so without sharing the pending promise two calls in the same
    // tick would both pass the guard above and build two Transformers — the second
    // overwriting element.transformer and orphaning the first.
    if (element.transformerBinding) {
        return element.transformerBinding;
    }

    const binding = new Promise((resolve, reject) => {
        // Deferred by one macrotask so styles have settled before the element is
        // measured, e.g. width and height are resolved.
        pending.push({ element, callback, debug, resolve, reject, matrix: null, error: null });

        if (!flushScheduled) {
            flushScheduled = true;
            setTimeout(flushPending, 0);
        }
    });

    element.transformerBinding = binding;

    const clear = () => {
        delete element.transformerBinding;
    };
    binding.then(clear, clear);

    return binding;
};

export { bind };
