import { defineTheme } from '@astryxdesign/core/theme';

/**
 * Calibration Manual — Swiss technical publishing meets a precision instrument panel.
 *
 * The rules this theme encodes:
 *
 *   - Cool paper-gray page, white panels, ink-black structure. Nothing warm, nothing
 *     tinted. Neutrals are cool so the coral reads as the only real colour.
 *   - Coral #ed493b is the single signal colour. It marks state, selection and the
 *     current reading — never decoration. Demo accents (yellow, cyan, green, violet)
 *     live INSIDE a stage and never touch the chrome.
 *   - Square geometry. Radii top out at 6px so panels read as plates, not cards.
 *   - Borders do the work that shadows would. One hairline, one ink.
 *   - Prose is Avenir Next. Anything a machine produced — coordinates, matrices,
 *     telemetry, code, labels — is monospace, because that is the instrument voice.
 *
 * Every token below is a [light, dark] pair, so the two modes stay in lockstep.
 */

const INK = '#14161a';
const CHARCOAL = '#1c1f24';
const PAPER = '#eceded';
const PAPER_DEEP = '#e3e5e6';
const PANEL = '#ffffff';
const HAIRLINE = '#d3d6d8';

const INK_DARK = '#0e1013';
const CHARCOAL_DARK = '#15181c';
const PANEL_DARK = '#1a1e23';
const PANEL_DARK_2 = '#20252b';
const HAIRLINE_DARK = '#2c3238';

const CORAL = '#ed493b';
const CORAL_DARK = '#ff6a5c';

export const SANS =
    '"Avenir Next", "Avenir", -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif';
export const MONO =
    '"SFMono-Regular", "SF Mono", ui-monospace, Menlo, Consolas, "Liberation Mono", monospace';

export const calibrationTheme = defineTheme({
    name: 'calibration-manual',

    // The accent seeds the generated palette; cool neutrals keep the paper grey rather
    // than beige, which is what separates a manual from a brochure.
    color: {
        accent: CORAL,
        neutralStyle: 'cool',
        contrast: 'standard'
    },

    // 14px base with a tight ratio: dense editorial pages need small, even steps, not
    // a display scale.
    typography: {
        scale: { base: 14, ratio: 1.18 },
        body: { family: 'Avenir Next', fallbacks: SANS }
    },

    // 4px base keeps everything in the 3–6px band the brief calls for.
    radius: { base: 4, multiplier: 1 },

    // Fast and restrained: the interesting motion is the library's, not the site's.
    motion: { fast: 110, medium: 200, ratio: 0.8 },

    tokens: {
        '--color-background': [PAPER, INK_DARK],
        '--color-background-secondary': [PAPER_DEEP, CHARCOAL_DARK],
        '--color-background-elevated': [PANEL, PANEL_DARK],
        '--color-background-raised': [PANEL, PANEL_DARK_2],

        '--color-text': [INK, '#e8eaec'],
        '--color-text-secondary': ['#4d545c', '#a3abb4'],
        '--color-text-tertiary': ['#767d85', '#767f89'],

        '--color-border': [HAIRLINE, HAIRLINE_DARK],
        '--color-border-strong': ['#b4b9bd', '#3a424a'],

        '--color-accent': [CORAL, CORAL_DARK],

        // Site-level primitives the chrome reads directly. Astryx does not need these,
        // but keeping them in the theme means light and dark can never drift apart.
        '--cm-header': [CHARCOAL, CHARCOAL_DARK],
        '--cm-header-text': ['#f2f3f4', '#e8eaec'],
        '--cm-header-dim': ['#9198a0', '#828a93'],
        '--cm-rule': [HAIRLINE, HAIRLINE_DARK],
        '--cm-rule-strong': ['#b4b9bd', '#3a424a'],
        '--cm-panel': [PANEL, PANEL_DARK],
        '--cm-panel-sunken': ['#f6f7f7', '#141519'],
        '--cm-grid': ['rgba(20, 22, 26, 0.055)', 'rgba(190, 205, 220, 0.05)'],
        '--cm-coral': [CORAL, CORAL_DARK],

        // Demo accents. Restrained, and only ever used inside a stage.
        '--cm-yellow': ['#c98a06', '#f0b429'],
        '--cm-cyan': ['#0a7ea4', '#3ec9ee'],
        '--cm-green': ['#2b7a4b', '#4fc785'],
        '--cm-violet': ['#6547c7', '#a98cff'],

        // Font stacks live in styles.css, NOT here: the builder compiles every
        // [light, dark] tuple to light-dark(), which is a colour function —
        // invalid inside font-family, so the var silently fell back to Avenir
        // and every "mono" element rendered proportional.
    },

    // No component overrides. An earlier version set `button: { root: {...} }`, which
    // `astryx theme build` rejects — the valid keys are variant and size, so it was
    // silently ignored at runtime. The radius scale above already produces the square
    // geometry that override was reaching for.
});
