/**
 * The transformer.js mark: one square, twice — its layout box upright and dim,
 * its transformed self rotated in coral — closing on the pivot they share.
 * Before and after, which is the whole library in one glyph.
 */
export function Logo({ size = 24 }) {
    return (
        <svg className="cm-logo" viewBox="0 0 32 32" width={size} height={size} aria-hidden>
            <rect className="lg-ghost" x="7" y="7" width="18" height="18" rx="2" />
            <g transform="rotate(21 16 16)">
                <rect className="lg-live" x="7" y="7" width="18" height="18" rx="2" />
            </g>
            <circle className="lg-pip" cx="16" cy="16" r="1.7" />
        </svg>
    );
}
