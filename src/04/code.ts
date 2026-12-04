import fs from 'fs';

const ANYCOLOR = '?';

function areColorsEqualIgnoringAnyColor(color1: string, color2: string) {
  return color1 === ANYCOLOR || color2 === ANYCOLOR || color1 === color2;
}

function isValidBarcode(instructions: string, barcode: string, equalityFn: (c1: string, c2: string) => boolean) {
  const repeated = instructions.repeat(Math.ceil(barcode.length / instructions.length)).substring(0, barcode.length);
  return repeated.split('').every((c, idx) => equalityFn(c, barcode[idx]));
}

export function getShortestBarcode(barcode: string) {
  for (let i = 1; i < barcode.length; i++) {
    const instructions = barcode.substring(0, i);
    const repeated = instructions.repeat(Math.ceil(barcode.length / instructions.length)).substring(0, barcode.length);
    // first check if the ? is valid and then with each color
    if (isValidBarcode(instructions, barcode, areColorsEqualIgnoringAnyColor)) {
      if (!instructions.includes(ANYCOLOR)) {
        return i;
      }

      // now check all the ? colors
      // create chunks of the barcode based on the instructions length
      const chunkSize = instructions.length;
      const chunks: string[] = [];
      for (let j = 0; j < barcode.length; j += chunkSize) {
        chunks.push(barcode.substring(j, j + chunkSize));
      }
      const isValid = instructions.split('').every((letter, index) => {
        if (letter !== ANYCOLOR) {
          // already checked
          return true;
        }
        const differentColorsInThatPosition = new Set(
          chunks.map((chunk) => chunk[index] ?? ANYCOLOR).filter((c) => c !== ANYCOLOR)
        );
        return differentColorsInThatPosition.size <= 1;
      });
      if (isValid) {
        return i;
      }
    }
  }

  return barcode.length;
}

export function a(input: string) {
  const barcodes = input.split('\n');

  return barcodes.reduce((acc, barcode) => {
    const shortest = getShortestBarcode(barcode);
    return acc + shortest;
  }, 0);
}

export function b(input: string) {
  const longInput = input.split('\n').join('');
  return a(longInput);
}

if (import.meta.main) {
  const input = fs.readFileSync(import.meta.dirname + '/input.txt');

  console.log(a(input.toString()));
  console.log(b(input.toString()));
}
