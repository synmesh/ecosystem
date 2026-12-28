# Integrum Ecosystem & Under-the-Hood Architecture Map (`v2.0` — Live Implementation Map)

> **Purpose:** Canonical map of the **Integrum** open ecosystem (`AGPL-3.0-or-later` + narrow copyleft-preserving [App Store Section 7 Additional Permission](./APP_STORE_ADDITIONAL_PERMISSION.md); hardware `CERN-OHL-S-2.0`; creative/docs `CC-BY-SA-4.0`; bundled OSM boundaries `ODbL-1.0`).  
> **Interactive Explorer:** Open [`docs/architecture-explorer/index.html`](./docs/architecture-explorer/index.html) locally (100% offline) or publish via **GitHub Pages** for a live collapsible Flowchart Tree, Kanban Build Board, Packet Traces, and Community Theme Pack Lab (auto-synced from `DESIGN_TOKENS.json` via `node scripts/sync-design-tokens.mjs`).  
> **Tracks both:** what is **already compiled and verified on disk today** vs. **next-wave modules** so the architecture never drifts from the actual codebase. See [Core Protocol Specs](./specs/README.md) for wire contracts.

---

## 1. Live System Stack Diagram (Hardware $\rightarrow$ Rust Backbone $\rightarrow$ Apps $\rightarrow$ Open Commons)

```mermaid
flowchart TD
    subgraph HW["1. Physical World & Open Hardware Suite"]
        NFC["CairnTag Lite & Standard Coins (NTAG215/216 · NTAG424 · RISC-V Harvester)"]
        FIXED["TrailHead & BaseCamp Nodes (RP2350 Hazard3 RISC-V · HaLow + Socketed LoRa · BMP390 QNH)"]
        HAND["Mobile Phones (iOS CoreNFC + Zero-GMS Android NfcA) · CairnCompass · CairnExplorer"]
        HOMEHW["Living-Room RVA23 SeedBox Cube · Open Spatial Visor · Mimesis Camera Rig"]
    end

    subgraph RUST["2. Built & Verified Rust Backbone (Cargo Workspace — 38/38 + 247/247 Tests Passing)"]
        CT_CORE["cairntag-core (#![no_std])<br/>NFC OTP Framing · 0xC2 Compact Anchor · HKDF/Ed25519 · CairnGrid 3D Positioning · Global RF Governor"]
        SYN_CORE["synmesh-core<br/>did:synmesh Keylog · JCS Signatures · Vault OR-Map & Rollback · 4-Rung Resolver · Sybil/Blackhole Trust"]
        SYN_NET["synmesh-net<br/>iroh Dual-ALPN Gate · SeedBank · Stadium Crowd Radio Governor · PacketModemAdapter · LocalSend Guard"]
        SYN_HOST["synmesh-host & synmesh-client<br/>Embedded-First synmeshd (0600 Socket + :47291 Origin/Bearer Guard) · Mobile EmbeddedMiniVault"]
        CE_CORE["cairnengine-core<br/>Two-Tier 100% OSM Polygon R-Tree (4,879 Relations) + .pmtiles v3 MVT Refiner · Dead-Zone Atlas · Data Mule DTN · Territory & Cartridges"]
        CT_EDGE["cairntag-edge<br/>Zero-DB Static Edge Projector & synmesh://claim-stamps Continuity"]
        MOB_FFI["cairn-mobile-ffi + mobile/{ios,android}<br/>Panic-Safe C-ABI · Atomic Read-Back-Verified NFC Provisioners · AOSP/CoreLocation Sensors"]
    end

    subgraph NEXT["3. Next-Wave Shared Engines (Planned Extensions on CairnEngine & Synmesh)"]
        ROUTE["CairnEngine Multimodal Router<br/>MOTIS v2 / Valhalla Tiled OSM + GTFS + GTFS-RT + GBFS · Local Pass/Fare Wallet · On-Device ML Reranker"]
        STREET3D["Open 3D StreetView & Mimesis World Graph<br/>Panoramax STAC + VGGT Feed-Forward Depth + StreetGaussians/SpotLessSplats (.spz) over Freenet + iroh-blobs"]
        TRANS["Synmesh Local Translation Service<br/>OSM name:* + Transliteration -> Bergamot/Marian Fast MT -> Shared On-Device 3B-4B GGUF/MLX LLM"]
    end

    subgraph APPS["4. User-Facing Surfaces & Applications (Styled via DESIGN_TOKENS.json)"]
        WEB["cairntag.org/<id><br/>< 10s Zero-Login Spot Card & Stamp Continuity"]
        CAIRN_APP["CairnEngine Suite<br/>Field Sealer · Territory/Data-Mule Game · Multimodal Transit/Bike Navigator"]
        ANAM["Anamnesis (anamnesis-core + Tauri + Godot 4.8)<br/>FSRS · Library of Loci · Spatial Memory Palaces · Give Back Flame"]
        HOLOVIA["Holovia + Character/Flora/World Studios<br/>3D Home · Neighborhoods · Mailbox · Party Portals"]
    end

    subgraph COMMONS["5. Two-Way Open Commons"]
        OSM["OpenStreetMap (ODbL-1.0) · Transitous (GTFS/GBFS)"]
        PANO["Panoramax Federated Street Imagery (CC-BY-SA-4.0)"]
        OC_MANG["Opencaching (OKAPI) · Mangrove Reviews · Upstream Reticulum LXMF"]
    end

    HW --> CT_CORE
    HW --> MOB_FFI
    CT_CORE --> SYN_CORE
    CT_CORE --> CE_CORE
    SYN_CORE --> SYN_NET
    SYN_NET --> SYN_HOST
    SYN_CORE --> CT_EDGE
    CE_CORE --> MOB_FFI
    SYN_HOST --> MOB_FFI

    CE_CORE --> ROUTE
    CE_CORE --> STREET3D
    SYN_HOST --> TRANS

    CT_EDGE --> WEB
    MOB_FFI --> CAIRN_APP
    ROUTE --> CAIRN_APP
    STREET3D --> CAIRN_APP
    STREET3D <--> HOMEHW
    STREET3D --> HOLOVIA
    TRANS --> CAIRN_APP
    TRANS --> ANAM
    TRANS --> HOLOVIA
    SYN_HOST --> ANAM
    SYN_HOST --> HOLOVIA

    CE_CORE <--> OSM
    CE_CORE <--> OC_MANG
    ROUTE <--> OSM
    STREET3D <--> PANO
```

