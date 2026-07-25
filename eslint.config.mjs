import js from '@eslint/js';
import globals from 'globals';

// Replaces the old .eslintrc, which had no `extends` at all (not even
// eslint:recommended) and a single `semi` rule -- so unused imports and undefined
// globals went unreported.
export default [
    js.configs.recommended,
    {
        files: ['src/**/*.js'],
        languageOptions: {
            ecmaVersion: 2022,
            sourceType: 'module',
            globals: {
                ...globals.browser,
                // Substituted at build time; see vite.lib.config.mjs.
                PKG_VERSION: 'readonly'
            }
        },
        rules: {
            semi: 'error'
        }
    },
    {
        // The documentation site: React + JSX, and it may reach for browser globals.
        files: ['site/**/*.{js,jsx}'],
        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module',
            parserOptions: { ecmaFeatures: { jsx: true } },
            globals: { ...globals.browser, PKG_VERSION: 'readonly' }
        },
        rules: {
            semi: 'error',
            // JSX use is invisible to the base rule without the React plugin, which is
            // more machinery than one site needs.
            'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z]' }]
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
    },
    {
        // Build configs run in Node, not the browser. `latest` is needed for the
        // import attribute syntax (`with { type: 'json' }`).
        files: ['*.mjs'],
        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module',
            globals: {
                ...globals.node
            }
        }
    }
];
