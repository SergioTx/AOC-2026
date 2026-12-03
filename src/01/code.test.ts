import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { a, b } from './code.ts';

type TestCase<T extends (...args: any) => any> = ReadonlyArray<readonly [string, ReturnType<T>]>;

const example = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`;

describe('1a', () => {
  const cases = [[example, 186276]] satisfies TestCase<typeof a> as TestCase<typeof a>;

  for (const [input, expected] of cases) {
    it(`returns ${expected} for ${input.split('\n').join(' ')}`, () => {
      assert.strictEqual(a(input.split('\n')), expected);
    });
  }
});

describe('1b', () => {
  const cases = [[example, 193050]] satisfies TestCase<typeof b> as TestCase<typeof b>;

  for (const [input, expected] of cases) {
    it(`returns ${expected} for ${input.split('\n').join(' ')}`, () => {
      assert.strictEqual(b(input.split('\n')), expected);
    });
  }
});
