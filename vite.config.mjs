import { defineConfig } from 'vite';
import { resolve } from 'path';
import { fileURLToPath } from 'url';
import pkg from './package.json' with { type: 'json' };

const here = fileURLToPath(new URL('.', import.meta.url));

/**
 * Config for the examples site (npm start / npm run build:examples).
 *
 * The library build lives in vite.lib.config.mjs. Each example is a plain HTML page
 * with a module entry, so no templating step is involved -- the .hbs files this
 * replaced contained no Handlebars syntax at all.
 */
export default defineConfig({
    // The examples import the library from src/, so they need the same substitution
    // as the lib build — otherwise the deployed site reports itself as version 'dev'.
    define: {
        PKG_VERSION: JSON.stringify(pkg.version)
    },
    root: resolve(here, 'examples'),
    base: './',
    build: {
        outDir: resolve(here, 'dist'),
        emptyOutDir: true,
        rollupOptions: {
            input: {
                index: resolve(here, 'examples/index.html'),
                canvas: resolve(here, 'examples/canvas/index.html'),
                basic: resolve(here, 'examples/basic/index.html'),
                custom: resolve(here, 'examples/custom/index.html'),
                touch: resolve(here, 'examples/touch/index.html'),
                nested: resolve(here, 'examples/nested/index.html')
            }
        }
    },
    server: {
        open: true
    }
});
