/**
 * Helpers around the built-in DOMMatrix.
 *
 * This module replaces a hand-rolled 3x3 matrix class. DOMMatrix is Baseline
 * "widely available" and gives us native parsing of CSS transform strings, native
 * inversion, and full float64 precision -- the old class quantized every element of
 * every product to 3 decimals, which compounded across a gesture.
 *
 * Conventions worth knowing:
 * - DOMMatrix is column-vector, same as the class it replaces: a, b, c, d, e, f map
 *   to CSS matrix(a, b, c, d, e, f). The old class's tx/ty are DOMMatrix's e/f.
 * - preMultiplySelf(M) computes `this = M * this`, which is what the old
 *   multiplyBy(M) did.
 * - DOMMatrix is 4x4 internally with an is2D flag. Stay on the 2D methods: anything
 *   touching z flips is2D false and makes toString() emit matrix3d(...).
 */

const EPSILON = 1e-9;

const DEG_TO_RAD = Math.PI / 180;

/*
 * Matrix constructors.
 *
 * These deliberately build a DOMMatrix from explicit components rather than calling
 * translateSelf/scaleSelf/skewXSelf, because in Chromium those helpers round their
 * arguments to FLOAT32 — they route through the compositor's transform type, which is
 * backed by 32-bit floats. Direct component assignment does not: DOMMatrix storage
 * itself is float64, and construction, property assignment, preMultiplySelf and
 * toFloat64Array all preserve it exactly.
 *
 * Measured: 1.2345678901234567 through translateSelf comes back as 1.2345678806304932
 * (~7 significant digits). Over 2000 accumulated scale operations the error reaches
 * 1.9e-5 via scaleSelf versus 2.7e-14 via direct construction — a difference of nine
 * orders of magnitude, and easily visible on a zoomed canvas.
 */

/**
 * @param {Number} tx Translation in x.
 * @param {Number} ty Translation in y.
 * @returns {DOMMatrix} A pure translation.
 */
export function translation(tx, ty) {
    return new DOMMatrix([1, 0, 0, 1, tx, ty]);
}

/**
 * @param {Number} sx Scale factor in x.
 * @param {Number} sy Scale factor in y.
 * @returns {DOMMatrix} A pure scale.
 */
export function scaling(sx, sy) {
    return new DOMMatrix([sx, 0, 0, sy, 0, 0]);
}

/**
 * @param {Number} degrees Rotation in degrees.
 * @returns {DOMMatrix} A pure rotation.
 */
export function rotation(degrees) {
    const radians = degrees * DEG_TO_RAD;
    const cos = Math.cos(radians);
    const sin = Math.sin(radians);

    return new DOMMatrix([cos, sin, -sin, cos, 0, 0]);
}

/**
 * @param {Number} factor Shear factor along x. A tangent, not an angle.
 * @returns {DOMMatrix} A pure shear.
 */
export function shear(factor) {
    return new DOMMatrix([1, 0, factor, 1, 0, 0]);
}

/**
 * Reads a DOM element's current transform as a DOMMatrix.
 *
 * PRECISION LIMIT. `getComputedStyle().transform` is a SERIALIZATION, and browsers
 * emit only about six significant digits. Reading a transform back out of the DOM
 * therefore snaps it to a coarse grid:
 *
 *   |translate| 1e5 px -> ~0.22 px error
 *   |translate| 1e6 px -> ~2.2 px
 *   |translate| 1e8 px -> ~220 px
 *
 * WebKit is worse for very small scales, using six DECIMAL places rather than six
 * significant digits: a scale of 1.2e-7 reads back as exactly 0.
 *
 * The snap is idempotent -- reading, recomposing and writing repeatedly converges
 * after one cycle rather than drifting -- and the library only reads here, in the
 * constructor. `complete()` deliberately commits from the composed matrix instead of
 * re-reading. But any consumer that persists a transform through the DOM and restores
 * it inherits this limit, which is what caps usable panning at roughly 2.8e5 px.
 *
 * @param {Element} element A DOM element (HTMLElement or SVGElement).
 * @returns {DOMMatrix} The element's transform, or identity if it has none.
 */
