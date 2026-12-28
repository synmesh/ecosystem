# Third-Party & Cross-Engine Developer SDK Guide (`v1`)

> **Goal:** Let any developer build an app for the **Integrum** ecosystem—using **Godot, Unity, Unreal, Rust, Swift, Kotlin, Flutter, or Web/AR**—and plug seamlessly into **the Integrum Key**, **the Mailbox**, Neighborhoods, VRM avatars, Portals, and Activity Profiles via **Synmesh** and **the Vault**.

---

## 1. Choose Your Integration Path

| Your Stack | Recommended Path | How It Works |
| :--- | :--- | :--- |
| **Godot 4.8+** | Drop-in [`anamnesis_sdk.gd`](https://codeberg.org/synmesh/Anamnesis/src/branch/main/sdk/godot/anamnesis_sdk.gd) (or `anamnesis-core` GDExtension) | Connects to **Synmesh Bridge** (`:47291`) or reads **the Vault** (`<archiveRoot>`) directly. |
| **Unity / Unreal** | HTTP Client + VRM Importer (`UniVRM` / `VRM4U`) | Reads `integrum.json` / `:47291`, handles `integrum://` deep links, loads `avatars/<slug>/model.vrm`. |
| **Mobile & Watch (Swift / Kotlin / Flutter)** | Local Outbox + **Synmesh** (`iroh` / LAN Bridge, or `anamnesis-core` via UniFFI) | Buffers `fitness.jsonl` / `events.jsonl` offline and syncs with **Holovia** Home/Desktop automatically. |
| **AR Glasses / WebXR / PWA** | **Synmesh Bridge** HTTP/WebSocket + IndexedDB Outbox | Renders `DESIGN_TOKENS.json` (`arPassthrough`) overlays and flushes events to Desktop/Homelab. |
| **Rust / Bevy / Tauri** | Direct `anamnesis-core` Cargo dependency | Shares exact structs, FSRS, UDC, **Integrum Key** (`did:key`), and `events.jsonl` parsers with zero glue code. |

---

## 2. Synmesh Bridge API (`http://127.0.0.1:47291`)

### Core Endpoints
* `GET /api/v1/ping` — Health check, `appVersion`, `archiveRoot`.
* `GET /api/v1/synmesh/handoff` — Returns `activeUser`, `didKey`, `archiveRoot`, `userStateRoot`, `installedPluginIds`, and `handoffs`.
* `GET /api/v1/summary` — Unified streak, completed lessons, and **Anamnesis Flame** state.
* `POST /api/v1/events` — Append idempotent `LearningEvent`s (using `id` / `dedupeKey`).
* `GET /api/v1/holovia` — Load human-authored `world/holovia/` characters, locations, and story beats.
* `GET /api/v1/social/profile` & `GET/POST /api/v1/social/posts` — Read/publish `posts.jsonl` and Neighborhood channels.
* `POST /api/v1/plugins/telemetry` — Send spatial/tool practice events.

### Ecosystem Extension Endpoints (For Holovia Home Hub & Fitness/Portal Apps)
* `GET /api/v1/fitness/profile` & `POST /api/v1/fitness/events` — Read unified Fitness Profile and append `PhysicalEvent`s (`fitness.jsonl`).
* `GET /api/v1/mailbox` & `POST /api/v1/mailbox/send` — Read/send **the Mailbox** DMs, NPC letters, and Neighborhood newsletters.
* `POST /api/v1/portals/ticket` — Issue/verify a signed `PortalTicket` for launching `integrum://app/<appId>/join?ticket=...`.

---

## 3. Minimum Integration Checklist (To Feel "Apple-Seamless")

1. **Zero Login:** Resolve **the Integrum Key** (`did:key`) and `archiveRoot` from `:47291/api/v1/synmesh/handoff` or OS `integrum.json` on startup.
2. **Adopt `DESIGN_TOKENS.json`:** Use the shared palette, radii, and self-healing error pattern (or clearly document intentional theme overrides).
3. **Register `integrum-app.json` + `integrum://`:** Declare your supported surfaces (`vr`, `ar`, `desktop`, `mobile`, `watch`) and handle `PortalTicket` joins + `returnUri` exits.
4. **Emit Idempotent Events:** Buffer offline events locally with `id` + `dedupeKey` and flush to **the Vault** when connected.
5. **Respect Privacy & Ethos:** Keep `localBiometrics` and raw GPS coordinates on-device unless explicitly shared; use zero AI-generated creative art/lore and zero RNG/paywall mechanics.
