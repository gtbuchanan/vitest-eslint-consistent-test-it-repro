import { describe, it as base } from 'vitest';

// Warns: "Prefer using test instead of it"
// The rule sees `it` (via alias) at module scope and wants `test` there,
// but the extended function is used inside `describe` where `it` is correct.
const it = base.extend<{ fixture: string }>({
  fixture: async ({}, use) => {
    await use('hello');
  },
});

describe('example', () => {
  it('should not warn', ({ fixture, expect }) => {
    expect(fixture).toBe('hello');
  });
});
