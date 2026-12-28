# Contributing to the `synmesh` Open Ecosystem

Thank you for helping build free, local-first, human-authored technology for everyone!

> **Git Workflow & 5-Repo Map:** See [`GIT_WORKFLOW.md`](./GIT_WORKFLOW.md) for our Codeberg-primary (`https://codeberg.org/synmesh`) + GitHub-mirror workflow, branching rules, and local multi-repo setup.

---

## 1. Strict Human-First Creative Ethos (`AGENTS.md` Rule #1)

* **100% Human Creativity:** Every piece of art, 3D model, texture, icon, passport stamp, music track, sound effect, lore entry, Spot Note, and course must be **100% human-created** (`CC-BY-SA-4.0` or `CC0-1.0`). Zero AI-generated creative assets are accepted.
* **Equal Recognition:** Artists, cartographers, writers, hardware testers, translators, field seeders, and coders receive equal first-class credit via `Co-authored-by:` commit trailers and `CONTRIBUTORS.md`.

---

## 2. Software, Firmware & Open-Hardware Licensing

By submitting a contribution to any repository in the `synmesh` org, you confirm that you have the right to contribute the work and agree to license it under the ecosystem's open licenses:

* **All Software, Libraries, Mobile/Desktop Apps & Firmware (`core`, `Anamnesis`, `holovia-studios`, `cairntag/qr-sheet-studio`):**
  * Licensed under the **GNU Affero General Public License v3.0 or later (`AGPL-3.0-or-later`)** ([`LICENSE`](./LICENSE)), **together with the narrow copyleft-preserving [App Store Section 7 Additional Permission](./APP_STORE_ADDITIONAL_PERMISSION.md)** so 100%-open-source builds (whose full `AGPL-3.0-or-later` source is published publicly) can also reach everyday users on platform app stores without surrendering copyleft protection.
* **Open Hardware Schematics, PCBs & Mechanical CAD (`cairntag`):**
  * Licensed under **`CERN-OHL-S-2.0`** (CERN Open Hardware Licence Version 2 — Strongly Reciprocal).
* **Protocol Specifications, Documentation & Human Creative Works:**
  * Licensed under **`CC-BY-SA-4.0`** (JSON Schemas in [`schemas/`](./schemas/) dual-licensed **`CC0-1.0` / `AGPL-3.0-or-later`** for frictionless validation).

---

## 3. Central Developer Orientation Map (Required When Adding New Pieces)

Our interactive **[Architecture Explorer (`docs/architecture-explorer/index.html`)](./docs/architecture-explorer/index.html)**—paired with **[`ECOSYSTEM_MAP.md`](./ECOSYSTEM_MAP.md)**—is the **central human-developer orienting source of truth** for the entire ecosystem.

* **Pull Request Rule:** Whenever a change across any repo adds, renames, splits, or promotes a crate, service, app, hardware target, or cross-module data flow, please update in `ecosystem`:
  1. [`docs/architecture-explorer/index.html`](./docs/architecture-explorer/index.html) (`DAG_NODES`, `DAG_EDGES`, `KANBAN_CARDS`, and `TRACES`),
  2. [`scripts/sync-architecture-explorer.mjs`](./scripts/sync-architecture-explorer.mjs) (`SNIPPET_SPECS` / `AUTO_BUILT_WATCHERS` if adding a live code anchor or crate watcher), and
  3. [`ECOSYSTEM_MAP.md`](./ECOSYSTEM_MAP.md).
* Live crate counts, LOC, `#[test]` counts, verbatim source snippets, and design tokens refresh automatically when you run `node scripts/sync-design-tokens.mjs` (safe in standalone mode too — it preserves cached telemetry when sibling repos aren't checked out!).

---

## 4. Running Verification Locally

```bash
# In ecosystem/: sync design tokens & Explorer (plus live snippets if core/ and Anamnesis/ are siblings)
node scripts/sync-design-tokens.mjs

# Optional one-time setup: auto-run sync on every git commit (.githooks/pre-commit)
node scripts/sync-architecture-explorer.mjs --install-hook

# Optional full-stack verification when sibling repos are checked out via ./scripts/bootstrap-workspace.sh:
cargo check --manifest-path ../core/Cargo.toml -p cairntag-core --no-default-features --offline
cargo test --manifest-path ../core/Cargo.toml --workspace --offline
cargo test --manifest-path ../Anamnesis/Cargo.toml -p anamnesis-core --offline
```
