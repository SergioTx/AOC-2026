import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { a, b } from './code.ts';

type TestCase<T extends (...args: any) => any> = ReadonlyArray<readonly [string, ReturnType<T>]>;

describe.skip('10a', () => {
  const cases = [
    [
      `###################
#@#...#@....#@....#
#.#.#.#.###.#.#####
#...#.#.#.#.#.#...#
#.#####.#.#.#.#.#.#
#....S#...S#...S#
###################

#########################
#@..#.#@....#@..#.#@....#
#.###.#.#####.#.#.#####.#
#.....#.#...#.#.#.#.#.#
#####.#.#.###.###.#.#.#
#....S#....S#....S#....S#
#########################

#########################
#@..#...#@...#.#@......#
#.#.#.#.#.#####.#.#.#####
#.#...#.#.#.....#.#....#
#.#######.#.###.#.#####.#
#...#...#.#.#...#.#...#.#
#.#.#.###.###.#.#.###.#.#
#.#....S#.....S#...#..S#
#########################`,
      48384,
    ],
  ] satisfies TestCase<typeof a> as TestCase<typeof a>;

  for (const [input, expected] of cases) {
    it(`returns ${expected} for ${input}`, () => {
      assert.strictEqual(a(input), expected);
    });
  }
});

describe.skip('10b', () => {
  const cases = [] satisfies TestCase<typeof b> as TestCase<typeof b>;

  for (const [input, expected] of cases) {
    it(`returns ${expected} for ${input}`, () => {
      assert.strictEqual(b(input), expected);
    });
  }
});
