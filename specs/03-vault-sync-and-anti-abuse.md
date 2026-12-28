# 03 — Vault Storage, CRDT Merge Semantics & Trust Guardrails (`v1.0`)

> **Solves:** *"How do multiple devices and multiple apps write to the same Vault offline without corrupting mutable files, leaking private biometrics, or letting a buggy/malicious app or mesh peer spam the system?"*

---

## 1. Local Filesystem-as-Database vs. Wire Ciphertext

| Boundary | Format | Security Model |
| :--- | :--- | :--- |
| **On User's Trusted Disk (`<archiveRoot>/`)** | Human-readable folders, Markdown, JSON, and `.jsonl` | Honors **Filesystem-as-Database**. Protected physically by OS full-disk encryption (FileVault / LUKS / BitLocker); cryptographic private keys live exclusively in the OS hardware keystore (never in `<archiveRoot>`). |
| **Private On-Device Subfolder (`<userStateRoot>/state/private/`)** | Local-only `.jsonl` (`biometrics.jsonl`, `raw_tracks/`) | Marked `.synmesh-nosync` by default. Never included in friend sync, Neighborhood posts, or public Freenet contracts; only included in the user's own `XChaCha20-Poly1305` encrypted self-backup if opted in. |
| **In Transit / Seed Banks / Buddy Backups** | Canonical JCS-signed envelopes inside `MLS` or `XChaCha20-Poly1305` ciphertext | Relays, Freenet nodes, and friend Buddy-Backup stores **MUST NOT** be able to read plaintext or correlate social graphs. |

### Canonical Signing Rule (RFC 8785 JCS)
Whenever any JSON object (`KeylogEntry`, `PortalTicket`, `MailboxItem`, `CommunityPost`, `SyncEnvelope`) is signed:
1. Strip the `signature` field.
2. Serialize using **RFC 8785 JSON Canonicalization Scheme (JCS)** (UTF-8, lexicographically sorted object keys, deterministic number formatting, zero insignificant whitespace).
3. Prepend domain-separation tag `b"synmesh-sig-v1:"` and sign with the active `DeviceKey` (Ed25519), attaching `"signerDeviceId"` and `"signature"` (`base64url`, no padding).

---

## 2. Deterministic Merge Rules for Every Vault File

Append-only logs never conflict, while mutable configuration/world files **MUST** use deterministic commutative merge rules so offline edits on Phone + Desktop + VR Headset always converge without user conflict dialogs.

| Vault Path | Mutability Pattern | v1.0 Merge Rule |
| :--- | :--- | :--- |
| `state/keylog.jsonl` | Hash-chained append-only DAG | Verify `prevHash` + Ed25519 authority; `rotate_root` supersedes concurrent branch delegations per chain fork rule (lowest valid recovery sequence wins). |
| `state/events.jsonl`<br>`state/fitness.jsonl` | Append-only set | Set-union keyed by `(client, dedupeKey)` fallback `id`. Immutable once written; retracted only by an explicit `tombstones.jsonl` record. |
| `state/mailbox.jsonl` | Append-only items + mutable `readAt` / `archivedAt` | Item body immutable by `id`; status flags merge monotonically (`readAt = min_non_null(a.readAt, b.readAt)`, `deleted = a.deleted \|\| b.deleted`). |
| `state/friends.json`<br>`state/unlocks.json` | Add/remove map | **Observed-Remove Map (OR-Map)** keyed by `did` / `achievementId`, with Last-Writer-Wins (Hybrid Logical Clock `hlc`) on profile display metadata. |
| `state/home.json`<br>`neighborhood.json` | Rich structured spatial layout & channels | Backed by a binary **Loro** (or Automerge) CRDT oplog (`state/crdt/home.loro`), continuously projected to clean human-readable `home.json` on disk! |

> **Why CRDT oplog → JSON projection for `home.json`?** Moving a chair on VR while pinning a trophy on Mobile merges cleanly at sub-object granularity via Loro, while power users can *still* inspect or hand-edit `home.json` (on next load, `synmeshd` diffs external text edits into a new CRDT commit).

### Log Compaction & Tombstones (Preventing Infinite Bloat)
* **Monthly Checkpoints:** Logs exceeding `50,000` lines roll over into `state/archive/events-YYYY-MM.jsonl.zst` accompanied by a signed deterministic state summary (`state/checkpoints/summary-YYYY-MM.json`) so cold boot stays `< 30 ms` after 10 years of daily use.
* **Right to Delete (`state/tombstones.jsonl`):** Appending `{ "targetId": "mail_...", "reason": "user_delete", "hlc": "..." }` purges the payload across all user devices on next sync while preventing old peers from resurrecting deleted items.

