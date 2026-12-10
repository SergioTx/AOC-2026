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

function getInteractionsToLength(seedLength: number, targetLength: number) {
  let currentLength = seedLength;
  let interactions = 0;

  while (currentLength <= targetLength) {
    currentLength += ++interactions;
  }
  return { interactions, currentLength };
}

// force brute version
export function a(input: string, extra = 0): string {
  const lines = input.split('\n');
  const seed = lines[0].substring('Seed: '.length);
  const start = +lines[1].substring('Password start: '.length) - 1 + extra;
  const length = +lines[2].substring('Password length: '.length);
  const fullSeed = getSeedOfMinLength(seed, start + length);
  const password = fullSeed.substring(start, start + length);

  return password;
}

// optimized version
export function b(input: string, extra = 100_000_000_000_000): string {
  const lines = input.split('\n');
  const seed = lines[0].substring('Seed: '.length);
  const start = +lines[1].substring('Password start: '.length) - 1 + extra;
  const length = +lines[2].substring('Password length: '.length);
  const targetLength = start + length;

  const { interactions, currentLength } = getInteractionsToLength(seed.length, targetLength);
  const nextSeed = getSeedOfMinLength(seed, interactions * 2);
  const index = currentLength - targetLength + interactions - 1;
  const reversedPassword = nextSeed.slice(index, index + length);

  return reversedPassword.split('').reverse().join('');
}

if (import.meta.main) {
  const input = fs.readFileSync(import.meta.dirname + '/input.txt');

  console.log(a(input.toString()));
  console.log(b(input.toString()));
}
