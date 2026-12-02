import fs from 'fs';

const input = fs.readFileSync('src/02/input.txt');

const RED = 'r';
const ORANGE = 'o';
const YELLOW = 'y';
const GREEN = 'g';
const BLUE = 'b';
const VIOLET = 'v';

const PATTERN = [RED, ORANGE, YELLOW, GREEN, BLUE, VIOLET];
const DOUBLE_PATTERN = [...PATTERN, ...PATTERN];
const FIRST_POSITION = 0;
const FIRST_LETTER = PATTERN[0];

export function a(input: string) {
  const letters = input.split('');

  let startingPosition = FIRST_POSITION;
  return letters.reduce((sum, letter, index) => {
    const position = DOUBLE_PATTERN.indexOf(letter, startingPosition + 1);

    let currentSum = sum + (position - startingPosition);
    startingPosition = position % PATTERN.length;
    return currentSum;
  }, 0);
}

export function b(input: string) {
  const letters = input.split('');
  const firstLetter = FIRST_LETTER;

  const sortedPattern = [firstLetter].concat(
    PATTERN.slice(PATTERN.indexOf(firstLetter) + 1)
      .concat(PATTERN.slice(0, PATTERN.indexOf(firstLetter)))
      .toReversed()
  );

  const rearrangedInput = sortedPattern
    .flatMap((letter) => {
      const count = letters.filter((l) => l === letter).length;
      return letter.repeat(count);
    })
    .join('');
  return a(rearrangedInput);
}

// console.log(a(input.toString()));
// console.log(b(input.toString()));
