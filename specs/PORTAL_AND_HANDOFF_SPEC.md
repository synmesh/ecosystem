# Portal, App Manifest & Cross-Engine Handoff Spec (`v1`)

> **Goal:** Allow friends standing in the **Holovia** Home Hub to spawn a portal and step together into **any** **Integrum** ecosystem app—even a completely separate binary built in **Unity, Unreal, Godot, WebXR, or Mobile**—while keeping their **Integrum Key**, avatar, party, and return path intact.

---

## 1. Integrum App Manifest (`integrum-app.json`)

Every app in the **Integrum** ecosystem ships an `integrum-app.json` manifest (used by the Home Portal Spawner, Watch HUD, and 2D App Launcher):

```json
{
  "schemaVersion": 1,
  "appId": "org.integrum.cairn",
  "name": "CairnEngine — Trails & Territory",
  "version": "0.1.0",
  "author": "Elaina",
  "license": "AGPL-3.0-or-later",
  "engine": "godot",
  "surfaces": ["mobile", "watch", "ar", "vr", "desktop"],
  "launchUri": "integrum://app/org.integrum.cairn",
  "capabilities": {
    "supportsPartyPortals": true,
    "supportsGuestPass": false,
    "requiresOwnershipCheck": false,
    "streamsFitnessEvents": true,
    "readsAvatarVrm": true
  },
  "surfaceModes": {
    "vr": "3d-route-table-and-workout",
    "ar": "outdoor-route-and-waypoint-hud",
    "mobile": "gps-territory-tracker",
    "watch": "hr-and-pace-companion",
    "desktop": "route-planner-and-analytics"
  },
  "permissions": [
    "identity.read",
    "avatar.read",
    "friends.read",
    "activity.write",
    "mailbox.notify"
  ]
}
```

### Third-Party & Commercial Apps
Third-party developers (e.g., an indie multiplayer game built in **Unity** or **Unreal**) use the exact same manifest:
* Set `"engine": "unity"` (or `"unreal"`, `"webxr"`, `"native"`).
* If the game is paid/owned: set `"requiresOwnershipCheck": true`. When a friend group steps into the portal:
  * Players who own/have the app installed launch directly into the shared lobby via `launchUri`.
  * Players who don't own it either see a clean store/install prompt or—if `"supportsGuestPass": true`—launch a free guest/lobby client hosted by the owner.

---

## 2. Deep-Link URI Scheme (`integrum://`)

Every registered app handles a standard OS deep-link URI:

```text
integrum://app/<appId>/join?ticket=<base64url-ticket>
```

Common actions:
* `integrum://app/<appId>/open` — Launch solo on the current surface.
* `integrum://app/<appId>/join?ticket=...` — Step through a Portal with a signed **Portal Ticket**.
* `integrum://app/org.holovia.home/return?session=<id>` — Return from any app back to the user's **Holovia** Home Hub (or Neighborhood).

---

## 3. Signed Portal & Party Ticket (`PortalTicket`)

When a user spawns a portal from their virtual smartwatch/HUD, the Home Hub generates a short-lived `PortalTicket` (signed by the host's Ed25519 **Integrum Key** / `did:key`) and shares it with party members over **Synmesh** (`iroh`/WebRTC):

```json
{
  "schemaVersion": 1,
  "ticketId": "ptk_0193c900-...",
  "targetAppId": "com.indie.coop-dungeon",
  "hostDid": "did:key:z6Mk...",
  "sessionId": "sess_8f92a1",
  "rendezvous": {
    "transport": "iroh",
    "peerAddr": "iroh://...",
    "fallbackWebRtc": "freenet://..."
  },
  "party": [
    {
      "didKey": "did:key:z6MkHost...",
      "displayName": "Elaina",
      "avatarUri": "integrum://avatars/elaina/avatar.json"
    },
    {
      "didKey": "did:key:z6MkFriend...",
      "displayName": "Alex",
      "avatarUri": "integrum://avatars/alex/avatar.json"
    }
  ],
  "context": {
    "neighborhoodId": "nbh_solarpunk_runners",
    "returnUri": "integrum://app/org.holovia.home/return?session=sess_8f92a1"
  },
  "issuedAt": "2026-12-26T10:30:00Z",
  "expiresAt": "2026-12-26T10:45:00Z",
  "signature": "<ed25519-base64url>"
}
```

### What the Receiving App Does on Launch
1. **Verify signature & expiry** against `hostDid`.
2. **Load local Integrum Key** (via **Synmesh Bridge** or local `integrum.json`—zero login screen!).
3. **Connect to `rendezvous`** (or its own game server keyed by `sessionId`) so everyone who stepped through the portal lands in the **same multiplayer instance**.
4. **Spawn each party member's avatar** from their `avatarUri` (VRM 1.0 / glTF 2.0) or clean fallback if custom assets are still downloading.
5. **Offer a "Portal Home" button / exit portal** pointing to `context.returnUri`.

---

## 4. 2D ↔ 3D Cross-Surface Handoff (Apple Continuity Pattern via Synmesh)

Apps don't just portal between 3D worlds—they also hand off state over **Synmesh** between **3D/VR** and **2D/AR/Phone/Watch**:
* **3D → Mobile/AR:** Planning a route on the 3D Map Table sends a `HandoffIntent` (`"action": "start_route"`, `"routeId": "..."`) to the user's paired phone/AR glasses.
* **Mobile/Watch → Holovia:** Finishing a workout or scanning a physical waypoint flushes the event to **the Vault**; when you next enter **Holovia** (your 3D Home or **Anamnesis Library**), the world reflects it immediately (no manual import).
