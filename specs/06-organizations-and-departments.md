# 06 — Unified Neighborhoods, Organizations, Quorums & Departments (`v1.0`)

> **Solves:** *"How do friend circles, 3D Neighborhoods, unions, co-ops, community groups, and open-source ecosystems share **one unified, fully featured `did:synmesh` community primitive**, run autonomous departments/committees, and survive 100% leadership turnover—with zero central servers, zero shared admin passwords, and zero fragile key ceremonies?"*

---

## 1. Design Goals & Non-Negotiable Invariants

1. **One Unified Primitive (Neighborhood = Organization):** There is **no** separate "Neighborhood" vs. "Organization" entity on the wire. Every community uses the exact same `did:synmesh:<base58btc(sha256(jcs(genesis))[0..24])>` identifier (`kind: "org"`) defined in [01 — Identity, Recovery & Keys](./01-identity-recovery-and-keys.md). Every existing verifier (`Stramin`, `CairnTag`, `Freenet`, `the Mailbox`, `synmesh-edge`, `Holovia`) handles all communities identically.
2. **Fully Featured Out of the Box (Cross-Ecosystem Synergy):** Every Neighborhood/Org comes with the full ecosystem stack ready from Day 1—**Departments, Project & Workspace Hub bundles, Communication Channels & Slack-style Threads, `synmesh-edge` Sites/Forms, Custom Themes, Portable `syn.emoji.v1` packs, AND a live 3D Holovia Spatial Space + Holovia 2D↔3D Video/Spatial Call Bridge** (where VR/AR participants attend "in person" while mobile/desktop participants join the exact same call and see everyone inside the world). No artificial "crippled org mode" vs. "social mode."
3. **Zero Shared Admin Passwords:** Communities **MUST NOT** store a single shared root private key pasted between officers. Authority is derived strictly from a **`k`-of-`n` Multi-Steward Quorum** of member `did:synmesh` identities signing with their own hardware-bound `DeviceKey`s.
4. **Survives 100% Officer Turnover:** Elected leaders rotate (e.g., union executive board elections, volunteer co-steward handoffs) by appending an `update_stewards` entry signed by `k` departing stewards—keeping the exact same `did:synmesh`, 3D space, published sites, departments, workspace bundles, and verification history forever.
5. **Starts Solo, Scales Safely:** A founder starts at `1-of-1` (`threshold: 1`) with zero friction and upgrades seamlessly to `2-of-3`, `3-of-5`, etc. the moment co-stewards join.
6. **Compartmented Least-Privilege E2EE:** Departments own independent MLS (RFC 9420) groups and optional X25519 intake keys so committee-sensitive material (e.g., bargaining notes, member contact lists) stays unreadable outside that department.
7. **Zero-Login `< 30s` Member Onboarding & Separate Focused Apps:** Joining a Neighborhood/Department requires one QR scan or signed invite link—never a homeserver picker, password form, or recovery-phrase gate. Ecosystem apps stay **separate focused installs** on both desktop and mobile (preventing UI bloat) while silently sharing one Vault and identity per [02 — Standalone Synmesh](./02-standalone-synmesh-and-ipc.md).

---

## 2. Organization Identity (`kind: "org"`) & `org-keylog.jsonl`

### 2.1 Genesis Identifier
On creation, the founding steward(s) construct a `seq: 0` entry with `"op": "org_genesis"` and `"kind": "org"`, canonicalize it with RFC 8785 JCS (excluding `coSignatures`), and derive:

```text
org_did = "did:synmesh:" + base58btc(sha256(jcs(org_genesis_without_signatures))[0..24])
```

The append-only, hash-chained log lives at `<orgVaultRoot>/state/org-keylog.jsonl` and replicates over Freenet (`syn.org.v1:<orgDidHash>`) and `iroh` QUIC.

Schema: [`../schemas/org-keylog-entry.schema.json`](../schemas/org-keylog-entry.schema.json).

