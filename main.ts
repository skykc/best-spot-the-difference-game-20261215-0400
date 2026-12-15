// Pasar Malam Ledger hands itself in here. The game lives beside this
// file as plain static files (game/index.html plus its ES modules, no
// library, no network); this program copies game/ and screenshots/ into
// the output directory and writes dossier.json there with the vendored
// make.fun library, which is the summary the judge reads.
//
// Every path is resolved from this file's own location, never from the
// working directory, so the grader may start it from anywhere. Outside
// the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The output directory itself may be a mount point on the grader, so it
// is created if missing and only its contents are cleared, one by one.
mkdirSync(outputDir, { recursive: true });
for (const entry of readdirSync(outputDir)) {
  rmSync(join(outputDir, entry), { recursive: true, force: true });
}

cpSync(join(repoRoot, 'game'), join(outputDir, 'game'), { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });
}

// Caps the scorer enforces: at most 4 screenshots of 256 KiB each, the
// dossier text budget, and the game tree's file/byte/path limits.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(outputDir, 'dossier.json'), buildDossier(outputDir, caps));
  console.log('Pasar Malam Ledger: dossier written to', join(outputDir, 'dossier.json'));
} catch (err) {
  if (err instanceof DossierError) {
    console.error('Pasar Malam Ledger: no dossier written:', err.message);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
