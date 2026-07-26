import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';
import { fileURLToPath } from 'url';
import pkg from './package.json' with { type: 'json' };

const here = fileURLToPath(new URL('.', import.meta.url));

/**
 * Config for the documentation site.
 *
 * React + Astryx are DEV dependencies of the site only. `files` in package.json ships
 * just the two dist bundles, so the published library keeps zero runtime dependencies.
 */
export default defineConfig({
    // The site imports the library from src/, so it needs the same version
    // substitution as the lib build; otherwise it reports itself as 'dev'.
    define: {
        PKG_VERSION: JSON.stringify(pkg.version)
    },
    plugins: [react()],
    root: resolve(here, 'site'),
    base: './',
    build: {
        outDir: resolve(here, 'dist'),
        emptyOutDir: true
    },
    server: { open: true }
});
