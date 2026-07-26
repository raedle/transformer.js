/**
 * The page registry — one source of truth for navigation, the overview directory,
 * and the router. Three families, colour-coded: EXAMPLES in coral, REACT in cyan,
 * SEMANTIC ZOOM in violet. Each page keeps its own accent inside its stage.
 */

export const GROUPS = [
    { id: 'examples', label: 'Examples', accent: 'var(--cm-coral)' },
    { id: 'react', label: 'React', accent: 'var(--cm-cyan)' },
    { id: 'semantic', label: 'Semantic zoom', accent: 'var(--cm-violet)' }
];

export const PAGES = [
    {
        route: 'examples/lab', file: 'Lab', group: 'examples', index: '01',
        title: 'Transform Lab', accent: 'var(--cm-coral)',
        blurb: 'Inspect nested HTML and SVG hierarchies, coordinate spaces, pivots, matrices and drift — and benchmark observed against managed scenes.'
    },
    {
        route: 'examples/gestures', file: 'Gestures', group: 'examples', index: '02',
        title: 'Native Gestures', accent: 'var(--cm-coral)',
        blurb: 'Mouse, touch and pen. Pan, wheel zoom, alt-wheel rotation, two-contact midpoint gestures, and draggable synthetic contacts with a configurable pivot.'
    },
    {
        route: 'examples/controls', file: 'Controls', group: 'examples', index: '03',
        title: 'Transform Controls', accent: 'var(--cm-coral)',
        blurb: 'Programmatic translation, rotation and scale through transform primitives and groups, with matrix telemetry and managed transitions.'
    },
    {
        route: 'examples/custom-renderer', file: 'CustomRenderer', group: 'examples', index: '04',
        title: 'Custom Renderer', accent: 'var(--cm-coral)',
        blurb: 'Transformer matrices sent to Canvas instead of CSS: callback rendering, write suppression, visibility culling, packed matrix buffers.'
    },
    {
        route: 'examples/nested-constellation', file: 'Constellation', group: 'examples', index: '05',
        title: 'Nested Constellation', accent: 'var(--cm-coral)',
        blurb: 'One Transformer camera over 50,000 Canvas particles in typed arrays — hierarchy maths, render-level scaling, frame timing, culling.'
    },
    {
        route: 'examples/sticker-workshop', file: 'StickerWorkshop', group: 'examples', index: '06',
        title: 'Sticker Workshop', accent: 'var(--cm-coral)',
        blurb: 'Direct manipulation with resize and rotate handles. Resize deltas convert into local coordinates, so rotated objects resize correctly.'
    },
    {
        route: 'examples/dom-focus-atlas', file: 'DomFocusAtlas', group: 'examples', index: '07',
        title: 'DOM Focus Atlas', accent: 'var(--cm-coral)',
        blurb: 'Transform nested DOM objects, then double-click one: a rotation-aware camera animates to frame its transformed bounds.'
    },
    {
        route: 'examples/canvas-focus-atlas', file: 'CanvasFocusAtlas', group: 'examples', index: '08',
        title: 'Canvas Focus Atlas', accent: 'var(--cm-coral)',
        blurb: 'The Canvas twin of the DOM atlas: nested affine geometry for rendering, hit testing, object transforms and double-click framing.'
    },
    {
        route: 'react', file: 'ReactComponents', group: 'react', index: '09',
        title: 'React Components', accent: 'var(--cm-cyan)',
        blurb: 'Declarative Transformable components — keyed updates, refs, callbacks, and StrictMode lifecycle handled for you.'
    },
    {
        route: 'react/hooks', file: 'ReactHooks', group: 'react', index: '10',
        title: 'React Hooks', accent: 'var(--cm-cyan)',
        blurb: 'Custom markup over useInteract(): live transformer state, telemetry, enablement, and cleanup.'
    },
    {
        route: 'react/scene', file: 'ReactScene', group: 'react', index: '11',
        title: 'React Scene', accent: 'var(--cm-cyan)',
        blurb: 'Dynamic nested React children joining one shared managed TransformScene through context.'
    },
    {
        route: 'react/focus-atlas', file: 'ReactFocusAtlas', group: 'react', index: '12',
        title: 'React Focus Atlas', accent: 'var(--cm-cyan)',
        blurb: 'Rotation-aware focus navigation in React, with nested objects and simulated two-contact gestures.'
    },
    {
        route: 'examples/semantic-media-focus', file: 'SemanticMediaFocus', group: 'semantic', index: '13',
        title: 'Semantic Media Focus', accent: 'var(--cm-violet)',
        blurb: 'Media containers zoom normally while inner content counter-scales and reflows at stable screen-pixel sizing.'
    },
    {
        route: 'examples/semantic-signal-garden', file: 'SemanticSignalGarden', group: 'semantic', index: '14',
        title: 'Semantic Signal Garden', accent: 'var(--cm-violet)',
        blurb: 'Objects switch between marker, summary and full instrument according to their rendered screen-space footprint.'
    }
];

export const byRoute = (route) => PAGES.find((p) => p.route === route) || null;
export const byGroup = (group) => PAGES.filter((p) => p.group === group);

export function neighbours(page) {
    const i = PAGES.indexOf(page);
    return {
        prev: i > 0 ? PAGES[i - 1] : null,
        next: i >= 0 && i < PAGES.length - 1 ? PAGES[i + 1] : null
    };
}
