import * as matrix from './utils/matrix';
import GestureRecognizer from './utils/gesture-recognizer';
import Transform from './transforms/transform';
import TranslateTransform from './transforms/translate-transform';
import RotateTransform from './transforms/rotate-transform';
import ScaleTransform from './transforms/scale-transform';
import SkewTransform from './transforms/skew-transform';
import TransformGroup from './transforms/transform-group';
import Transformer from './transformer';

import { bind } from './extensions/bind';
import { interactive } from './extensions/interactive';

/**
 * Deprecated alias for `interactive`.
 *
 * The library no longer uses Hammer.js -- gestures come from Pointer Events -- so the
 * name no longer means anything. Kept so existing callers keep working; prefer
 * `interactive`.
 */
const hammerize = interactive;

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

    // extensions
    bind,
    interactive,
    hammerize
};
