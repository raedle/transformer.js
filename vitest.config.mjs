import { defineConfig } from 'vitest/config';
import { playwright } from '@vitest/browser-playwright';

// Browser mode (not jsdom) is deliberate: this library is browser-only by
// construction — it reads getComputedStyle, SVGElement and requestAnimationFrame —
// and the planned DOMMatrix migration needs a real DOMMatrix, which neither Node
// nor jsdom provides.
export default defineConfig({
    test: {
        include: ['test/**/*.test.js'],
        browser: {
            enabled: true,
            provider: playwright(),
            headless: true,
            instances: [{ browser: 'chromium' }],
        },
    },
});
