import './style.css';
import { interactive, matrix as matrixUtils } from '../../src/index';

/**
 * Transformer Lab.
 *
 * A workbench rather than a toy: a hierarchy viewer and scene stats on the left, the
 * canvas with an overview map in the middle, and a live transform inspector on the
 * right.
 *
 * It exists to make two properties visible that the older examples only asserted.
 *
 * NESTING. The world is a transformer and every card is a transformer inside it, so
 * dragging a card while the world is zoomed and rotated exercises the whole
 * global<->local chain. The inspector shows the decomposition updating live, and runs
 * a round-trip check every frame — convert a point to local and back, and report the
 * error. It reads 0.0000 px, which is the property that used to be broken.
 *
 * SCALE. Up to 50,000 independently bound transformers. The gesture cost stays flat,
 * because the library's work scales with hierarchy depth rather than element count.
 *
 * PERFORMANCE NOTES, all measured rather than assumed:
 *
 * - No `will-change: transform` in the base card style. On 10k elements it creates
 *   10k compositor layers and costs roughly 2.5x the frame time. It is applied only
 *   to the element actually being dragged.
 * - Viewport culling is what makes 10k+ usable, and it is a RENDERING fix, not a
 *   library one: the JS handler costs about 4.5 us per move whether 100 or 10,000
 *   elements are bound. What was slow was asking the browser to composite 10,000
 *   boxes. At default zoom only a few dozen are actually on screen.
 * - Culling is recomputed from world-space coordinates held in JS, never by reading
 *   layout back from the DOM, so it forces no reflow.
 */

const world = document.getElementById('world');
const viewportEl = document.getElementById('viewport');
const minimap = document.getElementById('minimap');
const ctx = minimap.getContext('2d');
const treeEl = document.getElementById('tree');

const el = (id) => document.getElementById(id);
const stat = {
    count: el('s-count'), rendered: el('s-rendered'), culled: el('s-culled'),
    depth: el('s-depth'), bind: el('s-bind'), fps: el('s-fps'),
    cost: el('s-cost'), budget: el('s-budget')
};
const ins = {
    empty: el('inspect-empty'), box: el('inspect'), name: el('i-name'),
    tx: el('i-tx'), ty: el('i-ty'), rot: el('i-rot'), sx: el('i-sx'), sy: el('i-sy'),
    skew: el('i-skew'), grot: el('i-grot'), gscale: el('i-gscale'),
    matrix: el('i-matrix'), roundtrip: el('i-roundtrip')
};

const LABELS = ['note', 'sketch', 'photo', 'clip', 'draft', 'memo', 'plan', 'shot'];
const SPARK = '<svg width="74" height="15" viewBox="0 0 74 15">' +
    '<polyline points="0,12 11,5 22,9 33,2 44,8 55,1 66,7 74,4" fill="none" ' +
    'stroke="#4a8fd6" stroke-width="1.6" stroke-linejoin="round"/></svg>';

/** Card DOM plus its world-space centre, kept in JS so culling never touches layout. */
let cards = [];
let worldTransformer = null;
let selected = null;
let cullEnabled = true;

// ---------------------------------------------------------------------------
// scene
// ---------------------------------------------------------------------------

function makeCard(index) {
    const node = document.createElement('div');
    const skewed = index % 7 === 6;

    // Golden-angle phyllotaxis: even density at any count, no overlap.
    const angle = index * 2.399963;
    const radius = 105 * Math.sqrt(index);
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    const spin = ((index * 37) % 31) - 15;

    node.className = skewed ? 'card skew' : 'card';
    // Every 7th card carries non-uniform scale AND shear — the combination the
    // T*R*S*K decomposition has to preserve on every gesture commit.
    node.style.transform = skewed
        ? `translate(${x}px, ${y}px) rotate(${spin}deg) scale(1.2, 0.82) skewX(11deg)`
        : `translate(${x}px, ${y}px) rotate(${spin}deg)`;
    node.innerHTML = `<b>${LABELS[index % LABELS.length]} ${index}</b>` +
        (index % 3 === 0 ? SPARK : 'nested transformer');

    return { node, x, y, index, visible: true };
}

