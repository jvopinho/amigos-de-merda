import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'
import stylistic from '@stylistic/eslint-plugin'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs['recommended-latest'],
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    rules: {
      erasableSyntaxOnly: 'off',
    },
  },
  {
    plugins: { '@stylistic': stylistic },
    rules: {
      '@stylistic/indent': ['warn', 2],
      '@stylistic/semi': ['warn', 'never'],
      '@stylistic/quotes': ['warn', 'single'],
      '@stylistic/lines-between-class-members': ['warn', 'always'],
      '@stylistic/no-multiple-empty-lines': ['warn'],
      // '@stylistic/object-curly-newline': ['warn', {
      //   'multiline': true,
      //   'minProperties': 2,
      // }],
      '@stylistic/object-curly-spacing': ['warn', 'always'],
      '@stylistic/operator-linebreak': ['warn', 'before'],
      '@stylistic/padded-blocks': ['error', 'never'],
      '@stylistic/rest-spread-spacing': ['error', 'never'],
      '@stylistic/space-before-blocks': ['warn'],
      '@stylistic/switch-colon-spacing': ['error'],
      '@stylistic/type-annotation-spacing': ['warn'],
      '@stylistic/type-generic-spacing': ['error'],
      '@stylistic/wrap-iife': ['error', 'inside'],
      '@stylistic/comma-dangle': ['warn', 'always-multiline'],
      '@stylistic/padding-line-between-statements': [
        'warn',
        {
          blankLine: 'always',
          prev: ['const', 'let', 'var'],
          next: '*',
        },
        {
          blankLine: 'any',
          prev: ['const', 'let', 'var'],
          next: ['const', 'let', 'var'],
        },
        {
          blankLine: 'always',
          prev: ['case', 'default'],
          next: '*',
        },
      ],
      '@stylistic/keyword-spacing': [
        'warn', {
          after: true,
          overrides: {
            if: { after: false },
            switch: { after: true },
            for: { after: false },
            catch: { after: true },
            while: { after: false },
            else: { after: true },
            var: { after: true },
            let: { after: true },
            const: { after: true },
            typeof: { after: true },
            return: { after: true },
            export: { after: true },
            import: { after: true },
          },
        },
      ],
    },
  },
])