#!/usr/bin/env node
// Rebuild the embedded tutorial bundle in electron_orbitals.html from tutorial/*.md.
//
// Each chapter entry is {file, title, md}:
//   file  - the Markdown file name (chapters are ordered by file name, 01 … 09)
//   title - the chapter's first-line "# N. Title" heading, without the "# "
//   md    - the file's full text
// The JSON keeps the bundle's "<\/" escaping so it cannot close the <script> early.
//
// Usage: node scripts/rebuild_bundle.mjs [--check]
//   --check  exit 1 (and write nothing) if the bundle is out of date.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const htmlPath = path.join(root, 'electron_orbitals.html');
const tutDir = path.join(root, 'tutorial');
const BUNDLE_RE = /(<script type="application\/json" id="tut-bundle">)([\s\S]*?)(<\/script>)/;

export function buildBundle(dir = tutDir) {
  const files = fs.readdirSync(dir).filter((f) => /^\d{2}-.*\.md$/.test(f)).sort();
  return files.map((file) => {
    const md = fs.readFileSync(path.join(dir, file), 'utf8');
    const m = md.match(/^# (.+)$/m);
    if (!m) throw new Error(`tutorial/${file} has no "# N. Title" heading`);
    return { file, title: m[1].trim(), md };
  });
}

export function serializeBundle(bundle) {
  return JSON.stringify(bundle).replace(/<\//g, '<\\/');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const html = fs.readFileSync(htmlPath, 'utf8');
  const m = html.match(BUNDLE_RE);
  if (!m) throw new Error('tut-bundle <script> not found in electron_orbitals.html');
  const json = serializeBundle(buildBundle());
  if (process.argv.includes('--check')) {
    if (json !== m[2]) {
      console.error('Embedded tutorial bundle is out of date: run node scripts/rebuild_bundle.mjs');
      process.exit(1);
    }
    console.log('Embedded tutorial bundle is up to date.');
  } else {
    fs.writeFileSync(htmlPath, html.replace(BUNDLE_RE, (_, a, _old, z) => a + json + z));
    console.log(`Rebuilt tut-bundle from ${buildBundle().length} chapters.`);
  }
}
