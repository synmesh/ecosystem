# Git Workflow & Multi-Repo Guide (`synmesh` Org)

This ecosystem uses a **5-repo Codeberg-first Organization** (`https://codeberg.org/synmesh`) with automated **Push Mirrors to GitHub** (`https://github.com/synmesh`) for wider discovery and free **Windows / macOS / Linux** CI builds.

> **Why Codeberg primary?** Codeberg e.V. is a community-run German non-profit running Forgejo (`AGPL-3.0`), aligned with our free-software values and Europe's open-source ecosystem. Mirroring automatically to GitHub gives us free cross-platform release runners (especially Windows `.exe`/`.msi` and macOS `.dmg`) with zero vendor lock-in.

---

## 1. The 5 Repositories (+ Org Profile)

| Repo | Canonical URL | Purpose |
| :--- | :--- | :--- |
| **`.profile`** | `https://codeberg.org/synmesh/.profile` | Org landing page on Codeberg (`README.md`) & GitHub mirror (`.github/profile/README.md`). |
| **`ecosystem`** *(this repo)* | `https://codeberg.org/synmesh/ecosystem` | Front door, normative `specs/`, JSON `schemas/`, `DESIGN_TOKENS.json`, `themes/`, Architecture Explorer, domain & vision docs. |
| **`core`** | `https://codeberg.org/synmesh/core` | Shared Rust Cargo workspace (8 crates: `cairntag-core`, `synmesh-*`, `cairntag-edge`, `cairnengine-core`, `cairn-mobile-ffi`) + `mobile/{ios,android}`. |
| **`Anamnesis`** | `https://codeberg.org/synmesh/Anamnesis` | Flagship desktop app (Rust/Tauri/Svelte), browser extension, and Godot 4 spatial client (`v1.2+` history preserved). |
| **`cairntag`** | `https://codeberg.org/synmesh/cairntag` | Open hardware specs (`CERN-OHL-S-2.0`), field seeding guides, `qr-sheet-studio/`, future KiCad PCBs & enclosures. |
| **`holovia-studios`** | `https://codeberg.org/synmesh/holovia-studios` | Pure JS/Vite/WebGL/WASM creative studios (`character-studio/` & `flora-studio/`) + their specs & task lists. |

**Rule of thumb:** Only clone the repo(s) you're working on! You never need all 5 repos just to fix a typo in `cairntag` or work on a shader in `holovia-studios`.

---

## 2. Branching & Commit Flow (Simple Codeberg / GitHub Flow)

We skip heavy `develop`/`release/*` branches. Every repo uses:

1. **`main` is always green and deployable.** Direct pushes are reserved for maintainers; contributors open Pull Requests.
2. **Short-lived feature branches:**
   * `feat/<short-name>` — new feature or spec section
   * `fix/<short-name>` — bug fix or broken link fix
   * `docs/<short-name>` — documentation, guides, Architecture Explorer updates
   * `chore/<short-name>` — CI, dependencies, repo housekeeping
3. **Conventional Commits (readable history & easy changelogs):**
   * `feat(cairntag-core): add EU868 subband dwell check`
   * `fix(character-studio): handle missing portrait alpha`
   * `docs(specs): clarify 0xC2 forward-compat CBOR keys`
4. **Equal credit for non-code contributions:**
   Add `Co-authored-by: Name <email>` trailers for artists, writers, cartographers, field seeders, translators, and testers.
5. **Releases use semantic tags:**
   * `core`: `v0.1.0`, `v0.2.0`, ... (`Anamnesis` pins a `core` tag so builds stay reproducible!)
   * `Anamnesis`: `v1.2.0`, `v1.3.0`, ... (triggers cross-platform desktop + extension release builds on the GitHub mirror)

---

## 3. Working Across Multiple Repos Locally (Optional)

If you work across `ecosystem`, `core`, and `Anamnesis` at the same time, clone them side-by-side inside one parent folder:

```bash
git clone https://codeberg.org/synmesh/ecosystem.git
./ecosystem/scripts/bootstrap-workspace.sh   # clones core, Anamnesis, cairntag, holovia-studios as siblings
```

### Live Architecture Explorer & Token Sync
Inside `ecosystem/`:
* `node scripts/sync-design-tokens.mjs` regenerates `themes/*` and updates `docs/architecture-explorer/index.html`.
  * If sibling `../core` and `../Anamnesis` are present, it refreshes live crate LOC, `#[test]` counts, and verbatim source snippets (and mirrors `DESIGN_TOKENS.json` into `Anamnesis/docs/ecosystem/`).
  * If cloned standalone, it cleanly preserves the last committed `LIVE_REPO_TELEMETRY` snapshot.
* One-time pre-commit hook setup: `node scripts/sync-architecture-explorer.mjs --install-hook`.

### Local `Anamnesis` + `core` Development
* **Outside contributors** cloning `Anamnesis` alone build directly against the pinned `core` Git tag in `Anamnesis/core/Cargo.toml`.
* **Cross-repo developers** copy `Anamnesis/.cargo/config.local.example.toml` → `Anamnesis/.cargo/config.toml` (gitignored!) so Cargo transparently patches `cairntag-core` and `synmesh-core` to `../core/crates/...` without touching `Cargo.toml`.
* Maintainers can toggle `Anamnesis/core/Cargo.toml` between local path mode and pinned Codeberg tag mode via:
  ```bash
  node ecosystem/scripts/switch-anamnesis-deps.mjs --remote --tag v0.1.0
  node ecosystem/scripts/switch-anamnesis-deps.mjs --local
  ```

---

## 4. Mirroring & Cross-Platform Builds (Codeberg → GitHub)

1. Every push and tag lands on **Codeberg first** (`origin`).
2. Codeberg's **Push Mirror** automatically pushes commits & tags to **`github.com/synmesh/<repo>`** within moments.
3. **Forgejo Actions** (`.forgejo/workflows/`) runs fast Linux checks directly on Codeberg.
4. **GitHub Actions** (`.github/workflows/`) runs **Linux + macOS + Windows** CI and release packaging on the mirror — solving cross-platform builds without needing a local Windows machine.
5. **Codeberg Pages** serves `docs/architecture-explorer/` from the `pages` branch (or `synmesh/pages` repo), while `.github/workflows/pages.yml` mirrors it to GitHub Pages.

### Publishing the Architecture Explorer to Codeberg Pages
From inside `ecosystem/`:
```bash
git subtree push --prefix docs/architecture-explorer origin pages
```
*(In Codeberg: enable Pages in repo settings or map `docs.synmesh.org` via CNAME to `synmesh.codeberg.page`.)*

---

## 5. Future Sovereign Path (Radicle / Synmesh)

Keeping all docs, issues/templates, and CI definitions inside plain Git keeps the project 100% portable. When P2P code hosting (e.g., **Radicle** or native `synmesh`/Freenet Git mirroring) reaches zero-CLI usability for non-developers, we can add it as another mirror without rewriting history or moving communities overnight.