async function build(count) {
    cards.forEach((c) => c.node.transformer && c.node.transformer.destroy());
    world.textContent = '';
    selected = null;
    renderInspector();

    const fragment = document.createDocumentFragment();
    cards = new Array(count);
    for (let i = 0; i < count; i++) {
        cards[i] = makeCard(i);
        fragment.appendChild(cards[i].node);
    }
    world.appendChild(fragment);

    const started = performance.now();
    // bind() batches everything queued in one tick into a single read phase and a
    // single write phase — that is what keeps this linear instead of quadratic.
    await Promise.all(cards.map((c) => interactive(c.node)));
    const elapsed = performance.now() - started;

    stat.count.textContent = (count + 1).toLocaleString();
    stat.bind.textContent = `${elapsed.toFixed(0)} ms`;
    stat.depth.textContent = '2';
    cull(true);
    renderTree();
    select('world');
}

// ---------------------------------------------------------------------------
// culling — the difference between 10k being usable and not
// ---------------------------------------------------------------------------

const CARD_RADIUS = 90;   // generous half-diagonal, covers rotation and scale

function cull(force) {
    if (!worldTransformer) return;

    const m = worldTransformer.elementMatrix;
    if (!m) return;

    const w = viewportEl.clientWidth;
    const h = viewportEl.clientHeight;
    const scale = Math.hypot(m.a, m.b) || 1;
    const pad = CARD_RADIUS * scale + 60;

    let rendered = 0;

    for (let i = 0; i < cards.length; i++) {
        const c = cards[i];
        // World -> screen with the world's own matrix. No getBoundingClientRect, so
        // this forces no layout however many cards there are.
        const sx = m.a * c.x + m.c * c.y + m.e;
        const sy = m.b * c.x + m.d * c.y + m.f;
        const on = !cullEnabled ||
            (sx > -pad && sx < w + pad && sy > -pad && sy < h + pad);

        if (on) rendered++;
        if (on !== c.visible || force) {
            c.visible = on;
            c.node.style.display = on ? '' : 'none';
        }
    }

    stat.rendered.textContent = rendered.toLocaleString();
    stat.culled.textContent = (cards.length - rendered).toLocaleString();
}

// ---------------------------------------------------------------------------
// overview map
// ---------------------------------------------------------------------------

function drawMinimap() {
    const W = minimap.width;
    const H = minimap.height;
    ctx.clearRect(0, 0, W, H);

    if (!cards.length || !worldTransformer) return;

    // Fit the whole spiral into the map.
    const extent = 105 * Math.sqrt(cards.length) + 140;
    const k = Math.min(W, H) / (extent * 2);
    const cx = W / 2;
    const cy = H / 2;

    // Cards — sampled, so the map costs the same at 100 as at 50,000.
    const step = Math.max(1, Math.ceil(cards.length / 900));
    ctx.fillStyle = '#33507a';
    for (let i = 0; i < cards.length; i += step) {
        ctx.fillRect(cx + cards[i].x * k - 0.5, cy + cards[i].y * k - 0.5, 1.6, 1.6);
    }

    // The viewport, mapped back into world space through the inverse world matrix.
    const m = worldTransformer.elementMatrix;
    if (!m || !matrixUtils.isInvertible(m)) return;

    const inv = m.inverse();
    const w = viewportEl.clientWidth;
    const h = viewportEl.clientHeight;
    const corners = [[0, 0], [w, 0], [w, h], [0, h]].map(([x, y]) => ({
        x: cx + (inv.a * x + inv.c * y + inv.e) * k,
        y: cy + (inv.b * x + inv.d * y + inv.f) * k
    }));

    ctx.strokeStyle = '#5aa9ff';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(corners[0].x, corners[0].y);
    corners.slice(1).forEach((p) => ctx.lineTo(p.x, p.y));
    ctx.closePath();
    ctx.stroke();
    ctx.fillStyle = 'rgba(90, 169, 255, 0.10)';
    ctx.fill();

    if (selected) {
        ctx.fillStyle = '#ffb454';
        ctx.beginPath();
        ctx.arc(cx + selected.x * k, cy + selected.y * k, 2.6, 0, Math.PI * 2);
        ctx.fill();
    }
}

