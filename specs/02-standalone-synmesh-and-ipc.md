# 02 — Standalone Synmesh Runtime, Single-App Boot & Capability Security (`v1.0`)

> **Solves:**
> 1. *"What steps do we take to make standalone Synmesh happen in a way that works even if the user only has ONE of our apps?"*
> 2. *"How do we lock down security while keeping zero-login, `< 2 min` onboarding, and offline-first polish?"*

---

## 1. The Single-App Requirement ("Auto-Host or Attach")

Users **MUST NEVER** be asked to install a separate "Synmesh Daemon" package before running Anamnesis, CairnEngine, Holovia, or an indie game.
* If a user installs **only one app**, that app must work 100% standalone immediately.
* If a user installs **two or five apps**, they must automatically share **one** Vault, **one** identity, and **one** live P2P runtime (`iroh` + LocalSend + Freenet/Reticulum) without port collisions or duplicate battery drain.

### 1.1 Desktop & VR Runtime Boot (`synmesh::init()`)
Every app links `synmesh-client` (and first-party / standalone-capable apps also bundle `synmesh-host`, either compiled in-process or as a tiny ~4 MB `synmeshd` sidecar executable).

On startup, `synmesh::init()` executes a `< 50 ms` leader-election check against the OS user runtime directory:
* **macOS:** `~/Library/Application Support/Synmesh/`
* **Linux / SteamOS:** `$XDG_RUNTIME_DIR/synmesh/` (config/pointer in `~/.config/synmesh/synmesh.json`)
* **Windows:** `%LOCALAPPDATA%\Synmesh\`

```text
App Launches ──► Check OS IPC Socket (`synmesh.sock` / `\\.\pipe\synmesh-<sid>`)
                   │
                   ├──► LIVE? ──► Attach as thin IPC client (< 5 ms). Done!
                   │
                   └──► NOT RUNNING? ──► Acquire `runtime.lock` (OS file lock `flock` / `LockFileEx`)
                                           ├── Spawn detached `synmeshd` (or host thread)
                                           ├── Load or silently create Vault + Genesis Identity
                                           ├── Bind `0600` IPC socket + token-gated `:47291`
                                           └── Attach as client. Done!
```

### 1.2 Clean Lease Lifecycle (No Zombie Bloat)
* Each connected app holds an active **IPC Lease**.
* If `keepBackgroundTray` is `false` (or the user hasn't paired friends/mesh yet), `synmeshd` exits cleanly **30 seconds after the last app closes** (after flushing any pending outbox writes).
* If the user has enabled friend sync / Seed Bank / Mailbox notifications (`keepBackgroundTray: true`), `synmeshd` idles quietly at `< 25 MB` RAM.
* **Version Upgrade Rule:** Each bundled `synmeshd` reports its semantic `protocol_revision`. If a newly installed app ships a *newer* `synmeshd` than the currently running one, it sends an authenticated `upgrade_handoff` over the socket so the older daemon gracefully yields the lock and the newer binary takes over without dropping state.

### 1.3 Mobile OS Sandbox Reality (iOS & Android)
Mobile OSes forbid arbitrary cross-vendor filesystem sharing. `synmesh` handles all three cases cleanly:
1. **Only 1 App Installed (First-Party or 3rd-Party):** Boots an **Embedded Mini-Vault** inside that app's sandbox immediately—zero login wall, full `iroh` / LocalSend / offline event logging.
2. **Multiple First-Party Apps (Same Signing Org):** Share one Vault and keychain identity directly via **iOS App Groups** / **Android Shared Keystore + ContentProvider**.
3. **3rd-Party Mobile App + Existing Ecosystem App ("Start Isolated, Merge Later"):**
   * On launch (or when tapping *"Connect Holovia / Synmesh Profile"*), uses a 1-tap local OS deep-link (`synmesh://authorize?appId=...&challenge=...`) to receive a scoped capability token + local sync lease.
   * Even if the user played the 3rd-party game *solo for weeks first*, its append-only `events.jsonl` / `fitness.jsonl` lines carry globally unique `id` + `dedupeKey`s and **merge losslessly** into the main Vault on first link!

---

## 2. Step-by-Step Extraction Plan (From `Anamnesis` to Standalone `Synmesh`)

You do **not** need a greenfield rewrite—~80% of `synmesh` already runs inside `Anamnesis` today:

