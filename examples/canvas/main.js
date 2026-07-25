import '../assets/style.css';
import './style.css';
import { interactive } from '../../src/index';

/**
 * Infinite canvas.
 *
 * The demo the README's motivation actually describes — "a zoomable drawing canvas
 * for mobile and desktop" — and the one that exercises what this library is for.
 *
 * Two things the other examples cannot show:
 *
 * 1. NESTING. The world is a transformer, and every card is a transformer inside it.
 *    Zoom the world to 8x, rotate it 40 degrees, then drag a card: it stays under the
 *    pointer. That requires the global<->local conversion to compose the whole
 *    ancestor chain correctly, which is exactly what used to be wrong (a point
 *    round-tripped through a rotated parent came back 100px off).
 *
 * 2. SCALE. Ten thousand independently transformable cards. A single gesture costs
 *    the same with 10,000 on the page as with 100, because the work is proportional
 *    to hierarchy depth, not element count.
 *
 * Pointer arbitration is free: `isValidTarget` walks up to the nearest transformer, so
 * grabbing a card moves the card and grabbing the background moves the world. No
 * hit-testing code here.
 */

const world = document.querySelector('.world');
const viewport = document.querySelector('.viewport');

const stat = {
    cards: document.getElementById('stat-cards'),
    depth: document.getElementById('stat-depth'),
    bind: document.getElementById('stat-bind'),
    fps: document.getElementById('stat-fps'),
    cost: document.getElementById('stat-cost'),
    zoom: document.getElementById('stat-zoom')
};

const LABELS = ['note', 'sketch', 'photo', 'clip', 'draft', 'memo', 'plan'];

/** A small inline SVG on some cards, since the library handles SVGElement too. */
const SPARK = '<svg width="80" height="18" viewBox="0 0 80 18">' +
    '<polyline points="0,14 12,6 24,11 36,3 48,9 60,2 72,8 80,5" ' +
    'fill="none" stroke="#7fd1ff" stroke-width="2" stroke-linejoin="round"/></svg>';

let cards = [];
let worldTransformer = null;
let gestureActive = false;

function makeCard(index) {
    const card = document.createElement('div');
    const skewed = index % 7 === 6;

    card.className = skewed ? 'card skewed' : 'card';

    // Spread over a spiral so density stays even as the count grows. sqrt(index)
    // keeps the area per card constant; the coefficient is sized so cards do not
    // overlap and there is always visible background to grab and pan the world by.
    const angle = index * 2.399963;
    const radius = 105 * Math.sqrt(index);
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    const spin = ((index * 37) % 31) - 15;

    // Every 7th card gets non-uniform scale AND shear — the combination the
    // decomposition has to round-trip on every gesture commit.
    card.style.transform = skewed
        ? `translate(${x}px, ${y}px) rotate(${spin}deg) scale(1.25, 0.8) skewX(12deg)`
        : `translate(${x}px, ${y}px) rotate(${spin}deg)`;

    card.innerHTML = `<b>${LABELS[index % LABELS.length]} ${index}</b>` +
        (index % 3 === 0 ? SPARK : 'nested transformer');

    return card;
}

async function build(count) {
    cards.forEach((card) => card.transformer && card.transformer.destroy());
    world.innerHTML = '';
    cards = [];

    const fragment = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
        const card = makeCard(i);
        fragment.appendChild(card);
        cards.push(card);
    }
    world.appendChild(fragment);

    const started = performance.now();
    // bind() batches every element queued in the same tick into one read phase and
    // one write phase, which is what keeps this linear rather than quadratic.
    await Promise.all(cards.map((card) => interactive(card)));
    const elapsed = performance.now() - started;

    stat.cards.textContent = count.toLocaleString();
    stat.bind.textContent = `${elapsed.toFixed(0)} ms`;
    stat.depth.textContent = '2 (world → card)';
}

function resetView() {
    if (!worldTransformer) return;

    // The world origin sits at the centre of the viewport.
    worldTransformer._translateTransform.set(
        window.innerWidth / 2,
        window.innerHeight / 2
    );
    worldTransformer._rotateTransform.set(0);
    worldTransformer._scaleTransform.set(1, 1);
    worldTransformer._skewTransform.set(0);
    worldTransformer.reapplyTransforms();
}

/**
 * FPS, and the JavaScript cost of a gesture.
 *
 * The gesture figure times the handler itself — measuring frame-to-frame wall clock
 * would just report the vsync interval, since the work is far too small to delay a
 * frame. That is rather the point.
 */
function startMeters() {
    let frames = 0;
    let since = performance.now();
    let gestureTotal = 0;
    let gestureCount = 0;

    document.addEventListener('pointermove', (event) => {
        if (!event.isPrimary || !gestureActive) return;
        // The library's own handlers have already run by the time this fires, so the
        // delta since the event timestamp brackets them.
        gestureTotal += performance.now() - event.timeStamp;
        gestureCount++;
    }, true);

    const tick = () => {
        const now = performance.now();
        frames++;

        if (now - since >= 500) {
            stat.fps.textContent = Math.round(frames / ((now - since) / 1000));
            stat.cost.textContent = gestureCount
                ? `${(gestureTotal / gestureCount * 1000).toFixed(0)} \u00b5s/move`
                : 'idle';
            frames = 0;
            gestureTotal = 0;
            gestureCount = 0;
            since = now;
        }

        if (worldTransformer) {
            const scale = worldTransformer.localScale;
            stat.zoom.textContent = `${scale.x.toFixed(2)}x`;
        }

        requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
}

document.addEventListener('DOMContentLoaded', async () => {

    // The world pans and zooms; rotation via alt+wheel or two fingers.
    worldTransformer = await interactive(world);
    resetView();

    await build(100);
    document.querySelector('[data-count="100"]').classList.add('active');

    document.querySelectorAll('[data-count]').forEach((button) => {
        button.addEventListener('click', async () => {
            document.querySelectorAll('[data-count]').forEach((b) => b.classList.remove('active'));
            button.classList.add('active');
            stat.bind.textContent = 'binding…';
            // Yield so the label paints before the main thread is occupied.
            await new Promise((resolve) => requestAnimationFrame(resolve));
            await build(Number(button.dataset.count));
        });
    });

    document.getElementById('reset').addEventListener('click', resetView);

    document.addEventListener('pointerdown', () => { gestureActive = true; }, true);
    document.addEventListener('pointerup', () => { gestureActive = false; }, true);
    document.addEventListener('pointercancel', () => { gestureActive = false; }, true);

    // Stop the page itself from scroll-zooming underneath the canvas.
    viewport.addEventListener('wheel', (event) => event.preventDefault(), { passive: false });

    startMeters();
});
