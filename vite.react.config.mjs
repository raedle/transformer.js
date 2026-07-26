import { defineConfig } from 'vite';
import { resolve } from 'path';
import { fileURLToPath } from 'url';
import pkg from './package.json' with { type: 'json' };

const here = fileURLToPath(new URL('.', import.meta.url));

/**
 * Builds the `transformer.js/react` entry point.
 *
 * React is external (it is an optional peer), and the CORE is external too: bundling
 * it here would ship two copies of Transformer whose instanceof checks and element
 * expandos would fight each other. Relative imports into src/ are rewritten to the
 * built ESM bundle instead.
 */
export default defineConfig({
    define: { PKG_VERSION: JSON.stringify(pkg.version) },
    build: {
        outDir: resolve(here, 'dist'),
        emptyOutDir: false,
        sourcemap: true,
        lib: {
            entry: resolve(here, 'src/react.js'),
            formats: ['es'],
            fileName: () => 'react.mjs'
        },
        rollupOptions: {
            external: (id) => id === 'react' || id.startsWith('react/') ||
                /\/src\/index\.js$/.test(id) || id === './index.js',
            output: {
                paths: (id) => (/index\.js$/.test(id) ? './transformer.mjs' : id)
            }
        }
    }
});
