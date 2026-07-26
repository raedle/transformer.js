import { matrix as matrixUtils } from '../../src/index.js';

/**
 * Rotation-aware camera framing, shared by every focus atlas.
 *
 * The camera is a Transformer on a world container; targets are transformers nested
 * inside it. Framing a target means animating the camera's committed transforms so
 * the target's bounds fill the viewport UPRIGHT — the camera counter-rotates by the
 * target's rotation within the world, which is what "rotation-aware" means here.
 *
 * All of it is the library's own arithmetic: the target's frame relative to the world
 * is world⁻¹ · target, both taken from composedGlobalAffine.
 */

function shortestAngle(from, to) {
    let delta = (to - from) % 360;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;
    return delta;
}

const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

/**
 * Animates `camera` so that `target` fills the viewport, upright.
 *
 * @param {Transformer} camera The world transformer to move.
 * @param {Transformer} target A transformer nested (at any depth) inside it.
 * @param {Object} options
 *   `viewport`  {width, height} in px — required.
 *   `bounds`    target-local {x, y, width, height}; defaults to the element box.
 *   `padding`   fraction of the viewport kept clear around the target (0.18).
 *   `duration`  ms (650). 0 applies instantly.
 * @returns {Promise<void>} Resolves when the animation lands (or is superseded).
 */
/**
 * The element's untransformed border-box size, unrounded. offsetWidth/offsetHeight
 * are defined as integers, and the half-pixel they lose becomes a visible centring
 * error once the camera magnifies it.
 */
function borderBoxSize(element) {
    const style = getComputedStyle(element);
    const width = parseFloat(style.width);
    const height = parseFloat(style.height);
    if (!Number.isFinite(width) || !Number.isFinite(height)) {
        return { width: element.offsetWidth || 100, height: element.offsetHeight || 100 };
    }
    // Computed width/height resolve to the border box under box-sizing: border-box
    // and to the content box otherwise — only the latter needs the edges added.
    if (style.boxSizing === 'border-box') {
        return { width, height };
    }
    const edge = (a, b) => (parseFloat(style[a]) || 0) + (parseFloat(style[b]) || 0);
    return {
        width: width + edge('paddingLeft', 'paddingRight') + edge('borderLeftWidth', 'borderRightWidth'),
        height: height + edge('paddingTop', 'paddingBottom') + edge('borderTopWidth', 'borderBottomWidth')
    };
}

export function frameTarget(camera, target, options) {
    const { viewport, padding = 0.18, duration = 650 } = options;
    const element = target.element;
    const bounds = options.bounds || { x: 0, y: 0, ...borderBoxSize(element) };

    // Target local -> world local: undo the camera's own frame from the target's.
    const worldAffine = camera.composedGlobalAffine();
    const targetAffine = target.composedGlobalAffine();
    // Invert the 2x3 world affine directly.
    const [wa, wb, wc, wd, we, wf] = worldAffine;
    const det = wa * wd - wb * wc;
    const ia = wd / det, ib = -wb / det, ic = -wc / det, id = wa / det;
    const ie = -(ia * we + ic * wf);
    const iff = -(ib * we + id * wf);

    const [ta, tb, tc, td, te, tf] = targetAffine;
    const relative = new DOMMatrix([
        ia * ta + ic * tb, ib * ta + id * tb,
        ia * tc + ic * td, ib * tc + id * td,
        ia * te + ic * tf + ie, ib * te + id * tf + iff
    ]);

    const d = matrixUtils.decompose(relative);

    // The target's centre in world coordinates.
    const cx = bounds.x + bounds.width / 2;
    const cy = bounds.y + bounds.height / 2;
    const centreX = relative.a * cx + relative.c * cy + relative.e;
    const centreY = relative.b * cx + relative.d * cy + relative.f;

    // Fit: the target's world-space size against the padded viewport.
    const worldWidth = Math.abs(d.scaleX) * bounds.width;
    const worldHeight = Math.abs(d.scaleY) * bounds.height;
    const fit = Math.min(
        (viewport.width * (1 - padding)) / Math.max(worldWidth, 1),
        (viewport.height * (1 - padding)) / Math.max(worldHeight, 1)
    );

    // Desired camera: counter-rotate the target upright, scale to fit, then place the
    // target centre at the viewport centre: t = centre_viewport − k·R(−θ)·centre_world.
    const angle = -d.rotation;
    const rad = angle * Math.PI / 180;
    const cos = Math.cos(rad), sin = Math.sin(rad);
    const goal = {
        rotation: angle,
        scale: fit,
        x: viewport.width / 2 - fit * (cos * centreX - sin * centreY),
        y: viewport.height / 2 - fit * (sin * centreX + cos * centreY)
    };

    const from = {
        rotation: camera._rotateTransform.angle,
        scale: camera._scaleTransform.x,
        x: camera._translateTransform.x,
        y: camera._translateTransform.y
    };
    const spin = shortestAngle(from.rotation, goal.rotation);

    // The target's centre must travel a STRAIGHT line on screen. Interpolating the
    // camera translation directly curves it: scale moves geometrically while the
    // translation moves linearly, and their product bows the apparent path. So each
    // frame interpolates the centre's screen position and derives the translation
    // from it: t = p − s·R(θ)·c.
    const fromRad = from.rotation * Math.PI / 180;
    const screenFrom = {
        x: from.x + from.scale * (Math.cos(fromRad) * centreX - Math.sin(fromRad) * centreY),
        y: from.y + from.scale * (Math.sin(fromRad) * centreX + Math.cos(fromRad) * centreY)
    };
    const screenGoal = { x: viewport.width / 2, y: viewport.height / 2 };

    // One animation per camera; a new call supersedes the old.
    if (camera._cameraFlight) cancelAnimationFrame(camera._cameraFlight);

    const apply = (t) => {
        const k = easeInOut(t);
        const theta = (from.rotation + spin * k) * Math.PI / 180;
        // Scale interpolates geometrically: linear zoom looks like it stalls.
        const s = from.scale * Math.pow(goal.scale / from.scale, k);
        const px = screenFrom.x + (screenGoal.x - screenFrom.x) * k;
        const py = screenFrom.y + (screenGoal.y - screenFrom.y) * k;

        camera._rotateTransform.set(from.rotation + spin * k);
        camera._scaleTransform.set(s, s);
        camera._translateTransform.set(
            px - s * (Math.cos(theta) * centreX - Math.sin(theta) * centreY),
            py - s * (Math.sin(theta) * centreX + Math.cos(theta) * centreY)
        );
        camera.reapplyTransforms();
    };

    if (!duration) {
        apply(1);
        return Promise.resolve();
    }

    return new Promise((resolve) => {
        const started = performance.now();
        const step = () => {
            const t = Math.min(1, (performance.now() - started) / duration);
            apply(t);
            if (t < 1) {
                camera._cameraFlight = requestAnimationFrame(step);
            } else {
                camera._cameraFlight = null;
                resolve();
            }
        };
        camera._cameraFlight = requestAnimationFrame(step);
    });
}
