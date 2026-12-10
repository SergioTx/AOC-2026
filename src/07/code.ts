import fs from 'fs';

const INSTRUCTION_REGEX = {
  at: /(\w+) is at (\d+),(\d+)/,
  from: /(\w+) is ([\+|\-]\d+),([\+|\-]\d+) from (\w+)/,
  between: /(\w+) is between (\w+) and (\w+)/,
};

function parseInstruction(
  line: string
):
  | { type: 'at'; name: string; x: number; y: number }
  | { type: 'from'; name: string; xShift: number; yShift: number; from: string }
  | { type: 'between'; name: string; a: string; b: string } {
  if (INSTRUCTION_REGEX.at.test(line)) {
    const [, name, x, y] = line.match(INSTRUCTION_REGEX.at)!;
    return { type: 'at', name, x: Number(x), y: Number(y) };
  }
  if (INSTRUCTION_REGEX.from.test(line)) {
    const [, name, xShift, yShift, from] = line.match(INSTRUCTION_REGEX.from)!;
    return { type: 'from', name, xShift: Number(xShift), yShift: Number(yShift), from };
  }
  if (INSTRUCTION_REGEX.between.test(line)) {
    const [, name, a, b] = line.match(INSTRUCTION_REGEX.between)!;
    return { type: 'between', name, a, b };
  }
  throw new Error(`Invalid instruction: ${line}`);
}

function getLetterPosition(
  instructions: ReturnType<typeof parseInstruction>[],
  letter: string
): { x: number; y: number } {
  const instruction = instructions.find((instr) => instr.name === letter);
  if (!instruction) {
    throw new Error(`Instruction for letter ${letter} not found`);
  }
  if (instruction.type === 'at') {
    const pos = { x: instruction.x, y: instruction.y };
    return pos;
  }
  if (instruction.type === 'from') {
    const fromPos = getLetterPosition(instructions, instruction.from);
    const pos = { x: fromPos.x + instruction.xShift, y: fromPos.y + instruction.yShift };
    return pos;
  }
  if (instruction.type === 'between') {
    const aPos = getLetterPosition(instructions, instruction.a);
    const bPos = getLetterPosition(instructions, instruction.b);
    const pos = { x: (aPos.x + bPos.x) / 2, y: (aPos.y + bPos.y) / 2 };
    return pos;
  }
  throw new Error(`Invalid instruction type for letter ${letter}: ${JSON.stringify(instruction)}`);
}

export function a(input: string): string {
  const instructions = input.split('\n').map(parseInstruction);
  const res = getLetterPosition(instructions, 'SHOVEL');
  return `${res.x},${res.y}`;
}

export function b(input: string): string {
  return 'NOT DONE';
}

if (import.meta.main) {
  const input = fs.readFileSync(import.meta.dirname + '/input.txt');

  console.log(a(input.toString()));
  console.log(b(input.toString()));
}
