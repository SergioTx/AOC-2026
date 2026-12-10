import fs from 'fs';

function getSeedOfMinLength(seed: string, length: number): string {
  let result = seed;
  let i = 0;

  while (result.length < length) {
    result += result
      .substring(i, i + i + 1)
      .split('')
      .reverse()
      .join('');
    i++;
  }
  return result;
}

export function a(input: string, EXTRA = 0): string {
  const lines = input.split('\n');
  const seed = lines[0].substring('Seed: '.length);
  const start = +lines[1].substring('Password start: '.length) - 1 + EXTRA; // transformed to 0-based index
  const length = +lines[2].substring('Password length: '.length);
  const fullSeed = getSeedOfMinLength(seed, start + length);
  const password = fullSeed.substring(start, start + length);
  return password;
}

export function b(input: string): string {
  // return a(input, 100_000_000_000_000);
  return '';
}

if (import.meta.main) {
  const input = fs.readFileSync(import.meta.dirname + '/input.txt');

  console.log(a(input.toString()));
  console.log(b(input.toString()));
}
