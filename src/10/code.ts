import fs from 'fs';

const ROBOT = '@';
const SHELTER = 'S';
const WALL = '#';
const EMPTY = '.';

function logMaze(maze: string[][]) {
  console.log(maze.map((row) => row.join('')).join('\n'));
}

function moveRobot(maze: string[][], x: number, y: number, steps: number): number {
  if (x < 0 || y < 0 || x >= maze.length || y >= maze[0].length) {
    return Infinity;
  }
  if (maze[x][y] === SHELTER) {
    console.log('-----> found shelter', steps);
    return steps;
  }
  if (maze[x][y] === WALL) return Infinity;
  if (maze[x][y] === ROBOT) return Infinity;
  if (maze[x][y] === EMPTY) {
    maze[x][y] = String(steps);
  } else if (isFinite(Number(maze[x][y]))) {
    if (Number(maze[x][y]) <= steps) return Infinity;
    maze[x][y] = String(steps);
  }

  const pathUp = moveRobot(maze, x, y + 1, steps + 1) ?? Infinity;
  const pathDown = moveRobot(maze, x, y - 1, steps + 1) ?? Infinity;
  const pathRight = moveRobot(maze, x + 1, y, steps + 1) ?? Infinity;
  const pathLeft = moveRobot(maze, x - 1, y, steps + 1) ?? Infinity;

  return Math.min(pathUp, pathDown, pathRight, pathLeft);
}

function getRobotMinPath(maze: string[][], x: number, y: number): number {
  console.log('----------------> Getting min path for robot at:', x, y);

  const pathUp = moveRobot(maze, x, y + 1, 1) ?? Infinity;
  const pathDown = moveRobot(maze, x, y - 1, 1) ?? Infinity;
  const pathRight = moveRobot(maze, x + 1, y, 1) ?? Infinity;
  const pathLeft = moveRobot(maze, x - 1, y, 1) ?? Infinity;

  logMaze(maze);

  return Math.min(pathUp, pathDown, pathRight, pathLeft);
}

function getMazeRouteLengthsSum(maze: string[][]): number {
  const clonedMaze = structuredClone(maze);
  const robotPositions = maze.flatMap((row, x) =>
    row.map((cell, y) => (cell === ROBOT ? [x, y] : null)).filter((x) => x != null)
  );
  return robotPositions.reduce((sum, [x, y]) => sum + getRobotMinPath(clonedMaze, x, y), 0);
}

export function a(input: string): number {
  const mazes = input.split('\n\n').map((maze) => maze.split('\n').map((line) => line.split('')));

  const total = mazes.reduce((acc, maze) => acc * getMazeRouteLengthsSum(maze), 1);

  return total;
}

export function b(input: string): number {
  return 0;
}

if (import.meta.main) {
  const input = fs.readFileSync(import.meta.dirname + '/input.txt');

  console.log(a(input.toString()));
  console.log(b(input.toString()));
}
