import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import { defineConfig } from 'eslint/config';
import eslintConfigPrettier from 'eslint-config-prettier';

export default defineConfig([
    {
        files: ['**/*.{js,mjs,cjs,ts,mts,cts}'],
        plugins: { js },
        extends: ['js/recommended'],
        languageOptions: { globals: globals.browser },
    },
    tseslint.configs.recommended,
    {
        rules: {
            'no-var': 'error',
            'prefer-const': 'error',
            'no-console': 'error',
        },
    },
    {
        ignores: ['dist/**', 'node_modules/**'],
    },
    eslintConfigPrettier,
]);
