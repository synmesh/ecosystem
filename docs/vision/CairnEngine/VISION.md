# CairnEngine — Project Vision & Design Document (Draft)

> **Status:** Pre-Code Vision & Architecture Alignment  
> **License:** AGPL-3.0  
> **Platforms:** Android first, iOS to follow  
> **Ecosystem:** [Ecosystem Map](../../../ECOSYSTEM_MAP.md) · [Architecture](../../domains/ECOSYSTEM_ARCHITECTURE.md) · [CairnTag Hardware](https://codeberg.org/synmesh/cairntag/src/branch/main/README.md) · [Core Protocol Specs](../../../specs/README.md)

---

## 1. Core Thesis: Making the World Feel Real

Most mainstream GPS games treat the physical world as a flat wallpaper behind corporate-spawned cartoons. **Geocaching, Letterboxing, Gadget Caches, Adventure Labs, and Munzee** feel magical because they are rooted in **physical intentionality**: a real person stood there, noticed something worth sharing, or crafted something with their hands.

This project blends **INTVL-style effort-based territory capture** with **real-world physicality and OpenStreetMap stewardship**, built as a free, open, AGPL-licensed, zero-paywall app inside the **Integrum** ecosystem that feeds the user's **Unified Fitness Profile** in **the Vault** (`fitness.jsonl`) and connects directly to **Anamnesis** and **Holovia** Neighborhoods.

### Non-Negotiable Principles
1. **Zero Login / Zero Paywall:** No corporate account wall, no paid tiers to hide or unlock waypoints, and no pay-to-win mechanics.
2. **Human-First Ethos:** Zero AI-generated art, 3D models, textures, music, sound effects, or lore.
3. **Local-Only Privacy:** Raw GPS tracks and biometrics (`localBiometrics`) never leave user-controlled devices. Only opt-in summaries are shared.
4. **Inclusive & Non-Toxic:** Supports `standard`, `wheelchair`, `seated`, and `low_impact` mobility modes, with a 72-hour rest/recovery buffer (no punishing streaks).

---

## 2. Solving the Chicken-and-Egg Problem

A location game shouldn't feel empty if you're the only player in your town on Day 1.

1. **Layer 0 — Solo-First Territory (Day 1 Playable Anywhere):**
   Your own movement (walking, running, cycling, wheelchair push) immediately claims territory on the map—no other players or physical tags required.
2. **Layer 1 — OpenStreetMap & Open-Data World Seeding:**
   Every town on Earth is already full of real physical anchors mapped in open datasets:
   - **OpenStreetMap:** Public book boxes (`amenity=public_bookcase` — open alternative to trademarked LFL), murals & public art (`tourism=artwork`), plaques & memorials (`historic=memorial`), trailheads, viewpoints, footbridges, benches, and water fountains.
   - **Opencaching (OKAPI):** Existing physical open-licensed caches (`.de`, `.pl`, `.us`, `.org.uk`, etc.) surfaced directly on the Discovery Layer with proper Creative Commons attribution and links back to the source node.
   - **Mangrove Reviews (`MaReSt`) & Wikivoyage / OpenTripMap:** Open, cryptographically signed POI reviews and volunteer travel context layered onto real-world places.
3. **Layer 2 — Neighborhood-Scale Density:**
   Local communities (running clubs, friend groups, campuses, **Holovia** Neighborhoods) only need 5–15 people placing a few physical waypoints or Field Trails to make a local area rich and alive.

---

## 3. Architecture Philosophy: Open Toolkit + Playable Cartridges

Rather than building a rigid single-game monolith, we build a **Composable Real-World Game Toolkit** (shared engine + local-first vault + transport layer) and ship original **Game Cartridges** built on top of it:

* **One Hub App + Homescreen Shortcuts:** Players can browse and run cartridges inside one app, **and** pin any cartridge as a **1-tap Android/iOS Homescreen Shortcut** so it launches directly into that game without navigating menus. (Standout flagship modes can also be packaged as standalone apps later while sharing the exact same `fitness.jsonl`, **Integrum Key** (`did:key`), and waypoint vault.)
* **Original Default Cartridges (Respecting Existing Creators):** Default first-party cartridges focus on **INTVL-style Territory & Supply Lines**, **Field Trails / Letterboxing / Gadget Hunts**, **Data Mule Courier Relays**, and **OSM Stewardship**. We intentionally avoid cloning *Jet Lag*'s commercial Hide & Seek product as a default mode.
* **Location-Aware Remixing:** When loading or remixing a cartridge in any town or trail system, the toolkit automatically pulls in **local area challenges, curses, OSM anchors, and community waypoints** from that region's repository so generic rulepacks immediately feel tailored to the place you're standing.

---

## 4. Hybrid Waypoints (`integrum://waypoint/<id>`): One Physical Piece, Many Games

Rather than locking physical objects to a single app, every waypoint is an open, game-agnostic spatial primitive. **Any** ecosystem app (**CairnEngine**, Anamnesis, or 3rd-party **Integrum** games) can read the same physical piece.

### Supported Waypoint & Hybrid Modes
A single waypoint can combine one or more physical/digital layers:

| Mode | How It Works | Notes |
| :--- | :--- | :--- |
| **Passive QR + NFC Combo** | Printed weatherproof QR + anti-metal NTAG213/215/216 tag encoding the same `integrum://waypoint/<id>` URI | Instant camera or tap fallback; works even on metal posts with ferrite backing. |
| **Bring-Your-Own-Power Gadget** | Unpowered weatherproof enclosure with external **9V battery** terminals or **USB-C power bank** port | Zero internal battery drain in winter; solving the physical circuit/puzzle wakes an MCU to enable/write a rolling NFC token or display a code. |
| **Letterboxing Hybrid** | Weatherproof box with a **hand-carved rubber stamp**, inkpad, and physical logbook—paired with GPS proximity check (offline-capable) and an **optional in-box QR/NFC tag** | Traditional boxes without a tag log via GPS proximity + field note; box owners (or authorized stewards) can later attach an NFC/QR tag to upgrade an existing listing without duplicating it. |
| **Eyes-Up Observation (Adventure Lab)** | Human-written local story + an on-site question answerable only by looking at the real world | Zero physical container to maintain or vandalize. |
| **Multi-Stage ("Multicache")** | Stage $N+1$ coordinates remain hidden until Stage $N$ is solved/scanned | Protects physical final stages from drive-by vandalism and creates narrative walks. |
| **Anamnesis Memory Anchor** | Links a real-world spot to spaced-repetition / Memory Palace decks or study milestones | Visiting/completing the spot triggers or rewards Anamnesis progress via `events.jsonl`. |

### Physical Logbook → Optional Opencaching Bridge
When a player creates a physical waypoint, the flow asks whether it includes a **physical logbook they own/maintain**. If **yes**, it offers an optional **"Also list on Opencaching?"** action (via OKAPI / GPX export) paired with a clear visibility disclaimer:
> *Listing on Opencaching makes the waypoint's coordinates and description publicly visible to anyone without an account under Opencaching's Creative Commons license.*

### Physical Tag & URI Spec (**CairnTag** — NFC + QR)
- **URI Format:** `https://cairntag.<tld>/<id>` (Android App Link / iOS Universal Link that resolves 100% offline once installed, and opens a static discovery/install page for strangers without the app). Internal scanners normalize both `https://cairntag.<tld>/<id>` and `integrum://waypoint/<id>` to the same `<id>`.
- **ID Format:** Compact random 12–16 char Base32/Base58 ID or UUIDv7 (~30–36 chars total URI length for fast, low-density QR scanning).
- **NFC Hardware:** NTAG213 (144 B) or NTAG215 (504 B), single NDEF URI record (`RTD_URI`) by default, **write-locked / password-protected** before public placement; **anti-metal (ferrite-backed)** + epoxy-potted discs for outdoor/metal mounting. Remote `survey_benchmark` tags can optionally use NTAG215 with a compact **NDEF Record #2** (`geo:lat,lon,ele`) for zero-cache offline GPS/altimeter calibration.
- **QR Code:** Exact same URI string, Error Correction Level **Q (25%)** or **M (15%)**.

### CairnTag Infrastructure Tiers & Companion Handheld
All hardware tiers are documented in detail in the standalone **[CairnTag/](https://codeberg.org/synmesh/cairntag/src/branch/main/README.md)** sub-project ([Fixed Tiers](https://codeberg.org/synmesh/cairntag/src/branch/main/FIXED_TIERS_SPEC.md) · [Handhelds](https://codeberg.org/synmesh/cairntag/src/branch/main/HANDHELD_DEVICES_SPEC.md)). Every powered unit implements the **Field-Jump Emergency User-Power Standard** (direct power-path bypass booting in `< 250 ms` from external `9V` pads and/or `USB-C 5V/PD` even when an internal battery is dead, frozen, or omitted), plus an exterior passive `CairnTag Lite` QR/NFC fallback:

* **Placed Infrastructure (`CairnTag/`):**
  1. **`CairnTag Lite`** *(~\$0.25–\$0.60 small-batch)* — Passive anti-metal `NTAG213`/`NTAG215` + UV QR (`https://cairntag.org/<id>`); `NTAG215` variant holds Record #2 `geo:lat,lon,ele` for zero-cache `survey_benchmark` calibration.
  2. **`CairnTag`** *(~\$4.00–\$7.00 base, **no battery by default**)* — `nRF54L15` (BLE 5.4 / **BT 6.0 Channel Sounding**) or `ESP32-C3` + `ST25DV` dynamic NFC + maker expansion header for optional **Solar + LiFePO4 Battery HAT**, AA backplate, environmental sensor HAT, or Gadget Cache I/O. With a battery HAT attached, supports `< 0.5–1.5 s` **auto-splits** (adaptive 10–20 Hz pass-by RSSI bell-curve apex + GNSS/IMU virtual finish-line gate + BT 6.0 Channel Sounding).
  3. **`CairnTag TrailHead`** *(~\$34–\$48 small-batch)* — Dual-stage `nRF54L15` + `ESP32-S3` solar outpost with **both Wi-Fi HaLow (IEEE 802.11ah) and Sub-GHz LoRa/FSK standard**, BLE/2.4 GHz Wi-Fi phone sync, microSD `.pmtiles` map/trail kiosk, and onboard **`BMP390`/`SHT40` micro-weather sensor**.
  4. **`CairnTag BaseCamp`** *(~\$75–\$120 small-batch)* — Linux SBC Freenet Seed Bank, `iroh` relay, **both Wi-Fi HaLow and LoRa/FSK standard**, and full local weather + air-quality station (`BMP390` QNH barometer, `SHT40`, `SEN55` PM2.5/VOC/NOx, RS-485 wind/rain bus). Ideal for civic hubs such as **Minneapolis Cargo Bike Library lockers**.
* **Carried Companions (`CairnTag/`):**
  1. **`CairnCompass`** *(~\$22–\$35 small-batch)* — Sunlight-readable 1.28" Sharp MIP wayfinder puck (`nRF54L15`, multi-GNSS, 9-DOF, `BMP390`, NFC reader, BT 6.0, LoRa/FSK Data Mule, swappable 14500/AA + USB-C bypass).
  2. **`CairnExplorer`** *(~\$95–\$145 BOM; flagship Garmin competitor)* — Dual-domain `nRF54L15` + `RK3566`-class Linux handheld running full offline **MapLibre Native** maps, **dual-band L1+L5 GNSS**, 3.5"–4.0" transflective display, **both Wi-Fi HaLow and LoRa/FSK**, BT 6.0, NFC **reader/writer**, `BMP390`/`SHT40`, 2× swappable 21700 cells, and **5V/9V Reverse USB-C OTG** to jump-start depleted nodes.
  3. **BYO Community Hardware** *(e.g., LilyGO T-Deck Plus, RNodes)* — Supported via the lightweight `no_std` Rust Field Terminal mode.

---

## 5. Core Gameplay Loops

### A. Territory Capture & Fortification (INTVL-Inspired)
- **Two-Layer Map (Personal Strava-Style + Opt-In Competition):**
  - **Personal Explored Map (Permanent):** Always active, local-first, and never decays or gets erased. Acts as a full private fitness/exploration log (`fitness.jsonl` + personal territory polygons).
  - **Opt-In Competitive Turf & Leagues:** Players who want rivalry to drive their running/cycling can opt into **Public Leagues** or **Private Leagues** (friends, clubs, Neighborhoods).
  - **Effort-Based Travel Classes & Speed-Gating:** Competitive turf is separated by **effort-per-km travel classes** (e.g., `on_foot` / `wheelchair`, `cycling`, `low_impact` / `seated`) so cyclists don't steamroll runners/wheelers, and capture automatically pauses above driving speeds.
- **Semi-Freeform Polygon Capture (Loosely Tied to Roads & Trails):**
  - Moving in a closed loop (or bridging between your existing territory edges / anchors) claims the enclosed **semi-freeform polygon**.
  - Tracks are **loosely snapped to OpenStreetMap ways** (streets, sidewalks, footpaths, trails) so claimed territories cleanly hug real-world city blocks and trail loops without GPS jitter—while falling back smoothly to simplified GPS polygons in open parks or unmapped areas (and optionally surfacing those unmapped paths for OSM mapping!).
  - Supports incremental expansion (bridging off existing territory) so `wheelchair`, `seated`, and `low_impact` players can grow territory at any pace without needing giant single-session loops.
- **Fortification Decays, Not Territory:**
  - Claimed competitive territory **never vanishes on its own** while you're traveling or resting—it stays yours until another player physically contests it.
  - Instead, **fortification strength decays** over time (after a **72-hour rest/recovery buffer**). High fortification makes a polygon much harder to contest/flip; decayed fortification makes it easier for a challenger to take.
  - **Ways to Fortify:** Revisiting the area, tapping physical waypoints or Signal Outposts inside it, completing nearby Field Trails, or submitting verified **OSM micro-surveys** along your route.
- **Supply Lines:** Moving between two physical waypoints or Signal Outposts in a single session establishes a **Supply Line** corridor that boosts fortification across connected territory and rewards point-to-point endurance.

### B. OpenStreetMap Stewardship Loop
Improving OSM is a first-class mechanic across our location-based games—designed like **StreetComplete** to prevent spam:
- **Proximity-Gated Micro-Surveys:** Surfaced at rest stops or in the **post-run summary** (never forcing a runner to stop mid-stride). Covers `surface`, `lit`, `wheelchair`, `kerb`, `opening_hours`, `name`, and `Still here?`.
- **Adding Missing POIs:** Structured POI templates (benches, fountains, murals, bookcases, businesses) gated by GPS proximity + Proof of Effort/Vouching, with OSM Notes fallback for users without an OSM account.
- **Cleanup & Freshness:** `Still here` / `Gone or Closed` check-ins with a **2-person independent quorum** to archive gone waypoints and queue OSM review.
- **Map Completeness:** Regional/Neighborhood completeness meters turn mapping into a cooperative goal.
- **Anamnesis "Give Back" Bar:** Verified OSM surveys, Mangrove on-site reviews, and stewardship actions emit local `events.jsonl` entries so **Anamnesis's community "Give Back" bar** fills directly from improving the real-world map.
- **Opt-In OSM OAuth 2.0:** Players never *need* an OSM account to play (preserving Zero Login); linking OSM is purely opt-in for direct changeset uploads.

### C. Transport-as-Gameplay: Synmesh (Freenet + Reticulum + iroh)
**Synmesh**—the ecosystem's unified networking layer—doubles as a real-world game mechanic and community infrastructure builder:
- **Freenet (Connected Layer):** Handles global/regional cartridge repositories, public Discovery Layer packs, Neighborhood feeds, and community sync without central corporate servers.
- **Reticulum / LXMF (Off-Grid Trail & Local Mesh Layer):** Runs over **LoRa, BLE, Wi-Fi, and IP** so hiking trails and dead zones stay playable without cell service:
  - **Human "Data Mule" / Courier Relays:** Players' phones automatically pick up encrypted LXMF messages, Field Notes, or game-state bundles at one node/trailhead and physically carry them along their route to deliver at another node or when back online.
  - **Signal Outposts:** Persistent solar/window/trailhead Reticulum nodes act as **Waystations / Relay Hubs** on the map—providing off-grid trail/map-pack sync, dead-drop mailboxes, and territory fortification.
  - **Rewarding Useful Infrastructure (Not Bedroom Spam):** Outpost rewards and Anamnesis "Give Back" credit scale with **unique travelers served**, **messages/packets relayed**, and **dead-zone coverage**—incentivizing placing nodes where people actually need off-grid signal.
  - **Lightweight Hardware Target (LilyGO T-Deck):** An ultra-lightweight off-grid **"Field Terminal"** mode (compass bearing + distance to waypoints/Signal Outposts, LXMF dead-drops, text Challenge Cards, and Data Mule packet carrying over LoRa/BLE/Wi-Fi without heavy vector maps) is a stretch/companion target for ESP32-S3 LoRa handhelds like the T-Deck Plus.

---

## 6. Composable Cartridge & Challenge Card Model (Toolkit Sketch)

To keep the engine modular (and allow **1-tap homescreen shortcuts** per game mode), every game runs as a declarative **Cartridge** composed from shared primitives:

### A. Cartridge (`cartridge.json` / `.toml`)
* **Metadata:** `id`, `title`, `version`, `license` (`AGPL-3.0` / `CC-BY-SA`), `authorDid`, `supportsHomescreenShortcut`.
* **Travel & Accessibility:** Allowed effort-based classes (`on_foot`, `wheelchair`, `cycling`, `low_impact`, `seated`) + speed-gating rules.
* **Scope:** `solo`, `public_discovery`, `private_league`, or `neighborhood`.
* **Rule Modules:** Enables/configures any mix of `polygon_territory`, `supply_lines`, `field_trail_stages`, `data_mule_relay`, `bingo_grid`, and `osm_stewardship`.
* **Area-Aware Mixing (`areaMixins`):** Queries the player's current region (via local cache, Freenet, or Reticulum Outpost) to automatically mix in local **OSM POIs**, **CairnTags**, **Opencaching caches**, and **community Challenge Cards / Curses**.

### B. Challenge Card / Curse (`card.json`)
* **Type:** `challenge` | `curse` | `stewardship` | `anamnesis_review`.
* **Location Binding:** `anywhere`, `osm_tag_query` (e.g., `tourism=artwork`, `amenity=public_bookcase`), specific `cairntag_id`, or `region_bbox`.
* **Verification Method:** `gps_distance`, `polygon_loop`, `cairntag_scan`, `eyes_up_qa`, `osm_micro_survey`, `mangrove_review`, `gadget_token`, or `letterbox_log`.
* **Outputs:** Emits `PhysicalEvent` (`fitness.jsonl`) and/or stewardship `events.jsonl` (filling Anamnesis's "Give Back" bar) alongside cartridge-specific rewards (fortification, Supply Line boosts, relay progress).

### C. Launch Default Cartridges
1. **Territory & Supply Lines** *(INTVL-inspired semi-freeform OSM-snapped polygons, fortification decay, Public/Private Leagues)*
2. **Field Trails & Hybrid Hunts** *(Eyes-up Adventure Trails, Letterboxing hybrids, 9V/USB-C gadgets, Opencaching)*
3. **Data Mule & Signal Outposts** *(Reticulum/LXMF off-grid courier relays & trailhead waystations)*
4. **World Stewardship** *(OSM micro-surveys, 2-person cleanup quorum, Mangrove reviews, Map Completeness)*

---

## 7. Discovery & Anti-Vandalism Without Paywalls

Groundspeak used a paywall to deter drive-by vandals and hide sensitive coordinates. We replace the paywall with **effort, scoping, and multi-stage hiding**:

1. **Global Public Discovery Layer:**
   Anyone can see public OSM anchors, public Field Trails, and public multi-stage trails while traveling—no Neighborhood membership required.
2. **"Proof of Effort OR Vouching" Publishing Gate:**
   - **Solo Pioneer:** In an empty town with no other players, you unlock public publishing purely through logged physical movement (e.g., X km / Y active sessions).
   - **Active Town:** Newcomers can unlock publishing either through Proof of Effort *or* by being vouched in by 1–2 existing players (Web of Trust).
3. **Neighborhood-Scoped Layers:**
   Neighborhoods can still host private/local-only caches, events, and Bulletin Board trails for their own members.
4. **Multi-Stage Hiding & 2-Person Quorum:**
   Keeping final physical coordinates hidden behind Stage 1+ solves (and requiring 2 independent reports to delete/archive shared nodes) protects physical caches without charging money.

---

## 8. Target Platforms & Tech Stack Architecture

To support **Android, /e/OS (and de-Googled forks), iOS, Ubuntu Touch, and LilyGO T-Deck** from one shared engine—while integrating directly with **`anamnesis-core`**—the stack is split into a **pure-Rust Core** and **thin native platform shells**:

### A. Pure-Rust Shared Core (`cairnengine-core` + `anamnesis-core`)
* **Shared Ecosystem Crates:** Directly interoperates with `anamnesis-core` (**Integrum Key** / `did:key` identity, `events.jsonl` / `fitness.jsonl` in **the Vault**, and **Synmesh**'s Freenet contract mirror & Smart Seed Bank, `iroh` P2P, and Reticulum L3 transport).
* **Game & Geo Engine:** Semi-freeform polygon math, OSM road/trail snapping, offline spatial indexing, Cartridge & Challenge Card runtime, CairnTag URI/benchmark calibration, and OKAPI/OSM/Mangrove sync.
* **`no_std` Embedded Sub-Crate:** Tiny shared crate for CairnTag parsing, bearing/distance math, text Challenge Cards, and Reticulum/LXMF packets—reusable on ESP32-S3 hardware.

### B. Zero-GMS Native Platform Shells
* **Android & De-Googled Forks (`/e/OS`, GrapheneOS, LineageOS, CalyxOS, F-Droid):**
  * **Zero Google Play Services:** Pure AOSP `LocationManager` + barometric `Sensor.TYPE_PRESSURE`, native `NfcAdapter`, CameraX + open-source ZXing/ZBar QR scanning, and `ShortcutManagerCompat` for 1-tap cartridge homescreen shortcuts.
  * **UI & Maps:** **Jetpack Compose** + **MapLibre Native** (offline `.pmtiles`/`.mbtiles` OSM vector maps styled via `DESIGN_TOKENS.json`) bound to Rust via **`UniFFI`**.
* **iOS (Following Android):**
  * **SwiftUI** + **MapLibre Native** + `CoreLocation` / `CoreNFC` / Universal Links, bound to the exact same Rust core via **`UniFFI`**.
* **Ubuntu Touch (Ubuntu Mobile):**
  * Same Rust core + thin Linux/QML (or Slint) shell + MapLibre Linux/Qt.
* **`CairnExplorer` & BYO Field Terminals (e.g., LilyGO T-Deck Plus):**
  * Flagship `CairnExplorer` runs full **MapLibre Native** offline maps on Linux alongside an `nRF54L15` `no_std` Rust supervisor; BYO ESP32-S3 LoRa handhelds (like the T-Deck Plus) run the lightweight `no_std` Rust Field Terminal mode (compass bearing + distance, LXMF dead-drops, text Challenge Cards, LoRa Data Mule).

---

## 9. Remaining Open Decisions Before Scaffolding Code

1. **Toolkit & Flagship Fitness App Name Clearance:** Wire protocols are insulated under the `synmesh` namespace ([specs/README.md](../../../specs/README.md)) alongside **Holovia** (3D metaverse), **the Vault**, **the Mailbox**, **CairnTag**, and **Anamnesis**. Complete final trademark/domain clearance for the top-level umbrella, working toolkit name (**CairnEngine**), and flagship fitness app name before public launch.
