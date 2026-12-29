# 07 — Collaborative Workspaces, Edge Publishing & Portable Emojis (`v1.0`)

> **Solves:**
> 1. *"How do we organize both complex multi-repo projects and non-tech union/community actions inside one intuitive, offline-first, org-owned workspace—with zero LLM summaries and zero Drive 'Request Access' hell?"*
> 2. *"How do public `Stramin` QR codes, landing pages, and petitions work `< 10s` for normal phone browsers with zero Freenet installed and zero plaintext PII on web hosts?"*
> 3. *"How do Rooms, Slack-style Threads, Boards, and human-drawn Custom Emojis carry seamlessly across communication, workspaces, 3D Holovia, and future Synmesh social platforms?"*

---

## 1. Non-Negotiable Constraints

1. **No AI-Generated Summaries of Human Work:** Prioritization, deadline risk warnings, critical-path detection, and stale reminders **MUST** use transparent, deterministic math (optionally tuned by strictly local historical duration medians)—never AI-generated prose summaries of tasks, threads, or people's work. Optional local `synmesh.llm.local` background tasks (e.g., `syn.i18n.v1` translation or other opt-in background tooling when present and needed) remain allowed elsewhere in the ecosystem.
2. **Rule #1 Human Design Boundary:** This specification defines data contracts, algorithms, and protocol invariants only. Final UI layouts, visual screens, and user flows require explicit human specification and mockups before app UI implementation.
3. **Rule #1 Human Creative Assets:** Every custom emoji in `syn.emoji.v1` **MUST** be human-authored (`"humanAuthoredAttestation": true`).
4. **Decentralized-First, Graceful Internet Fallback:** Follow the 4-rung resolution ladder ([02](./02-standalone-synmesh-and-ipc.md), [05](./05-waypoints-and-web-handoff.md)) across Freenet (`syn.*`), `iroh` QUIC, Reticulum `LXMF`, and stateless HTTPS mirrors (`synmesh-edge`).
5. **Separate Focused Apps, Shared Vault & Full-Featured Synergy:** To keep interfaces calm and bloat-free on both mobile and desktop, **Project & Workspace Hub**, the **Communication App** (2D Fluxer/Slack/Discord-style Neighborhood Messenger), **Stramin**, and **Holovia** ship as **separate focused installs**—silently sharing one Vault, `did:synmesh`, default + per-Neighborhood display name and 3D avatar overrides, and MLS keys per [02](./02-standalone-synmesh-and-ipc.md). Every **Neighborhood/Org** is fully featured out of the box (no stripped-down modes), including spatial Holovia workspaces and the **2D↔3D Holovia Video/Spatial Call Bridge**.

---

## 2. Decentralized Collaborative Workspaces (`syn.project.v1`)

Schema: [`../schemas/project-workspace.schema.json`](../schemas/project-workspace.schema.json).

### 2.1 Org-Owned Action Workspace Bundles (Killing "Request Access")
Every project or action (e.g., `ATU 1005 › Action Team › May 14 Rally` or `Integrum › Core › Org Identities`) is a self-contained **Workspace Bundle** owned by an Org/Department (`orgDid` + `deptId`, per [06](./06-organizations-and-departments.md)) rather than a personal account:
* **Single Permission Scope:** Membership in the Department's MLS group grants access to *every* artifact in the bundle—zero per-file permission juggling, zero *"You need access"* errors, and 1-click offboarding via MLS epoch rotation.
* **Co-Located Open Local Artifacts (`bundleArtifacts`):**
  * **Work Tree** (`project.json` ← projected from `state/crdt/project.loro`)
  * **Collaborative Notes & Minutes** (Loro CRDT → plain `.md` files with live cursors over `iroh` QUIC & margin comments)
  * **Structured Tables & Rosters** (Loro CRDT → plain `.csv` / `.json` for shift sign-ups, print budgets, and live `syn.form.v1` petition/RSVP intake)
  * **Linked Stramin Assets** (posters, handbills, multi-language `syn.i18n.v1` variants, landing pages)
  * **Linked Communication App Rooms & Threads** (via `syn.link.v1`)
