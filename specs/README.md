# Core Ecosystem Protocol Specification (`v1.0`)

> **Status:** Normative Draft (`v1.0`)  
> **Rule:** Keep the core protocol **tiny, boring, secure, and permanent** so an infinite variety of open-source and third-party apps can build on top without central servers or UX friction.

---

## 1. Core vs. Extensions Split

To rival Apple's Continuity without corporate servers or monolith bloat, the specification splits strictly into **Core Protocol (`v1.0`)** and **Domain / App Extensions**:

| Layer | Documents | Scope |
| :--- | :--- | :--- |
| **Core v1.0 (Normative)** | [01 — Identity, Recovery & Keys](./01-identity-recovery-and-keys.md)<br>[02 — Standalone Synmesh, IPC & Security](./02-standalone-synmesh-and-ipc.md)<br>[03 — Vault Sync, CRDTs & Anti-Abuse](./03-vault-sync-and-anti-abuse.md)<br>[04 — CairnTag NFC Security & Offline Keys](./04-cairntag-nfc-security.md)<br>[05 — Waypoints, ID Preflight & Web Handoff](./05-waypoints-and-web-handoff.md)<br>[06 — Organizations, Quorums & Departments](./06-organizations-and-departments.md)<br>[07 — Collaborative Workspaces, Edge Publishing & Portable Emojis](./07-collaborative-workspaces-and-edge-publishing.md)<br>[PORTAL_AND_HANDOFF_SPEC.md](./PORTAL_AND_HANDOFF_SPEC.md)<br>[DESIGN_TOKENS.json](../DESIGN_TOKENS.json) | Root + device key hierarchy, 4-layer zero-server lockout recovery, embedded-first single-app `synmesh` runtime, capability-secured local IPC, E2EE transport ladder, CRDT/JSONL Vault sync, hardened NFC tag cryptography, collision-preflighted composable waypoints, multi-steward org quorums & departments, decentralized collaborative workspaces & edge publishing, portable cross-social custom emojis, and cross-engine Portals. |
| **Schemas (Machine-Checkable)** | [`../schemas/*.schema.json`](../schemas/) | JSON Schema (Draft 2020-12) contracts for `keylog.jsonl`, `org-keylog-entry.schema.json`, `project-workspace.schema.json`, `emoji-pack.schema.json`, `synmesh-app.json`, `PortalTicket`, `MailboxEnvelope`, and `PhysicalEvent`. |
| **Domain Profiles & Extensions** | [Anamnesis/SPEC.md](https://github.com/synmesh/Anamnesis/blob/main/SPEC.md)<br>[UNIFIED_ACTIVITY_AND_PROFILES.md](../docs/domains/UNIFIED_ACTIVITY_AND_PROFILES.md)<br>[ACHIEVEMENTS_SPEC.md](../docs/domains/ACHIEVEMENTS_SPEC.md)<br>[CairnTag/README.md](https://github.com/synmesh/cairntag/blob/main/README.md)<br>[HARDWARE_ROADMAP_AND_OPENNESS.md](../docs/domains/HARDWARE_ROADMAP_AND_OPENNESS.md)<br>[OPEN_SOURCE_POLISH_SPECS.md](../docs/domains/OPEN_SOURCE_POLISH_SPECS.md) | Learning archives (`course.json`), FSRS, Unified Fitness (`fitness.jsonl`), Universal Achievements & Atlas Stamps, `CairnTag` & RISC-V hardware suite, zero-breakage openness firewalls, `CairnEngine` cartridges, `Holovia` worlds, and upstream tool polish specs. |

---

## 2. Wire Namespace Insulation (Branding Independence)

**`synmesh.org`** and **`holovia.org`** are verified available and locked for the transport and spatial layers, while the top-level marketing umbrella name can evolve independently (`<ecosystem>`).

To guarantee **zero wire-protocol breakage** regardless of final umbrella branding:
* **Canonical Wire & Protocol Namespace:** `synmesh` (`did:synmesh:...`, `synmesh://`, `synmesh.json`, `synmesh-app.json`, ALPN `synmesh/sync/1`, Freenet prefix `syn.*`).
* **Backward-Compatible Aliases:** All v1.0 parsers **MUST** accept legacy `integrum://`, `anamnesis://`, `integrum-app.json`, `did:key:z6Mk...` (as genesis-only unrotated identities), and `anm.*` Freenet contract keys during transition.

---

## 3. Non-Negotiable Invariants (Every Spec Must Honor All 6)

1. **First Win `< 2 Minutes` & Zero Login:** Identity generation, local daemon boot, and capability handshakes happen silently in `< 50 ms`. Never show a signup wall, password prompt, seed-phrase nag, or terminal command on first launch.
2. **Works with Just One App Installed:** Every app works 100% standalone out of the box—no separate daemon download required—and automatically shares one live `synmesh` runtime and Vault the moment a second app is installed.
3. **Zero Servers Maintained by Us:** Identity rotation, device revocation, friend recovery, and encrypted Vault restore work peer-to-peer and offline using devices the user and their friends already run.
4. **Filesystem-as-Database Locally, E2EE Everywhere Outside:** Local Vault content stays plain, human-readable JSON/JSONL/Markdown on the user's disk (with private keys locked in the OS hardware keystore). Every packet leaving the device is end-to-end encrypted and canonically signed (RFC 8785 JCS + Ed25519).
5. **Least-Privilege Capability Security:** No unauthenticated localhost reads. Apps only access the specific Vault slices granted by their scoped capability token, and every write is attributable and 1-click reversible.
6. **Self-Healing Plain-English UX:** Every failure mode (revoked device, untrusted peer, corrupted cache, noisy plugin) surfaces a plain-English explanation and a 1-click fix.

---

## 4. RFC 2119 Conventions

The key words **MUST**, **MUST NOT**, **REQUIRED**, **SHALL**, **SHOULD**, **SHOULD NOT**, **RECOMMENDED**, and **MAY** across `specs/*.md` are to be interpreted as described in RFC 2119 / RFC 8174.
