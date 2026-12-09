import fs from 'fs';

export function a(input: string): number {
  return 0;
}

export function b(input: string): number {
  return 0;
}

if (import.meta.main) {
  const input = fs.readFileSync(import.meta.dirname + '/input.txt');

  console.log(a(input.toString()));
  console.log(b(input.toString()));
}
