#!/usr/bin/env node
/**
 * sync-architecture-explorer.mjs — Live Codebase -> Architecture Explorer Telemetry Sync
 *
 * Scans the Integrum workspace on disk (zero external npm dependencies) and injects:
 *   - Per-crate LOC, source file counts, `#[test]` counts, `#![no_std]` / `#![forbid(unsafe_code)]` flags
 *   - Auto-promoted `"built"` status when watched planned crate/module paths appear on disk
 *   - Live verbatim source snippets + exact line numbers (`lines X-Y`) extracted by symbol anchor
 *
 * Injects between:
 *   /* @generated-arch-telemetry-start *\/ ... /* @generated-arch-telemetry-end *\/
 * inside `docs/architecture-explorer/index.html`.
 *
 * Usage:
 *   node scripts/sync-architecture-explorer.mjs
 *   node scripts/sync-architecture-explorer.mjs --install-hook   (optional: installs .git/hooks/pre-commit)
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const CORE_DIR = process.env.SYNMESH_CORE_DIR
  ? path.resolve(process.env.SYNMESH_CORE_DIR)
  : path.resolve(ROOT, '..', 'core');
const ANAMNESIS_DIR = process.env.ANAMNESIS_DIR
  ? path.resolve(process.env.ANAMNESIS_DIR)
  : path.resolve(ROOT, '..', 'Anamnesis');
const STRAMIN_DIR = process.env.STRAMIN_DIR
  ? path.resolve(process.env.STRAMIN_DIR)
  : path.resolve(ROOT, '..', 'Stramin');
const UMBAU_DIR = process.env.UMBAU_DIR
  ? path.resolve(process.env.UMBAU_DIR)
  : path.resolve(ROOT, '..', 'Umbau');
const CAIRNTAG_DIR = process.env.CAIRNTAG_DIR
  ? path.resolve(process.env.CAIRNTAG_DIR)
  : path.resolve(ROOT, '..', 'cairntag');

const GITHUB_ORG = 'https://github.com/synmesh';
const GITHUB_BRANCH = 'main';

function toGitHubUrl(relPath, { startLine, endLine, isDir } = {}) {
  const clean = String(relPath || '').replace(/^\/+/, '');
  let repo = 'ecosystem';
  let repoPath = clean;
  if (clean.startsWith('crates/') || clean.startsWith('mobile/')) {
    repo = 'core';
  } else if (clean === 'Anamnesis' || clean.startsWith('Anamnesis/')) {
    repo = 'Anamnesis';
    repoPath = clean === 'Anamnesis' ? '' : clean.slice('Anamnesis/'.length);
  } else if (clean === 'Stramin' || clean.startsWith('Stramin/')) {
    repo = 'Stramin';
    repoPath = clean === 'Stramin' ? '' : clean.slice('Stramin/'.length);
  } else if (clean === 'Umbau' || clean.startsWith('Umbau/')) {
    repo = 'Umbau';
    repoPath = clean === 'Umbau' ? '' : clean.slice('Umbau/'.length);
  } else if (clean === 'cairntag' || clean.startsWith('cairntag/')) {
    repo = 'cairntag';
    repoPath = clean === 'cairntag' ? '' : clean.slice('cairntag/'.length);
  }
  const trimmed = repoPath.replace(/^\/+|\/+$/g, '');
  if (!trimmed) {
    return `${GITHUB_ORG}/${repo}`;
  }
  const dirFlag = Boolean(isDir || clean.endsWith('/'));
  let url = `${GITHUB_ORG}/${repo}/${dirFlag ? 'tree' : 'blob'}/${GITHUB_BRANCH}/${trimmed}`;
  if (!dirFlag && startLine) {
    url += endLine && endLine !== startLine ? `#L${startLine}-L${endLine}` : `#L${startLine}`;
  }
  return url;
}

function resolveWorkspacePath(relPath) {
  if (relPath.startsWith('crates/') || relPath.startsWith('mobile/')) {
    return path.join(CORE_DIR, relPath);
  }
  if (relPath.startsWith('Anamnesis/')) {
    return path.join(ANAMNESIS_DIR, relPath.slice('Anamnesis/'.length));
  }
  if (relPath.startsWith('Stramin/')) {
    return path.join(STRAMIN_DIR, relPath.slice('Stramin/'.length));
  }
  if (relPath.startsWith('Umbau/')) {
    return path.join(UMBAU_DIR, relPath.slice('Umbau/'.length));
  }
  if (relPath.startsWith('cairntag/')) {
    return path.join(CAIRNTAG_DIR, relPath.slice('cairntag/'.length));
  }
  return path.join(ROOT, relPath);
}

function walkFiles(dirAbs, exts, out = []) {
  if (!fs.existsSync(dirAbs)) return out;
  for (const entry of fs.readdirSync(dirAbs, { withFileTypes: true })) {
    if (entry.name === 'target' || entry.name === 'node_modules' || entry.name === '.git' || entry.name === 'dist') {
      continue;
    }
    const full = path.join(dirAbs, entry.name);
    if (entry.isDirectory()) {
      walkFiles(full, exts, out);
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      out.push(full);
    }
  }
  return out;
}

function parseRootCargoMembers() {
  const cargoPath = path.join(CORE_DIR, 'Cargo.toml');
  if (!fs.existsSync(cargoPath)) return [];
  const raw = fs.readFileSync(cargoPath, 'utf8');
  const m = raw.match(/members\s*=\s*\[([\s\S]*?)\]/);
  if (!m) return [];
  return [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]);
}

function scanCrate(baseDir, relDir) {
  const absDir = path.join(baseDir, relDir);
  if (!fs.existsSync(absDir)) return null;
  const srcFiles = walkFiles(path.join(absDir, 'src'), ['.rs']);
  const testFiles = walkFiles(path.join(absDir, 'tests'), ['.rs']);
  const allRs = [...srcFiles, ...testFiles];

  let loc = 0;
  let testFnCount = 0;
  let noStd = false;
  let forbidUnsafe = false;

  for (const f of allRs) {
    const content = fs.readFileSync(f, 'utf8');
    loc += content.split('\n').length;
    const tests = content.match(/#\[\s*(?:tokio::)?test(?:\s*\([^)]*\))?\s*\]/g);
    if (tests) testFnCount += tests.length;
    if (f.includes(`${path.sep}src${path.sep}`)) {
      if (/#!\[no_std\]/.test(content)) noStd = true;
      if (/#!\[forbid\(unsafe_code\)\]/.test(content)) forbidUnsafe = true;
    }
  }

  return {
    name: path.basename(relDir),
    relDir,
    rsFiles: allRs.length,
    srcFiles: srcFiles.length,
    testFiles: testFiles.length,
    loc,
    testFnCount,
    noStd,
    forbidUnsafe,
    modules: srcFiles.map((f) => path.relative(path.join(absDir, 'src'), f)).sort(),
  };
}

function scanMobileDir(relDir, exts) {
  const absDir = path.join(CORE_DIR, relDir);
  const files = walkFiles(absDir, exts);
  let loc = 0;
  for (const f of files) {
    loc += fs.readFileSync(f, 'utf8').split('\n').length;
  }
  return { relDir, fileCount: files.length, loc };
}

function dedent(lines) {
  const nonEmpty = lines.filter((l) => l.trim().length > 0);
  if (nonEmpty.length === 0) return lines.join('\n');
  const minIndent = Math.min(...nonEmpty.map((l) => (l.match(/^ */) || [''])[0].length));
  return lines.map((l) => l.slice(minIndent)).join('\n');
}

