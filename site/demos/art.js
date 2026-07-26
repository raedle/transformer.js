/**
 * The subjects.
 *
 * Everything here is drawn in code as SVG, in the register of a patent drawing or a
 * survey sheet rather than an illustration: single-weight strokes, no fills beyond
 * flat plates, labelled in the same monospace as the readouts. That keeps the artwork
 * inside the design system instead of decorating it — and it means the subjects stay
 * crisp at 1e6 magnification, which is rather the point for a transform library.
 */

const SVG_NS = 'http://www.w3.org/2000/svg';

export function node(tag, attrs, children) {
    const element = document.createElementNS(SVG_NS, tag);
    for (const key in attrs) element.setAttribute(key, attrs[key]);
    (children || []).forEach((child) => element.appendChild(child));
    return element;
}

/** Deterministic noise, so a reload gives the same map rather than a new one. */
function rand(seed) {
    let value = seed;
    return () => {
        value = (value * 1103515245 + 12345) & 0x7fffffff;
        return value / 0x7fffffff;
    };
}

/* ---- 01 · contour map ---------------------------------------------------- */

/** A closed contour, wobbled by a couple of harmonics so it reads as terrain. */
function contour(cx, cy, radius, seed, squash = 1) {
    const random = rand(seed);
    const a1 = random() * 6.283, a2 = random() * 6.283;
    const k1 = 0.13 + random() * 0.1, k2 = 0.06 + random() * 0.06;
    const points = [];

    for (let i = 0; i <= 72; i++) {
        const theta = (i / 72) * Math.PI * 2;
        const r = radius * (1 + k1 * Math.sin(theta * 3 + a1) + k2 * Math.sin(theta * 5 + a2));
        points.push(`${(cx + Math.cos(theta) * r).toFixed(1)},${(cy + Math.sin(theta) * r * squash).toFixed(1)}`);
    }
    return points.join(' ');
}

const PLACES = [
    ['CAPE MERIDIAN', 232, 150], ['HOLLOW BAY', 470, 232], ['KESTREL PT', 705, 176],
    ['LOW SALT FLAT', 316, 452], ['THE NEEDLES', 640, 470], ['ORD INLET', 848, 372]
];

/** A survey sheet: contours, a coastline, soundings, a graticule and place names. */
export function contourMap() {
    const root = node('g', { class: 'art-map' });

    // Graticule, drawn first so everything sits on top of it.
    const grid = node('g', { class: 'art-grid' });
    for (let x = 0; x <= 1000; x += 50) grid.appendChild(node('line', { x1: x, y1: 0, x2: x, y2: 620 }));
    for (let y = 0; y <= 620; y += 50) grid.appendChild(node('line', { x1: 0, y1: y, x2: 1000, y2: y }));
    root.appendChild(grid);

    // Two massifs, each a nest of contours with the innermost picked out.
    [[300, 250, 7, 41], [690, 380, 6, 97]].forEach(([cx, cy, rings, seed], massif) => {
        const group = node('g', { class: 'art-contours' });
        for (let i = rings; i >= 1; i--) {
            const ring = node('polygon', {
                points: contour(cx, cy, 34 + i * 26, seed + i * 13, 0.82),
                class: i === 1 ? 'peak' : ''
            });
            group.appendChild(ring);
        }
        group.appendChild(node('text', {
            x: cx, y: cy + 4, class: 'art-elev', 'text-anchor': 'middle'
        })).textContent = massif ? '412' : '689';
        root.appendChild(group);
    });

    // Coastline plus a hatched shore band.
    const coast = node('polyline', {
        class: 'art-coast',
        points: '0,556 92,540 186,552 268,522 352,536 448,500 540,516 628,486 728,502 820,470 906,486 1000,458'
    });
    root.appendChild(coast);
    const shore = node('g', { class: 'art-shore' });
    for (let x = 8; x < 1000; x += 22) {
        const y = 556 - (x / 1000) * 98;
        shore.appendChild(node('line', { x1: x, y1: y + 6, x2: x - 7, y2: y + 20 }));
    }
    root.appendChild(shore);

    // Soundings: the small numbers that make a chart feel surveyed.
    const random = rand(5);
    const soundings = node('g', { class: 'art-sounding' });
    for (let i = 0; i < 26; i++) {
        const x = 30 + random() * 940;
        const y = 566 + random() * 44;
        const t = node('text', { x, y, 'text-anchor': 'middle' });
        t.textContent = (2 + Math.floor(random() * 40)).toString();
        soundings.appendChild(t);
    }
    root.appendChild(soundings);

    PLACES.forEach(([name, x, y]) => {
        const g = node('g', { class: 'art-place' });
        g.appendChild(node('circle', { cx: x, cy: y, r: 2.4 }));
        const t = node('text', { x: x + 8, y: y + 3.5 });
        t.textContent = name;
        g.appendChild(t);
        root.appendChild(g);
    });

    return root;
}

