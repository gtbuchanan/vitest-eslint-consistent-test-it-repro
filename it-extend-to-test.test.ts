import { describe, it } from 'vitest';

// Warns: "Prefer using it instead of test within describe"
// The rule sees the `it` import origin and flags `test()` inside `describe`,
// even though the variable is named `test`.
const test = it.extend<{ fixture: string }>({
  fixture: async ({}, use) => {
    await use('hello');
  },
});

describe('example', () => {
  test('should not warn', ({ fixture, expect }) => {
    expect(fixture).toBe('hello');
  });
});