---

## 3. Attribution, 1-Click Self-Healing Rollback & Anti-Abuse

### 3.1 Capability Attribution & "Undo Bad App"
Every write accepted through Synmesh IPC is stamped by `synmeshd` (not trusted from the client!) with:
* `client`: Verified `appId` bound to the capability token.
* `capId`: Capability grant ID.

**Self-Healing Guarantee:** In Settings → Connected Apps, every app shows *"Wrote 42 fitness events, 3 achievements."* Clicking **"Revoke & Roll Back"** revokes `capId` and appends tombstones for that app's writes (either *Last 24 Hours* or *All Time*), recomputing streaks and achievements cleanly in `< 100 ms`.

### 3.2 P2P & Mesh Anti-Abuse Guardrails
1. **Default-Deny Direct Connections:** Incoming `iroh` QUIC handshakes from unknown `EndpointId`s (neither in `friends.json`, nor holding a valid signed `PortalTicket` or `NeighborhoodInvite` capability) are dropped during TLS/ALPN setup before allocating application buffers.
2. **Invite-Capability Neighborhoods:** Public spam does not exist by default because joining a Neighborhood requires an Ed25519-signed `NeighborhoodInvite` capability token minted by a founder/moderator (which can set `maxUses`, `expiresAt`, and be revoked on the Neighborhood's moderation list).
3. **Verifiable High-Trust Stamps (`Founding Witness` / Hardware Taps):**
   * Normal solo fitness/study milestones remain honor-system local logs (cheating your own flashcard streak only hurts yourself, and non-toxic design has no global pay-to-win leaderboards).
   * Scarcity/physical honors (`Founding Witness`, `CairnTag` hardware splits, IRL Board Game tournament taps) optionally record cryptographic tap proofs (`NTAG424 DNA` SUN CMAC or `nRF54L15` rolling Ed25519 challenge signature, or co-signed party witness attestation over BLE/`iroh`).
4. **Seed Bank Storage Quotas:** Expanding `freenet.rs`'s Dynamic Smart Seed Bank, nodes enforce hard user-chosen disk budgets (default `1 GB`), per-contract byte caps, signature verification *before* storage, and scarcity × friend-distance eviction priority (user-pinned courses and Trusted Circle Buddy Backups are strictly exempt from eviction).
5. **Physical-World Anti-Spoofing, Anti-Stalking & Mesh Anti-Blackhole Defenses:**
   * **Defeating Lying "Stationary" Tags (`CairnGrid` Integrity):** Self-asserted `isFixedRigid: true` on a new stranger tag starts `Unverified` (excluded from stranger trilateration & barometer calibration) until promoted to `CrossWitnessedRigid` by `>= 3` Sybil-filtered witnesses across `>= 2` UTC days. At runtime, clients enforce **Reverse-Triangle-Inequality Kinematic Co-Movement Rejection** (catching a "stationary" tag riding in a backpack/car alongside IMU displacement with zero satellites), **Leave-One-Out Outlier Isolation** (ejecting a moved/spoofed anchor from a 3–4+ anchor clique), and **2-Witness Automatic Quarantine** (`QuarantinedMoved`).
   * **Barometric `QNH` Poisoning Guard:** Rejects single-source unverified `QNH` jumps exceeding physical meteorological bounds (`10 hPa/hr`) and uses median-of-$K$ consensus (`±6 hPa` outlier rejection).
   * **Local-Only Anti-Stalking Guard (`Open Find` Safety):** Clients track unfamiliar co-traveling BLE beacons purely inside `.synmesh-nosync`; if an unknown tag travels with a user across `>= 3` geohash7 cells (`>= 500 m`) over `>= 15 min`, the user is alerted locally and `Open Find` crowd-relays for that beacon are suppressed.
   * **Home-Zone Privacy Cloak:** Optional `.synmesh-nosync` exclusion zones (`200–500 m` randomized offset) suppress public check-ins and start/end track tails near home/work.
   * **Utilizing All Reticulum Nodes While Routing Around & Patching Blackholes:** Generic `RNS` transport & `LXMF` propagation nodes are used as multi-hop transit carriers, scored by end-to-end signed `CommittedToBackbone` ACK ratios so silent-drop repeaters are routed around automatically—while stranded outboxes, stale `TrailHead` caches, and dead-zone corridors surface as **Give Back** community-patching quests rewarded strictly upon verified delivery.
