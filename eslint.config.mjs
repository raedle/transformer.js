import js from '@eslint/js';
import globals from 'globals';

// Replaces the old .eslintrc, which had no `extends` at all (not even
// eslint:recommended) and a single `semi` rule -- so unused imports and undefined
// globals went unreported.
export default [
    js.configs.recommended,
    {
        files: ['src/**/*.js', 'examples/**/*.js'],
        languageOptions: {
            ecmaVersion: 2022,
            sourceType: 'module',
            globals: {
                ...globals.browser,
                // Substituted at build time; see vite.lib.config.mjs.
                PKG_VERSION: 'readonly',
                // Provided by the Hammer.js script tag in the example pages.
                Hammer: 'readonly'
            }
        },
        rules: {
            semi: 'error'
        }
    },
    {
        files: ['test/**/*.js'],
        languageOptions: {
            ecmaVersion: 2022,
            sourceType: 'module',
            globals: {
                ...globals.browser
            }
        }
    }
];