* **Offline-First Multiplayer:** Edits merge deterministically over Loro CRDTs whether online over `iroh` QUIC, on the same LAN (`LocalSend`), or offline in an underground bus garage—producing readable plain files on disk for 1-click campaign archiving.
* **Spatial Workspaces & Holovia 2D↔3D Call Bridge:** Any Action Sheet, Board, Note, or Stramin asset lifts seamlessly into 3D spatial panels inside the unified Neighborhood/Org's **Holovia** space. Linked room voice/video calls bridge VR/AR participants attending "in person" with mobile and desktop participants joining the exact same call and seeing everyone inside the world.
* **Lightweight Browser Preview → Native Continuity:** When a newcomer scans a `DepartmentInvite` without the native app installed, departments with `browserPreview: true` (per [06](./06-organizations-and-departments.md)) serve a lightweight browser preview so they get an immediate win (view Action Sheet, optionally claim a slot) and transfer seamlessly into the native app via a signed continuity handoff bundle; sensitive departments (`browserPreview: false`) require full native MLS admission before revealing content.
* **Comments That Convert to Action & Advisory `requiredSignOffs`:** Any margin comment on a Note, Table, or linked Stramin asset **MAY** be promoted in 1 click into either a `WorkNode` on the bundle or a cryptographically signed **Steward Sign-Off** (`signOffs[]` verifying `signerDid`, `signerDeviceId`, timestamp, and `synmesh-sig-v1:` signature). Workspace Bundles and individual `WorkNode`s MAY specify an advisory `requiredSignOffs` count (default `0`). When a user triggers `Publish` (e.g., to `synmesh-edge` / public mirrors) or marks a print-critical node ready while fewer than `requiredSignOffs` distinct `approved` signatures exist in `signOffs[]`, clients **MUST** display a **non-blocking advisory warning** (*"1 of 2 Steward sign-offs recorded — request sign-off or publish anyway?"*) rather than hard-locking organizers out in urgent situations.

### 2.2 One Nested Work Tree, Simultaneous Per-User View Lenses
There is **no** split between "task card" and "sub-project board." Every item is a recursive **`WorkNode`** that can seamlessly become a nested parent the moment a child `WorkNode` is added.

