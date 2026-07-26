import * as matrix from './utils/matrix';
import GestureRecognizer from './utils/gesture-recognizer';
import Transform from './transforms/transform';
import TranslateTransform from './transforms/translate-transform';
import RotateTransform from './transforms/rotate-transform';
import ScaleTransform from './transforms/scale-transform';
import SkewTransform from './transforms/skew-transform';
import TransformGroup from './transforms/transform-group';
import Transformer from './transformer';
import TransformScene from './transform-scene';

import { bind } from './extensions/bind';
import { interact } from './extensions/interact';

/**
 * Deprecated aliases.
 *
 * `interact` is the primary name: a Transformer is transform state, Interact is that
 * state plus input handling. `interactive` was the transitional name; `hammerize`
 * referred to Hammer.js, which is no longer involved. Both kept so existing callers
 * keep working.
 */
const interactive = interact;
const hammerize = interact;

export {
    // utils
    // Points and matrices are the platform's own DOMPoint / DOMMatrix; `matrix`
    // holds the few helpers around them that this library needs.
    matrix,
    GestureRecognizer,

    // transforms
    // Transform is exported so consumers can subclass it, and so it can be passed as
    // the `type` filter to TransformGroup#apply.
    Transform,
    TranslateTransform,
    RotateTransform,
    ScaleTransform,
    SkewTransform,
    TransformGroup,

    // core
    Transformer,
    TransformScene,

    // extensions
    bind,
    interact,
    interactive,
    hammerize
};