---

## 2. Under-the-Hood Codebase Inventory (What Exists on Disk Right Now)

| Crate / Directory | Build Status | Exact Job Under the Hood |
| :--- | :--- | :--- |
| [`crates/cairntag-core/`](https://codeberg.org/synmesh/core/src/branch/main/crates/cairntag-core/) | **Built (`#![no_std]`)** | 7-byte silicon `Uid7B`, Founder (`1..=1000`) & Crockford Base32 IDs + **reserved root URL blocklist (`v1`, `ingest`, `opt-out`, `dispute`)**, **`X25519` ECDH + `#![no_std]` `BLAKE3-AEAD`**, `114 B` `0xC2` UID-bound `Ed25519` Spot Anchor + **forward-compatible CBOR transcript verification (future keys `>= 13`)**, exact 4-byte page-aligned `NTAG215`/`216` `community_log` + OTP lock-bit generator, `CairnGrid` RANSAC 3D multilateration + motion-regime anti-spoofing, and **worldwide Day-1 `RfComplianceGovernor`** (`EU27`/EEA/UK/Africa `EU868`, `US`/`CA`/`MX`/`BR`/Americas, `TW`, `JP`, `KR`, `IN`, `SG`/`HK`/`ASEAN`, + global `2.4 GHz <= +10 dBm`). |
| [`crates/synmesh-core/`](https://codeberg.org/synmesh/core/src/branch/main/crates/synmesh-core/) | **Built** | `did:synmesh` root/device `keylog.jsonl` lifecycle (survives stolen phone rotation), **Day-1 solo backup engine (`solo_recovery.rs`: `98 B` `cairntag.org:rk1` Drawer Master-Key `CairnTag` + printable QR recovery kit, gentle post-3rd-stamp trigger)**, RFC 8785 JCS canonical signing, Vault `PhysicalEvent` (`localBiometrics` strip, 1-click capability rollback, offline Atlas Stamps, `uidLineage[]` chip rotation), capability-verified 4-rung Decentralized-First resolver (`NFC/Vault` $\rightarrow$ `Reticulum RNS` $\rightarrow$ `Freenet + iroh` $\rightarrow$ `HTTPS`), and Sybil/blackhole mesh health scoring. |
| [`crates/synmesh-net/`](https://codeberg.org/synmesh/core/src/branch/main/crates/synmesh-net/) | **Built** | Dual-ALPN (`synmesh/sync/1` + legacy `anamnesis/sync/1`) default-deny peer gate, signature-verified `SeedBankManager`, `LocalSend` same-room LAN guard, Stadium-Scale `compute_crowd_mesh_radio_plan`, `PacketModemAdapter` LoRa quarantine, **plus live wire transports (`wire_transports.rs`)**: byte-exact **`RNS` `500 B` MTU + `HDLC` TCP (`rnsd`) + `KISS` (`RNode`) + signed `LXMF`**, live forward-secret **`X25519`+`BLAKE3-AEAD` direct P2P sockets** gated before allocation, and live **Freenet HTTP/1.1 `PUT/GET` gateway client**. |
| [`crates/synmesh-host/`](https://codeberg.org/synmesh/core/src/branch/main/crates/synmesh-host/) & [`crates/synmesh-client/`](https://codeberg.org/synmesh/core/src/branch/main/crates/synmesh-client/) | **Built (`2/2` suites)** | Embedded-first single-app `synmeshd` (`0600` Unix socket + `:47291` DNS-rebinding `421` & browser `Origin`/`Bearer` guard + `5/hr` notification cap) and `< 5 ms` `connect_or_host` client + mobile `EmbeddedMiniVault` lossless merge. |
| [`crates/cairntag-edge/`](https://codeberg.org/synmesh/core/src/branch/main/crates/cairntag-edge/) | **Built** | Zero-database static edge tree projector (`v1/{waypoints,shortcodes,cells,telemetry}/*.json` + `.well-known` iOS Universal Links / Android App Links exclusions), **stateless signed-envelope write-back drop-box (`StatelessEdgeIngestStore`)** with WebCrypto Hashcash PoW 3-key maintenance quorum, **4-tier anti-griefing Opt-Out Authority Verifier** (steward sig / official OSM operator domain / 3-steward quorum / physical on-chip `cairntag.org:r2` EEPROM possession for private parcels $\rightarrow$ non-destructive `relocation_quarantine`), and `synmesh://claim-stamps` continuity bundles. |
| [`crates/cairnengine-core/`](https://codeberg.org/synmesh/core/src/branch/main/crates/cairnengine-core/) | **Built** | **Two-Tier 100% OpenStreetMap Offline Geo Resolver** (bundled `2.78 MB` STR Polygon R-Tree covering `249` `ISO3166-1` countries + `4,630` `ISO3166-2` subdivisions, auto-refined by local `.pmtiles` v3 Hilbert/MVT `boundary=administrative` packs + **worldwide `plan_planet_hilbert_ranges_for_bbox` & standalone sub-archive byte-range slicer**), **mobile OS battery governor (`mobile_runtime.rs`: `0.0%/hr` idle geofences, `< 1.5%/hr` active hikes)**, `.synmesh-nosync` Home-Zone Privacy Cloak, Priority Dead-Zone Atlas + `QuietLeaf` Anti-Slop Relay Gate, 6-class Data Mule DTN Courier game engine, 72h-buffered Territory & Cartridge runtime, and OSM/OKAPI + App-Store-compliant 1-tap UGC safety quorum. |
| [`crates/cairn-mobile-ffi/`](https://codeberg.org/synmesh/core/src/branch/main/crates/cairn-mobile-ffi/) & [`mobile/`](https://codeberg.org/synmesh/core/src/branch/main/mobile/) | **Built** | Panic-safe C-ABI (`cairn_mobile_ffi.h`: field seal, visitor tap, web stamps, offline OSM lookup, **mobile power plan**, and **`98 B` Drawer Master-Key `CairnTag` seal/unseal**) + headless **iOS (`Swift` + `CoreNFC` + `CMAltimeter` + `applyPowerPlan`)** and **Zero-GMS Android (`Kotlin` + `NfcA` + AOSP GPS/Barometer + `applyPowerPlan`)** shells. |
| [`Anamnesis/core/`](https://codeberg.org/synmesh/Anamnesis/src/branch/main/core/) | **Built (`247/247` tests)** | Full `Anamnesis` Rust core wired onto `synmesh-core` & `cairntag-core` via `synmesh_bridge.rs` (auto-upgrading legacy `did:key` archives and crediting `CairnTag` relays, Data Mule deliveries, and OSM surveys to the *Give Back* flame). |
| [`scripts/sync-design-tokens.mjs`](./scripts/sync-design-tokens.mjs) & [`themes/`](./themes/) | **Built & Synced** | Compiles [`DESIGN_TOKENS.json`](./DESIGN_TOKENS.json) into CSS, Hyprland, Waybar, iOS SwiftUI (`IntegrumDesignTokens.swift`), and Android Compose (`IntegrumDesignTokens.kt`). |
| [`character-studio/`](https://codeberg.org/synmesh/holovia-studios/src/branch/main/character-studio/) & [`flora-studio/`](https://codeberg.org/synmesh/holovia-studios/src/branch/main/flora-studio/) | **Built Web/3D Studios** | Clean-room parametric VRM avatar studio & procedural Solarpunk flora/grove studio. |

---

## 3. Planned Spatial, Routing, 3D StreetView & Local Translation Extensions

| Module | Foundation & Open Upstream | How It Plugs Into the Backbone |
| :--- | :--- | :--- |
| **Sim-Grade & Stereo-VR 3D World Twin $\leftrightarrow$ `Mimesis` (`syn.world3d.v1`)** | **Panoramax** (`CC-BY-SA-4.0` STAC, incl. `panoramax.osm.tw`) + **360° Walk/Bike Video** + **VGGT / `SAM 2`** + **`2DGS` / `StopThePop` `.spz` + `SOGS`** + **Intrinsic PBR + OpenDRIVE / `3D Tiles 1.1` / `OpenUSD`** | Built as a **4-artifact physical, visual, lighting & style-agnostic twin** (`geohash7` ~`150 m` Freenet manifest cells + `iroh-blobs` chunks, **`~1.8–4.5 MB/block`**, `~15–25 MB/km`, `~45–80 GB` per major metro sharded P2P) powered by `meshopt`+`KTX2` Layer 1 PBR, mesh-residual `.spz`/`SOGS` Layer 2 splats, keyframe novelty gating, `3D Tiles 1.1` 3-LOD streaming (`< 250 MB` VR VRAM), and docked/LAN-offloaded compute (`3–8 s` phone NPU preview, `20–90 s` full bake):<br>• **Layer 1 (Metric Physics, Semantics & Multi-Style PBR Twin):** Watertight bare-earth `DTM` terrain + semantic collision/surface meshes (`asphalt`, `cobblestone`, `curb`, `glass`, `foliage_permeable`) + **OpenDRIVE** lane splines + de-lit intrinsic PBR (`albedo`, `normal`, `roughness`) + 1-click exports to **`OpenUSD`**, **`glTF 2.0`**, **`3D Tiles 1.1`**, **`CityJSON`**, and **`OpenDRIVE`**. Because geometry is semantic, the exact same street switches instantaneously between **1:1 Photorealism**, **Native `Holovia` Solarpunk** (`HoloviaToon`/`HoloviaPainterly`/`Flora Studio` human-authored asset & shader packs — zero AI art!), and **Architectural Maquette**.<br>• **Parametric-First Architecture, Props & Signage (External Files Strictly as Fallback — [`schemas/world3d-parametric.schema.json`](./schemas/world3d-parametric.schema.json)):** Extends `Flora Studio`'s `< 4 KB` continuous-equation model across the whole built environment:<br>  1. **Rung 1 — Continuous Parametric Genome (`< 1–6 KB` JSON, always solved first):** Buildings (`footprint_polygon_m`, `floor_heights_m`, `arcade_inset_depth_m`/`騎樓`, `roof_recipe`, `window_recipe` [`width_m`, `height_m`, `recess_mm`, `mullion_cols_rows`, `arch_radius_m`], `balcony_recipe`, `cornice_profile_bezier`), urban props (`prop_recipe.json` 3D splines + quaternion `organ` sockets — live sliders in 2D or 6DoF VR), and **`syn.signage.v1`** (`brand:wikidata` `SVG`/`MSDF` Beziers + `~120 B` 3D channel/neon/lightbox/pylon sweep profiles + `~180 B` per-storefront layouts, 1-click **Trademark-Safe / `Holovia` Lore Swap**, and **Native 3D In-Sign Translation** via `syn.i18n.v1`).<br>  2. **Rung 2 — Non-Parametric Residual Attachments (`non_parametric_attachments[]`):** Quaternion-mounted `.glb`/`meshopt` or `.spz` files emitted **only** when `fit_rmse_mm > threshold` (hand-carved temple `龍柱` dragon pillars, irregular sculptures, bespoke reliefs) plus canonical clean-prop + `~6 KB` UV sticker decals.<br>  3. **Rung 3 — Real-World Fidelity Wear & Damage Residuals (`real_world_fidelity_residuals`, default `weathering_weight = 1.0` on verified ground truth):** `~15–45 KB` UV2 patina atlas (rain streaks, moss, sun bleaching, rust runoff) + sparse `damage_anomaly_patches[]` (`~4–20 KB` PBR + local heightfield displacement deltas for cracks, spalling, chipped tiles, settlement sag, `鐵窗` cages, timestamped for **4D diffing**) + `LOD2` `2DGS` clutter splats.<br>• **Procedural Kinematic Interactivity (`KinematicDoorPortal`, `< 300 B`/doorway):** `SAM 2` + hardware keypoint tracking infers `hinge_revolute`, `sliding_prismatic`, `revolving_continuous`, or `rollup_shutter` mechanics (`hinge_edge`, `swing_direction`, `angle_limits_deg`, `slide_stroke_m`, `proximity_auto_open_radius_m`, damping/mass) exporting 1:1 to `OpenUSD` `UsdPhysics`, Godot `HingeJoint3D`/`SliderJoint3D`, and WebXR. Coupled to aligned walkable `interior_cell_cid` scans (`VGGT` + `QNH` floor lock): doors **latch** physically when `interior_cell_cid` is null (zero empty voids), and `privacy_scope: local_vault_nosync` keeps private homes off the commons.<br>• **4-Tier Epistemic Provenance, "Terra Incognita" & 5-Rung Botanical Species Cascade:** Every building and wilderness cell tags `tier3_ground_verified` (full wear/damage residuals), `tier2_single_view_extrapolated` (sparse CC tourist/journalist photos registered onto OSM footprints), `tier1_aerial_and_map_prior` (zero hallucinated AI textures/cracks — urban uses OSM + satellite albedo/shadows + regional parametric grammar at `weathering_weight = 0.0`), or `tier0_unmapped_void`. Trees resolve via a **5-rung `BotanicalSpeciesInference` cascade**: (1) `community_botanist_verified` (`Flora Studio` `< 4 KB` `flora.json` community expansions with `Co-authored-by:` credit), (2) `municipal_cadastre_or_osm_taxon` (city tree cadastres & OSM `species=*`), (3) `ground_visual_bark_leaf_id` (`Pl@ntNet`/`BioCLIP-2` + `branchSketch` fit), (4) `multispectral_phenology_allometry` (multi-season `Sentinel-2` deciduous/evergreen/blossom spectrum + `GEDI` height-to-crown *Tallo* allometry), and (5) `ecological_niche_guild_prior` (`GBIF`/`iNaturalist` + slope/elevation/wetness).<br>• **Layer 2 (Stereo-Consistent `90–120 Hz` VR Radiance & Hybrid `LOD-Light` Filmmaking Proxy — Mandatory on `band3..band5`):** Per-pixel depth-sorted `2DGS` / `StopThePop` `.spz` locked onto Layer 1 + spatial acoustic reverb zones + the **`LodLightRadianceProxy`** (`~80–100 KB`/block coarse `~8k–12k`-splat 3D radiance `.spz` cloud + `L2` sky SH + `< 2 KB` parametric analytic light emitters from `prop_recipe.json` streetlamps & `syn.signage.v1` neon/channel signs). `< 0.35 ms` GPU cost gives filmmaking & `Mimesis` cameras true 3D parallax reflections in eyes, glass, wet asphalt, and chrome **plus** dynamic day-to-night relighting.<br>• **Continuous 6-Band Orbital-to-Store-Interior Seamless Zoom (`10,000 km -> 10 cm`):** `WorldCellSeamlessManifest` (`band0_orbital` → `band1_metro` → `band2_district` → `band3_block` → `band4_sidewalk` → `band5_interior`) uses `f64` ECEF cell centers converted to Camera-Relative `RTE` `f32` coordinates (zero float jitter!), portal frustum prefetching through shop windows, and seamless acoustic + `LOD-Light` indoor cross-fades through `KinematicDoorPortal`—zero loading screens.<br>• **Layer 3 ("Living Street" Dynamic & Microclimate Layer):** Cleanly empty by default (`SpotLessSplats`), or toggled ON as stylized Solarpunk *Digital Echo* flows + live `GTFS-RT` transit + live `BaseCamp`/`TrailHead` `QNH`/rain/wind.<br>• **Zero-Install Browser / WebGPU / WebXR Viewer:** **`MapLibre GL JS`** + **`pmtiles` JS** + **`3D Tiles 1.1`** + **WebGPU** (with WebGL2 fallback) rendering `meshopt`/`.glb` + `KTX2` Layer-1 PBR alongside WASM `.spz` + WebGPU radix-sorted `2DGS` Layer-2 splats with 1-click **WebXR** headset entry—streaming over `synmeshd :47291` (`iroh-blobs`/Freenet) or static HTTPS Range Requests with progressive `LOD1 -> LOD2` phone fallback.<br>• **Multi-Altitude Aerial, Balloon, Drone & LiDAR Fusion (Optional Seed):** Fuses street-level 360° captures with `OpenAerialMap` drone/tethered-balloon STAC orthos and open-government LiDAR/orthophotos (`USGS 3DEP`/`NAIP`, German state `LoD2 CityGML` + `DOP`/`DGM1`, Taiwan `NLSC` Open DEM, `Copernicus`/`Sentinel-2` macro LODs) to close the street-canyon rooftop & courtyard blind spot—gated by airspace geozone preflight in `geo_safety.rs` (EASA/DIPUL, Taiwan CAA, FAA LAANC, Korea `KR-*` MND). |
| **First-Class Multimodal Transit, Cycling & Walking Router (+ South Korea `KR-*` Local-First)** | **`MOTIS v2`** / **`Valhalla`** tiled graphs + **OSM** + **GTFS / GTFS-RT / NeTEx** (**Transitous** + **`data.go.kr`/`TAGO`**) + **`GBFS`** (YouBike, Citi Bike, Nextbike, **`Ttareungi`**) | Built directly on the `CairnEngine` spatial core so every OSM curb-cut/surface survey, trailhead washout log, weather QNH/rain front, and `fitness.jsonl` pace feeds routing. Combines a private local **Mobility Pass & Membership Wallet** (`.synmesh-nosync`: Taiwan TPASS, Deutschlandticket, Seoul Climate Card / K-Pass / Korean Integrated Transfer Discount, Citi Bike $\rightarrow$ true marginal out-of-pocket cost) with Pareto search + on-device ML reranking. **South Korea (`KR-*`) First-Class Legality:** Uses crowdsourced OSM ground-truth + 100% on-device offline `.pmtiles` & routing (zero cross-border export of restricted `1:5,000` NGII government data to foreign cloud servers!), `data.go.kr`/`TAGO` nationwide GTFS, Seoul `Ttareungi` (`따릉이`) `GBFS`, and `military=*` security-perimeter placement/capture blocks. |
| **Unified Local LLM (`Anamnesis` + Translation) & `BaseCamp` Commons (`synmesh.llm.local` & `syn.i18n.v1`)** | **Rung 0:** OSM `name:*` + offline transliteration<br>**Rung 1:** **Bergamot / Marian** int8 (`~40 MB`, `< 15 ms`)<br>**Rung 2:** Single shared **Qwen-3 / Gemma-3 (`3B–4B` `GGUF` / `MLX`)**<br>**Rung 3:** **`BaseCamp` / `SeedBox` `8B–14B` + Human Quorum (`syn.i18n.v1`)** | **Zero resource duplication across apps AND LLMs:** One single `mmap`-loaded `3B–4B` `GGUF`/`MLX` model inside `synmeshd` (`<vaultRoot>/models/llm/`) serves **both** **`Anamnesis`** (`org.anamnesis.runtime.llm` dialogue practice & Tier-3 concept structuring) **and** **`synmesh-translate`** over local IPC (`llm.local` / `translate.local`), using priority preemption (foreground interactive requests preempt background batch jobs), optional hot-swappable `~20 MB` `LoRA` adapters, idle eviction, and LAN `iroh` QUIC offload. Mains/solar **`BaseCamp`** nodes and **`SeedBox` Cubes** additionally run stronger `8B–14B` models with regional glossaries to pre-translate public, non-private strings into Freenet `syn.i18n.v1` (with bilingual human overrides ranked highest). |
