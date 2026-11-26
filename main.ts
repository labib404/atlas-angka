// Atlas Angka — the hand-in program for make.fun's national statistics site bounty (Node 22, standard library only).
//
// The site is the static folder app/ (HTML, CSS, ES modules, its data bundled in app/js/data/), with no build step
// and no network requests. This program packages it for the grader: app/ and screenshots/ go to the output folder,
// and dossier.json is written by the kit's vendored library, which must stay byte for byte as shipped.
//
//   mkdir out; MAKEFUN_OUTPUT_DIR=out node main.ts      (the grader uses /output)
//   node serve.ts                                       (preview at http://localhost:8080)

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repo = fileURLToPath(new URL('.', import.meta.url));
const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

/** Copy a folder of the repository into the output, creating it even when the source is missing. */
function handIn(folder: string): void {
  mkdirSync(join(output, folder), { recursive: true });
  if (existsSync(join(repo, folder))) cpSync(join(repo, folder), join(output, folder), { recursive: true });
}

mkdirSync(output, { recursive: true });
handIn('app');
handIn('screenshots');

// The gate's limits: up to 4 screenshots of 256 KiB, 993 entries and 16 MiB in app/, a 160 KiB source text.
writeFileSync(
  join(output, 'dossier.json'),
  buildDossier(output, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);