function extractSnippet({ relPath, anchor, headerComment, startOffset = 0, maxLines = 18 }) {
  const absPath = resolveWorkspacePath(relPath);
  if (!fs.existsSync(absPath)) {
    return { ok: false, error: `Missing file: ${relPath}` };
  }
  const lines = fs.readFileSync(absPath, 'utf8').split('\n');
  const idx = lines.findIndex((line) => line.includes(anchor));
  if (idx === -1) {
    return { ok: false, error: `Anchor not found in ${relPath}: ${anchor}` };
  }

  const startIdx = Math.max(0, idx + startOffset);
  let endIdx = Math.min(lines.length - 1, startIdx + maxLines - 1);

  // Try to cleanly finish on a balanced brace block when scanning Rust/Swift structs, enums, or fns.
  let depth = 0;
  let sawOpen = false;
  for (let i = startIdx; i <= Math.min(lines.length - 1, startIdx + maxLines + 6); i++) {
    const line = lines[i];
    for (const ch of line) {
      if (ch === '{') {
        depth++;
        sawOpen = true;
      } else if (ch === '}') {
        depth--;
      }
    }
    if (sawOpen && depth === 0 && i >= idx) {
      endIdx = i;
      break;
    }
  }
  // Cap snippet height so inline node drawers remain crisp & readable.
  if (endIdx - startIdx + 1 > maxLines) {
    endIdx = startIdx + maxLines - 1;
  }

  const startLine = startIdx + 1;
  const endLine = endIdx + 1;
  const body = dedent(lines.slice(startIdx, endIdx + 1));
  const code = headerComment ? `${headerComment}\n${body}` : body;
  return {
    ok: true,
    file: `${relPath} (lines ${startLine}-${endLine})`,
    filePath: relPath,
    startLine,
    endLine,
    githubUrl: toGitHubUrl(relPath, { startLine, endLine }),
    code,
  };
}

