import { describe, it, expect, afterEach } from 'vitest';
import Transformer from '../src/transformer';
import { el, cleanup } from './helpers';

afterEach(cleanup);

/**
 * Ground-truth coordinate tests.
 *
 * The round-trip tests in coordinates.test.js only prove fromGlobalToLocal and
 * fromLocalToGlobal are inverses of each other -- they would pass even if both were
 * systematically wrong in the same way. These assert absolute positions against what
 * the browser itself reports, by placing a zero-size marker at a known local point and
 * reading its getBoundingClientRect().
 */

/** Global position of a local point inside `node`, per the browser's own layout. */
function groundTruth(node, localX, localY) {
    const marker = document.createElement('div');
    marker.style.cssText =
        `position:absolute;left:${localX}px;top:${localY}px;width:0;height:0;margin:0;padding:0;border:0`;
    node.appendChild(marker);

    const rect = marker.getBoundingClientRect();
    node.removeChild(marker);

    return { x: rect.left, y: rect.top };
}

describe('absolute coordinate conversion', () => {

    it('matches the browser for a single transformed element', () => {
        const node = el('translate(60px, 25px) rotate(30deg) scale(1.5)');
        const transformer = new Transformer(node);

        const expected = groundTruth(node, 40, 10);
        const actual = transformer.fromLocalToGlobal(new DOMPoint(40, 10));

        expect(actual.x).toBeCloseTo(expected.x, 1);
        expect(actual.y).toBeCloseTo(expected.y, 1);
    });

    it('matches the browser for a nested rotated hierarchy', () => {
        const root = el('rotate(25deg) scale(1.4)');
        const child = el('translate(35px, -12px) rotate(-40deg)', root);

        new Transformer(root);
        const childTransformer = new Transformer(child);

        const expected = groundTruth(child, 18, 27);
        const actual = childTransformer.fromLocalToGlobal(new DOMPoint(18, 27));

        expect(actual.x).toBeCloseTo(expected.x, 1);
        expect(actual.y).toBeCloseTo(expected.y, 1);
    });

    it('converts global to local against the browser', () => {
        const node = el('translate(80px, 40px) rotate(-15deg) scale(2)');
        const transformer = new Transformer(node);

        const truth = groundTruth(node, 22, 33);
        const local = transformer.fromGlobalToLocal(new DOMPoint(truth.x, truth.y));

        expect(local.x).toBeCloseTo(22, 1);
        expect(local.y).toBeCloseTo(33, 1);
    });

    // A delta is a vector, so no translation of any kind may leak into it -- neither the
    // element's own, nor the pivot translation that Transform.apply conjugates by.
    it('converts a delta using only the linear part', () => {
        const node = el('translate(200px, 150px) rotate(90deg) scale(2)');
        const transformer = new Transformer(node);

        // Pivot far from the origin: it must not affect a delta at all.
        transformer._scaleTransform.centerPoint.x = 60;
        transformer._scaleTransform.centerPoint.y = 20;

        const delta = transformer.fromGlobalToLocalDelta(new DOMPoint(100, 0));

        // rotate(90) scale(2) maps local (0,50) -> global (-100,0), so the inverse of a
        // global (100,0) is local (0,-50). Translation plays no part.
        expect(delta.x).toBeCloseTo(0, 3);
        expect(delta.y).toBeCloseTo(-50, 3);
    });

    // These two used to fail. The conversion composed each level's CSS transform and
    // then subtracted the bounding rect of the nearest ancestor WITHOUT a transformer,
    // so any layout offset between those two points was invisible. Each level now
    // carries its own recovered layout offset -- see Transformer#refreshLayout.
    //
    // They are ground-truth tests for a reason: the round-trip tests pass either way,
    // because both directions made the same error and it cancelled.
    it('accounts for a transformer element with explicit left/top', () => {
        const node = document.createElement('div');
        node.style.cssText =
            'position:absolute;left:30px;top:40px;width:50px;height:50px;transform:rotate(30deg)';
        document.body.appendChild(node);

        try {
            const transformer = new Transformer(node);
            const expected = groundTruth(node, 10, 5);
            const actual = transformer.fromLocalToGlobal(new DOMPoint(10, 5));

            // Was off by exactly hypot(30, 40) = 50px, the element's own offset.
            expect(Math.hypot(actual.x - expected.x, actual.y - expected.y)).toBeLessThan(0.5);
        } finally {
            document.body.removeChild(node);
        }
    });

    it('accounts for a positioned plain element between two transformers', () => {
        const container = el(null);
        container.style.cssText = 'position:relative;width:600px;height:600px';

        const root = document.createElement('div');
        root.style.cssText = 'width:400px;height:400px;transform:rotate(90deg)';
        container.appendChild(root);

        const mid = document.createElement('div');
        mid.style.cssText = 'position:relative;left:80px;top:25px;width:200px;height:200px';
        root.appendChild(mid);

        const child = document.createElement('div');
        child.style.cssText = 'width:60px;height:60px';
        mid.appendChild(child);

        new Transformer(root);
        const childTransformer = new Transformer(child);

        const expected = groundTruth(child, 10, 20);
        const actual = childTransformer.fromLocalToGlobal(new DOMPoint(10, 20));

        // Was off by 200px: mid's offset was invisible to the composition.
        expect(Math.hypot(actual.x - expected.x, actual.y - expected.y)).toBeLessThan(0.5);
    });

    it('gives the same delta regardless of where the element sits', () => {
        const near = el('rotate(30deg) scale(1.5)');
        const far = el('translate(500px, 400px) rotate(30deg) scale(1.5)');

        const a = new Transformer(near).fromGlobalToLocalDelta(new DOMPoint(60, 20));
        const b = new Transformer(far).fromGlobalToLocalDelta(new DOMPoint(60, 20));

        expect(a.x).toBeCloseTo(b.x, 6);
        expect(a.y).toBeCloseTo(b.y, 6);
    });
});

