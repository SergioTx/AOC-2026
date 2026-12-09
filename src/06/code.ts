import fs from 'fs';

function extractAllConnections(lines: string[]) {
  const connections: Record<string, string[]> = {};

  for (const line of lines) {
    const [from, to] = line.split('-');
    const parsedTo = to.split(',');
    if (!connections[from]) connections[from] = [];
    connections[from].push(...parsedTo);
    for (const toNode of parsedTo) {
      if (!connections[toNode]) connections[toNode] = [];
      connections[toNode].push(from);
    }
  }
  return connections;
}

function getCorner(connections: Record<string, string[]>) {
  return Object.entries(connections).find(([key, value]) => value.length === 2)![0];
}

function moveDiagonally(connections: Record<string, string[]>, start: string, previous?: string): string {
  const nextNodes = connections[start].filter((node) => {
    // corner, no previous nodes
    if (!previous) return true;
    // remove the nodes connected to the previous position
    return !connections[previous]!.includes(node);
  });
  const nextNode = connections[nextNodes[0]].find((node) => {
    return node !== start && connections[nextNodes[1]].includes(node);
  });
  return nextNode!;
}

function getFirstLine(connections: Record<string, string[]>, start: string) {
  const firstLine = [start];
  let previous = start;
  let current = connections[start][0];
  firstLine.push(current);

  while (connections[current].length !== 2) {
    const next = connections[current].find((node) => node !== previous && connections[node].length <= 3);
    firstLine.push(next!);
    previous = current;
    current = next!;
  }

  return firstLine;
}

function getNextLine(connections: Record<string, string[]>, currentGrid: string[][]) {
  const previousPositions = currentGrid.flat();
  const nextLine: string[] = [];
  const previousLine = currentGrid.at(-1)!;
  for (let i = 0; i < previousLine.length; i++) {
    const prevNode = previousLine[i];

    const nextNode = connections[prevNode]
      .filter((node) => !previousPositions.includes(node) && !nextLine.includes(node))
      .pop();
    nextLine.push(nextNode!);
  }
  return nextLine;
}

function generateGrid(connections: Record<string, string[]>) {
  const grid: string[][] = [];
  const corner = getCorner(connections);
  const firstLine = getFirstLine(connections, corner);
  grid.push(firstLine);

  while (grid.length !== grid[0].length) {
    const nextLine = getNextLine(connections, grid);
    grid.push(nextLine);
  }

  return grid;
}

function findPositionInGrid(grid: string[][], id: string, offset?: { xOffset: number; yOffset: number }) {
  const x = grid.findIndex((row) => row.includes(id));
  const y = grid[x].indexOf(id);
  if (offset) {
    return { x: x + offset.xOffset, y: y + offset.yOffset };
  }
  return { x, y };
}

function getGridOffset(
  coordinatePairs: { id: string; x: number; y: number }[],
  grid: string[][]
): { xOffset: number; yOffset: number } | null {
  const offsets = coordinatePairs.map(({ id, x, y }) => {
    // find x,y for the given id in the grid
    const { x: gridX, y: gridY } = findPositionInGrid(grid, id);

    const xOffset = x - gridX;
    const yOffset = y - gridY;

    return [xOffset, yOffset];
  });
  console.log({ offsets });
  const isValid = offsets.every(([xOffset, yOffset]) => xOffset === offsets[0][0] && yOffset === offsets[0][1]);
  return isValid ? { xOffset: offsets[0][0], yOffset: offsets[0][1] } : null;
}

function rotateGrid(grid: string[][]) {
  const n = grid.length;
  const rotated: string[][] = Array.from({ length: n }, () => Array(n).fill(''));
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      rotated[j][n - 1 - i] = grid[i][j];
    }
  }
  return rotated;
}

function flipGrid(grid: string[][]) {
  return grid.map((row) => row.reverse());
}

export function a(input: string) {
  const lines = input.split('\n');

  const connections = extractAllConnections(lines);
  const corner = getCorner(connections)!;
  const positions = [corner];

  do {
    const next = moveDiagonally(connections, positions.at(-1)!, positions.at(-2))!;
    positions.push(next);
  } while (connections[positions.at(-1)!].length !== 2);

  return +positions.at(Math.floor(positions.length / 2))!;
}

export function b(input: string, coordinates: string, numberPosition: string) {
  const lines = input.split('\n');
  const connections = extractAllConnections(lines);
  let grid = generateGrid(connections);
  const coordinatePairs = coordinates.split('\n').map((line) => {
    const [id, coords] = line.split(':');
    const [x, y] = coords.split(',').map(Number);
    return { id, x, y };
  });

  let gridOffset = getGridOffset(coordinatePairs, grid);
  let rotationCount = 0;
  while (!gridOffset) {
    if (rotationCount !== 3) {
      grid = rotateGrid(grid);
    } else {
      grid = flipGrid(grid);
    }
    if (rotationCount > 7) {
      throw new Error('Unable to find valid grid offset');
    }
    rotationCount++;
    gridOffset = getGridOffset(coordinatePairs, grid);
  }

  const position = findPositionInGrid(grid, numberPosition, gridOffset);
  return `${position.x},${position.y}`;
}

if (import.meta.main) {
  const input = fs.readFileSync(import.meta.dirname + '/input.txt');

  const bCoordinates = `1:47,30
2:29,59
3:56,35`;

  console.log(a(input.toString()));
  console.log(b(input.toString(), bCoordinates, '2026'));
}
