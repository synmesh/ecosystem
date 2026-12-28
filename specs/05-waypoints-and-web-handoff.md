# 05 — Waypoint Identity, Decentralized-First Resolution & `< 10s` Stranger Magic (`v1.0`)

> **Core Architecture ("Decentralized-First, Graceful Internet Fallback"):**
> * **Sovereign Data From Day 1:** Every waypoint's canonical ecosystem identity is a **128-bit (`16-byte`) Reticulum-compatible cryptographic hash** (`waypointHash`) paired with a signed `WaypointManifest`. Because payloads are self-certifying (`Ed25519`-signed), they are 100% transport-agnostic—working identically over **Reticulum**, **Freenet**, **`iroh` P2P**, or **HTTPS fallback** with zero data migration as the mesh grows from a single founder seed node on Day 1 to full community mesh coverage over time.
> * **`cairntag.org/<id>` Delivers Real `< 10s` Magic (Not an App-Download Wall):** For a stranger tapping or scanning a `CairnTag` without an app installed, `cairntag.org/<id>` is the **initial magic hook** and **universal fallback**—rendering the live Spot Card, 5-locale UI, and 1-tap `Log visit` / `Still here` / `Claim stamp` reward in `< 10 seconds` with zero account wall (per [`../CairnTag/LAUNCH_CARD_AND_SEEDING.md`](https://codeberg.org/synmesh/cairntag/src/branch/main/LAUNCH_CARD_AND_SEEDING.md)).

---

## 1. Dual-Layer Waypoint Addressing (Mesh Hash + Short Human Code)

Every physical `CairnTag` contains an NFC IC (`NTAG213`/`215`/`216`, `ST25DV`+`CH32V003`, or `NTAG424 DNA`); printed QR codes serve visual discovery/branding and camera fallback:

1. **Canonical Mesh & On-Chip Key (`waypointHash` — `16 bytes` / `128 bits`):**
   ```text
   waypoint_hash_16b = SHA256( b"cairntag-anchor-v1:" || owner_pubkey_32b || uid_7b || geohash6_bytes || nonce_16b )[0..16]
   ```
   * Fits in `16 bytes` of binary CBOR on-chip (`cairntag.org:r2`), has a collision-free $2^{128}$ space offline, proves steward ownership without a central registry, and routes natively over **Reticulum (`RNS`)** and **Freenet** (`syn.waypoint.v1:<waypointHashHex>`).
2. **Short Lid / Hook Code (`onboardingShortCode` — e.g. Founder `1`..`1000` or `8`-char Crockford Base32 `8K4M9P2X`):**
   * Stored in Record 1 (`https://cairntag.org/<id>`) and printed as the lid QR so strangers get the `< 10 second` magic card immediately, while mapping 1:1 to `waypointHash` (with coordinates + `uid_7b` disambiguating any accidental duplicate sheet prints).

---

## 2. Automatic Resolution Order (Capability-Verified Mesh, Zero Blackholes)

Whenever a client resolves or writes `CairnTag` / `Synmesh` state, it tries transports in **decentralized-first order**—while strictly verifying that a local Reticulum peer actually **holds the requested data** (for reads) or **can route/ferry it to its destination** (for writes), rather than blindly stopping at any generic `RNS` transport node:

1. **On-Chip NFC Silicon + Local Vault (`0 ms`, Always Available):** Reads signed `cairntag.org:r2` Anchor and `cairntag.org:log` visitor ring buffer directly over 13.56 MHz RF + local cached regional packs.
2. **Capability-Verified Reticulum Mesh (`RNS` / `LXMF` — LoRa, Wi-Fi HaLow, BLE, LAN):**
   * **Not just any `RNS` node:** Bare Reticulum transport relays that do not announce `synmesh.*` destination aspects are skipped in `0 ms` for data resolution. Synmesh-capable nodes (`TrailHead`, `BaseCamp`, `CairnExplorer`, or peers running `synmesh-net`) announce a signed **`RnsPeerCapability`** descriptor declaring:
     * `servedAspects` (`synmesh.waypoint.v1`, `synmesh.cell.v1`, `synmesh.outbox.v1`, `synmesh.positioning.v1`),
     * `cachedGeohashPrefixes` + compact `waypointBloom` filter (which regional slices they actually hold locally), and
     * `egressMode`: `BackboneGateway` (live Freenet/`iroh` uplink, e.g. `BaseCamp` or online phone) vs. `StoreAndForwardMule` (off-grid `TrailHead` or `CairnCompass` Data Mule that ferries signed bundles until reaching a gateway).
   * **Per-Query Read Fallthrough:** Clients query a reachable `RNS` peer **only** if its announced coverage matches the target `waypointHash` / `geohash` (or `BackboneGateway`). On `NotCached` or tight timeout (`250 ms` BLE/HaLow, `1500 ms` LoRa), the resolver **immediately continues** to Rung 3 → Rung 4—and once resolved, may seed the self-certifying `Ed25519`-signed manifest back to local `TrailHead` caches.
   * **Two-Stage Store-and-Forward Writes:** Outgoing self-certifying, idempotent bundles (`WaypointManifest`, `community_log` harvests, `LXMF` mail) route to `BackboneGateway` peers first or `StoreAndForwardMule` peers when off-grid. Mules return `QueuedOnMule`, while the author retains the item in local `outbox.jsonl` until receiving a `CommittedToBackbone` receipt (or reaching Freenet/HTTPS directly)—eliminating blackholed writes.
3. **Freenet Contracts & Direct `iroh` P2P:** Queries `syn.waypoint.v1` / `syn.cell.v1:<geohash4>` / `syn.shortcode.v1` across Freenet peers (bootstrapped on Day 1 via the founder seed node over IP, automatically decentralizing across user Seed Banks as adoption grows).
4. **HTTPS Static / Seed Fallback (`cairntag.org`):** Guarantees 100% reliability on Day 1 when no mesh or Freenet peers hold the record—serving the `< 10s` stranger hook card and signed `WaypointManifest` JSON bundles over standard HTTPS.

---

## 3. Pre-Placement Flexibility, Multi-App `facets` & Stamp Continuity

* **Blank-Until-Deployed Silicon:** Coins carry `0` blown OTP lock bits until field placement. On first deployment tap, the app binds `uid_7b` + live coordinates, writes the immutable Anchor + NDEF headers, blows the OTP lock bits for the immutable pages, and publishes the signed `WaypointManifest`.
* **Composable `facets`:** App-specific behaviors (`org.cairn.game`, `org.anamnesis.loci`, `org.synmesh.weather`, `org.synmesh.civic`, `org.synmesh.openfind`, `org.synmesh.positioning`) live in `WaypointManifest.facets` ([`../schemas/waypoint-manifest.schema.json`](../schemas/waypoint-manifest.schema.json)) so placed tags gain new ecosystem capabilities without touching on-chip lock bits.
* **Sovereign Satellite-Free Terrestrial Positioning (`org.synmesh.positioning` / `CairnGrid`):**
  * Fixed, rigidly mounted `CairnTag`, `TrailHead`, `BaseCamp`, and Room Anchor nodes with verified coordinates (`isFixedRigid: true`, explicit `horizontalSigmaCm` / `verticalSigmaCm` uncertainty) double as **terrestrial positioning anchors** when GNSS satellites are unavailable, jammed, spoofed, underground, or indoors:
    1. **Tier 0 (`±0.02 m` Point Fix):** Tapping any signed passive `CairnTag` (`cairntag.org:r2`) resets 3D dead-reckoning drift to zero and calibrates barometric altitude (`QNH`).
    2. **Tier 1 (`±0.2–1.5 m` Real-Time 2.5D/3D Multilateration):** Fuses two-way RF slant ranges (**Bluetooth 6.0 Channel Sounding `nRF54L15` PBR+RTT**, **IEEE `802.15.4z/ab` UWB**, **Wi-Fi `802.11mc/az` FTM RTT**) from 2–3+ fixed anchors with barometric altitude (`BMP390` + live `TrailHead`/`BaseCamp` `QNH` reference locking `Z`) in local East-North-Up (`ENU`) coordinates, rejecting spoofed/multipath outliers via residual consistency checks.
    3. **Tier 2 (`±15–120 m` Backcountry / Neighborhood Mesh Fix):** Fuses `TrailHead`/`BaseCamp` Wi-Fi HaLow / Sub-GHz ranging envelopes + barometric DEM elevation-contour slicing + offline `.pmtiles` trail map-matching + 9-DOF IMU dead reckoning.
* **Stranger Web-Hook → Native Vault Stamp Continuity (Plumbing Contract):**
  * When a stranger claims a stamp on `cairntag.org/<id>` before installing a native app, the browser generates a signed, idempotent `PhysicalEvent` (`waypoint_visit` with `id` + `dedupeKey` + `regionCode`) that can be imported into **the Vault** (`state/fitness.jsonl`) via deep link or exported stamp artifact. *(Exact visual layout and UX flow of the Passport Stamp Card and export affordance are reserved strictly for human design specification + mockup prior to UI implementation.)*
* **Coarse-Day Public Privacy:** Exact tap timestamps stay strictly in the user's private local Vault; on-chip `community_log` slots and shared check-in summaries truncate to **UTC Calendar Day (`day_u16`)**.
