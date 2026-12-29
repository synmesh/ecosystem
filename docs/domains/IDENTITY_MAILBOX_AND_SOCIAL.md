# Identity, the Mailbox, Bulletin Board & Social Continuum (`v1`)

> **Core Rule:** Apps do not own your social graph or ask you to create new accounts. One portable **Integrum Key** (`did:key`), one friend list, **the Mailbox**, and your Neighborhoods follow you across **Holovia** (your 3D Home & Neighborhoods), the **Anamnesis Library**, your 2D phone messenger, AR overlays, and any 3rd-party portal app.

---

## 1. Zero-Login Bootstrap & Portable Identity (the Integrum Key)

When any **Integrum** app launches, it resolves the user's **Integrum Key** (`did:key`) in this order (never showing a username/password screen):
1. **Local / LAN Synmesh Bridge:** `GET http://127.0.0.1:47291/api/v1/synmesh/handoff` (returns `activeUser`, `didKey`, `archiveRoot`, `userStateRoot`).
2. **OS Integrum Pointer File** (when Desktop isn't running):
   * macOS: `~/Library/Application Support/Integrum/integrum.json`
   * Linux: `~/.config/integrum/integrum.json`
   * Windows: `%APPDATA%\Integrum\integrum.json`
   * Contains `{ "archiveRoot": "...", "activeUserId": "...", "didKey": "did:key:z6Mk...", "bridgeUrls": ["http://127.0.0.1:47291"] }`.
3. **Mobile / Standalone VR / Watch Pairing:** Scan a one-time QR code from Desktop/Home to pair over **Synmesh** (`iroh` QUIC) and mirror **the Integrum Key** profile + **Vault** subset locally.

---

## 2. Unified Neighborhoods & Organizations (Full-Featured Spaces, Spatial Call Bridge, Themes, Emojis & Inventory Grants)

* **Neighborhood = Organization (One Unified `did:synmesh` Primitive):** Friend circles, 3D social hubs, unions, co-ops, and open-source ecosystems share the **exact same `did:synmesh` (`kind: "org"`) primitive** and `org-keylog.jsonl` `k`-of-`n` multi-steward quorum defined in [06 — Unified Neighborhoods, Organizations, Quorums & Departments](../../specs/06-organizations-and-departments.md). Every Neighborhood/Org is **fully featured out of the box**—combining Departments (compartmented RFC 9420 MLS groups), Project & Workspace Hub bundles, Communication Channels & Slack-style Threads, `synmesh-edge` Sites/Forms, Custom Themes, Portable `syn.emoji.v1` packs, and a live 3D **Holovia** space with a **2D↔3D Video/Spatial Call Bridge** (VR/AR attendees meet "in person" while mobile/desktop attendees join the exact same call and see everyone in-world). New spaces start from a **2D + 3D Starter Template** and can be customized with the built-in toolkit or custom `.glb`/`.vrm` imports—up to becoming a **full custom virtual world or game** (using portable JSON rules / sandboxed WebAssembly).
* **Zero-Homeserver `< 30s` Onboarding & Browser Preview First:** Joining a Neighborhood or Department uses a single signed QR code or invite link (`DepartmentInvite` / `NeighborhoodInvite`)—zero homeserver picking, zero passwords, zero session-verification emoji rituals, and self-healing MLS epoch catch-up. New users without a profile see `"What should people call you?"` (optionally customizable by Neighborhood leaders). When the native app is not yet installed, departments with `browserPreview: true` offer a lightweight browser preview + continuity handoff before asking to download; sensitive committees (`browserPreview: false`) enforce native-only MLS admission.
* **Per-Neighborhood Profile Overrides (Display Name & 3D Avatar):** Every user stores one **default display name** and one **default Holovia 3D VRM avatar** in their Vault, used automatically everywhere with zero re-typing—plus optional **per-Neighborhood display name and 3D avatar overrides**.
* **Separate Focused Apps, Shared Vault:** On mobile and desktop, the **2D Fluxer/Slack-style Communication App**, **Project & Workspace Hub**, **Stramin**, and **Holovia** remain separate focused installs (zero bloat), sharing one Vault and identity transparently per Spec 02.
* **Neighborhood Manifest (`neighborhood.json`):**
  * **Channels, Slack-Style Threads & Voice:** Text/media channels with first-class **Slack-style side-pane threads** (including `"Also send to channel"` and a dedicated `"My Threads"` view), live `iroh`/WebRTC spatial voice rooms, and bidirectional **`syn.link.v1`** links tying channels and threads directly to Project & Workspace Hub boards, Action Sheets, and individual task cards (plus a 1-tap Signal/SMS coexistence summary share; see [07 — Collaborative Workspaces](../../specs/07-collaborative-workspaces-and-edge-publishing.md)).
  * **The Bulletin Board:** Pinned events, group runs, quests, study meetups.
  * **Neighborhood Newsletter:** Important announcements delivered to members' Mailboxes.
  * **Custom Theme (`theme` + `designDoc`):** Neighborhoods can define their own colorscheme/tokens. Opening a Neighborhood on Phone/Desktop/3D renders **that Neighborhood's colorscheme by default**, unless the user has enabled a personal theme override.
  * **Portable Custom Emojis (`syn.emoji.v1`, [`emoji-pack.schema.json`](../../schemas/emoji-pack.schema.json)):** Human-drawn, zero-paywall SVG/WebP/PNG/APNG custom emoji packs scoped to an Org, Neighborhood, Personal Vault, or Public Commons (`iroh-blobs` + Freenet). `portableSurfaces` is **open-by-default (`["*"]`)** so packs work automatically across the **2D Neighborhood Messenger, 3D Holovia reactions, Project & Workspace Hub, and all current and future 1st- and 3rd-party open-source Synmesh apps & social platforms** (creators may optionally scope to category tokens or reverse-DNS `appId`s)—strictly within user/community content and reactions (keeping UI chrome clean terminal typography per [`DESIGN_SYSTEM.md`](../../DESIGN_SYSTEM.md)).
  * **Member Inventory Grants (`inventoryGrants/`):** Founders can mark Neighborhood-made props, furniture, badges, and avatar accessories as claimable so members can add them to their own **Home** and **Avatar**.
* **Door Switching & Live Neighborhood Presence:** Buttons outside your Home's front door let you choose which Neighborhood your door opens into right now. Stepping out your front door places you directly into that Neighborhood's live shared space (`iroh` QUIC / WebRTC), where you see everyone else currently in the Neighborhood, talk via spatial voice, react with custom emojis, and form parties to step through app Portals together.
* **2D Parity:** The exact same Neighborhoods, custom themes, emojis, channels, and voice rooms are accessible in the 2D Fluxer-style app on Phone/Desktop.

---

## 2B. Personal Homes & Apartments (`home.json`)

* **Default Layout + Toolkit:** Every user starts with a default Home/Apartment layout that can be rearranged with the built-in toolkit and decorated with props, trophies, and furniture collected across **any** ecosystem app (Anamnesis, Fitness/INTVL, Neighborhoods, 3rd-party games).
* **Private Home Invites:** Your Home is private by default; you can invite specific friends or Neighborhood members inside (enforced cryptographically via `iroh` QUIC + Ed25519 invite tickets) for private chats, hanging out, shared activities (like planning routes on your 3D Map Table), or spawning a Portal together from inside your Home.
* **Adaptive vs. Fixed Exterior (`exteriorMode`):**
  * `"match-neighborhood"` *(default)*: Your Home's **exterior** automatically adapts its facade to blend into whichever Neighborhood your front door is currently connected to (e.g., solarpunk cottage vs. cyber-neon apartment), while your **interior** stays yours.
  * `"fixed"`: Keeps your chosen personal exterior regardless of which Neighborhood you open your door into.

---

## 3. Unified **the Mailbox** (`inbox`) & Bulletin Board (`board`)

Messaging in the 2D app and checking your 3D Home Mailbox read/write the **same signed record stream**:

### A. Mailbox Item (`state/mailbox.jsonl` / synced via Synmesh: `iroh` & Reticulum)
Covers DMs from friends, **NPC character check-ins** (from `world/holovia/`), and **Neighborhood Newsletters**:

```json
{
  "id": "mail_0193c910-...",
  "kind": "dm",
  "fromDid": "did:key:z6MkFriend...",
  "fromName": "Alex",
  "toDid": "did:key:z6MkMe...",
  "neighborhoodId": "nbh_solarpunk_runners",
  "subject": "5k loop tonight?",
  "body": "Mapped a new lakeside loop—want to run it at 6pm?",
  "attachment": {
    "type": "route",
    "uri": "integrum://app/org.integrum.cairn/route/rt_8821"
  },
  "createdAt": "2026-12-26T10:15:00Z",
  "readAt": null
}
```
* **Valid `kind` values:** `dm` (friend message), `npc` (**Holovia** character letter/quest), `newsletter` (neighborhood-wide announcement), `system` (portal invite / unlock notice).
* **Cross-Surface Delivery:** Sending a `dm` on your phone triggers a push notification on the recipient's phone/watch *and* places a physical envelope in their 3D Home Mailbox.

### B. Neighborhood Bulletin Board (`org.integrum.neighborhood.board`)
Pinned notices visible on the physical wooden/holo **Bulletin Board** outside homes in that Neighborhood *and* in the 2D Neighborhood header:
* Group runs / fitness challenges, Study Commons sessions, shared quests, and community world-building calls.
* Includes optional `portalUri` (`integrum://app/...`) so clicking a flyer on the Bulletin Board can immediately spawn a portal or open the 2D event.

---

## 4. Shared Avatars & Cross-App Unlocks

* **Portable Avatar (`avatars/<slug>/avatar.json` + `.vrm`/`.glb` + `portraits/*.webp`):** Authored in the **[Integrum Character Studio](https://github.com/synmesh/Umbau/blob/main/docs/CHARACTER_CREATOR_SPEC.md)** and standardized on **VRM 1.0 / glTF 2.0** (`SkeletonProfileHumanoid` + Full Anthropomorphic chains, 13 `BoneAttachment3D` sockets + `mobility_assist`, ARKit 52 blendshapes, 4 LOD/proxy tiers including `model.proxy.vrm`, and auto-baked 2D expression busts). Users set one **default 3D avatar** in their Vault and MAY assign **per-Neighborhood 3D avatar overrides** (matching per-Neighborhood display name overrides—falling back automatically to the default wherever unset).
* **Shared Unlocks:** Non-toxic, milestone-earned cosmetics, badges, titles, and home props earned in *any* ecosystem app (e.g., completing a 50 km territory milestone in **CairnEngine** or mastering a UDC branch in Anamnesis) are recorded in **the Vault** (`<userStateRoot>/state/unlocks.json`, verifiable from `events.jsonl`) so every app can display or equip them.

---

## 5. Directional Personal Boundaries & Opt-In `18+` Space Consent (`SFW` & Adult Continuum)

* **Universal SFW Personal Boundaries (Every User, Every Space):** Every user controls directional **Personal Bubble**, **SFW Touching** vs. **SFW Being Touched** (hugs, headpats, hand-holding, and `presence_haptics_bus.gd` tactile warmth), and proximity comfort—revocable in `< 16 ms` at any moment.
* **Zero-Visibility Opt-In `18+` Capability & Space Modes (See [`CHARACTER_CREATOR_SPEC.md §6C`](https://github.com/synmesh/Umbau/blob/main/docs/CHARACTER_CREATOR_SPEC.md)):**
  * Default installations ship 100% SFW with zero adult UI or assets mounted unless a consenting adult (`18+`) explicitly installs `org.integrum.capability.intimacy-v1`.
  * Any **Neighborhood** (`neighborhood.json`), world instance, **Private Home**, or **private sub-room inside an SFW world** can be designated `18+`, protected by an explicit **Entry Consent & Boundary Check-In Gate** (and completely invisible/insulated from non-participating users outside).
  * `18+` spaces support both **`pairwise_consent`** (per-partner mutual grants) and **`blanket_venue`** (adult club/venue mode where consented attendees within line-of-sight share ephemeral venue-keyed visibility), while always enforcing each user's asymmetric 4-way personal boundaries (**`Seeing`**, **`Being Seen`**, **`Touching`**, and **`Being Touched`**) with instant unilateral revocation.