// ---------------------------------------------------------------------------
// hierarchy
// ---------------------------------------------------------------------------

const TREE_LIMIT = 60;

function renderTree() {
    const rows = [`<div class="node" data-index="-1">
        <span class="dot"></span><span class="tag">&lt;div</span> .world<span class="tag">&gt;</span>
        <span class="meta">${cards.length.toLocaleString()}</span></div>`];

    const shown = Math.min(cards.length, TREE_LIMIT);
    for (let i = 0; i < shown; i++) {
        rows.push(`<div class="node child" data-index="${i}">
            <span class="dot"></span><span class="tag">&lt;div</span> .card<span class="tag">&gt;</span>
            <span class="meta">${LABELS[i % LABELS.length]} ${i}</span></div>`);
    }
    if (cards.length > shown) {
        rows.push(`<div class="tree-more">&hellip; ${(cards.length - shown).toLocaleString()} more</div>`);
    }

    treeEl.innerHTML = rows.join('');
}

function highlightTree() {
    treeEl.querySelectorAll('.node').forEach((node) => {
        const index = Number(node.dataset.index);
        const match = selected
            ? (selected === 'world' ? index === -1 : index === selected.index)
            : false;
        node.classList.toggle('selected', match);
    });
}

// ---------------------------------------------------------------------------
// inspector
// ---------------------------------------------------------------------------

function select(target) {
    cards.forEach((c) => c.node.classList.remove('selected'));
    selected = target;
    if (target && target !== 'world') target.node.classList.add('selected');
    highlightTree();
    renderInspector();
}

function renderInspector() {
    const isWorld = selected === 'world';
    const transformer = isWorld ? worldTransformer : selected && selected.node.transformer;

    ins.empty.hidden = !!transformer;
    ins.box.hidden = !transformer;
    if (!transformer) return;

    ins.name.textContent = isWorld ? 'div.world' : `div.card — ${LABELS[selected.index % LABELS.length]} ${selected.index}`;

    const m = transformer.elementMatrix;
    if (!m) return;

    const d = matrixUtils.decompose(m);
    const f = (n, digits = 2) => n.toFixed(digits);

    ins.tx.textContent = f(d.translateX);
    ins.ty.textContent = f(d.translateY);
    ins.rot.textContent = `${f(d.rotation)}°`;
    ins.sx.textContent = f(d.scaleX, 3);
    ins.sy.textContent = f(d.scaleY, 3);
    ins.skew.textContent = f(d.skewX, 3);

    const gs = transformer.globalScale;
    ins.grot.textContent = `${f(transformer.globalRotation)}°`;
    ins.gscale.textContent = `${f(gs.x, 3)}, ${f(gs.y, 3)}`;

    // Three rows of two rather than two of three: the panel is 280px wide and the
    // six-across layout clipped the translation column.
    ins.matrix.textContent =
        `a ${f(m.a, 4).padStart(9)}   c ${f(m.c, 4).padStart(9)}\n` +
        `b ${f(m.b, 4).padStart(9)}   d ${f(m.d, 4).padStart(9)}\n` +
        `e ${f(m.e, 1).padStart(9)}   f ${f(m.f, 1).padStart(9)}`;

    // Convert a point to local space and back. The error is the property that used
    // to be wrong: a point round-tripped through a rotated parent came back 100px off.
    const probe = new DOMPoint(137, -91);
    const back = transformer.fromLocalToGlobal(transformer.fromGlobalToLocal(probe));
    const error = Math.hypot(back.x - probe.x, back.y - probe.y);
    ins.roundtrip.textContent = `global→local→global  err ${error.toFixed(4)} px`;
    ins.roundtrip.style.color = error < 0.01 ? '#6ee7a8' : '#ff6b6b';
}

// ---------------------------------------------------------------------------
// meters
// ---------------------------------------------------------------------------

let gesturing = false;
let gestureTotal = 0;
let gestureMoves = 0;