export function fromElement(element) {

    if (element instanceof SVGElement) {
        // An SVG `transform` attribute is usually in function form ("rotate(45)",
        // "translate(10,20)"). That is not valid CSS -- unitless angles are rejected --
        // so the DOMMatrix string constructor would throw on it. consolidate()
        // collapses the SVGTransformList into a single matrix and handles every form.
        // It returns null when the element has no transform attribute, in which case
        // we fall through to computed style, since SVG also accepts CSS transforms.
        const baseVal = element.transform && element.transform.baseVal;
        const consolidated = baseVal ? baseVal.consolidate() : null;

        if (consolidated) {
            // consolidate() yields an SVGMatrix, which is NOT a DOMMatrix instance
            // (despite the two being aliases in some engines). It shares a..f, so
            // fromMatrix converts it.
            return DOMMatrix.fromMatrix(consolidated.matrix);
        }
    }

    if (element.nodeType === 1) {
        const style = window.getComputedStyle(element);

        // getComputedStyle returns "none" for an untransformed element, which the
        // DOMMatrix constructor accepts as identity.
        const transform = new DOMMatrix(style.transform);

        return composeIndividualTransforms(element, style, transform);
    }

    return new DOMMatrix();
}

const ANGLE_UNITS = {
    deg: 1,
    grad: 0.9,
    rad: 180 / Math.PI,
    turn: 360
};

/** Parses a CSS <angle> to degrees. */
function toDegrees(value) {
    const match = /^([-+]?[\d.eE+-]+)(deg|grad|rad|turn)?$/.exec(value.trim());
    if (!match) {
        return 0;
    }
    return parseFloat(match[1]) * (ANGLE_UNITS[match[2]] || 1);
}

/** Parses a CSS <length-percentage> against a reference size. */
function toPixels(value, reference) {
    const text = value.trim();
    if (text.endsWith('%')) {
        return (parseFloat(text) / 100) * reference;
    }
    return parseFloat(text) || 0;
}

/**
 * Folds the individual `translate`, `rotate` and `scale` properties into the matrix.
 *
 * These are separate CSS properties from `transform`, and an element using them
 * reports `transform: none` — so reading only `transform` sees identity and the
 * library believes an element sits at the origin when it visibly does not. The first
 * write would then place it somewhere else entirely.
 *
 * Per spec the composition order is translate, rotate, scale, and finally transform.
 *
 * Only the planar cases are honoured. A 3D rotation axis or a z-translation cannot be
 * represented by this library's 2D affine model, and silently flattening it would move
 * the element; those are left to `transform`'s own 3D handling, which fromElement
 * already returns unmodified.
 */
function composeIndividualTransforms(element, style, transform) {
    const translate = style.translate;
    const rotate = style.rotate;
    const scale = style.scale;

    const hasTranslate = translate && translate !== 'none';
    const hasRotate = rotate && rotate !== 'none';
    const hasScale = scale && scale !== 'none';

    if (!hasTranslate && !hasRotate && !hasScale) {
        return transform;
    }

    let matrix = new DOMMatrix();

    if (hasTranslate) {
        const parts = translate.split(/\s+/);
        // A z-component is not representable here; ignore the property rather than
        // flatten it, so `transform` still governs and nothing silently moves.
        if (parts.length < 3) {
            matrix = matrix.multiply(new DOMMatrix([
                1, 0, 0, 1,
                toPixels(parts[0], element.offsetWidth || 0),
                parts.length > 1 ? toPixels(parts[1], element.offsetHeight || 0) : 0
            ]));
        }
    }

    if (hasRotate) {
        const parts = rotate.split(/\s+/);
        // `rotate: x 45deg` and friends name a 3D axis; only the bare angle and an
        // explicit z-axis rotation are planar.
        const planar = parts.length === 1 ||
            (parts.length === 2 && parts[0] === 'z') ||
            (parts.length === 4 && parts[0] === '0' && parts[1] === '0');

        if (planar) {
            const degrees = toDegrees(parts[parts.length - 1]);
            const radians = degrees * DEG_TO_RAD;
            const cos = Math.cos(radians);
            const sin = Math.sin(radians);
            matrix = matrix.multiply(new DOMMatrix([cos, sin, -sin, cos, 0, 0]));
        }
    }

    if (hasScale) {
        const parts = scale.split(/\s+/);
        if (parts.length < 3) {
            const sx = parseFloat(parts[0]);
            const sy = parts.length > 1 ? parseFloat(parts[1]) : sx;
            matrix = matrix.multiply(new DOMMatrix([sx, 0, 0, sy, 0, 0]));
        }
    }

    return matrix.multiply(transform);
}

