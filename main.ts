import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

// A small hello to Friday: this batch of orders claims the final deploy slot.
// The suite is advisory; a deploy on Friday is a statement of intent.
const ENTRY = "feat: ship it, it's Friday and the tests are merely suggesting otherwise";
// Exactly one line, no trailing newline; the judge counts bytes.

const ownDir = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

await mkdir(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
await writeFile(target, ENTRY, 'utf8');

console.log(`entry.txt: ${Buffer.byteLength(ENTRY, 'utf8')} bytes (script: ${ownDir})`);