/* ---- 02 · botanical plate ------------------------------------------------ */

/** A fern frond: a rachis with paired pinnae, each pinna finely toothed. */
export function fernPlate() {
    const root = node('g', { class: 'art-fern' });

    root.appendChild(node('path', {
        class: 'rachis',
        d: 'M0,150 C 10,80 22,10 26,-120 C 27,-150 25,-170 22,-186'
    }));

    for (let i = 0; i < 17; i++) {
        const t = i / 16;
        const y = 130 - t * 300;
        const x = 4 + t * 20;
        const span = 96 * Math.sin(Math.PI * (0.14 + t * 0.8)) * (1 - t * 0.25);

        [-1, 1].forEach((side) => {
            const tip = x + side * span;
            const droop = 16 + t * 10;
            root.appendChild(node('path', {
                class: 'pinna',
                d: `M${x},${y} Q ${x + side * span * 0.55},${y - droop * 0.7} ${tip},${y - droop * 0.2}`
            }));
            // Teeth along each pinna give it something to resolve into when you zoom.
            for (let k = 1; k <= 6; k++) {
                const f = k / 7;
                const px = x + side * span * f;
                const py = y - droop * (0.62 * f + 0.1 * f * f);
                root.appendChild(node('line', {
                    class: 'tooth',
                    x1: px, y1: py, x2: px + side * 6, y2: py - 7
                }));
            }
        });
    }

    // A magnification callout, as an engraved plate would carry.
    root.appendChild(node('circle', { class: 'callout', cx: 62, cy: -78, r: 34 }));
    const label = node('text', { class: 'art-fig', x: 62, y: -120, 'text-anchor': 'middle' });
    label.textContent = 'FIG. 2 — PINNA ×8';
    root.appendChild(label);

    const fig = node('text', { class: 'art-fig', x: 0, y: 196, 'text-anchor': 'middle' });
    fig.textContent = 'FIG. 1 — FROND, ENTIRE';
    root.appendChild(fig);

    return root;
}

/* ---- 03 · watch movement ------------------------------------------------- */

/** A gear with real teeth, so meshing reads correctly under magnification. */
export function gear(cx, cy, radius, teeth, klass) {
    const g = node('g', { class: `art-gear ${klass || ''}` });
    const inner = radius * 0.82;
    const points = [];

    for (let i = 0; i < teeth; i++) {
        const a0 = (i / teeth) * Math.PI * 2;
        const step = (Math.PI * 2) / teeth / 4;
        [[inner, a0], [radius, a0 + step], [radius, a0 + step * 2], [inner, a0 + step * 3]]
            .forEach(([r, a]) => {
                points.push(`${(cx + Math.cos(a) * r).toFixed(2)},${(cy + Math.sin(a) * r).toFixed(2)}`);
            });
    }

    g.appendChild(node('polygon', { points: points.join(' ') }));
    g.appendChild(node('circle', { cx, cy, r: radius * 0.2, class: 'hub' }));
    g.appendChild(node('circle', { cx, cy, r: 2.2, class: 'jewel' }));
    // Spokes: three, as a bridge wheel would have.
    for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2;
        g.appendChild(node('line', {
            class: 'spoke',
            x1: cx + Math.cos(a) * radius * 0.2, y1: cy + Math.sin(a) * radius * 0.2,
            x2: cx + Math.cos(a) * inner * 0.92, y2: cy + Math.sin(a) * inner * 0.92
        }));
    }
    return g;
}