/**
 * SVG geometry.
 *
 * A viewBox maps user units to pixels, and that mapping sits between an element and
 * its ancestors exactly like an HTML layout offset. Reading only the element's own
 * transform missed it entirely: a viewBox of `0 0 100 100` rendered at 400px reported
 * a scale of 1 instead of 4, so every conversion was out by that factor.
 *
 * offsetLeft/offsetParent do not exist on SVGElement, so the HTML path also produced
 * NaN here. getScreenCTM covers both.
 */
describe('SVG coordinate conversion', () => {

    function svgScene(viewBox, size) {
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', viewBox);
        svg.style.cssText = `position:absolute;left:0;top:0;width:${size}px;height:${size}px`;

        const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        group.setAttribute('transform', 'translate(10,10)');

        const marker = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        marker.setAttribute('width', '1');
        marker.setAttribute('height', '1');

        group.appendChild(marker);
        svg.appendChild(group);
        document.body.appendChild(svg);

        return { svg, group, marker };
    }

    it('accounts for viewBox scaling', () => {
        const { svg, group, marker } = svgScene('0 0 100 100', 400);

        try {
            const transformer = new Transformer(group);
            const truth = marker.getBoundingClientRect();
            const actual = transformer.fromLocalToGlobal(new DOMPoint(0, 0));

            // User (10,10) under a 4x viewBox lands at client (40,40).
            expect(truth.left).toBeCloseTo(40, 1);
            expect(actual.x).toBeCloseTo(truth.left, 1);
            expect(actual.y).toBeCloseTo(truth.top, 1);
        } finally {
            svg.remove();
        }
    });

    it('scales a delta by the viewBox factor', () => {
        const { svg, group } = svgScene('0 0 100 100', 400);

        try {
            const transformer = new Transformer(group);
            // 40 client px is 10 user units at 4x.
            const delta = transformer.fromGlobalToLocalDelta(new DOMPoint(40, 0));

            expect(delta.x).toBeCloseTo(10, 2);
            expect(delta.y).toBeCloseTo(0, 2);
        } finally {
            svg.remove();
        }
    });

    it('round-trips a point without producing NaN', () => {
        const { svg, group } = svgScene('0 0 50 50', 300);

        try {
            const transformer = new Transformer(group);
            const start = new DOMPoint(7, -3);
            const back = transformer.fromGlobalToLocal(transformer.fromLocalToGlobal(start));

            expect(Number.isFinite(back.x)).toBe(true);
            expect(back.x).toBeCloseTo(start.x, 2);
            expect(back.y).toBeCloseTo(start.y, 2);
        } finally {
            svg.remove();
        }
    });
});

