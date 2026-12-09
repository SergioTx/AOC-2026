import fs from 'fs';

export function a(input: string): string {
  return '';
}

export function b(input: string): string {
  return '';
}

if (import.meta.main) {
  const input = fs.readFileSync(import.meta.dirname + '/input.txt');

  console.log(a(input.toString()));
  console.log(b(input.toString()));
}
