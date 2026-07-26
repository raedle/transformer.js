import { defineConfig } from 'vite';
import { resolve } from 'path';
import { fileURLToPath } from 'url';
import pkg from './package.json' with { type: 'json' };

const here = fileURLToPath(new URL('.', import.meta.url));

/**
 * Config for the distributable library (npm run build:lib).
 *
 * Emits both ES and UMD. The UMD build keeps the `Transformer` global that the
 * released script tag has always provided; the ES build is what bundlers resolve
 * through the `module` field.
 *
 * There are no externals: the library has no runtime dependencies.
 */
export default defineConfig({
    define: {
        PKG_VERSION: JSON.stringify(pkg.version)
    },
    build: {
        outDir: resolve(here, 'dist'),
        emptyOutDir: false,
        sourcemap: true,
        lib: {
            entry: resolve(here, 'src/index.js'),
            name: 'Transformer',
            formats: ['es', 'umd'],
            fileName: (format) => (format === 'umd' ? 'transformer.umd.js' : 'transformer.mjs')
        }
    }
});
