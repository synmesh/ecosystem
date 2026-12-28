# Coding Agent Context & Non-Negotiable Ecosystem Rules (`AGENTS.md`)

> Read this file **first** in every coding or architecture session. Also read [`ECOSYSTEM_MAP.md`](./ECOSYSTEM_MAP.md), [`docs/architecture-explorer/index.html`](./docs/architecture-explorer/index.html) (central human-developer orienting source of truth), [`Anamnesis/VISION.md`](https://codeberg.org/synmesh/Anamnesis/src/branch/main/VISION.md), [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md), [`DESIGN_TOKENS.json`](./DESIGN_TOKENS.json), [`specs/README.md`](./specs/README.md), and [`GIT_WORKFLOW.md`](./GIT_WORKFLOW.md).

---

## 1. Rule #1 — Strict AI vs. Human Creative & Design Boundary

* **AI writes code, cryptography, networking plumbing, and data schemas. Humans own ALL content, art, lore, and product/UI design.**
* **Zero AI-generated creative assets:** Never generate or commit AI art, 3D models, textures, icons, music, sound effects, lore, or course content.
* **Design Suggestions vs. Implementation:**
  * You **MAY** suggest UX, layout, or feature ideas conversationally (e.g., *"Want to put a corner QR code on the stamp card?"*).
  * You **MUST NEVER** implement or hardcode unapproved UI layouts, visual designs, or product flows without **explicit human instructions, descriptors, and a mockup** (even a back-of-napkin sketch)—beyond applying the already-established tokens and rules in [`DESIGN_TOKENS.json`](./DESIGN_TOKENS.json) and [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md).

---

## 2. Network & Architecture Ground Truth ("Decentralized-First, Graceful Internet Fallback")

Do not pendulum-swing between "pure Web 2.0" and "pretend the internet doesn't exist on Day 1." Hold the exact engineering reality:

1. **Decentralized-First Order, Day-1 Internet Fallback:**
   * At initial launch, there will be **one founder Freenet seed server** and **almost zero deployed Reticulum radio mesh density** (Reticulum takes time to grow).
   * Therefore, every client **MUST** try decentralized paths first (**On-chip NFC + local Vault** → **Reticulum `RNS`/`LXMF`** if present → **Freenet contracts + `iroh` QUIC P2P**, bootstrapping off the founder's seed node → **HTTPS static/seed fallback**), using **identical self-certifying `Ed25519`-signed payloads** so internet fallback works seamlessly on Day 1 and naturally fades out as Freenet & Reticulum peers grow—with zero format migrations or server lock-in.
2. **Keep Each Transport in Its Exact Role:**
   * **Reticulum (`RNS` / `LXMF`):** Primary mesh addressing (`128-bit` hashes), off-grid packets, Data Mule relays, weather beacons, and **Mailbox** (`LXMF`) messaging over LoRa, Wi-Fi HaLow, BLE, LAN, and overlays.
   * **Freenet:** Serverless persistent WASM contracts (`syn.*`) and Smart Seed Banks.
   * **`iroh` QUIC (+ WebRTC):** Direct encrypted P2P streams (live spatial voice, VR sessions, Party Portals, device sync, `iroh-blobs` bulk assets).
   * **`LocalSend`:** **ONLY** same-room LAN AirDrop file/artifact transfer (never wide-area P2P or messaging).
3. **`cairntag.org/<id>` Must Hook Strangers With `< 10s` Magic:**
   * Never turn `cairntag.org/<id>` into a dead *"Download our app"* wall, and never make DNS/web servers the ecosystem's central authority.
   * Its exact job is the **`< 10 second` zero-login, zero-app-store magic hook** for strangers discovering a `CairnTag` in the wild (Spot Card + 1-tap visit/stamp reward) + camera/HTTPS backup.
4. **All Software & Firmware Is `AGPL-3.0-or-later`** (Open Hardware: `CERN-OHL-S-2.0`; zero logins, zero paywalls, `< 2 minute` first win, zero CLI for end users, 72-hour non-toxic rest buffer).

---

## 3. Rule #3 — Keep the Central Developer Orientation Map Up to Date

* [`docs/architecture-explorer/index.html`](./docs/architecture-explorer/index.html) (paired with [`ECOSYSTEM_MAP.md`](./ECOSYSTEM_MAP.md)) is the **central human-developer orienting source of truth** showing how every crate, service, app, hardware tier, and data flow connects—plus live annotated source code.
* **Mandatory Whenever Adding or Promoting Pieces:** If a change adds, renames, splits, or promotes a crate, backbone service, app, hardware target, or cross-module data flow:
  1. Update [`docs/architecture-explorer/index.html`](./docs/architecture-explorer/index.html) (`DAG_NODES`, `DAG_EDGES`, `KANBAN_CARDS`, and `TRACES` as applicable).
  2. Add/update its source snippet anchor or `AUTO_BUILT_WATCHERS` entry in [`scripts/sync-architecture-explorer.mjs`](./scripts/sync-architecture-explorer.mjs).
  3. Update [`ECOSYSTEM_MAP.md`](./ECOSYSTEM_MAP.md).
  4. Run `node scripts/sync-design-tokens.mjs` (also auto-run on commit once `node scripts/sync-architecture-explorer.mjs --install-hook` is installed) so design tokens, crate LOC/`#[test]` telemetry, and verbatim code snippets stay synced.
