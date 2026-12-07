import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { a, b } from './code.ts';

type TestCase<T extends (...args: any) => any> = ReadonlyArray<readonly [string, ReturnType<T>]>;

describe('6a', () => {
  const cases = [
    [
      `7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`,
      6,
    ],
  ] satisfies TestCase<typeof a> as TestCase<typeof a>;

  for (const [input, expected] of cases) {
    it(`returns ${expected} for ${input.split('\n').join(' ')}`, () => {
      assert.strictEqual(a(input), expected);
    });
  }
});

describe.skip('6b', () => {
  const cases = [] satisfies TestCase<typeof b> as TestCase<typeof b>;

  for (const [input, expected] of cases) {
    it(`returns ${expected} for ${input}`, () => {
      assert.strictEqual(b(input), expected);
    });
  }
});
