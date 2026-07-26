/**
 * 2D affine transforms as six plain numbers.
 *
 * An affine matrix is stored as a 6-element array in CSS component order:
 *
 *     [a, b, c, d, e, f]   <->   | a  c  e |
 *                                | b  d  f |
 *                                | 0  0  1 |
 *
 * WHY NOT DOMMatrix. DOMMatrix is the right type at the API boundary, but it is far
 * too slow inside a gesture loop. Measured in Chromium:
 *
 *     preMultiplySelf   1.322 us      six-number multiply   0.007 us     189x
 *     new DOMMatrix()   0.138 us      new Float64Array(6)   0.034 us       4x
 *
 * At baseline that put ~80% of a gesture frame inside preMultiplySelf. A single
 * pointermove at nesting depth K allocated 21K+8 DOMMatrix objects.
 *
 * Chromium's DOMMatrix helper methods (translateSelf/scaleSelf/skewXSelf) also round
 * their arguments to float32; plain numbers are float64 throughout, so this path
 * avoids that entirely rather than working around it.
 *
 * Every function here is allocation-free unless it returns a new array, and each
 * takes an optional `out` array so callers can reuse scratch buffers.
 */

/** @returns {Array} A new identity affine. */
export function identity(out) {
    if (out) {
        out[0] = 1; out[1] = 0; out[2] = 0; out[3] = 1; out[4] = 0; out[5] = 0;
        return out;
    }
    return [1, 0, 0, 1, 0, 0];
}

/** @returns {Array} A pure translation. */
export function translate(tx, ty, out) {
    const m = out || new Array(6);
    m[0] = 1; m[1] = 0; m[2] = 0; m[3] = 1; m[4] = tx; m[5] = ty;
    return m;
}

/** @returns {Array} A pure scale. */
export function scale(sx, sy, out) {
    const m = out || new Array(6);
    m[0] = sx; m[1] = 0; m[2] = 0; m[3] = sy; m[4] = 0; m[5] = 0;
    return m;
}

/** @param {Number} degrees @returns {Array} A pure rotation. */
export function rotate(degrees, out) {
    const radians = degrees * (Math.PI / 180);
    const cos = Math.cos(radians);
    const sin = Math.sin(radians);
    const m = out || new Array(6);
    m[0] = cos; m[1] = sin; m[2] = -sin; m[3] = cos; m[4] = 0; m[5] = 0;
    return m;
}

/** @param {Number} factor Shear along x, a tangent. @returns {Array} A pure shear. */
export function skew(factor, out) {
    const m = out || new Array(6);
    m[0] = 1; m[1] = 0; m[2] = factor; m[3] = 1; m[4] = 0; m[5] = 0;
    return m;
}

/**
 * out = l * r. Safe to alias `out` with either operand.
 */
export function multiply(l, r, out) {
    const a = l[0] * r[0] + l[2] * r[1];
    const b = l[1] * r[0] + l[3] * r[1];
    const c = l[0] * r[2] + l[2] * r[3];
    const d = l[1] * r[2] + l[3] * r[3];
    const e = l[0] * r[4] + l[2] * r[5] + l[4];
    const f = l[1] * r[4] + l[3] * r[5] + l[5];

    const m = out || new Array(6);
    m[0] = a; m[1] = b; m[2] = c; m[3] = d; m[4] = e; m[5] = f;
    return m;
}

/**
 * m = pre * m, i.e. apply `pre` in the OUTER frame. Equivalent to DOMMatrix's
 * preMultiplySelf, which is what the transform stack is built on.
 */
export function preMultiply(m, pre) {
    return multiply(pre, m, m);
}

/**
 * Conjugates `m` by a pivot: m = T(px,py) * inner * T(-px,-py) * m.
 *
 * This is the single hottest operation in the library — it runs once per transform
 * per level per frame. Written out longhand it needs no temporaries at all, where the
 * DOMMatrix version allocated three matrices and did three full multiplies.
 */
export function preMultiplyAbout(m, inner, px, py) {
    // c = T(px,py) * inner * T(-px,-py), which only shifts the translation column.
    const ia = inner[0], ib = inner[1], ic = inner[2], id = inner[3];
    const ie = inner[4] + px - (ia * px + ic * py);
    const iff = inner[5] + py - (ib * px + id * py);

    const a = ia * m[0] + ic * m[1];
    const b = ib * m[0] + id * m[1];
    const c = ia * m[2] + ic * m[3];
    const d = ib * m[2] + id * m[3];
    const e = ia * m[4] + ic * m[5] + ie;
    const f = ib * m[4] + id * m[5] + iff;

    m[0] = a; m[1] = b; m[2] = c; m[3] = d; m[4] = e; m[5] = f;
    return m;
}