| Step | Existing Source in `Anamnesis/` | Target Standalone Crate | What Changes |
| :---: | :--- | :--- | :--- |
| **1** | `core/src/social.rs` + `core/src/profiles.rs` | `synmesh-core` (`identity`, `keylog`, `social`) | Upgrade `LocalIdentity` to `did:synmesh` + `keylog.jsonl` + OS keyring storage (`keyring` crate); keep `anm_*` / `did:key` alias support. |
| **2** | `core/src/network.rs` + `core/src/freenet.rs` | `synmesh-core` (`vault`, `sync`, `freenet`) | Generalize `anm.*` contract keys to `syn.*` (keeping `anm.*` reader alias); add generic `fitness.jsonl` & `mailbox.jsonl` streams alongside `events.jsonl`. |
| **3** | `desktop/src-tauri/src/p2p_iroh.rs` + `freenet_sidecar.rs` + LocalSend wire module | `synmesh-net` | Change ALPN to `synmesh/sync/1` (accepting `anamnesis/sync/1`); embed MIT LocalSend LAN discovery + `did:synmesh` own-device directory. |
| **4** | `desktop/src-tauri/src/bridge_server.rs` | `synmesh-host` (`synmeshd` lib + binary) | Add `runtime.lock` leader election, `0600` Unix socket / Windows Named Pipe listener, and capability token enforcement on `:47291`. |
| **5** | `sdk/godot/anamnesis_sdk.gd` + new UniFFI bindings | `synmesh-client` (Rust, UniFFI Swift/Kotlin, C#, GDScript, TS) | Auto-host-or-attach bootstrapper + local offline outbox fallback if daemon is unreachable. |

`Anamnesis` then simply depends on `synmesh-core` + `synmesh-host`, becoming **App #1** on the shared runtime instead of the single point of dependency.

---

## 3. Invisible Security Polish (Zero Friction, Apple-Keychain Grade)

### 3.1 Kill Unauthenticated Localhost Spoofing
In the current `bridge_server.rs`, `http://127.0.0.1:47291` trusts any localhost caller—meaning a random webpage open in the user's browser could probe `:47291` via `fetch()` or DNS rebinding.

**v1.0 Hardening Rules:**
1. **Primary Native IPC = OS User Socket (`0600`):**
   * Unix Domain Socket (`$XDG_RUNTIME_DIR/synmesh/synmesh.sock` / `~/Library/Application Support/Synmesh/synmesh.sock`, mode `0600`) or Windows Named Pipe (`\\.\pipe\synmesh-<user-sid>` with current-user DACL).
   * Browsers cannot access Unix sockets or named pipes, eliminating drive-by web attacks completely for native apps.
2. **Loopback HTTP (`127.0.0.1:47291`) = Token-Gated + Strict Origin:**
   * Kept solely for Browser Extensions, WebXR, and engines without Unix-socket helpers.
   * **MUST** reject any `Host` header other than `127.0.0.1:47291` or `localhost:47291` (`421 Misdirected Request` — defeats DNS rebinding).
   * **MUST** reject cross-origin browser requests (`Origin` header present) unless the `Origin` explicitly matches an authorized session's granted origin (`moz-extension://...`, `chrome-extension://...`, or user-approved WebXR origin).
   * Every endpoint except `GET /api/v1/ping` and `POST /api/v1/auth/request` **MUST** require `Authorization: Bearer syn_cap_<token>`.

### 3.2 Scoped Capabilities (Zero Jargon Consent)
Apps declare requested scopes in `synmesh-app.json` (or legacy `integrum-app.json`):

| Capability Scope | What It Allows | UX Tier |
| :--- | :--- | :--- |
| `identity.public` | Read `did:synmesh`, `displayName`, and active Neighborhood theme tokens | **Tier 0 — Silent** for signed local native apps via `0600` socket |
| `avatar.read` | Read user's active VRM 1.0 / glTF 2.0 avatar model & equippable cosmetics | **Tier 0 / 1** |
| `events.append` / `fitness.append` | Append events **namespaced strictly under the caller's `appId`** | **Tier 1 — 1-Tap Sheet** (silent for bundled first-party apps) |
| `profile.summary.read` | Read aggregated streak / Flame / Unified Fitness totals (never raw GPS or HR!) | **Tier 1** |
| `friends.read` / `portal.spawn` | Read friend list display cards and mint `PortalTicket`s for party handoff | **Tier 1** |
| `mailbox.notify` | Drop a system/quest notification into the user's Mailbox | **Tier 1** (rate-limited: max 5/hour/app) |
| `mailbox.read` / `mailbox.send` | Read personal DMs or send messages as the user | **Tier 2 — Explicit High-Trust Prompt** (reserved for Holovia / Messenger surfaces) |

* **Never Exposed Over IPC:** `RootKey`, `DeviceKey` private bytes, `RecoveryEntropy`, raw `localBiometrics` written by other apps, and raw GPS tracks.

### 3.3 Decentralized-First Transport Order (With Seamless Day-1 Internet Fallback)
`Synmesh` **always prefers decentralized and local mesh transports first**, while falling back transparently to standard internet/HTTPS on Day 1 whenever local Reticulum hardware or third-party Freenet peers do not exist yet in a user's area:

1. **Same-Device IPC:** `0600` local OS socket (`< 1 ms`).
2. **Off-Grid & Local Radio Mesh — Reticulum (`RNS` / `LXMF`, Capability-Verified):**
   * Primary mesh addressing & packet standard across **Wi-Fi HaLow (`802.11ah`), Sub-GHz LoRa/FSK, BLE, local Wi-Fi/Ethernet, and optional TCP/Iroh overlays**.
   * **the Mailbox** maps natively to signed, forward-secret **`LXMF`** messages; waypoint announces, `QNH` micro-weather beacons, terrestrial ranging anchor beacons, Data Mule relays, and `Open Find` sightings run as `RNS` packets.
   * **Capability & Egress Verification (Never Any Random `RNS` Node):** Bare `RNS` transport relays do not hold `syn.*` state. `Synmesh` only routes data reads to `RNS` peers announcing matching `synmesh.*` aspects + regional `geohash` / Bloom coverage (falling through immediately to Freenet/`iroh`/HTTPS on `NotCached`), and tracks outgoing writes via two-stage receipts (`QueuedOnMule` on off-grid `TrailHead`/handheld Data Mules vs. `CommittedToBackbone` on Freenet-connected `BaseCamp`/gateway peers) while keeping items in local `outbox.jsonl` until backbone confirmation.
3. **Distributed Persistent Contracts & Seed Banks — Freenet (+ Day-1 Founder Seed Bootstrap):**
   * Commutative WASM contracts (`syn.feed.v1`, `syn.waypoint.v1`, `syn.cell.v1`, `syn.pack.v1`) and encrypted Vault Buddy-Backups.
   * On Day 1, clients bootstrap reliably against the founder's Freenet seed server over normal internet IP; as community desktops, CasaOS boxes, and `BaseCamp` nodes join, contracts replicate organically across peers with zero protocol change.
   * Group/Neighborhood state encrypted via **MLS (RFC 9420 / OpenMLS)**; 1:1 dropboxes sealed with **X25519 + XChaCha20-Poly1305**.
4. **Direct Encrypted P2P Streams — `iroh` QUIC (+ WebRTC):**
   * Handles live P2P communications across NATs or local networks: spatial voice/VR hangouts, Party Portals, device-to-device sync, and `iroh-blobs` bulk streaming (`.pmtiles`, `.glb`, VRM avatars), enforcing strict `friends.json` / `PortalTicket` allowlists.
5. **Same-Room LAN File Drop — `LocalSend` Protocol:**
   * Strictly the AirDrop equivalent (`OPEN_SOURCE_POLISH_SPECS.md` §14): mDNS discovery + local LAN transfer for sending a file or artifact across the room in 1 tap (not a wide-area P2P or messaging transport).
6. **HTTPS Fallback & Optional Zero-Knowledge Mobile Wakeup:**
   * Static HTTPS mirrors (`cairntag.org`, GitHub Releases) guarantee `< 10s` stranger hook cards and Day-1 availability when decentralized peers are unreachable, using the **exact same `Ed25519`-signed manifests** so HTTPS is never a lock-in authority.
   * Optional **UnifiedPush** (or stateless 16-byte nonce wake ping—zero sender, zero content) wakes sleeping mobile OSes to pull encrypted `LXMF` / Freenet queues.