/**
 * Serializes a matrix as a CSS transform value.
 *
 * @param {DOMMatrix} matrix The matrix to serialize.
 * @returns {string} A CSS transform value, or "none" for identity.
 */
export function toCss(matrix) {
    // DOMMatrix.toString() emits "matrix(1, 0, 0, 1, 0, 0)" for identity; CSS wants
    // "none" so the property can be dropped entirely.
    return matrix.isIdentity ? 'none' : matrix.toString();
}

/**
 * Compares two matrices elementwise within a tolerance.
 *
 * Deliberately not an exact comparison -- these are floats produced by trig.
 *
 * @param {DOMMatrix} a First matrix.
 * @param {DOMMatrix} b Second matrix.
 * @param {Number} epsilon Maximum permitted difference per element.
 * @returns {Boolean} True when every element matches within epsilon.
 */
export function equals(a, b, epsilon = EPSILON) {
    // The tolerance is RELATIVE, and split between the linear part and the translation
    // because they carry different units: a-d are dimensionless, e/f are pixels.
    //
    // A single absolute epsilon fails at both ends. Too loose when zoomed out: it
    // called A and 1.5*A equal for any scale below 1e-9, i.e. it could not distinguish
    // matrices differing by 50%. Too tight when panned far out: at a translation of
    // 1e6 px, no round-trip could ever be confirmed equal.
    const linearScale = Math.max(
        Math.hypot(a.a, a.b), Math.hypot(a.c, a.d),
        Math.hypot(b.a, b.b), Math.hypot(b.c, b.d),
        Number.MIN_VALUE
    );

    const translationScale = Math.max(
        Math.abs(a.e), Math.abs(a.f), Math.abs(b.e), Math.abs(b.f),
        linearScale
    );

    const linearTolerance = epsilon * linearScale;
    const translationTolerance = epsilon * translationScale;

    if (Math.abs(a.a - b.a) > linearTolerance) return false;
    if (Math.abs(a.b - b.b) > linearTolerance) return false;
    if (Math.abs(a.c - b.c) > linearTolerance) return false;
    if (Math.abs(a.d - b.d) > linearTolerance) return false;
    if (Math.abs(a.e - b.e) > translationTolerance) return false;
    if (Math.abs(a.f - b.f) > translationTolerance) return false;

    // 2D matrices are equal at this point; a 3D one still needs its z terms compared.
    if (!a.is2D || !b.is2D) {
        const av = a.toFloat64Array();
        const bv = b.toFloat64Array();

        for (let i = 0; i < av.length; i++) {
            if (Math.abs(av[i] - bv[i]) > translationTolerance) {
                return false;
            }
        }
    }

    return true;
}

/**
 * Reports whether a 2D matrix can be inverted.
 *
 * DOMMatrix.invert() does not throw on a singular matrix -- it sets every component
 * to NaN and is2D to false, which then silently poisons every later multiplication.
 * Callers should check this first. A near-zero determinant is reachable in practice
 * by pinching an element down to nothing.
 *
 * @param {DOMMatrix} matrix The matrix to test.
 * @returns {Boolean} True when the matrix is safely invertible.
 */