function formatStatsLabel(crates, extra) {
  const parts = [];
  const totalFiles = crates.reduce((s, c) => s + (c?.rsFiles || 0), 0);
  const totalLoc = crates.reduce((s, c) => s + (c?.loc || 0), 0);
  const totalTests = crates.reduce((s, c) => s + (c?.testFnCount || 0), 0);
  if (totalFiles > 0) parts.push(`${totalFiles} .rs`);
  if (totalLoc > 0) parts.push(`${totalLoc.toLocaleString('en-US')} LOC`);
  if (totalTests > 0) parts.push(`${totalTests} #[test]`);
  if (crates.some((c) => c?.noStd)) parts.push('#![no_std]');
  else if (crates.some((c) => c?.forbidUnsafe)) parts.push('no unsafe');
  if (extra) parts.push(extra);
  return parts.join(' · ');
}

function anyExists(relPaths) {
  return relPaths.some((p) => fs.existsSync(resolveWorkspacePath(p)));
}

const SNIPPET_SPECS = {
  'svc-id': {
    relPath: 'crates/synmesh-core/src/identity.rs',
    anchor: 'pub struct DelegatedDevice',
    maxLines: 14,
    headerComment:
      '// [PLAIN ENGLISH] Every device gets its own delegated key under your permanent did:synmesh.\n' +
      '// If your phone is stolen, rotate_root() revokes the lost key in keylog.jsonl — zero central server!',
  },
  'svc-vault': {
    relPath: 'crates/synmesh-core/src/vault.rs',
    anchor: 'pub fn stripped_for_external_sync',
    maxLines: 10,
    headerComment:
      '// [PLAIN ENGLISH] Before any PhysicalEvent leaves your device over Synmesh, this strips\n' +
      '// local_biometrics (heart rate, cadence, raw trace) to None so private data never leaks!',
  },
  'svc-ipc': {
    relPath: 'crates/synmesh-host/src/lib.rs',
    anchor: 'pub struct CapabilityGrant',
    maxLines: 12,
    headerComment:
      '// [PLAIN ENGLISH] Each app receives only a narrow, revocable CapabilityGrant for exact Vault slices.\n' +
      '// Localhost :47291 rejects non-loopback Host headers with HTTP 421 to defeat DNS-rebinding!',
  },
  'svc-net': {
    relPath: 'crates/synmesh-core/src/resolver.rs',
    anchor: 'pub fn can_serve_waypoint_read',
    maxLines: 16,
    headerComment:
      '// [PLAIN ENGLISH] Before spending scarce LoRa airtime querying a Reticulum node,\n' +
      '// verify it advertises synmesh.waypoint.v1 and actually reaches or caches the target waypoint!',
  },
  'svc-nfc': {
    relPath: 'crates/cairntag-core/src/ndef_layout.rs',
    anchor: 'pub fn sign_slot',
    maxLines: 18,
    headerComment:
      '// [PLAIN ENGLISH] Signs a 100-byte visitor check-in slot bound to THIS chip\'s 7-byte silicon UID.\n' +
      '// verify_slot() catches Flipper Zero graffiti and self-healing overwrites tampered slots first!',
  },
  'svc-pos': {
    relPath: 'crates/cairntag-core/src/positioning.rs',
    anchor: 'pub struct TerrestrialFusionPriors',
    maxLines: 10,
    headerComment:
      '// [PLAIN ENGLISH] Fuses RF slant ranges (BT 6.0 CS, UWB, Wi-Fi FTM) with barometric altitude\n' +
      '// so 3 honest anchors produce a full 3D fix even with zero GPS satellites overhead!',
  },
  'svc-rf': {
    relPath: 'crates/cairntag-core/src/rf_regulations.rs',
    anchor: 'pub const fn etsi_869_high_power_subband',
    maxLines: 16,
    headerComment:
      '// [PLAIN ENGLISH] Legal German/EU ETSI EN 300 220 sub-band (869.40-869.65 MHz, 500 mW, 10% duty)!\n' +
      '// RX-only boot lockout prevents transmitting anywhere until country rules are locked.',
  },
  'svc-geo': {
    relPath: 'crates/cairnengine-core/src/geo_safety.rs',
    anchor: 'pub fn resolve(',
    maxLines: 10,
    headerComment:
      '// [PLAIN ENGLISH] Checks cached local .pmtiles v3 vector tiles FIRST for sub-meter accuracy,\n' +
      '// then falls back in < 5 µs to the bundled 4,879-polygon global OSM STR R-tree!',
  },
  'app-anamnesis': {
    relPath: 'Anamnesis/core/src/synmesh_bridge.rs',
    anchor: 'pub fn build_data_mule_give_event',
    maxLines: 14,
    headerComment:
      '// [PLAIN ENGLISH] Real-world Data Mule relays feed Anamnesis\'s 3rd "Give Back" Flame!\n' +
      '// Self-authored bundles earn 0 points so nobody can farm points in their bedroom.',
  },
  'app-cairnengine': {
    relPath: 'crates/cairnengine-core/src/dead_zone.rs',
    anchor: 'pub enum RecommendedNodeRole',
    maxLines: 10,
    headerComment:
      '// [PLAIN ENGLISH] Firmware auto-mutes noisy or redundant repeaters to QuietLeafDoNotRepeat\n' +
      '// so gamification ONLY ever improves real-world Reticulum coverage and bandwidth!',
  },
  'app-web-mob': {
    relPath: 'mobile/ios/Sources/CairnCoreNfcProvisioner.swift',
    anchor: 'let block16 = try await readFourPages',
    startOffset: -1,
    maxLines: 14,
    headerComment:
      '// [PLAIN ENGLISH] Atomic read-back verification gate BEFORE blowing irreversible OTP lock bits!',
  },
  'app-mimesis-w3d': {
    relPath: 'schemas/world3d-parametric.schema.json',
    anchor: '"KinematicDoorPortal": {',
    maxLines: 20,
    headerComment:
      '// [PLAIN ENGLISH] Parametric-first buildings/props/signs (files only when non-parametric!),\n' +
      '// procedural KinematicDoorPortal mechanics (walkable interiors or latched voids) & 4-tier priors!',
  },
  'svc-tok-stud': {
    relPath: 'scripts/sync-design-tokens.mjs',
    anchor: 'const brand = tokens.palette.brand;',
    maxLines: 14,
    headerComment:
      '// [PLAIN ENGLISH] Single-source DESIGN_TOKENS.json compiler generating CSS, Hyprland,\n' +
      '// Waybar, SwiftUI, Compose, Stramin tokens & Architecture Explorer live telemetry!',
  },
  'app-stramin': {
    relPath: 'Stramin/src/core/engine.js',
    anchor: 'function auditMockupBoard(doc, opts)',
    maxLines: 16,
    headerComment:
      '// [PLAIN ENGLISH] Flagship Stramin studio (logos, vector, UI/UX, sites & print) with Layer-1\n' +
      '// depth, Booleans, Synmesh LLM syn.i18n.v1 translation, Kanban links & Freenet/Reticulum export!',
  },
  'app-umbau': {
    relPath: 'Umbau/flora-studio/src/index.js',
    anchor: "export { simulateGrowth } from './growth.js'",
    maxLines: 14,
    headerComment:
      '// [PLAIN ENGLISH] Flagship Umbau parametric 3D studio (Characters, Flora, Worlds & Architecture)\n' +
      '// with Layer-1 drag-and-drop simplicity and per-element progressive physical/material depth!',
  },
  'app-workspace': {
    relPath: 'schemas/project-workspace.schema.json',
    anchor: '"rollupPolicy": {',
    maxLines: 14,
    headerComment:
      '// [PLAIN ENGLISH] Org/Department-owned Loro CRDT workspace bundle (Action Sheet <-> Board <->\n' +
      '// Timeline) with dynamic parent rollups & deterministic critical-path math (no AI summaries).',
  },
};