### 2.2 Multi-Steward Quorum Verification (No Interactive MPC)
High-trust organization mutations **MUST** use plain, boring multi-signature collection:
* Each approving steward signs `b"synmesh-sig-v1:" || JCS(entry_without_coSignatures)` using an active, non-revoked `admin`-role `DeviceKey` listed in that steward's own personal `keylog.jsonl`.
* Signatures are appended as independent items inside `coSignatures[]`. Stewards can sign asynchronously over `LXMF`, `iroh`, `LocalSend`, or QR—no simultaneous online ceremony is required.
* **Quorum Rule:** A verifier accepts entry `seq > 0` if and only if:
  1. `prevHash` matches `sha256(jcs(entry[seq - 1]))`.
  2. `coSignatures[]` contains at least `currentThreshold` valid signatures from **distinct** `signerDid`s present in the active `stewards[]` set prior to this entry.
  3. Any `update_stewards` entry specifies `1 <= threshold <= stewards.length`.
  4. Replaying `org-keylog.jsonl` deterministically yields the current active stewards, departments, and pinned `seedbank` peers.

### 2.3 Operations

| `op` | Quorum Required | Effect |
| :--- | :--- | :--- |
| `org_genesis` | `>= 1` founding steward | Establishes `orgDid`, display `name`, optional short `handle`, optional `onboardingPrompt` (default `"What should people call you?"`), optional `holoviaSpace` (`worldTemplateId`, `spatialCallBridge`), initial `stewards[]`, `threshold` `k`, and optional `orgEncryptionKey`. |
| `update_stewards` | Current `k`-of-`n` stewards | Replaces active `stewards[]` and/or adjusts `threshold` `k`. Survives full leadership turnover while keeping `orgDid` unchanged. |
| `delegate_department` | Current `k`-of-`n` stewards | Creates or updates a Department (`deptId`, optional `parentDeptId`, `leads[]`, `mlsGroupId`, optional `intakePublicKey`, `browserPreview`, `scopes[]`). |
| `revoke_department` | Current `k`-of-`n` stewards | Dissolves a Department and stops future delegations/verifications under that `deptId`. |
| `bind_seedbank` | Current `k`-of-`n` stewards | Authorizes a homelab, union-hall `SeedBox`, or VPS peer (`peerId`, `irohNodeId`, `storageQuotaMb`) to pin encrypted Freenet contracts 24/7. |
| `revoke_seedbank` | Current `k`-of-`n` stewards | Removes a peer from the org's recommended `SeedBox` replication list. |

> **Security Invariant (`bind_seedbank`):** A bound `SeedBox` **MUST NOT** gain steward signing authority, department lead rights, or private MLS / `intakePublicKey` decryption keys solely by being bound as a storage pin. If a homelab goes offline or is confiscated, org operations continue on remaining peers with zero secret exposure.

---

## 3. Departments, Committees & Working Groups

### 3.1 Nested Hierarchy (`deptId` + `parentDeptId`)
Rather than spinning up disconnected `did:synmesh` roots for every committee, Departments are scoped sub-authorities anchored to one `orgDid`:

```text
did:synmesh:atu1005  (ATU Local 1005 — Executive Board k-of-n quorum)
├── dept:action_team        (Action Team — Leads manage rallies & volunteers)
│   └── dept:print_crew     (parentDeptId: "action_team" — Flyers & banners)
└── dept:bargaining         (Bargaining Committee — isolated MLS group)

did:synmesh:integrum (Integrum / Synmesh — Core Stewards)
├── dept:core               (Rust Backbone & Specs)
└── dept:studios            (Design & World Authoring)
    └── dept:stramin        (parentDeptId: "studios")
```

### 3.2 Local Autonomy & Scope Boundaries
* Delegated Department **Leads** (`department.leads[]`) **MAY** within their own `deptId`:
  * Issue and revoke `DepartmentInvite` capability tokens for `volunteer` and `organizer` roles.
  * Create and archive Workspace Bundles ([07 — Collaborative Workspaces](./07-collaborative-workspaces-and-edge-publishing.md)).
  * Add/remove members from the Department's MLS group and rotate epochs upon removal.
  * Sign Department-level public assets (when granted the matching scope, e.g., `site.publish`, `form.intake`, `emoji.publish`, `asset.sign`).
* Department Leads **MUST NOT** mutate `org-keylog.jsonl` stewards, bind org-wide `seedbank`s, or access another Department's MLS group without explicit membership.

### 3.3 Compartmented E2EE & Intake Keys
Each Department maintains:
1. **`mlsGroupId` (RFC 9420 / OpenMLS):** Encrypts all private department workspaces, docs, tables, and linked Communication App channels. Removing a lost device or departing member appends an MLS `Remove` + epoch rotation so removed keys cannot decrypt any subsequent message or file edit.
2. **Optional `intakePublicKey` (X25519):** Dedicated public key embedded in exported `Stramin` petitions and RSVP forms (`syn.form.v1`). Form submissions are encrypted in the browser straight to `intakePublicKey`; the matching private key is held strictly by authorized Department stewards/leads inside hardware-backed keystores and wrapped across rotations via MLS.

