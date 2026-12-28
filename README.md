# Open P2P Ecosystem (`synmesh`) — Core Specifications, Hub & Map

> **Mission:** Deliver **Apple-grade cross-device continuity and `< 2 minute` normie polish**—built 100% as **free open-source software (`AGPL-3.0-or-later`)**, local-first, zero-login, human-authored, and peer-to-peer mesh networked.

One portable self-certifying identity (**`did:synmesh`**), one local-first data store (**the Vault**), one encrypted P2P/mesh transport runtime (**Synmesh**), one modular 3D open metaverse (**Holovia**), and open physical world anchors (**CairnTag**)—working seamlessly across **Desktop, Mobile, Watch, AR, VR, and off-grid handhelds** with **zero corporate servers**.

> **Canonical Host:** [Codeberg (`codeberg.org/synmesh`)](https://codeberg.org/synmesh) · Automated mirrors & cross-platform Windows/macOS/Linux CI run on [GitHub (`github.com/synmesh`)](https://github.com/synmesh). See [`GIT_WORKFLOW.md`](./GIT_WORKFLOW.md).

---

## 1. The 5-Repository Ecosystem (Clone Only What You Need!)

| Repository | Language / License | What Lives There | Start Here If You Want To... |
| :--- | :--- | :--- | :--- |
| **[`ecosystem`](https://codeberg.org/synmesh/ecosystem)** *(this repo)* | Docs, JSON Schema, HTML · `CC-BY-SA-4.0` / `AGPL-3.0-or-later` | Normative [`specs/`](./specs/README.md), [`schemas/`](./schemas/), [`DESIGN_TOKENS.json`](./DESIGN_TOKENS.json), [`themes/`](./themes/), interactive [Architecture Explorer](./docs/architecture-explorer/index.html), domain & vision docs. | Understand the architecture, review protocol specs, customize themes, or plan new features. |
| **[`core`](https://codeberg.org/synmesh/core)** | Rust (`#![no_std]` + std) · Swift · Kotlin · `AGPL-3.0-or-later` | Shared 8-crate Cargo workspace (`cairntag-core`, `synmesh-*`, `cairntag-edge`, `cairnengine-core`, `cairn-mobile-ffi`) + `mobile/{ios,android}`. | Hack on cryptography, Reticulum/Freenet/`iroh` networking, offline OSM geo, or mobile NFC FFI. |
| **[`Anamnesis`](https://codeberg.org/synmesh/Anamnesis)** | Rust · Tauri/Svelte · Godot 4 · `AGPL-3.0-or-later` | Shipping `v1.2+` desktop app, browser extension & *Loci* spatial client: FSRS study, UDC library, local AI, *Give Back* flame. | Build the flagship desktop/spatial learning app or submit art, audio, and lore (no Git needed!). |
| **[`cairntag`](https://codeberg.org/synmesh/cairntag)** | Open Hardware · HTML/JS · `CERN-OHL-S-2.0` / `AGPL-3.0-or-later` | Passive NFC/QR coins, solar `TrailHead`/`BaseCamp` mesh specs, `CairnCompass`/`Explorer` guides, `qr-sheet-studio/`, seed templates. | Build hardware, seed physical `CairnTag` markers, or print weatherproof QR sticker sheets. |
| **[`holovia-studios`](https://codeberg.org/synmesh/holovia-studios)** | JS/Vite · Three.js · WASM · `AGPL-3.0-or-later` | Clean-room `character-studio/` (parametric VRM 1.0 avatars + hair + patterns) & `flora-studio/` (2,277 Solarpunk flora + VR splines). | Build web/3D character sculpting, botanical shaders, or zero-lock-in world exporters. |

*(Want all 5 repos cloned side-by-side in one folder? Run `./scripts/bootstrap-workspace.sh`.)*

---

## 2. How Everything Connects

> **Central Developer Orientation Map:** Open the interactive **[Architecture Explorer (`docs/architecture-explorer/index.html`)](./docs/architecture-explorer/index.html)** (desktop & mobile 2D data-flow graph with inline source code expansion, Kanban pipeline, and live theme lab) alongside **[`ECOSYSTEM_MAP.md`](./ECOSYSTEM_MAP.md)**. Whenever new crates, services, apps, or data flows are added, keep both updated (`node scripts/sync-design-tokens.mjs`).

```mermaid
flowchart LR
    subgraph VAULT["Local-First Core (The Vault)"]
        KEY["did:synmesh KeyLog & 4-Layer Recovery"]
        LOGS["events.jsonl · fitness.jsonl · mailbox.jsonl"]
        CRDT["Loro CRDTs (home.json · neighborhood.json)"]
        TOKENS["DESIGN_TOKENS.json"]
    end

    subgraph SYNMESH["Synmesh (Embedded-First P2P & Mesh Runtime)"]
        IPC["0600 OS Socket + Scoped Capabilities"]
        LAN["LocalSend LAN Handoff"]
        IROH["iroh QUIC (Direct E2EE P2P & Voice)"]
        MESH["Freenet Seed Banks + Reticulum/LXMF (HaLow & LoRa)"]
    end

    subgraph PILLARS["Flagship Ecosystem Pillars (100% AGPL-3.0)"]
        HOLOVIA["Holovia — Modular Open Metaverse (Social MVP First)"]
        ANAM["Anamnesis — FSRS Study, UDC Library & Open Tool Polish"]
        CAIRN_E["CairnEngine — Composable GPS Game Toolkit & Cartridges"]
        CAIRN_T["CairnTag — Passive NFC/QR Coins, Solar Mesh & Handhelds"]
    end

    VAULT --> SYNMESH
    SYNMESH <--> HOLOVIA
    SYNMESH <--> ANAM
    SYNMESH <--> CAIRN_E
    CAIRN_T <--> SYNMESH
    CAIRN_T <--> CAIRN_E
    CAIRN_T <--> ANAM
    HOLOVIA <-->|"Party Portals (synmesh://)"| CAIRN_E
    HOLOVIA <-->|"Reading Nook"| ANAM
```

---

## 3. Repository Layout (`ecosystem`)

```text
ecosystem/
├── README.md                              ← You are here
├── ECOSYSTEM_MAP.md                       ← Canonical live stack map (built vs. planned)
├── GIT_WORKFLOW.md                        ← 5-repo Codeberg-first + GitHub-mirror contributor guide
├── CONTRIBUTING.md · AGENTS.md · SECURITY.md
├── LICENSE · APP_STORE_ADDITIONAL_PERMISSION.md
├── DESIGN_TOKENS.json · DESIGN_SYSTEM.md  ← Single source of truth for visuals across all apps
├── themes/                                ← Generated CSS, Hyprland, Waybar, SwiftUI & Compose tokens
├── schemas/                               ← Draft 2020-12 JSON Schemas (machine-checkable contracts)
├── specs/                                 ← Normative Core Protocol v1.0 (01–05, Portals, SDK Guide)
├── docs/
│   ├── architecture-explorer/             ← Offline interactive explorer (publishable via Pages)
│   ├── domains/                           ← Holovia, Identity/Mailbox, Activity, Achievements, World Studio, Hardware Roadmap, Tool Polish
│   └── vision/                            ← Early vision spikes (CairnEngine, Mimesis)
└── scripts/
    ├── sync-design-tokens.mjs             ← Regenerates themes/ + Explorer telemetry
    ├── sync-architecture-explorer.mjs     ← Live crate/snippet scanner (--install-hook)
    ├── bootstrap-workspace.sh             ← Clones all 5 sibling repos in one command
    └── switch-anamnesis-deps.mjs          ← Toggles Anamnesis core deps (local path ↔ Codeberg tag)
```

---

## 4. Pick Your Lane (Where to Start in 5 Minutes)

### 🎮 A. Plug a Game or App into Portals, Avatars & the Vault
* Read **[THIRD_PARTY_SDK_GUIDE.md](./specs/THIRD_PARTY_SDK_GUIDE.md)**, **[PORTAL_AND_HANDOFF_SPEC.md](./specs/PORTAL_AND_HANDOFF_SPEC.md)**, **[WORLD_STUDIO_SPEC.md](./docs/domains/WORLD_STUDIO_SPEC.md)**, and the studio specs in **[holovia-studios](https://codeberg.org/synmesh/holovia-studios/src/branch/main/docs/)**.
* Validate your manifest, tickets, world scenes, and flora recipes against [`schemas/app-manifest.schema.json`](./schemas/app-manifest.schema.json), [`schemas/portal-ticket.schema.json`](./schemas/portal-ticket.schema.json), [`schemas/world-scene.schema.json`](./schemas/world-scene.schema.json), and [`schemas/flora-recipe.schema.json`](./schemas/flora-recipe.schema.json).
* Drop [`ECOSYSTEM_AGENT_CONTEXT.md`](./docs/domains/ECOSYSTEM_AGENT_CONTEXT.md) and [`DESIGN_TOKENS.json`](./DESIGN_TOKENS.json) into your repo so everything shares one design language and zero-login UX.

### 🔐 B. Hack on Rust P2P Networking, Cryptography & `Synmesh`
* Clone **[`synmesh/core`](https://codeberg.org/synmesh/core)** and start at **[specs/README.md](./specs/README.md)**:
  1. **[01 — Zero-Server Identity, Device Delegation & Lockout Prevention](./specs/01-identity-recovery-and-keys.md)**
  2. **[02 — Standalone Synmesh Runtime & Capability Security](./specs/02-standalone-synmesh-and-ipc.md)**
  3. **[03 — Vault CRDT Merge Semantics & Anti-Abuse](./specs/03-vault-sync-and-anti-abuse.md)**

### 🧭 C. Build Open Hardware, RISC-V Systems, Mesh Nodes, or Place `CairnTag` Markers
* Read **[HARDWARE_ROADMAP_AND_OPENNESS.md](./docs/domains/HARDWARE_ROADMAP_AND_OPENNESS.md)** for the 9-rung RISC-V hardware suite.
* Clone **[`synmesh/cairntag`](https://codeberg.org/synmesh/cairntag)** for `FIXED_TIERS_SPEC.md`, `HANDHELD_DEVICES_SPEC.md`, `EXPLORER_GEN1_BUILD_GUIDE.md`, and `qr-sheet-studio/`.
* Read **[04 — CairnTag NFC Security & Offline Keys](./specs/04-cairntag-nfc-security.md)** and **[05 — Waypoints, ID Preflight & Web Handoff](./specs/05-waypoints-and-web-handoff.md)**.

### 🌐 D. Build `Holovia` (Modular Metaverse) & Unified Activity Profiles
* **Social Continuum MVP:** **[ECOSYSTEM_ARCHITECTURE.md](./docs/domains/ECOSYSTEM_ARCHITECTURE.md)** & **[IDENTITY_MAILBOX_AND_SOCIAL.md](./docs/domains/IDENTITY_MAILBOX_AND_SOCIAL.md)**.
* **Movement, Learning & Trophies:** **[UNIFIED_ACTIVITY_AND_PROFILES.md](./docs/domains/UNIFIED_ACTIVITY_AND_PROFILES.md)** (`fitness.jsonl`), **[ACHIEVEMENTS_SPEC.md](./docs/domains/ACHIEVEMENTS_SPEC.md)**, **[DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md)**, and **[OPEN_SOURCE_POLISH_SPECS.md](./docs/domains/OPEN_SOURCE_POLISH_SPECS.md)**.
* **Early Vision Spikes:** **[CairnEngine](./docs/vision/CairnEngine/VISION.md)** & **[Mimesis](./docs/vision/Mimesis/README.md)**.

---

## 5. Core Values & Non-Negotiable Guardrails

1. **Zero Login, Zero Paywalls, First Win `< 2 Minutes`:** Never show an account signup screen, subscription gate, or CLI setup step to end users.
2. **Works with One App Installed:** Every app runs standalone on Day 1 and automatically joins one shared local Vault and `Synmesh` node when a second app arrives.
3. **Human-First Creative Ethos:** Zero AI-generated art, 3D models, textures, music, sound effects, or lore.
4. **Strict Local Privacy:** Raw GPS tracks and `localBiometrics` stay strictly on user-owned devices—never leaked to public feeds or relays.
5. **Non-Toxic & Inclusive by Design:** 72-hour rest/recovery buffer (no punitive streak resets), zero FOMO/RNG loot boxes, and first-class `standard`, `wheelchair`, `seated`, and `low_impact` parity.

---

## 6. Licensing (`100% Free Software`)

* **All Ecosystem Code, Runtimes, Engines & Firmware:** **[`AGPL-3.0-or-later`](./LICENSE)** + narrow copyleft-preserving **[App Store Section 7 Additional Permission](./APP_STORE_ADDITIONAL_PERMISSION.md)**.
* **Open Hardware Designs (`cairntag`):** **CERN-OHL-S-2.0** (strongly reciprocal open hardware).
* **Specifications & Documentation:** **CC BY-SA 4.0** (JSON Schemas in [`schemas/`](./schemas/) dual-licensed **CC0-1.0 / AGPL-3.0-or-later** for frictionless validation).