const TRACE_SNIPPET_SPECS = {
  'seal-tap:01': {
    relPath: 'crates/cairnengine-core/src/geo_safety.rs',
    anchor: 'pub fn resolve(',
    maxLines: 10,
  },
  'seal-tap:02': {
    relPath: 'crates/cairntag-core/src/ndef_layout.rs',
    anchor: 'pub fn sign_slot',
    maxLines: 18,
  },
  'seal-tap:03': {
    relPath: 'mobile/ios/Sources/CairnCoreNfcProvisioner.swift',
    anchor: 'let block16 = try await readFourPages',
    startOffset: -1,
    maxLines: 14,
  },
};

// Planned crate/module watch paths: auto-flips node status from "next" -> "built" on disk arrival!
const AUTO_BUILT_WATCHERS = {
  'svc-llm': ['crates/synmesh-llm', 'crates/synmesh-translate'],
  'app-holovia': ['crates/holovia-core', 'holovia/src'],
  'app-workspace': ['crates/synmesh-workspace', 'workspace-hub/src'],
  'app-navigator': ['crates/cairn-router', 'crates/cairnengine-router'],
  'app-mimesis-w3d': ['crates/cairn-world3d', 'crates/mimesis-core'],
};

export function syncArchitectureExplorer({ silent = false } = {}) {
  const hasCore = fs.existsSync(path.join(CORE_DIR, 'Cargo.toml'));
  const hasAnamnesis = fs.existsSync(path.join(ANAMNESIS_DIR, 'core'));
  if (!hasCore || !hasAnamnesis) {
    if (!silent) {
      const missing = [
        !hasCore ? `core (${CORE_DIR})` : null,
        !hasAnamnesis ? `Anamnesis (${ANAMNESIS_DIR})` : null,
      ].filter(Boolean);
      console.log(
        `  • Standalone mode: sibling repo(s) not checked out (${missing.join(', ')}) — preserving existing LIVE_REPO_TELEMETRY snapshot.`
      );
      console.log(
        '    Tip: run ./scripts/bootstrap-workspace.sh (or set SYNMESH_CORE_DIR / ANAMNESIS_DIR) to refresh live telemetry.'
      );
    }
    return null;
  }

  const members = parseRootCargoMembers();
  const crateStats = {};
  for (const rel of members) {
    const info = scanCrate(CORE_DIR, rel);
    if (info) {
      info.githubUrl = toGitHubUrl(rel, { isDir: true });
      crateStats[info.name] = info;
    }
  }

  const anamnesisInfo = scanCrate(ANAMNESIS_DIR, 'core');
  if (anamnesisInfo) {
    anamnesisInfo.githubUrl = toGitHubUrl('Anamnesis/core/', { isDir: true });
    crateStats['anamnesis-core'] = anamnesisInfo;
  }

  const iosStats = scanMobileDir('mobile/ios', ['.swift']);
  const androidStats = scanMobileDir('mobile/android', ['.kt', '.java']);
  const osmBinPath = path.join(CORE_DIR, 'crates/cairnengine-core/data/osm_admin_global_v1.bin.zz');
  const osmBinSizeMb = fs.existsSync(osmBinPath)
    ? (fs.statSync(osmBinPath).size / (1024 * 1024)).toFixed(2)
    : null;

  const rootTests = Object.values(crateStats)
    .filter((c) => c.relDir.startsWith('crates/'))
    .reduce((s, c) => s + c.testFnCount, 0);
  const rootLoc = Object.values(crateStats)
    .filter((c) => c.relDir.startsWith('crates/'))
    .reduce((s, c) => s + c.loc, 0);
  const rootRs = Object.values(crateStats)
    .filter((c) => c.relDir.startsWith('crates/'))
    .reduce((s, c) => s + c.rsFiles, 0);

  const pick = (...names) => names.map((n) => crateStats[n]).filter(Boolean);

  const nodeOverrides = {
    'dag-synmesh': {
      telemetryLabel: formatStatsLabel(pick('synmesh-core', 'synmesh-net', 'synmesh-host', 'synmesh-client')),
    },
    'dag-cairntag': {
      telemetryLabel: formatStatsLabel(pick('cairntag-core', 'cairntag-edge')),
    },
    'svc-id': { telemetryLabel: formatStatsLabel(pick('synmesh-core'), 'identity.rs') },
    'svc-vault': { telemetryLabel: formatStatsLabel(pick('synmesh-core'), 'vault.rs') },
    'svc-ipc': { telemetryLabel: formatStatsLabel(pick('synmesh-host', 'synmesh-client')) },
    'svc-net': { telemetryLabel: formatStatsLabel(pick('synmesh-core', 'synmesh-net')) },
    'svc-nfc': { telemetryLabel: formatStatsLabel(pick('cairntag-core'), 'ndef_layout.rs') },
    'svc-pos': { telemetryLabel: formatStatsLabel(pick('cairntag-core'), 'positioning.rs') },
    'svc-rf': { telemetryLabel: formatStatsLabel(pick('cairntag-core'), 'rf_regulations.rs') },
    'svc-geo': {
      telemetryLabel: formatStatsLabel(
        pick('cairnengine-core'),
        osmBinSizeMb ? `${osmBinSizeMb} MB R-tree` : null
      ),
    },
    'app-anamnesis': { telemetryLabel: formatStatsLabel(pick('anamnesis-core')) },
    'app-cairnengine': { telemetryLabel: formatStatsLabel(pick('cairnengine-core')) },
    'app-web-mob': {
      telemetryLabel: formatStatsLabel(
        pick('cairntag-edge', 'cairn-mobile-ffi'),
        `${iosStats.fileCount} Swift · ${androidStats.fileCount} Kt`
      ),
    },
  };

  let snippetFailures = 0;
  let snippetChecked = 0;
  for (const [nodeId, spec] of Object.entries(SNIPPET_SPECS)) {
    if (spec.relPath.startsWith('Stramin/') && !fs.existsSync(resolveWorkspacePath(spec.relPath))) {
      continue;
    }
    snippetChecked++;
    const res = extractSnippet(spec);
    if (!res.ok) {
      snippetFailures++;
      console.error(`  ✗ [${nodeId}] ${res.error}`);
      continue;
    }
    nodeOverrides[nodeId] = {
      ...(nodeOverrides[nodeId] || {}),
      file: res.file,
      filePath: res.filePath,
      startLine: res.startLine,
      endLine: res.endLine,
      githubUrl: res.githubUrl,
      code: res.code,
    };
  }

  const traceStepOverrides = {};
  for (const [traceKey, spec] of Object.entries(TRACE_SNIPPET_SPECS)) {
    snippetChecked++;
    const res = extractSnippet(spec);
    if (!res.ok) {
      snippetFailures++;
      console.error(`  ✗ [${traceKey}] ${res.error}`);
      continue;
    }
    traceStepOverrides[traceKey] = {
      file: res.file,
      filePath: res.filePath,
      startLine: res.startLine,
      endLine: res.endLine,
      githubUrl: res.githubUrl,
    };
  }

  for (const [nodeId, watchPaths] of Object.entries(AUTO_BUILT_WATCHERS)) {
    if (anyExists(watchPaths)) {
      nodeOverrides[nodeId] = {
        ...(nodeOverrides[nodeId] || {}),
        detectedStatus: 'built',
      };
    }
  }

  const payload = {
    schemaVersion: 1,
    generatedBy: 'scripts/sync-architecture-explorer.mjs',
    workspace: {
      crateCount: members.length,
      rootRsFiles: rootRs,
      rootLoc,
      rootTestFns: rootTests,
      anamnesisTestFns: anamnesisInfo?.testFnCount || 0,
      iosFiles: iosStats.fileCount,
      androidFiles: androidStats.fileCount,
      osmBinSizeMb,
    },
    crateStats,
    nodeOverrides,
    traceStepOverrides,
  };

  const explorerPath = path.join(ROOT, 'docs', 'architecture-explorer', 'index.html');
  if (!fs.existsSync(explorerPath)) {
    throw new Error(`Missing explorer file: ${explorerPath}`);
  }
  const html = fs.readFileSync(explorerPath, 'utf8');
  const startMarker = '/* @generated-arch-telemetry-start */';
  const endMarker = '/* @generated-arch-telemetry-end */';
  const sIdx = html.indexOf(startMarker);
  const eIdx = html.indexOf(endMarker);
  if (sIdx === -1 || eIdx === -1 || eIdx <= sIdx) {
    throw new Error(
      `Missing ${startMarker} / ${endMarker} markers in docs/architecture-explorer/index.html`
    );
  }

  // Prevent accidental </script> termination inside JSON strings.
  const jsonSafe = JSON.stringify(payload, null, 2).replace(/<\/script>/gi, '<\\/script>');
  const injected = `\n    const LIVE_REPO_TELEMETRY = ${jsonSafe};\n    `;
  const updated =
    html.slice(0, sIdx + startMarker.length) +
    injected +
    html.slice(eIdx);

  fs.writeFileSync(explorerPath, updated, 'utf8');

  if (!silent) {
    console.log(
      `  ✓ docs/architecture-explorer/index.html (live telemetry: ${members.length} crates · ${rootRs} .rs · ${rootLoc.toLocaleString('en-US')} LOC · ${rootTests} root #[test] · ${anamnesisInfo?.testFnCount || 0} Anamnesis #[test] · ${snippetChecked - snippetFailures}/${snippetChecked} live snippets)`
    );
  }
  if (snippetFailures > 0) {
    throw new Error(`${snippetFailures} snippet anchor(s) failed to match on disk.`);
  }
  return payload;
}

