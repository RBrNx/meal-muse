const { defineConfig, globalIgnores } = require('eslint/config');
const tsParser = require('@typescript-eslint/parser');
const typescriptEslint = require('@typescript-eslint/eslint-plugin');
const prettier = require('eslint-plugin-prettier');
const react = require('eslint-plugin-react');
const importPlugin = require('eslint-plugin-import');
const js = require('@eslint/js');

const { FlatCompat } = require('@eslint/eslintrc');

const compat = new FlatCompat({
  baseDirectory: __dirname,
  recommendedConfig: js.configs.recommended,
  allConfig: js.configs.all,
});

module.exports = defineConfig([
  globalIgnores(['eslint.config.js', 'babel.config.js']),
  {
    languageOptions: {
      parser: tsParser,
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
        projects: './tsconfig.json',
      },
    },
    extends: compat.extends(
      'eslint:recommended',
      'plugin:@typescript-eslint/recommended',
      'plugin:prettier/recommended',
      'plugin:react-hooks/recommended',
      'plugin:import/typescript',
    ),
    plugins: {
      '@typescript-eslint': typescriptEslint,
      prettier,
      react,
      import: importPlugin,
    },
    settings: {
      'import/resolver': {
        // You will also need to install and configure the TypeScript resolver
        // See also https://github.com/import-js/eslint-import-resolver-typescript#configuration
        typescript: true,
        node: true,
      },
    },
    rules: {
      'prettier/prettier': 'error',
      'import/no-unresolved': 0,
      'import/order': 'error',
      'import/newline-after-import': 'error',
      'import/prefer-default-export': 'warn',
      'import/extensions': [
        'error',
        'never',
        {
          graphql: 'always',
          json: 'always',
        },
      ],
      'react/jsx-filename-extension': [
        1,
        {
          extensions: ['.ts', '.tsx'],
        },
      ],
      'no-use-before-define': 'off',
      '@typescript-eslint/no-use-before-define': 'off',
      'react/prop-types': 0,
      'no-shadow': 'off',
      '@typescript-eslint/no-shadow': 'error',
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
      'react/jsx-props-no-spreading': ['error'],
      radix: 'off',
      'no-underscore-dangle': 0,
      'jsx-a11y/accessible-emoji': 'off',
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          varsIgnorePattern: '^_',
          argsIgnorePattern: '^_',
        },
      ],
      'no-unused-expressions': [
        'error',
        {
          allowShortCircuit: true,
        },
      ],
      'react/function-component-definition': [
        'error',
        {
          namedComponents: 'arrow-function',
        },
      ],
      'react/style-prop-object': 'off',
      'react/require-default-props': 'off',
    },
  },
]);
