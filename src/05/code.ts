import fs from 'fs';

function parseInstruction(value: number, instruction: string) {
  const parsed = instruction.slice(1, -1);

  if (parsed === 'bksp') {
    return Math.floor(value / 10);
  }
  if (parsed === 'oct') {
    return +value.toString(8);
  }
  if (parsed.includes('->')) {
    const [from, to] = parsed.split('->').map(Number);
    return +value.toString().replaceAll(from.toString(), to.toString());
  }
  if (parsed.startsWith('/')) {
    const divisor = +parsed.slice(1);
    return Math.floor(value / divisor);
  }
  if (parsed.startsWith('*')) {
    const multiplier = +parsed.slice(1);
    return value * multiplier;
  }
  if (isFinite(+parsed)) {
    return +(value.toString() + parsed);
  }
  throw new Error(`Unknown instruction: ${instruction}`);
}

function getAllNumbers(value = 0, instructions: string[], values: Set<number>) {
  for (const instruction of instructions) {
    const next = parseInstruction(value, instruction);
    if (!values.has(next)) {
      values.add(next);
    }
  }
}

function getAllNumbersRecursive(value = 0, instructions: string[], values: Set<number>) {
  for (const instruction of instructions) {
    const next = parseInstruction(value, instruction);
    if (!values.has(next) && next <= 9_999) {
      values.add(next);
      getAllNumbersRecursive(next, instructions, values);
    }
  }
}

export function a(input: string) {
  const instructions = input.split(' ');
  const values = new Set([0]);
  // loop 3 times only
  for (let i = 0; i < 3; i++) {
    const arr = Array.from(values);
    for (const value of arr) {
      getAllNumbers(value, instructions, values);
    }
  }

  return Array.from(values).reduce((a, b) => a + b);
}

export function b(input: string) {
  const instructions = input.split(' ');
  const values = new Set([0]);

  getAllNumbersRecursive(0, instructions, values);

  return Array.from(values).reduce((a, b) => a + b);
}

if (import.meta.main) {
  const input = fs.readFileSync(import.meta.dirname + '/input.txt');

  console.log(a(input.toString()));
  console.log(b(input.toString()));
}
