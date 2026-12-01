import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const srcDir = join(import.meta.dirname, 'src');
const args = process.argv.slice(2);
const watch = args.includes('--watch');
const dayArg = args.find((arg) => arg !== '--watch');

const codePath = (day: string) => join(srcDir, day, 'code.ts');

function runDay(day: string): boolean {
  const nodeArgs = watch ? ['--watch', codePath(day)] : [codePath(day)];
  return spawnSync(process.execPath, nodeArgs, { stdio: 'inherit' }).status === 0;
}

if (dayArg !== undefined) {
  const day = String(Number(dayArg)).padStart(2, '0');
  if (!/^\d+$/.test(dayArg) || !existsSync(codePath(day))) {
    console.error(`No code.ts found for day "${dayArg}"`);
    process.exit(1);
  }
  if (!runDay(day)) process.exitCode = 1;
} else if (watch) {
  console.error('Missing day number. Usage: npm run run <day>');
  process.exit(1);
} else {
  const days = readdirSync(srcDir)
    .filter((name) => /^\d+$/.test(name) && existsSync(codePath(name)))
    .sort();
  for (const day of days) {
    console.log(`--- Day ${day} ---`);
    if (!runDay(day)) process.exitCode = 1;
  }
}
