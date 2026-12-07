// Runs automatically before `npm run build`.
// Removes stale static copies of build-generated routes so public/ never shadows src/pages/.
import { existsSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = fileURLToPath(new URL('..', import.meta.url));
const GENERATED = ['sitemap.xml', 'llms.txt', 'llms-full.txt', 'feeds/openai-products.jsonl'];

for (const name of GENERATED) {
  for (const [label, p] of [
    ['public', join(repoRoot, 'public', name)],
    ['repo root', join(repoRoot, name)],
  ]) {
    if (!existsSync(p)) continue;
    rmSync(p);
    console.log(`[prebuild] removed stale ${label}/${name} - src/pages/${name}.ts is generated at build time`);
  }
}
