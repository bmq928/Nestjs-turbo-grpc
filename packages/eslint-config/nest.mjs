import eslint from '@eslint/js'
import eslintConfigPrettier from 'eslint-config-prettier'
import 'eslint-plugin-only-warn'
import turboPlugin from 'eslint-plugin-turbo'
import globals from 'globals'
import tseslint from 'typescript-eslint'

/**
 * @type {import("eslint").Linter.Config[]}
 * */
export default [
  eslint.configs.recommended,
  ...tseslint.configs.recommendedTypeChecked,
  turboPlugin.configs['flat/recommended'],
  eslintConfigPrettier,
  {
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.jest,
      },
      sourceType: 'commonjs',
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-floating-promises': 'warn',
      '@typescript-eslint/no-unsafe-argument': 'warn',
      'turbo/no-undeclared-env-vars': 'off',
    },
  },
  {
    ignores: ['webpack.config.js', 'eslint.config.mjs', 'prettier.config.mjs'],
  },
]
