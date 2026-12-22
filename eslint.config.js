import js from '@eslint/js'
import globals from 'globals'
import eslintReact from '@eslint-react/eslint-plugin'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'

// Flat config (migração ESLint 8 -> 10). O eslint-plugin-react não suporta o
// ESLint 10 (quebra em runtime), então as regras de React vêm do
// @eslint-react/eslint-plugin; o equivalente ao antigo
// react/jsx-no-target-blank é @eslint-react/dom-no-unsafe-target-blank.
export default [
  { ignores: ['dist'] },
  js.configs.recommended,
  eslintReact.configs.recommended,
  reactHooks.configs.flat.recommended,
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: { 'react-refresh': reactRefresh },
    rules: {
      '@eslint-react/dom-no-unsafe-target-blank': 'error',
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    },
  },
]