function installPreCommitHook() {
  const managedHeader = '# Auto-installed by: node scripts/sync-architecture-explorer.mjs --install-hook';

  const rootHookScript = `#!/usr/bin/env sh
${managedHeader}
# Keeps design tokens & Architecture Explorer live telemetry synced on every commit.
set -e
REPO_ROOT="$(git rev-parse --show-toplevel 2>/dev/null || pwd)"
if [ -f "$REPO_ROOT/scripts/sync-design-tokens.mjs" ]; then
  node "$REPO_ROOT/scripts/sync-design-tokens.mjs"
  git -C "$REPO_ROOT" add docs/architecture-explorer/index.html themes/ 2>/dev/null || true
fi
`;

  // 1. Write version-controlled .githooks/pre-commit
  const githooksDir = path.join(ROOT, '.githooks');
  fs.mkdirSync(githooksDir, { recursive: true });
  const sharedHookPath = path.join(githooksDir, 'pre-commit');
  fs.writeFileSync(sharedHookPath, rootHookScript, { encoding: 'utf8', mode: 0o755 });
  console.log('  ✓ Wrote .githooks/pre-commit (mode 0755)');

  // 2. Initialize root git repo if missing (no staging/commits), set core.hooksPath & fallback hook
  const rootGitDir = path.join(ROOT, '.git');
  if (!fs.existsSync(rootGitDir)) {
    execFileSync('git', ['init', '-b', 'main'], { cwd: ROOT, stdio: 'inherit' });
    console.log('  ✓ Initialized git repository at repo root (branch: main, no commits made)');
  }
  execFileSync('git', ['config', 'core.hooksPath', '.githooks'], { cwd: ROOT, stdio: 'inherit' });
  console.log('  ✓ Configured git core.hooksPath = .githooks');

  const fallbackHooksDir = path.join(rootGitDir, 'hooks');
  fs.mkdirSync(fallbackHooksDir, { recursive: true });
  const fallbackHookPath = path.join(fallbackHooksDir, 'pre-commit');
  fs.writeFileSync(fallbackHookPath, rootHookScript, { encoding: 'utf8', mode: 0o755 });
  console.log('  ✓ Installed fallback .git/hooks/pre-commit (mode 0755)');

  // 3. Install non-clobbering hook in sibling Anamnesis/.git/hooks if present
  const anamHooksDir = path.join(ANAMNESIS_DIR, '.git', 'hooks');
  if (fs.existsSync(anamHooksDir)) {
    const anamHookPath = path.join(anamHooksDir, 'pre-commit');
    const canWrite =
      !fs.existsSync(anamHookPath) ||
      fs.readFileSync(anamHookPath, 'utf8').includes(managedHeader);
    if (canWrite) {
      const anamHookScript = `#!/usr/bin/env sh
${managedHeader}
# Keeps root design tokens, Anamnesis ecosystem mirror & Architecture Explorer synced.
set -e
ANAM_ROOT="$(git rev-parse --show-toplevel 2>/dev/null || pwd)"
if [ -f "$ANAM_ROOT/../ecosystem/scripts/sync-design-tokens.mjs" ]; then
  node "$ANAM_ROOT/../ecosystem/scripts/sync-design-tokens.mjs"
  git -C "$ANAM_ROOT" add docs/ecosystem/ 2>/dev/null || true
fi
`;
      fs.writeFileSync(anamHookPath, anamHookScript, { encoding: 'utf8', mode: 0o755 });
      console.log('  ✓ Installed Anamnesis/.git/hooks/pre-commit (mode 0755)');
    } else {
      console.log('  • Skipped Anamnesis/.git/hooks/pre-commit (existing custom hook preserved)');
    }
  }
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  if (process.argv.includes('--install-hook')) {
    installPreCommitHook();
  }
  console.log('Syncing Integrum Architecture Explorer live codebase telemetry...');
  syncArchitectureExplorer();
  console.log('Done.');
}