---

## 4. Two-Hop Public Verifiability

Any public artifact—a `Stramin` landing page, printed poster manifest, petition contract, or community emoji pack—can display a verified org badge (e.g., **`Verified: ATU 1005 · Action Team`**) by checking a tiny two-hop chain without calling a central server:

```text
Hop 1: org-keylog.jsonl (orgDid) ──[delegate_department]──► deptId + authorized leads[]
Hop 2: authorized lead/member DeviceKey ──[synmesh-sig-v1:]──► artifact manifest / site / emoji pack
```

Verifiers **MUST** reject artifacts signed by a revoked `deptId`, revoked `DeviceKey`, or `signerDid` not authorized for the required scope at signing time.

---

## 5. Cross-Org Coalitions

When two organizations or open-source teams collaborate (e.g., two union locals running a joint rally, or two indie studios shipping a shared pack), they **MUST NOT** be forced to merge `orgDid`s:
* A Workspace Bundle or linked Communication App channel lists participating principals (`did:synmesh` orgs, `deptId`s, or individual `did:synmesh` members) in its collaborator ACL.
* A joint MLS group covers only the shared coalition room/bundle; each org's private departments remain cryptographically isolated.

---

## 6. Zero-Login `< 30s` Onboarding, Per-Neighborhood Profiles & Browser Preview Continuity

### 6.1 Onboarding Prompt & Per-Neighborhood Display Name + 3D Avatar Overrides
* **Default Display-Name Prompt:** New users without a local profile are asked once: **`"What should people call you?"`** (leaders of a Neighborhood/Org MAY optionally configure a custom `onboardingPrompt` hint in advanced settings when context helps).
* **Default + Per-Neighborhood Overrides:** Every user's Vault stores one **default display name** and one **default Holovia 3D VRM avatar**. Joining any Neighborhood/Org automatically uses those defaults with zero re-typing—and users MAY set an optional **per-Neighborhood display name override** and/or **per-Neighborhood 3D VRM avatar override** (e.g., casual avatar with friends, union vest or clean look in `ATU 1005`, stylized studio look in `Integrum`).

### 6.2 `DepartmentInvite`, Browser Preview First & `browserPreview` Safety Toggle
To give newcomers a real win before asking for an app download—while protecting sensitive committees:
1. A Department Lead taps **Invite** → selects role (`volunteer` | `organizer` | `lead`), optional `maxUses`, and `expiresAt` → emits a JCS-signed `DepartmentInvite` capability token rendered as a **QR code** (in-person meeting) or **one-time share link**.
2. **If the native app is NOT installed yet:**
   * **`browserPreview: true`** *(recommended for open action/volunteer teams):* Opens a lightweight `< 150 KB` **browser preview** first so the newcomer can inspect the Action Sheet, read details, and optionally claim a volunteer slot immediately. Claimed state + chosen display name pack into a signed continuity handoff bundle (`synmesh://claim-invite` / exported state, mirroring `cairntag.org/<id>`'s `synmesh://claim-stamps`) transferred seamlessly once they install the native app for offline sync, alerts, and full E2EE chat.
   * **`browserPreview: false`** *(default for sensitive committees such as Bargaining):* Exposes zero internal content to browsers and gates access strictly behind installing the native app and completing full MLS admission.
3. **If (or once) the native app IS installed:**
   * Silently generates a personal `did:synmesh` if brand new (zero password, zero homeserver choice, zero recovery-phrase nag; Spec 01's gentle backup reminder triggers only after meaningful activity).
   * Verifies the issuer's active `lead`/`steward` delegation chain.
   * Requests MLS admission (`Welcome` via `iroh` QUIC, Freenet dropbox, or Reticulum `LXMF`) and syncs the Department's Action Sheet, linked rooms, custom emoji packs, and Holovia space automatically.
   * Installing a second focused ecosystem app (e.g., Communication App after Workspace Hub, or Holovia after Communication App) reuses the exact same local Vault, `did:synmesh`, default + per-Neighborhood display names, 3D avatars, and MLS keys with zero second onboarding.
