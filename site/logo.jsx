/**
 * The transformer.js mark: a frame inside a frame, each in its own rotation,
 * closing on the point they agree about — the library's thesis at icon size.
 * Two frames, not three: at 22px a third stroke reads as noise.
 */
export function Logo({ size = 24 }) {
    return (
        <svg className="cm-logo" viewBox="0 0 32 32" width={size} height={size} aria-hidden>
            <g transform="rotate(-9 16 16)">
                <rect className="lg-outer" x="4" y="7" width="24" height="18" rx="2.4" />
            </g>
            <g transform="rotate(17 16 16)">
                <rect className="lg-inner" x="10.4" y="11.6" width="11.2" height="8.8" rx="1.6" />
            </g>
            <circle className="lg-pip" cx="16" cy="16" r="1.8" />
        </svg>
    );
}
