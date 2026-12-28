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

## 2. Neighborhoods (Custom Worlds, Themes, Emojis & Inventory Grants)

* Each **Neighborhood** is a decentralized community space (hosted via River-style Freenet contracts + `iroh` QUIC for live voice/presence). New Neighborhoods start from a **2D + 3D Starter Template** and can be customized with the built-in toolkit or custom `.glb`/`.vrm` imports—up to becoming a **full custom virtual world or game** (using portable JSON rules / sandboxed WebAssembly).
* **Neighborhood Manifest (`neighborhood.json`):**
  * **Channels & Voice:** Text/media channels and live `iroh`/WebRTC spatial voice rooms.
  * **The Bulletin Board:** Pinned events, group runs, quests, study meetups.
  * **Neighborhood Newsletter:** Important announcements delivered to members' Mailboxes.
  * **Custom Theme (`theme` + `designDoc`):** Neighborhoods can define their own colorscheme/tokens. Opening a Neighborhood on Phone/Desktop/3D renders **that Neighborhood's colorscheme by default**, unless the user has enabled a personal theme override.
  * **Custom Chat Emojis (`emojis/`):** Server-scoped custom emojis usable in 2D chat, Mailboxes, and 3D reactions.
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

* **Portable Avatar (`avatars/<slug>/avatar.json` + `.vrm`/`.glb` + `portraits/*.webp`):** Authored in the **[Integrum Character Studio](https://codeberg.org/synmesh/holovia-studios/src/branch/main/docs/CHARACTER_CREATOR_SPEC.md)** and standardized on **VRM 1.0 / glTF 2.0** (`SkeletonProfileHumanoid` + Full Anthropomorphic chains, 13 `BoneAttachment3D` sockets + `mobility_assist`, ARKit 52 blendshapes, 4 LOD/proxy tiers including `model.proxy.vrm`, and auto-baked 2D expression busts).
* **Shared Unlocks:** Non-toxic, milestone-earned cosmetics, badges, titles, and home props earned in *any* ecosystem app (e.g., completing a 50 km territory milestone in **CairnEngine** or mastering a UDC branch in Anamnesis) are recorded in **the Vault** (`<userStateRoot>/state/unlocks.json`, verifiable from `events.jsonl`) so every app can display or equip them.

---

## 5. Directional Personal Boundaries & Opt-In `18+` Space Consent (`SFW` & Adult Continuum)

* **Universal SFW Personal Boundaries (Every User, Every Space):** Every user controls directional **Personal Bubble**, **SFW Touching** vs. **SFW Being Touched** (hugs, headpats, hand-holding, and `presence_haptics_bus.gd` tactile warmth), and proximity comfort—revocable in `< 16 ms` at any moment.
* **Zero-Visibility Opt-In `18+` Capability & Space Modes (See [`CHARACTER_CREATOR_SPEC.md §6C`](https://codeberg.org/synmesh/holovia-studios/src/branch/main/docs/CHARACTER_CREATOR_SPEC.md)):**
  * Default installations ship 100% SFW with zero adult UI or assets mounted unless a consenting adult (`18+`) explicitly installs `org.integrum.capability.intimacy-v1`.
  * Any **Neighborhood** (`neighborhood.json`), world instance, **Private Home**, or **private sub-room inside an SFW world** can be designated `18+`, protected by an explicit **Entry Consent & Boundary Check-In Gate** (and completely invisible/insulated from non-participating users outside).
  * `18+` spaces support both **`pairwise_consent`** (per-partner mutual grants) and **`blanket_venue`** (adult club/venue mode where consented attendees within line-of-sight share ephemeral venue-keyed visibility), while always enforcing each user's asymmetric 4-way personal boundaries (**`Seeing`**, **`Being Seen`**, **`Touching`**, and **`Being Touched`**) with instant unilateral revocation.
