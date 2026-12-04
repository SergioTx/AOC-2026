import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { a, b, getShortestBarcode } from './code.ts';

type TestCase<T extends (...args: any) => any> = ReadonlyArray<readonly [string, ReturnType<T>]>;

describe('4a', () => {
  const cases = [
    [
      `rgbrgbrgbr
?rv
o??v???y
??bg?v??
??b?????
???`,
      16,
    ],
  ] satisfies TestCase<typeof a> as TestCase<typeof a>;

  for (const [input, expected] of cases) {
    it(`returns ${expected} for ${input.split('\n').join(' ')}`, () => {
      assert.strictEqual(a(input), expected);
    });
  }
});

describe('4b', () => {
  const cases = [
    [
      `rro??
?g
?g???
??r?????
??g?
??
yy?v?o
???v
b?g??
?y??v?or
????r?o
??
?????
?r??v?r`,
      16,
    ],
  ] satisfies TestCase<typeof b> as TestCase<typeof b>;

  for (const [input, expected] of cases) {
    it(`returns ${expected} for ${input.split('\n').join(' ')}`, () => {
      assert.strictEqual(b(input), expected);
    });
  }
});