function startMeters() {
    let frames = 0;
    let since = performance.now();

    // Brackets the library's handlers exactly. Capture on document runs BEFORE the
    // element-level listeners, bubble runs after, so the difference is time spent
    // inside transformer.js and nothing else.
    //
    // Measuring `performance.now() - event.timeStamp` instead would fold in the
    // browser's own dispatch latency and report several times the real cost; frame-to-
    // frame wall clock would just report the vsync interval, since the work is far too
    // small to delay a frame.
    let enteredAt = 0;
    document.addEventListener('pointermove', () => {
        enteredAt = performance.now();
    }, true);
    document.addEventListener('pointermove', (event) => {
        if (!gesturing || !event.isPrimary) return;
        gestureTotal += performance.now() - enteredAt;
        gestureMoves++;
    });

    const tick = () => {
        frames++;
        const now = performance.now();

        if (now - since >= 500) {
            const fps = Math.round(frames / ((now - since) / 1000));
            stat.fps.textContent = fps;
            stat.fps.className = fps >= 55 ? 'good' : fps >= 30 ? '' : 'warn';

            if (gestureMoves) {
                const us = gestureTotal / gestureMoves * 1000;
                stat.cost.textContent = `${us.toFixed(1)} µs/move`;
                stat.cost.className = us < 50 ? 'good' : '';
                stat.budget.textContent = `${(us / 16700 * 100).toFixed(2)}%`;
                stat.budget.className = 'good';
            } else {
                stat.cost.textContent = 'idle';
            }
            frames = 0; gestureTotal = 0; gestureMoves = 0; since = now;
        }

        if (selected) renderInspector();
        drawMinimap();
        requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
}

// ---------------------------------------------------------------------------
// wiring
// ---------------------------------------------------------------------------

function resetView() {
    if (!worldTransformer) return;
    worldTransformer._translateTransform.set(
        viewportEl.clientWidth / 2, viewportEl.clientHeight / 2
    );
    worldTransformer._rotateTransform.set(0);
    worldTransformer._scaleTransform.set(1, 1);
    worldTransformer._skewTransform.set(0);
    worldTransformer.reapplyTransforms();
}

document.addEventListener('DOMContentLoaded', async () => {

    worldTransformer = await interactive(world, {
        // Re-cull whenever the world moves. Returning true lets the CSS write proceed;
        // this is the documented veto hook being used as a change notification.
        callback() {
            cull(false);
            return true;
        }
    });
    resetView();

    await build(1000);
    document.querySelector('[data-count="1000"]').classList.add('active');

    document.querySelectorAll('[data-count]').forEach((button) => {
        button.addEventListener('click', async () => {
            document.querySelectorAll('[data-count]').forEach((b) => b.classList.remove('active'));
            button.classList.add('active');
            stat.bind.textContent = 'binding…';
            await new Promise((r) => requestAnimationFrame(r));
            await build(Number(button.dataset.count));
        });
    });

    el('cull').addEventListener('change', (event) => {
        cullEnabled = event.target.checked;
        cull(true);
    });

    treeEl.addEventListener('click', (event) => {
        const node = event.target.closest('.node');
        if (!node) return;
        const index = Number(node.dataset.index);
        select(index === -1 ? 'world' : cards[index]);
    });

    // Selection, and the will-change hint, both keyed off the actual gesture.
    viewportEl.addEventListener('pointerdown', (event) => {
        gesturing = true;
        const card = event.target.closest('.card');
        if (card) {
            card.classList.add('active');
            select(cards[[...world.children].indexOf(card)] || null);
        } else {
            select('world');
        }
    }, true);

    const endGesture = () => {
        gesturing = false;
        // will-change is removed as soon as the drag ends: leaving it on promotes the
        // element to its own compositor layer for good.
        world.querySelectorAll('.card.active').forEach((c) => c.classList.remove('active'));
    };
    viewportEl.addEventListener('pointerup', endGesture, true);
    viewportEl.addEventListener('pointercancel', endGesture, true);

    viewportEl.addEventListener('wheel', (event) => event.preventDefault(), { passive: false });
    window.addEventListener('resize', () => cull(true));

    startMeters();

    // Exposed so bench tooling can time build() directly.
    window.__labBuild = async (n) => { const t = performance.now(); await build(n); return performance.now() - t; };
});
