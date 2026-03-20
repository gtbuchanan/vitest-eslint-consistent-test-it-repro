import vitest from '@vitest/eslint-plugin';
import tseslint from 'typescript-eslint';

export default [
  ...tseslint.configs.recommended,
  {
    files: ['**/*.test.ts'],
    plugins: { vitest },
    rules: vitest.configs.all.rules,
  },
];
