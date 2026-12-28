# Integrum Architecture: Holovia, Synmesh & the App Ecosystem (`v1`)

> **Core Idea:** **Integrum** is an open, decentralized ecosystem and framework—not a single monolithic game. **Holovia** is the 3D world and spatial launcher (**Your Virtual Home** & **Neighborhoods**); **Apps** (study, fitness/GPS, AR fieldwork, 3rd-party multiplayer games in Unity/Godot/Unreal/Web) plug into **the Integrum Key**, **the Mailbox**, one social graph, and **the Vault** over **Synmesh** across **VR, AR, Desktop, Mobile, and Watch**.

---

## 1. The Spatial Metaphor (3D Home Hub ↔ 2D Real-World Continuum)

```text
                    ┌───────────────────────────────────────────┐
                    │      YOUR VIRTUAL HOME (Holovia Hub)      │
                    │                                           │
  Door + Circle     │  • Front Door Buttons ──► Switch Active   │
  Buttons           │    Neighborhood (Discord/Fluxer Server)   │
  (Outside)         │  • the Mailbox ──► DMs, NPC Letters, News │
                    │  • Bulletin Board ──► Neighborhood Events │
                    │  • Reading Nook ──► Close Eyes ──►        │
                    │      Private Library (Anamnesis)          │
                    │  • Virtual Watch / HUD ──► Spawn Portals  │
                    └─────────────────────┬─────────────────────┘
                                          │
              ┌───────────────────────────┼───────────────────────────┐
              ▼                           ▼                           ▼
   ┌──────────────────┐        ┌──────────────────┐        ┌──────────────────┐
   │  Anamnesis App   │        │   CairnEngine    │        │  3rd-Party App   │
   │  (Study / Tools) │        │ (Fitness / GPS)  │        │ (Unity / Godot / │
   │                  │        │                  │        │  Unreal / Web)   │
   └────────┬─────────┘        └────────┬─────────┘        └────────┬─────────┘
            │                           │                           │
            └───────────────────────────┼───────────────────────────┘
                                        ▼
            ┌───────────────────────────────────────────────────────┐
            │        2D Real-World Continuum (Phone / Watch /       │
            │        AR Glasses / Desktop)                          │
            │  • Fluxer-style 2D Messenger ◄──► Home Mailbox        │
            │  • Outdoor GPS / AR Waypoints ◄──► 3D Route Table     │
            │  • Watch HR / Cadence / Micro-cards                   │
            └───────────────────────────────────────────────────────┘
```

### How Every Piece Connects
1. **Your Home / Apartment (3D/VR/Desktop Launcher):**
   * **Front Door & Neighborhood Selector:** Buttons beside your door let you pick which **Neighborhood** (social circle / server) your front door opens into. Stepping outside puts you into a live shared space (**Synmesh** / `iroh` QUIC / WebRTC) where you see and socialize with everyone else in that Neighborhood and form parties before spawning Portals. Your Home's **exterior** can automatically match the active Neighborhood or stay fixed to your personal style, while your **interior** is customizable with props earned from any app.
   * **Private Home Invites:** Invite friends into your Home (encrypted **Synmesh** `iroh` QUIC + Ed25519 invite) for private voice/text chats, shared activities, or forming a party before stepping through a Portal.
   * **the Mailbox:** Receives personal messages, **Holovia** companion letters, and important neighborhood newsletters/announcements. Sending a message in the 2D phone messenger delivers it straight to the recipient's phone *and* drops a letter into their 3D Home Mailbox.
   * **Neighborhood Bulletin Board:** Displays pinned community notices, group workouts, study sessions, and local quests for the active Neighborhood.
   * **Custom Neighborhood Worlds & 6DoF In-VR Flora Sculpting:** Neighborhoods start from a 2D + 3D template and can be customized with the built-in toolkit, imported `.glb` assets, or live **6DoF OpenXR / 2D Flora & Solarpunk Grove Sculpting** ([FLORA_AND_GROVE_SPEC.md](https://codeberg.org/synmesh/holovia-studios/src/branch/main/docs/FLORA_AND_GROVE_SPEC.md))—pulling living trunks, grafted garden pergolas, **Bio-Lamp Hybrid** streetlamps, **Algae Photobioreactor** conduits, and **Phyllotaxis Solar-Collector Supertrees** directly out of 3D air (`1:20` seated Bonsai comfort scale ↔ `1:1` walk-under scale) and syncing `< 4 KB` deterministic `flora.json` recipes live via Loro CRDTs.
   * **Reading Nook:** Sitting down and closing your eyes transitions seamlessly into your private **Anamnesis Library**—kept separate from the outer social world by design.
2. **Virtual Smartwatch / HUD (Portal Spawner):**
   * Open your virtual watch/HUD anywhere in Home or a Neighborhood to **spawn a Portal** to any installed ecosystem app.
   * Friends in your party can **step through the portal together**, preserving their **Integrum Key** (`did:key`), avatar, party roster, and return path.
3. **2D & AR Real-World Continuum:**
   * Every ecosystem app adapts to the surface you're currently on (`vr`, `ar`, `desktop`, `mobile`, `watch`).
   * Example: Plan a running/geocaching route on a 3D map table at Home → step outside with **Mobile + Watch + AR Glasses** (breadcrumb arrows, pace, physical QR/NFC waypoints) → return home to see your newly claimed territory and updated **Unified Fitness Profile** in 3D.

---

## 2. Supported Surfaces

Every app declares which surfaces it supports in its `integrum-app.json` manifest:

| Surface Key | Devices | Typical Role |
| :--- | :--- | :--- |
| `vr` | Quest, Steam Frame, PCVR | Embodied Home, Library, VR workouts, 3D multiplayer portals |
| `ar` | AR Glasses, Mobile/Quest Passthrough | Real-world route breadcrumbs, HR/pace HUD, physical waypoint overlays, spatial flashcards |
| `desktop` | macOS, Windows, Linux, Steam Deck | Full 2D/3D companion, route/course authoring, tool bridges |
| `mobile` | iOS, Android | Outdoor GPS tracking, 2D Neighborhood messenger, camera/NFC/QR scanning, offline study |
| `watch` | Apple Watch, WearOS, etc. | Glanceable workout/study HUD, HR & cadence streaming, quick wrist replies |

---

## 3. Data & Transport Independence

Just like `SPEC.md`, **Integrum** separates **where data lives** from **which app is running**:
* **the Vault (`<archiveRoot>/`):** Holds the user's **Integrum Key** (`did:key`), `events.jsonl` / `fitness.jsonl`, `posts.jsonl`, `friends.json`, `avatars/`, and `accessories/`.
* **Synmesh — Local Bridge (`127.0.0.1:47291` / LAN):** Live IPC (**Synmesh Bridge**) between running apps on the same device or LAN (Desktop ↔ VR headset ↔ Phone ↔ Watch), paired with LocalSend for direct LAN handoff.
* **Synmesh — Decentralized Sync (`iroh` QUIC, Freenet, Reticulum/LXMF):** Syncs messages, **the Mailbox**, bulletin boards, friend presence, and party rendezvous across devices with zero central corporate server.