/**
 * The inverse conjugation: m = T(px,py) * inner^-1 * T(-px,-py) * m.
 *
 * @throws {Error} If `inner` is singular. Inverting it anyway would yield Infinity or
 * NaN and silently poison every later multiplication.
 */
export function preMultiplyAboutInverse(m, inner, px, py) {
    const determinant = inner[0] * inner[3] - inner[1] * inner[2];

    if (!isInvertible(inner)) {
        throw new Error(`affine matrix is not invertible`);
    }

    // inner^-1 for an affine matrix, in closed form.
    const ia = inner[3] / determinant;
    const ib = -inner[1] / determinant;
    const ic = -inner[2] / determinant;
    const id = inner[0] / determinant;
    const invE = -(ia * inner[4] + ic * inner[5]);
    const invF = -(ib * inner[4] + id * inner[5]);

    const ie = invE + px - (ia * px + ic * py);
    const iff = invF + py - (ib * px + id * py);

    const a = ia * m[0] + ic * m[1];
    const b = ib * m[0] + id * m[1];
    const c = ia * m[2] + ic * m[3];
    const d = ib * m[2] + id * m[3];
    const e = ia * m[4] + ic * m[5] + ie;
    const f = ib * m[4] + id * m[5] + iff;

    m[0] = a; m[1] = b; m[2] = c; m[3] = d; m[4] = e; m[5] = f;
    return m;
}

const EPSILON = 1e-9;

/**
 * Relative singularity test — see utils/matrix#isInvertible for why the epsilon has
 * to scale with the matrix rather than being absolute.
 */
export function isInvertible(m) {
    const a = m[0], b = m[1], c = m[2], d = m[3];

    if (!Number.isFinite(a) || !Number.isFinite(b) || !Number.isFinite(c) ||
        !Number.isFinite(d) || !Number.isFinite(m[4]) || !Number.isFinite(m[5])) {
        return false;
    }

    const magnitude = Math.max(Math.hypot(a, b), Math.hypot(c, d));

    if (magnitude === 0) {
        return false;
    }

    return Math.abs(a * d - b * c) > EPSILON * magnitude * magnitude;
}

/**
 * out = m^-1. Returns identity for a singular matrix rather than NaN, so a degenerate
 * value cannot silently poison an entire transform chain; guard with isInvertible when
 * the distinction matters.
 */
export function inverse(m, out) {
    const result = out || new Array(6);

    if (!isInvertible(m)) {
        return identity(result);
    }

    const determinant = m[0] * m[3] - m[1] * m[2];
    const a = m[3] / determinant;
    const b = -m[1] / determinant;
    const c = -m[2] / determinant;
    const d = m[0] / determinant;

    result[0] = a;
    result[1] = b;
    result[2] = c;
    result[3] = d;
    result[4] = -(a * m[4] + c * m[5]);
    result[5] = -(b * m[4] + d * m[5]);

    return result;
}

/** Copies `src` into `out`. */
export function copy(src, out) {
    const m = out || new Array(6);
    m[0] = src[0]; m[1] = src[1]; m[2] = src[2]; m[3] = src[3]; m[4] = src[4]; m[5] = src[5];
    return m;
}

/** Converts to a DOMMatrix, for the API boundary. */
export function toDOMMatrix(m) {
    return new DOMMatrix([m[0], m[1], m[2], m[3], m[4], m[5]]);
}

/** Reads a DOMMatrix (or anything with a..f) into six numbers. */
export function fromDOMMatrix(matrix, out) {
    const m = out || new Array(6);
    m[0] = matrix.a; m[1] = matrix.b; m[2] = matrix.c;
    m[3] = matrix.d; m[4] = matrix.e; m[5] = matrix.f;
    return m;
}

/** Serializes as a CSS transform value. */
export function toCss(m) {
    if (m[0] === 1 && m[1] === 0 && m[2] === 0 && m[3] === 1 && m[4] === 0 && m[5] === 0) {
        return 'none';
    }
    return `matrix(${m[0]}, ${m[1]}, ${m[2]}, ${m[3]}, ${m[4]}, ${m[5]})`;
}
