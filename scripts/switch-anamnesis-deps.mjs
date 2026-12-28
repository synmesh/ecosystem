#!/usr/bin/env node
/**
 * switch-anamnesis-deps.mjs — Toggle Anamnesis/core/Cargo.toml between:
 *   --local                 Sibling workspace paths (`../../core/crates/...`)
 *   --remote --tag <vX.Y.Z> Pinned Codeberg Git tag (`https://codeberg.org/synmesh/core.git`)
 *
 * Usage:
 *   node scripts/switch-anamnesis-deps.mjs --remote --tag v0.1.0
 *   node scripts/switch-anamnesis-deps.mjs --local
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const ANAMNESIS_DIR = process.env.ANAMNESIS_DIR
  ? path.resolve(process.env.ANAMNESIS_DIR)
  : path.resolve(ROOT, '..', 'Anamnesis');
const CARGO_TOML = path.join(ANAMNESIS_DIR, 'core', 'Cargo.toml');

const args = process.argv.slice(2);
const mode = args.includes('--remote') ? 'remote' : args.includes('--local') ? 'local' : null;
const tagIdx = args.indexOf('--tag');
const tag = tagIdx !== -1 ? args[tagIdx + 1] : null;
const repoUrl = 'https://codeberg.org/synmesh/core.git';

if (!mode || (mode === 'remote' && !tag)) {
  console.error('Usage:');
  console.error('  node scripts/switch-anamnesis-deps.mjs --remote --tag v0.1.0');
  console.error('  node scripts/switch-anamnesis-deps.mjs --local');
  process.exit(1);
}

if (!fs.existsSync(CARGO_TOML)) {
  console.error(`Missing Anamnesis Cargo.toml at: ${CARGO_TOML}`);
  process.exit(1);
}

let content = fs.readFileSync(CARGO_TOML, 'utf8');

const cairntagRe = /^cairntag-core\s*=\s*\{[^}]+\}\s*$/m;
const synmeshRe = /^synmesh-core\s*=\s*\{[^}]+\}\s*$/m;

if (!cairntagRe.test(content) || !synmeshRe.test(content)) {
  console.error('Could not find cairntag-core / synmesh-core entries in Anamnesis/core/Cargo.toml');
  process.exit(1);
}

if (mode === 'remote') {
  content = content
    .replace(
      cairntagRe,
      `cairntag-core = { git = "${repoUrl}", tag = "${tag}", features = ["std"] }`
    )
    .replace(
      synmeshRe,
      `synmesh-core = { git = "${repoUrl}", tag = "${tag}" }`
    );
  fs.writeFileSync(CARGO_TOML, content, 'utf8');
  console.log(`✓ Switched Anamnesis/core/Cargo.toml to pinned tag ${tag} (${repoUrl})`);
  console.log('  Tip for local cross-repo hacking (gitignored):');
  console.log(`    cp "${path.join(ANAMNESIS_DIR, '.cargo/config.local.example.toml')}" "${path.join(ANAMNESIS_DIR, '.cargo/config.toml')}"`);
} else {
  content = content
    .replace(
      cairntagRe,
      `cairntag-core = { path = "../../core/crates/cairntag-core", features = ["std"] }`
    )
    .replace(
      synmeshRe,
      `synmesh-core = { path = "../../core/crates/synmesh-core" }`
    );
  fs.writeFileSync(CARGO_TOML, content, 'utf8');
  console.log('✓ Switched Anamnesis/core/Cargo.toml to sibling path dependencies (../../core/crates/...)');
}
