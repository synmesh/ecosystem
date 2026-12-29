# Git Workflow & Multi-Repo Guide (`synmesh` Org)

This ecosystem uses a **6-repo GitHub Organization** (`https://github.com/synmesh`) with plain, portable Git so everything stays easy to mirror or self-host later if needed.

---

## 1. The 6 Repositories (+ Org Profile)

| Repo | URL | Purpose |
| :--- | :--- | :--- |
| **`.github`** | `https://github.com/synmesh/.github` | Org landing page (`profile/README.md`). |
| **`ecosystem`** *(this repo)* | `https://github.com/synmesh/ecosystem` | Front door, normative `specs/`, JSON `schemas/`, `DESIGN_TOKENS.json`, `themes/`, Architecture Explorer, domain & vision docs. |
| **`core`** | `https://github.com/synmesh/core` | Shared Rust Cargo workspace (8 crates: `cairntag-core`, `synmesh-*`, `cairntag-edge`, `cairnengine-core`, `cairn-mobile-ffi`) + `mobile/{ios,android}`. |
| **`Anamnesis`** | `https://github.com/synmesh/Anamnesis` | Flagship desktop app (Rust/Tauri/Svelte), browser extension, and Godot 4 spatial client (`v1.2+` history preserved). |
| **`cairntag`** | `https://github.com/synmesh/cairntag` | Open hardware specs (`CERN-OHL-S-2.0`), field seeding guides, `qr-sheet-studio/`, future KiCad PCBs & enclosures. |
| **`Umbau`** | `https://github.com/synmesh/Umbau` | Flagship unified parametric 3D creation studio (`character-studio/` & `flora-studio/` + specs/tasks; future architecture/world/physics modes). |
| **`Stramin`** | `https://github.com/synmesh/Stramin` | Flagship open design, logo, vector, UI/UX, site & print studio (`dist/index.html` single-file offline build). |

**Rule of thumb:** Only clone the repo(s) you're working on.

---

## 2. Branching & Commit Flow

Every repo uses simple GitHub Flow:

1. **`main` is always green and deployable.** Use Pull Requests for changes.
2. **Short-lived feature branches:** `feat/<name>`, `fix/<name>`, `docs/<name>`, `chore/<name>`.
3. **Conventional Commits:**
   * `feat(cairntag-core): add EU868 subband dwell check`
   * `fix(stramin): preserve SVG text hit boxes`
   * `docs(specs): clarify 0xC2 forward-compat CBOR keys`
4. **Equal credit for non-code contributions:** Add `Co-authored-by: Name <email>` trailers for artists, writers, cartographers, field seeders, translators, and testers.
5. **Releases use semantic tags:**
   * `core`: `v0.1.0`, `v0.2.0`, ... (`Anamnesis` pins a `core` tag so standalone builds stay reproducible)
   * `Anamnesis`: `v1.2.0`, `v1.3.0`, ... (triggers cross-platform desktop + extension release builds on GitHub Actions)

---

## 3. Working Across Multiple Repos Locally (Optional)

Clone the repos side-by-side inside one parent folder:

```bash
git clone https://github.com/synmesh/ecosystem.git
./ecosystem/scripts/bootstrap-workspace.sh   # clones core, Anamnesis, cairntag, Umbau, Stramin as siblings
```

### Live Architecture Explorer & Token Sync
Inside `ecosystem/`:
* `node scripts/sync-design-tokens.mjs` regenerates `themes/*`, syncs tokens & schema into `Stramin/`, rebuilds `Stramin/dist/index.html`, and updates `docs/architecture-explorer/index.html`.
* One-time pre-commit hook setup: `node scripts/sync-architecture-explorer.mjs --install-hook`.

### Local `Anamnesis` + `core` Development
* **Outside contributors** cloning `Anamnesis` alone build directly against the pinned `core` Git tag in `Anamnesis/core/Cargo.toml`.
* **Cross-repo developers** copy `Anamnesis/.cargo/config.local.example.toml` → `Anamnesis/.cargo/config.toml` (gitignored) so Cargo patches `cairntag-core` and `synmesh-core` to `../core/crates/...`.
* Toggle `Anamnesis/core/Cargo.toml` between local path mode and pinned GitHub tag mode via:
  ```bash
  node ecosystem/scripts/switch-anamnesis-deps.mjs --remote --tag v0.1.0
  node ecosystem/scripts/switch-anamnesis-deps.mjs --local
  ```

---

## 4. CI & Pages (GitHub Actions)

* **`.github/workflows/`** runs checks and cross-platform **Linux / macOS / Windows** builds.
* **GitHub Pages** serves `docs/architecture-explorer/` from `.github/workflows/pages.yml` at **`https://synmesh.github.io/ecosystem/`** (enable *Settings → Pages → Source: GitHub Actions*).

---

## 5. Future Sovereign Path

Keeping all docs, issues/templates, and CI definitions inside plain Git keeps the project 100% portable for future self-hosted Forgejo, Radicle, or native Synmesh/Freenet hosting.
