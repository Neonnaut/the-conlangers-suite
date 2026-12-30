import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { build } from 'tsdown';
import { afterAll, beforeAll, it, expect } from 'vitest';

const dir = mkdtempSync(join(process.cwd(), '.nesca-cli-'));
const rule = join(dir, 'rule.txt');
const cli = join(dir, 'nesca.mjs');

beforeAll(async () => {
   writeFileSync(rule, 'stage:\n  k -> p\n');
   await build({ entry: ['bin/src/nesca.ts'], outDir: dir, clean: false, dts: false });
});

afterAll(() => rmSync(dir, { recursive: true, force: true }));

it.each(['--iw', '--input_words'])('transforms words passed with %s', (flag) => {
   const output = execFileSync(process.execPath, [cli, rule, flag, 'kito karo'], {
      encoding: 'utf8',
      stdio: 'pipe'
   });
   expect(output).toBe('paro pito');
});
