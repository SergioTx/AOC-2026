import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { a, b } from './code.ts';

type TestCase<T extends (...args: any) => any> = ReadonlyArray<readonly [string, ReturnType<T>]>;

describe.skip('6a', () => {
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

describe('6b', () => {
  const cases = [
    [
      `7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`,
      `1:11,20
2:10,22
3:12,20`,
      '7',
      '12,22',
    ],
  ] as const;

  for (const [input, coordinates, numberPosition, expectedPosition] of cases) {
    it(`returns ${expectedPosition} for ${input} in ${coordinates}`, () => {
      assert.strictEqual(b(input, coordinates, numberPosition), expectedPosition);
    });
  }
});
