import fs from 'fs';

export function a(input: string) {
  return 0;
}

export function b(input: string) {
  return 0;
}

if (import.meta.main) {
  const input = fs.readFileSync(import.meta.dirname + '/input.txt');

  console.log(a(input.toString()));
  console.log(b(input.toString()));
}
