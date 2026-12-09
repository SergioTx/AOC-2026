import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { a, b } from './code.ts';

type TestCase<T extends (...args: any) => any> = ReadonlyArray<readonly [string, ReturnType<T>]>;

describe('9a', () => {
  const cases = [
    [
      `F-7
|#|
L-J`,
      50104,
    ],
    [
      `...#..
......
F...F.
L..7..
......
...#..`,
      290521,
    ],
    [
      `..........
.|.F..|...
..|....-..
...L.F-..J
L...#...-.
.....-...|
..7#L..|..
|.........
..||..-.-.
..........`,
      1853455,
    ],
  ] satisfies TestCase<typeof a> as TestCase<typeof a>;

  for (const [input, expected] of cases) {
    it(`returns ${expected} for ${input}`, () => {
      assert.strictEqual(a(input), expected);
    });
  }
});

describe.skip('9b', () => {
  const cases = [] satisfies TestCase<typeof b> as TestCase<typeof b>;

  for (const [input, expected] of cases) {
    it(`returns ${expected} for ${input}`, () => {
      assert.strictEqual(b(input), expected);
    });
  }
});
