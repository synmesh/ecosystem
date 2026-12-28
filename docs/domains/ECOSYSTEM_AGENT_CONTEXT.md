# Integrum Ecosystem Agent Context (Drop-In `AGENTS.md` Brief for New App Repos)

> Copy this file into the new app repository (e.g. `AGENTS.md` or `docs/ECOSYSTEM_AGENT_CONTEXT.md`) so coding agents build seamlessly against the **Integrum** ecosystem (**Holovia**, **Anamnesis**, **Synmesh**, **the Vault**, **the Mailbox**, and **the Integrum Key**) from day one.

---

## 1. What Ecosystem This App Belongs To

This app is a first-class citizen in the **Integrum Open Ecosystem**:
* **Your Virtual Home (Holovia)** is the spatial hub (Door buttons switch active **Neighborhoods**, **the Mailbox** holds DMs/NPC letters/newsletters, **Bulletin Board** holds community events, **Reading Nook** enters the private **Anamnesis Library**, and the **Virtual Watch/HUD** spawns **Portals** to other apps).
* **Supported Surfaces:** `vr`, `ar`, `desktop`, `mobile`, `watch`. Every app declares which surfaces it supports and hands off seamlessly between 3D/VR/AR and 2D Phone/Watch/Desktop.
* **This App's Role:** *(Fill in 1–2 sentences, e.g., "An open INTVL-style GPS territory & multi-surface fitness game that feeds the user's Unified Fitness Profile.")*

---

## 2. Non-Negotiable Ecosystem Rules

1. **Zero Login / Zero CLI for End Users:** Never build a separate username/password wall. Bootstrap **the Integrum Key** (`did:key`), `archiveRoot`, and `userStateRoot` from the local **Synmesh Bridge** (`http://127.0.0.1:47291/api/v1/synmesh/handoff`) or OS `integrum.json` (plus QR pairing over **Synmesh** / `iroh` for Mobile/Watch/Standalone VR/AR).
2. **Central Design Tokens & Neighborhood Themes:** Derive default colors, radii, typography, and motion from [`DESIGN_TOKENS.json`](../../DESIGN_TOKENS.json) (Electric Cyan `#17e8e2`, Hot Magenta `#f42eb1`, Cosmic Purple `#cc00ff`, Deep Ink `#07060d`, frosted dark `#080711`). When viewing a **Neighborhood**, apply that Neighborhood's custom colorscheme by default unless the user has enabled a personal theme override. Never hardcode ad-hoc palettes.
3. **Human-First Ethos:** Zero AI-generated art, 3D models, textures, music, sound effects, or lore.
4. **Non-Toxic Progression:** No RNG loot boxes, no paywalls on earned progress, and always include rest/recovery buffers (matching the 72-hour **Anamnesis Flame** buffer) plus inclusive accessibility modes (`standard`, `wheelchair`, `seated`, `low_impact`).
5. **Local-Only Biometrics & GPS Privacy:** Heart rate, weight, body-tracking pose, and raw GPS tracks stay strictly on-device / user-controlled. Only opt-in summaries (e.g., territory claimed, workout completed) ever post to Neighborhoods or `posts.jsonl`.
6. **Self-Healing Errors:** Every error must explain what happened in plain English, offer a 1-click auto-fix where possible, and tuck raw diagnostics into a copyable drawer.

---

## 3. Core Technical Contracts

* **App Manifest:** Ship `integrum-app.json` declaring `appId`, `surfaces`, `launchUri` (`integrum://app/<appId>`), and `capabilities`.
* **Portals & Party Handoff:** Support `integrum://app/<appId>/join?ticket=<PortalTicket>` so friends can step through a portal together keeping their **Integrum Key** (`did:key`), party, and VRM 1.0 / glTF 2.0 avatar, and offer a return action to `context.returnUri`.
* **Unified Activity Log (the Vault):** Emit idempotent, append-only events (`id` + `dedupeKey`) to `fitness.jsonl` / `events.jsonl` in **the Vault** via `/api/v1/events` (or offline local outbox) so *any* tracker, GPS game, AR overlay, or VR workout contributes to **one Unified Fitness Profile**.
* **the Mailbox & Social Sync:** Friend DMs, **Holovia** NPC check-ins, and Neighborhood announcements flow through **the Mailbox** (`mailbox.jsonl`) and `posts.jsonl` so 2D phone messages and 3D Home Mailboxes stay in sync.
