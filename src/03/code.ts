import fs from 'fs';

const VALID = '#';

function toGrid(input: string) {
  return input.split('\n').map((line) => line.split(''));
}

// only check to the right and down for squares
function getSquares(grid: string[][], row: number, col: number) {
  if (grid[row][col] !== VALID) {
    return 0;
  }

  let sum = 0;
  for (let i = 1; i < grid.length - row && i < grid[row].length - col; i++) {
    if (grid[row + i][col] === VALID && grid[row + i][col + i] === VALID && grid[row][col + i] === VALID) {
      sum++;
    }
  }
  return sum;
}

function getSquaresIncludingRotation(grid: string[][], row: number, col: number) {
  if (grid[row][col] !== VALID) {
    return 0;
  }

  let sum = 0;
  for (let i = 1; i < grid.length - row; i++) {
    for (let j = 0; j < grid[row].length - col; j++) {
      const firstRow = row + i;
      const firstCol = col + j;
      if (grid[firstRow][firstCol] === VALID) {
        const secondRow = firstRow + j;
        const secondCol = firstCol - i;
        const thirdRow = secondRow - i;
        const thirdCol = secondCol - j;

        if (grid[secondRow]?.[secondCol] === VALID && grid[thirdRow]?.[thirdCol] === VALID) {
          sum++;
        }
      }
    }
  }
  return sum;
}

export function a(input: string) {
  const grid = toGrid(input);

  const total = grid.reduce((acc, row, rowIndex) => {
    return (
      acc +
      row.reduce((rowAcc, _, colIndex) => {
        return rowAcc + getSquares(grid, rowIndex, colIndex);
      }, 0)
    );
  }, 0);

  return total;
}

export function b(input: string) {
  const grid = toGrid(input);

  const total = grid.reduce((acc, row, rowIndex) => {
    return (
      acc +
      row.reduce((rowAcc, _, colIndex) => {
        return rowAcc + getSquaresIncludingRotation(grid, rowIndex, colIndex);
      }, 0)
    );
  }, 0);

  return total;
}

if (import.meta.main) {
  const input = fs.readFileSync(import.meta.dirname + '/input.txt');

  console.log(a(input.toString()));
  console.log(b(input.toString()));
}
