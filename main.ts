// BotArena bidding strategy (deterministic).
// How it chooses a bid: each moment is answered from that line alone.
// If a valid bid exists (ceiling strictly above the cost of 3 points per
// capacity unit of the order's size, and the order's size fits the capacity
// left), bid exactly one point above cost — the cheapest valid bid, so it
// wins every tie-break against any higher bid. Otherwise pass.
// No randomness, no clock, no state carried between moments, and the
// capacity on the line is trusted as-is (never a count kept by the bot).
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const COST_PER_UNIT = 3;

function decide(size: number, ceiling: number, capacity: number): string {
  const cost = COST_PER_UNIT * size;
  return ceiling > cost && size <= capacity ? String(cost + 1) : 'pass';
}

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = readdirSync(inDir).find((f) => f.endsWith('.in'));
if (!name) { process.stderr.write('no .in file in input dir\n'); process.exit(1); }
const id = name.slice(0, -'.in'.length);
const text = readFileSync(join(inDir, name), 'utf8');
const lines = text.split('\n');
const n = Number(lines[0]);
if (!Number.isInteger(n) || n < 0) { process.stderr.write('bad N\n'); process.exit(1); }
const out: string[] = [];
for (let i = 1; i <= n; i++) {
  const parts = (lines[i] ?? '').split(' ');
  const size = Number(parts[1]);
  const ceiling = Number(parts[2]);
  const capacity = Number(parts[3]);
  out.push(Number.isInteger(size) && Number.isInteger(ceiling) && Number.isInteger(capacity)
    ? decide(size, ceiling, capacity) : 'pass');
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, `${id}.out`), out.join('\n') + '\n');