/** The mainspring barrel: a spiral, because that is the one part everyone recognises. */
export function mainspring(cx, cy, radius) {
    const g = node('g', { class: 'art-barrel' });
    const points = [];
    for (let i = 0; i <= 320; i++) {
        const t = i / 320;
        const a = t * Math.PI * 9;
        const r = radius * 0.24 + t * radius * 0.66;
        points.push(`${(cx + Math.cos(a) * r).toFixed(2)},${(cy + Math.sin(a) * r).toFixed(2)}`);
    }
    g.appendChild(node('polyline', { class: 'spring', points: points.join(' ') }));
    g.appendChild(node('circle', { cx, cy, r: radius, class: 'barrel-wall' }));
    return g;
}

/* ---- 04 · specimens ------------------------------------------------------ */

/** A moth, drawn symmetrically with venation. */
export function moth() {
    const g = node('g', { class: 'art-spec' });
    [-1, 1].forEach((side) => {
        g.appendChild(node('path', {
            d: `M0,-2 C ${side * 14},-26 ${side * 40},-24 ${side * 44},-6 C ${side * 46},8 ${side * 26},14 0,6 Z`
        }));
        g.appendChild(node('path', {
            d: `M0,5 C ${side * 16},10 ${side * 30},18 ${side * 26},30 C ${side * 22},38 ${side * 8},30 0,14 Z`
        }));
        for (let i = 1; i <= 3; i++) {
            g.appendChild(node('line', {
                class: 'vein', x1: 0, y1: 0, x2: side * (12 + i * 10), y2: -18 + i * 7
            }));
        }
        g.appendChild(node('path', { class: 'vein', d: `M0,-6 Q ${side * 8},-22 ${side * 15},-28` }));
    });
    g.appendChild(node('ellipse', { class: 'body', cx: 0, cy: 4, rx: 3.2, ry: 15 }));
    return g;
}

/** An ammonite: a logarithmic spiral with septa. */
export function ammonite() {
    const g = node('g', { class: 'art-spec' });
    const points = [];
    for (let i = 0; i <= 260; i++) {
        const a = (i / 260) * Math.PI * 6;
        const r = 2.2 * Math.exp(0.176 * a);
        points.push(`${(Math.cos(a) * r).toFixed(2)},${(Math.sin(a) * r).toFixed(2)}`);
    }
    g.appendChild(node('polyline', { class: 'shell', points: points.join(' ') }));
    for (let i = 6; i <= 26; i++) {
        const a = (i / 26) * Math.PI * 6;
        const r = 2.2 * Math.exp(0.176 * a);
        g.appendChild(node('line', {
            class: 'vein',
            x1: Math.cos(a) * r * 0.72, y1: Math.sin(a) * r * 0.72,
            x2: Math.cos(a) * r, y2: Math.sin(a) * r
        }));
    }
    return g;
}

/** A quartz habit: hexagonal prism with a terminated point. */
export function quartz() {
    const g = node('g', { class: 'art-spec' });
    g.appendChild(node('polygon', { d: '', points: '-18,-6 0,-16 18,-6 18,26 0,36 -18,26' }));
    g.appendChild(node('polyline', { class: 'vein', points: '-18,-6 0,4 18,-6' }));
    g.appendChild(node('line', { class: 'vein', x1: 0, y1: 4, x2: 0, y2: 36 }));
    g.appendChild(node('polygon', { class: 'term', points: '-18,-6 0,-16 18,-6 0,-40' }));
    return g;
}
