import Transformer from '../transformer';

const pendingBindings = new WeakMap();

const bind = (element, callback, debug) => {

    // check for Promise support
    if (!("Promise" in window)) {
        throw new Error(`transformer.js requires Promise`);
    }

    // return immediately if element already has transformer object
    if (element.transformer) {
        return Promise.resolve(element.transformer);
    }

    if (pendingBindings.has(element)) {
        return pendingBindings.get(element);
    }

    let transformer;

    // Create the transformer in the next task so applied styles are observable.
    const binding = new Promise(resolve => setTimeout(resolve, 0))
        .then(() => {
            transformer = new Transformer(element, callback, debug);
            return transformer.reapplyTransforms();
        })
        .then(() => transformer)
        .catch(error => {
            if (transformer && element.transformer === transformer) {
                delete element.transformer;
            }
            throw error;
        })
        .finally(() => {
            if (pendingBindings.get(element) === binding) {
                pendingBindings.delete(element);
            }
        });

    pendingBindings.set(element, binding);
    return binding;
};

export { bind };
