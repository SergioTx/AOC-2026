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

export function b(input: string) {
  return 0;
}

if (import.meta.main) {
  const input = fs.readFileSync(import.meta.dirname + '/input.txt');

  console.log(a(input.toString()));
  console.log(b(input.toString()));
}