One shared CRDT tree projects simultaneously into **four per-user view lenses** (each user can switch locally in 1 click without altering teammates' screens):
1. **`action_sheet` (Friendly Default for Organizing):** Target-date countdown, overall progress bar, plain-English buckets (`needs_volunteer` · `in_motion` · `ready_to_check` · `done` · `parked`), and a single claim action (`I've got this`).
2. **`board` (Evolved Kanban):** Customizable columns (`columns[]`) where parent nodes render as **Stack Cards** showing live child progress (`4/6 done`) and breadcrumb drill-down.
3. **`timeline` (Run-of-Show / Calendar):** Plots `dueAt` dates, print cutoffs, and distribution shifts backward from `targetDate`.
4. **`my_plate` (Personal Cross-Org Rollup):** Local read-only aggregation across all joined orgs/departments showing only claimed items + quick unclaimed `quick_15m` tasks.

Projects specify a suggested `defaultView` (`action_sheet | board | timeline`) as a gentle default for newcomers.

### 2.3 Dynamic Parent Rollup Rules (`rollupPolicy`)
Every parent `WorkNode` computes its live status and completion deterministically from its non-parked children:
* **Progress Mode:** `equal_weight` (default) or `effort_weighted` (`quick_15m = 1`, `half_day = 4`, `multi_day = 12`).
* **Auto-Promote:** When the first child enters `in_motion`, a parent in `needs_volunteer` promotes to `in_motion`.
* **Bottleneck Bubble:** When any required child sets `needsHelp: true`, ancestor nodes surface a deterministic `[!]` indicator until cleared.
* **Completion Target:** `ready_to_check` (default when human steward sign-off is desired, e.g., before sending flyers to print) or `done` (auto-complete when all required children finish).
* **Manual Pin Override:** Setting `manualStatusPin` freezes the parent's displayed bucket while still reporting live child counts (`x/y`).

### 2.4 Deterministic Prioritization, Critical-Path Slack & Zero-Guilt Stale Nudges
All prioritization, risk, and stale calculations stay transparent deterministic math (no AI-generated prose summaries):

1. **Effort Bands (Plain English, Never Story Points):** `quick_15m`, `half_day`, `multi_day`, or `null`.
2. **Critical-Path Burn-Rate Slack:** Walking `blockedBy[]` dependencies backward from `targetDate` (or the node's own `dueAt`):
   ```text
   remaining_chain_hours = max path sum of incomplete effort estimates
   slack_hours           = hours_until_deadline - remaining_chain_hours
   ```
   * When `slack_hours <= 0` (or below a configurable warning buffer), the UI surfaces a deterministic plain-English bottleneck trace naming the exact blocking chain (e.g., *"6 days left · 3 linked steps estimate ~5 days · blocked on Handbill Approval"*).
   * **Top-Priority Ranking:** Deterministic sort key combining: (1) number of downstream nodes unblocked, (2) tightest `slack_hours`, and (3) unclaimed near a cutoff.
3. **Optional Local Historical Pace Estimator:** On-device only, computes exponentially weighted medians of actual completion duration per Playbook step key (`playbookStepKey`) to refine effort estimates over repeated actions—never uploaded, never generative.
4. **Zero-Guilt Stale Nudges (`stalePolicy`):**
   * After a quiet window with no state change (e.g., `5–7 days` for dated actions, `21 days` for ongoing projects, respecting quiet/rest buffers), surfaces a calm prompt to the assignee with three 1-tap actions:
     * **`Still on it`** — resets freshness clock / snoozes nudge.
     * **`Pass the baton`** — clears assignee and returns the node cleanly to `needs_volunteer`.
     * **`Park for later`** — moves the node to `parked` so active views stay uncluttered.

### 2.5 Reusable Action Playbooks & Zero-Jargon Template Wizard (`syn.playbook.v1`)
Shareable, pure-JSON templates distributed over Freenet/files (e.g., *Union Rally / Action*, *Leafleting Push*, *Petition Drive*, *Software Milestone*) that instantiate a pre-wired nested `WorkNode` tree with relative day offsets (`offsetDaysFromTarget`, e.g., `-14` = 14 days before `targetDate`) and `syn.link.v1` placeholders for Stramin posters, `syn.i18n.v1` translations, sealed forms, and linked rooms.

Because non-tech organizers never hand-author template JSON, clients provide two zero-jargon wizard paths:
* **Flow A — `"Save Project as Template"` (3-Step Automated Scrubber):**
  1. **Mandatory PII Scrub (`piiScrubbedAttestation: true`):** Automatically strips `assignees[]`, `signOffs[]`, `reactions[]`, linked private chat thread histories, and all sealed `syn.form.v1` table rows before emitting a template so member data can never leak.
  2. **Date-to-Offset Conversion:** Converts fixed `dueAt` timestamps into integer `offsetDaysFromTarget` values editable with simple `- / +` day steppers.
  3. **Starter Artifact Selection:** Checkboxes selecting which blank Note templates, empty Table column headers, `Stramin` starter layouts, and advisory `requiredSignOffs` counts to keep.
* **Flow B — 4-Step Visual Playbook Builder (From Scratch):**
  1. **Shape & Default Lens:** Choose `dated_countdown` (rally, event, release) vs. `ongoing` work, plus `defaultView` (`action_sheet` or `board`).
  2. **Checklist Steps & Order:** Type steps like a plain checklist, tap effort pills (`quick_15m | half_day | multi_day`), and link order with plain-English `"Waits for"` pickers populating `blockedBy[]` without exposing raw IDs.
  3. **Bundle Pieces & Checks:** Toggle switches for starter Notes, Roster/Petition Tables, `Stramin` design slots, sealed forms, and advisory `requiredSignOffs`.
  4. **Sharing Scope:** Save to `department`, `neighborhood`, or `public_commons` (portable `.playbook.json` / Freenet contract).

---

## 3. Communication App Integration & Bidirectional Linking (`syn.link.v1`)

All chat, voice, and community discussion lives inside the dedicated **2D Fluxer/Slack/Discord-style Neighborhood Communication App** (see [`../docs/domains/IDENTITY_MAILBOX_AND_SOCIAL.md`](../docs/domains/IDENTITY_MAILBOX_AND_SOCIAL.md)):
* **Onboarding Bar (Beating Matrix):** Zero homeserver selection, zero passwords, zero session-verification emoji rituals, and self-healing MLS epoch catch-up (`DepartmentInvite` QR/link → `< 30s` live room).
* **Slack-Grade Threads:** First-class side-pane threads on every message, **`"Also send to channel"`** checkbox for key outcomes, and a dedicated **`"My Threads"`** view.
* **Coexistence Transition Bridge (Human-Written + Literal Fields Only):** 1-tap share sheet for posting into legacy Signal/SMS groups during gradual adoption. Composes strictly **human-authored text** (a quick note typed by the organizer, or the project's human-written `description`) plus **deterministic literal field interpolation** (project title, target countdown, opted-in open task titles, and the `< 10s` link)—never AI-generated prose. (Users who draft copy in an external tool simply paste it in.)
* **Offline & Protest Resilience:** `iroh` QUIC + Freenet MLS + silent zero-knowledge mobile push wakeups online; graceful fallback to **Reticulum `LXMF`** when cell networks drop.

### Canonical `syn.link.v1` URI Scheme (Backward-Compatible with Stramin)
Extends Stramin's existing `synmeshLinks[]` record (`id`, `targetApp`, `refUri`, `title`, `status`, `notes`):
* **Open, Backward-Compatible `targetApp`:** Parsers **MUST** accept well-known short names (`"project"`, legacy `"kanban"` as an alias for `"project"`, `"comm"`, `"stramin"`, `"anamnesis"`, `"cairntag"`, `"holovia"`, `"social"`, and `"custom"`) **OR** any reverse-DNS 3rd-party open-source `appId` (e.g., `"org.example.mutual-aid"`).
* **Optional Extended Fields:** `linkKind` (`"channel" | "thread" | "asset" | "form" | "milestone" | "generic"`) and `syncSummary` (`boolean` — opt-in low-noise milestone cards into linked channels).
* **Canonical URI Shapes:**
  * `synmesh://project/<orgDidOrHandle>/<projectId>`
  * `synmesh://project/<orgDidOrHandle>/<projectId>/node/<nodeId>`
  * `synmesh://comm/<neighborhoodOrOrgId>/<channelId>`
  * `synmesh://comm/<neighborhoodOrOrgId>/<channelId>/thread/<threadId>`
  * `synmesh://stramin/<projectId>[/page/<pageId>]`
  * `synmesh://form/<orgDidOrHandle>/<formId>`
  * *(Legacy alias `synmesh://kanban/task/<id>` MUST remain accepted by all parsers.)*

---

## 4. Portable Cross-Ecosystem Custom Emojis (`syn.emoji.v1`)

Schema: [`../schemas/emoji-pack.schema.json`](../schemas/emoji-pack.schema.json).

* **Human-Drawn, Zero Paywall:** Orgs, Neighborhoods, and individuals publish custom SVG / WebP / PNG / APNG emoji packs (`humanAuthoredAttestation: true`, explicit license + `authorDid` credit) synced over `iroh-blobs` + Freenet.
* **Open-by-Default Portability Across Current, Future & 3rd-Party Apps:** `portableSurfaces` is **optional and defaults to `["*"]`** so every `syn.emoji.v1` pack (referenced by `packId` + `shortcode` + `sha256` / `irohBlobHash`) works automatically across **all current and future 1st- and 3rd-party open-source Synmesh apps** without needing to be republished. Creators may optionally narrow `portableSurfaces` to well-known categories (`"comm"`, `"holovia"`, `"workspace"`, `"social"`) or any reverse-DNS 3rd-party `appId` / custom surface identifier.
* **Chrome vs. Content Rule:** Per [`../DESIGN_SYSTEM.md`](../DESIGN_SYSTEM.md), UI chrome (bars, buttons, Waybar tabs, status tags) remains clean ASCII/terminal typography with zero Unicode color emojis. `syn.emoji.v1` custom emojis belong strictly inside **user/community content, messages, and reactions**.

---

## 5. Distributed Public Edge Publishing & Sealed Forms (`syn.site.v1`, `syn.form.v1`, `synmesh-edge`)

> **Solves the QR-code reality:** A coworker or stranger scanning a printed breakroom flyer opens Safari or Chrome over HTTPS—without Freenet or any Synmesh app installed.

Generalizes `cairntag-edge`'s stateless projector + signed drop-box pattern into **`synmesh-edge`**:

### 5.1 Signed Single-File Site Bundles (`syn.site.v1`)
1. `Stramin` compiles a self-contained single-file `.html` bundle (`< 150 KB` target, zero external CDNs, zero trackers) + `syn.site.v1` manifest signed via the 2-hop chain (`Org Keylog → Dept Lead/Member`).
2. The canonical record publishes to Freenet (`syn.site.v1:<siteId>`). Because the bundle is completely self-contained and Ed25519-signed, **no untrusted mirror can alter its content undetected**.

### 5.2 Three Interchangeable HTTPS Delivery Rungs (`< 10s` Stranger Experience)
* **Rung A — Org Static Mirror:** 1-click push of the identical static `.html` bundle to an org domain (`atu1005action.org`), free static host (Codeberg Pages, Cloudflare Pages, GitHub Pages), or union `SeedBox`. Zero database; survives viral QR spikes cheaply.
* **Rung B — Federated `synmesh-edge` Gateways:** Any community `SeedBox` or VPS can run the stateless `synmesh-edge` binary, which fetches `syn.site.v1` from Freenet, verifies the org's 2-hop Ed25519 signature before caching in RAM, and serves `https://<gateway>/s/<id>`.
* **Rung C — Resilient Printed QR Routing:** Printed flyers encode a short org-controlled URL (DNS/redirect-swappable across healthy mirrors if a host drops), embedding the native Freenet contract key in page metadata. Optional dual-record `CairnTag` NFC stickers carry **Record 1** (HTTPS magic hook) + **Record 2** (raw mesh hash for cell-dead areas).

### 5.3 Zero-Trust Sealed Forms (`syn.form.v1` — Petitions & RSVPs)
1. **In-Browser Encryption Before Transmission:** Every exported `Stramin` petition or RSVP form embeds a lightweight WebCrypto routine that encrypts all PII fields (name, phone, email, garage/route, shift) **inside the phone browser** directly to the owning Department's `intakePublicKey` (`X25519` ephemeral key agreement + AEAD `XChaCha20-Poly1305` / `AES-256-GCM` native fallback).
2. **Decentralized-First Submission Ladder:**
   * If local `synmeshd` / Freenet is reachable → commit directly to `syn.form.v1:<formId>`.
   * Otherwise → POST the **opaque ciphertext** (plus optional lightweight PoW anti-spam token matching `cairntag-edge`'s `StatelessEdgeIngestStore`) to the configured fallback list of Stateless Drop-Boxes, which relay envelopes blindly into Freenet.
   * **Offline Garage Queue:** If reception drops (e.g., underground bus garage), the browser queues the encrypted envelope in `localStorage` and retries automatically when connectivity returns.
3. **Host Blindness & Private Workspace Intake:** Neither static hosts nor drop-boxes can decrypt signer identities or correlate submissions. Authorized Department stewards decrypt queued rows inside the Action Bundle's private **Roster / Petition Table**; optional non-PII counters (e.g., total signature count or opted-in first-name pledges) may be published as signed public summaries.
