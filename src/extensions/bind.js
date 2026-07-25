import Transformer from '../transformer';

const bind = (element, callback, debug) => {

    // check for Promise support
    if (!("Promise" in window)) {
        throw new Error(`transformer.js requires Promise`);
    }

    // return immediately if element already has transformer object
    if (element.transformer) {
        return Promise.resolve(element.transformer);
    }

    // A bind() for this element may already be in flight. Construction is deferred a
    // tick below, so without sharing the pending promise two calls in the same tick
    // would both pass the guard above and build two Transformers — the second
    // overwriting element.transformer and orphaning the first.
    if (element.transformerBinding) {
        return element.transformerBinding;
    }

    const binding = new Promise((resolve, reject) => {

        // create transformer in next tick to make sure that all styles have been applied to
        // the receiving element, e.g., wait till width and height of the element are set
        // correctly
        setTimeout(() => {
            try {
                const transformer = new Transformer(element, callback, debug);

                transformer.reapplyTransforms().then(() => {
                    resolve(transformer);
                }, reject);
            } catch (error) {
                // Surface constructor failures (e.g. "Element has no parent element")
                // to the caller instead of leaving an unhandled rejection.
                reject(error);
            }
        }, 0);
    });

    element.transformerBinding = binding;

    const clear = () => {
        delete element.transformerBinding;
    };
    binding.then(clear, clear);

    return binding;
};

export { bind };