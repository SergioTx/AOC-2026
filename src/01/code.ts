import fs from 'fs';

function transformToDictionary(lines: string[]) {
  const dictionary: Record<string, number> = {};
  for (const line of lines) {
    if (dictionary[line]) {
      dictionary[line]++;
    } else {
      dictionary[line] = 1;
    }
  }
  return dictionary;
}

function getMostFrequent(dictionary: Record<string, number>) {
  const entries = Object.entries(dictionary);
  const mostFrequent = entries.slice(0, 3).sort((a, b) => b[1] - a[1]);
  let minMostFrequent = mostFrequent[mostFrequent.length - 1];

  for (let i = 3; i < entries.length; i++) {
    const element = entries[i];
    if (element[1] > minMostFrequent[1]) {
      mostFrequent[mostFrequent.length - 1] = element;
      mostFrequent.sort((a, b) => b[1] - a[1]);
      minMostFrequent = mostFrequent[mostFrequent.length - 1];
    }
  }

  return mostFrequent.map(([key, value]) => +key);
}

function getLeastFrequent(dictionary: Record<string, number>) {
  const entries = Object.entries(dictionary);
  const leastFrequent = entries.slice(0, 3).sort((a, b) => a[1] - b[1]);
  let maxLeastFrequent = leastFrequent[leastFrequent.length - 1];

  for (let i = 3; i < entries.length; i++) {
    const element = entries[i];
    if (element[1] < maxLeastFrequent[1]) {
      leastFrequent[leastFrequent.length - 1] = element;
      leastFrequent.sort((a, b) => a[1] - b[1]);
      maxLeastFrequent = leastFrequent[leastFrequent.length - 1];
    }
  }

  return leastFrequent.map(([key, value]) => +key);
}

export function a(lines: string[]) {
  const dictionary = transformToDictionary(lines);
  const mostFrequent = getMostFrequent(dictionary);
  return mostFrequent.reduce((a, b) => a * b, 1);
}

export function b(lines: string[]) {
  const dictionary = transformToDictionary(lines);
  const leastFrequent = getLeastFrequent(dictionary);
  return leastFrequent.reduce((a, b) => a * b, 1);
}

if (import.meta.main) {
  const input = fs.readFileSync('src/01/input.txt');
  const lines = input.toString().split('\n');

  console.log(a(lines));
  console.log(b(lines));
}