describe('layout precision', () => {

    // offsetLeft/offsetTop are integers per CSSOM. A fractional offset — centering,
    // percentages, flex — used to be quantized, costing up to half a pixel per level.
    it('preserves sub-pixel layout offsets', () => {
        const node = document.createElement('div');
        node.style.cssText =
            'position:absolute;left:30.5px;top:40.25px;width:60px;height:60px;transform:rotate(20deg)';
        document.body.appendChild(node);

        try {
            const transformer = new Transformer(node);
            const expected = groundTruth(node, 10, 5);
            const actual = transformer.fromLocalToGlobal(new DOMPoint(10, 5));

            // Was 0.56px off with rounded offsets.
            expect(Math.hypot(actual.x - expected.x, actual.y - expected.y)).toBeLessThan(0.02);
        } finally {
            node.remove();
        }
    });

    // Scroll never appears in the offsetParent chain: a scrolled panel between the
    // element and its bound ancestor shifted every conversion by the scroll amount.
    it('accounts for a scrolled container between element and boundary', () => {
        const scroller = document.createElement('div');
        scroller.style.cssText =
            'position:absolute;left:0;top:0;width:220px;height:220px;overflow:auto';
        const inner = document.createElement('div');
        inner.style.cssText = 'width:900px;height:900px;position:relative';
        const node = document.createElement('div');
        node.style.cssText =
            'position:absolute;left:300px;top:280px;width:60px;height:60px;transform:rotate(10deg)';

        inner.appendChild(node);
        scroller.appendChild(inner);
        document.body.appendChild(scroller);
        scroller.scrollLeft = 140;
        scroller.scrollTop = 90;

        try {
            const transformer = new Transformer(node);
            const expected = groundTruth(node, 8, 6);
            const actual = transformer.fromLocalToGlobal(new DOMPoint(8, 6));

            // Was off by exactly the scroll distance (166px hypot).
            expect(Math.hypot(actual.x - expected.x, actual.y - expected.y)).toBeLessThan(0.02);
        } finally {
            scroller.remove();
        }
    });

    // offsetLeft/top and computed left/top both measure from the offsetParent's
    // PADDING edge, but an ancestor's transform space starts at its border-box
    // origin -- so its border width sat outside the recovered layout entirely.
    it('accounts for a border on the parent transformer element', () => {
        const root = document.createElement('div');
        root.style.cssText =
            'position:absolute;left:20px;top:20px;width:300px;height:300px;' +
            'border:7px solid transparent;transform:rotate(15deg)';
        const child = document.createElement('div');
        child.style.cssText =
            'position:absolute;left:40px;top:30px;width:60px;height:60px;transform:rotate(-25deg)';
        root.appendChild(child);
        document.body.appendChild(root);

        try {
            new Transformer(root);
            const childTransformer = new Transformer(child);

            const expected = groundTruth(child, 12, 9);
            const actual = childTransformer.fromLocalToGlobal(new DOMPoint(12, 9));

            // Was off by the border width, rotated: ~9.9px for hypot(7, 7) at 15 deg.
            expect(Math.hypot(actual.x - expected.x, actual.y - expected.y)).toBeLessThan(0.02);
        } finally {
            root.remove();
        }
    });

    it('accounts for bordered plain elements between two transformers', () => {
        const root = document.createElement('div');
        root.style.cssText =
            'position:absolute;left:10px;top:10px;width:400px;height:400px;transform:rotate(9deg)';
        const mid = document.createElement('div');
        mid.style.cssText =
            'position:relative;left:25px;top:15px;width:300px;height:300px;' +
            'border:3px solid transparent';
        const child = document.createElement('div');
        child.style.cssText =
            'position:absolute;left:50px;top:35px;width:60px;height:60px;transform:rotate(30deg)';

        mid.appendChild(child);
        root.appendChild(mid);
        document.body.appendChild(root);

        try {
            new Transformer(root);
            const childTransformer = new Transformer(child);

            const expected = groundTruth(child, 5, 8);
            const actual = childTransformer.fromLocalToGlobal(new DOMPoint(5, 8));

            expect(Math.hypot(actual.x - expected.x, actual.y - expected.y)).toBeLessThan(0.02);
        } finally {
            root.remove();
        }
    });
});