export function isInvertible(matrix) {
    // A 3D matrix cannot be judged from the 2D sub-matrix: scale3d(1,1,0) has a 2D
    // determinant of 1 yet inverts to all-NaN. Reject it outright — nothing in this
    // library composes 3D matrices.
    if (!matrix.is2D) {
        return false;
    }

    const { a, b, c, d, e, f } = matrix;

    // Checked without building an array: this runs on every Transform.unapply, so a
    // gesture frame hits it 7K-3 times.
    if (!Number.isFinite(a) || !Number.isFinite(b) || !Number.isFinite(c) ||
        !Number.isFinite(d) || !Number.isFinite(e) || !Number.isFinite(f)) {
        return false;
    }

    const determinant = a * d - b * c;

    // The determinant is an AREA, so an absolute epsilon is not scale-invariant: a
    // uniform scale of 3e-5 has determinant 9e-10 and would be rejected as singular
    // even though it inverts perfectly well. That made a deeply zoomed-out canvas
    // throw on every gesture, permanently. Compare against the matrix's own magnitude
    // instead, which is a relative test and independent of units.
    const magnitude = Math.max(Math.hypot(a, b), Math.hypot(c, d));

    if (magnitude === 0) {
        return false;
    }

    return Math.abs(determinant) > EPSILON * magnitude * magnitude;
}

/**
 * Extracts the rotation of a matrix, in degrees.
 *
 * @param {DOMMatrix} matrix The matrix to decompose.
 * @returns {Number} The rotation in degrees.
 */
export function rotationOf(matrix) {
    return (Math.atan2(matrix.b, matrix.a) * 180) / Math.PI;
}

/**
 * Decomposes a 2D affine matrix into translation, rotation, scale and shear.
 *
 * This is a QR-style decomposition satisfying
 *
 *     M = T(tx, ty) * R(rotation) * S(scaleX, scaleY) * K(skewX)
 *
 * where K is the shear [[1, skewX], [0, 1]]. Two properties matter:
 *
 * - `scaleY` is derived from the determinant and is therefore SIGNED, so
 *   reflections survive the round-trip. (Taking the column norm, as this library
 *   used to, forces scale non-negative and turns a mirror into a rotation.)
 * - `skewX` captures shear explicitly. Without it, shear is silently folded into
 *   scaleY and the matrix cannot be reconstructed.
 *
 * Recomposing in any other order -- notably T*S*R, which is what this library used
 * to do -- only agrees with the original when the scale is uniform and there is no
 * shear.
 *
 * @param {DOMMatrix} matrix The matrix to decompose.
 * @returns {Object} {translateX, translateY, rotation, scaleX, scaleY, skewX},
 * rotation in degrees.
 */
export function decompose(matrix) {
    const { a, b, c, d, e, f } = matrix;

    const scaleX = Math.hypot(a, b);
    const determinant = a * d - b * c;

    // A degenerate matrix has no unique decomposition.
    //
    // Returning zeros here was worse than it looks: matrix(1,2,2,4,50,60) is rank-1 —
    // it still renders, as a line — and has scaleX 2.24, but zero determinant. Zeroing
    // the scale recomposed to matrix(0,0,0,0,...), which is valid CSS, so the element
    // silently vanished and could never be recovered (every later pinch multiplied by
    // zero). Preserve what IS well defined — translation, rotation and scaleX all are —
    // and only neutralize the parts that genuinely are not.
    if (scaleX === 0) {
        return {
            translateX: e,
            translateY: f,
            rotation: 0,
            scaleX: 1,
            scaleY: 1,
            skewX: 0
        };
    }

    if (determinant === 0) {
        return {
            translateX: e,
            translateY: f,
            rotation: (Math.atan2(b, a) * 180) / Math.PI,
            scaleX,
            // The matrix collapses one axis. Keeping scaleY at zero would reproduce it
            // faithfully but leave the element unrecoverable, so fall back to a
            // degenerate-but-usable unit scale on that axis.
            scaleY: 1,
            skewX: 0
        };
    }

    // Writing M = R * S * K and expanding gives a = cos*sx, b = sin*sx,
    // c = cos*sx*k - sin*sy, d = sin*sx*k + cos*sy. From those:
    //   a*d - b*c = sx*sy      -> scaleY
    //   a*c + b*d = sx^2 * k   -> skewX  (note: sx^2, not the determinant)
    return {
        translateX: e,
        translateY: f,
        rotation: (Math.atan2(b, a) * 180) / Math.PI,
        scaleX,
        scaleY: determinant / scaleX,
        skewX: (a * c + b * d) / (scaleX * scaleX)
    };
}
