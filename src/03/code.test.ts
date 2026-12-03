import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { a, b } from './code.ts';

type TestCase<T extends (...args: any) => any> = ReadonlyArray<readonly [string, ReturnType<T>]>;

describe('3a', () => {
  const cases = [
    [
      `#...#
.....
.....
.....
#...#`,
      1,
    ],
    [
      `.#..#
.....
.....
.#..#
.....`,
      1,
    ],
    [
      `.....
.....
.##..
.##..
.....`,
      1,
    ],
    [
      `#.###
.##.#
##.##
.#.#.
.##.#`,
      1,
    ],
    [
      `#..#
.##.
.##.
#..#`,
      2,
    ],
    [
      `#...#
.....
..#.#
.....
#.#.#`,
      2,
    ],
    [
      `#...#..
.......
..#...#
.......
#...#..
.......
..#...#`,
      2,
    ],
    [
      `.##..
.##.#
.....
#.##.
..##.
`,
      2,
    ],
    [
      `#.#.#
.....
#.#.#
.....
#.#.#`,
      5,
    ],
    [
      `#####
#####
#####
#####
#####`,
      30,
    ],
  ] satisfies TestCase<typeof a> as TestCase<typeof a>;

  for (const [input, expected] of cases) {
    it(`returns ${expected} for ${input.replaceAll('\n', ' ')}`, () => {
      assert.strictEqual(a(input), expected);
    });
  }
});

describe('3b', () => {
  const cases = [
    [
      `#...#
.....
.....
.....
#...#`,
      1,
    ],
    [
      `.#...
....#
.....
#....
...#.`,
      1,
    ],
    [
      `..#..
.....
#...#
.....
..#..`,
      1,
    ],
    [
      `....#..
.......
#......
.......
......#
.......
..#....`,
      1,
    ],
    [
      `#..#..#
.......
.......
#..#..#
.......
.......
#..#..#`,
      6,
    ],
    [
      `..#....
....#..
.#....#
...#...
#....#.
..#....
....#..`,
      6,
    ],
    [
      `#.###
.##.#
##.##
.#.#.
.##.#`,
      5,
    ],
    [
      `#######
#######
#######
#######
#######
#######
#######`,
      196,
    ],
  ] satisfies TestCase<typeof b> as TestCase<typeof b>;

  for (const [input, expected] of cases) {
    it(`returns ${expected} for ${input.replaceAll('\n', ' ')}`, () => {
      assert.strictEqual(b(input), expected);
    });
  }
});
