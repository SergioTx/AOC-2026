import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { a, b } from './code.ts';

describe('2a', () => {
  const cases = [
    ['obbvb', 16],
    ['roygbv', 11],
    ['vbgyor', 30],
    ['vvvvvv', 35],
  ] as const;

  for (const [input, expected] of cases) {
    it(`returns ${expected} for ${input}`, () => {
      assert.strictEqual(a(input), expected);
    });
  }
});

describe('2b', () => {
  const cases = [
    ['rybryb', 32],
    ['vrvbvg', 33],
    ['groovyyoyo', 55],
    ['roygbvroygbvroygbv', 103],
  ] as const;

  for (const [input, expected] of cases) {
    it(`returns ${expected} for ${input}`, () => {
      assert.strictEqual(b(input), expected);
    });
  }
});
