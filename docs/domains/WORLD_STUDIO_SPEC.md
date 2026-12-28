# Integrum World Studio & Universal World Export Spec (`v1.0`)

> **Status:** Normative Architecture, Unified `WorldToolPlugin` Contract, CRDT Scene Schema & Zero-Lock-In Multi-Target Export Specification  
> **Code License:** `AGPL-3.0-or-later` *(incorporating clean-room `MIT` procedural flora, terrain & scene-export modules from [`SamG-Coder/ProcThreeTree`](https://github.com/SamG-Coder/ProcThreeTree) v2.30.0)*  
> **Creator Output Ownership:** **100% Creator-Owned (Zero Lock-In, Zero Royalties)** — Worlds authored in Integrum World Studio may be exported freely under any license (open or commercial) to standalone games, films, websites, tabletop maps, and physical 3D prints.  
> **Related Specs:** [schemas/world-scene.schema.json](../../schemas/world-scene.schema.json) · [FLORA_AND_GROVE_SPEC.md](https://codeberg.org/synmesh/holovia-studios/src/branch/main/docs/FLORA_AND_GROVE_SPEC.md) · [CHARACTER_CREATOR_SPEC.md](https://codeberg.org/synmesh/holovia-studios/src/branch/main/docs/CHARACTER_CREATOR_SPEC.md) · [ECOSYSTEM_ARCHITECTURE.md](./ECOSYSTEM_ARCHITECTURE.md) · [OPEN_SOURCE_POLISH_SPECS.md](./OPEN_SOURCE_POLISH_SPECS.md) · [specs/03-vault-sync-and-anti-abuse.md](../../specs/03-vault-sync-and-anti-abuse.md) · [PORTAL_AND_HANDOFF_SPEC.md](../../specs/PORTAL_AND_HANDOFF_SPEC.md)

---

## 1. Strategic North Star: "Polish Is the Moat, Not Lock-In"

Corporate metaverses (Roblox, Horizon Worlds, UEFN, closed social-VR SDKs) trap creators: if you spend 30 hours building a world with friends, your creation cannot leave their platform. Conversely, traditional open 3D pipelines force creators to juggle five disconnected tools (terrain generator + tree generator + CAD/mesh modeler + photogrammetry cleanup + game engine) and manually shuttle gigabytes of files between them.

**Integrum World Studio flips both problems on their head:**
1. **One Unified Worldbuilding Tool ("One Canvas, Pluggable Brushes, One Loro CRDT Scene"):** Terrain sculpting, winding trails, modular architecture, Home furniture, real-world `Meshroom` photogrammetry scans, procedural flora & Solarpunk bio-architecture (`Bio-Lamp Hybrids`, `Algae Photobioreactors`, `Phyllotaxis Solar Trees`), lighting/soundscapes, and interactive logic all live as **pluggable brushes inside one spatial studio**—working identically in **6DoF OpenXR VR** and **2D/3D Desktop & Tablet**.
2. **Maximum Utility Everywhere (1-Click Universal Export):** Any room, Home, Neighborhood, or Anamnesis UDC Mind-Hex built in World Studio exports cleanly in **one click** to **standard `.glb`/`.usdz`**, **ready-to-run Godot 4 projects**, **Blender Collection-Instance filmmaking scenes**, **zero-server standalone Web/WebXR HTML**, **Unity/Unreal indie game kits & 2D sprite sheets**, **vector SVG/PDF tabletop RPG battlemaps & zine cartography**, and **watertight 3D-printable `.stl`/`.3mf` architectural dioramas** (with an optional underside recess for a physical **CairnTag NFC coin**).

---

## 2. Unified Architecture: One Host, Pluggable `WorldToolPlugin` Brushes

```mermaid
flowchart TB
    subgraph SURFACES["Authoring Surfaces (Zero App-Switching)"]
        VR["6DoF OpenXR VR & AR\nArchitect Wrist Palette + 1:20 Diorama <-> 1:1 Scale"]
        DESK["Desktop / Laptop / Tablet\nIn-World [G] Architect Bar & Standalone Web/Tauri Studio"]
    end

    subgraph HOST["World Studio Host (world_studio_host.gd + @integrum/flora-studio/world-studio)"]
        BUS["Shared Gizmos · Snap Grid · Raycast Surface Bus\nPer-Author Undo/Redo · PresenceHaptics · Comfort Scale"]
        T1["Brush 1: terrain_trails\nHills · Pools · Winding Paths · Grass"]
        T2["Brush 2: architecture_props\nModular Bays · Furniture · Mailbox · Meshroom Scans"]
        T3["Brush 3: flora_biotech (LIVE)\n2,277 Species · Bio-Lamps · Bioreactors · Solar Trees"]
        T4["Brush 4: atmosphere_audio\nDESIGN_TOKENS Theme · Sky · Area3D Wind · Spatial Audio"]
        T5["Brush 5: anchors_logic\nPortals · Flashcard Totems · Deterministic Blueprints"]
    end

    subgraph CRDT["The Vault — Unified Loro CRDT Scene (specs/03-vault-sync)"]
        DOC["home.json · neighborhood.json · locus.json\n(< 50 KB recipes + content-addressed .glb/.treegen refs)"]
    end

    subgraph EXPORTS["1-Click Zero-Lock-In Universal Exports"]
        E1["Universal 3D: .glb / .gltf / .usdz\n(KHR_lights_punctual + -col Colliders + 3 LODs)"]
        E2["Godot 4.8 Ready-to-Run Project\n(project.godot + World.tscn + Wind + GDScript Logic)"]
        E3["Blender 4.3-5.2+ Filmmaking Pack\n(import_world.py + Layered Collection Instances)"]
        E4["Standalone Offline Web / WebXR\n(Self-Contained HTML + Walk/VR Explorer)"]
        E5["Indie Game Kits & 2D Engines\n(Unity 6 URP · Unreal 5 Nanite · 2D Ortho/Iso Sprites)"]
        E6["Tabletop RPG & Print Cartography\n(True-Scale Top-Down .svg / .pdf Battlemap -> Scribus)"]
        E7["Physical 3D-Printable Diorama\n(Watertight Plinth .stl / .3mf + CairnTag NFC Recess)"]
    end

    SURFACES --> HOST
    BUS --> T1 & T2 & T3 & T4 & T5
    T1 & T2 & T3 & T4 & T5 <--> DOC
    DOC --> EXPORTS
```

### 2.1 The `WorldToolPlugin` Contract
Every existing and future customization feature registers as a modular brush plugin on `WorldStudioHost` rather than launching a disconnected editor:

| Hook / Capability | Signature | Purpose |
| :--- | :--- | :--- |
| `tool_id` & `label` | `String` (e.g. `"flora_biotech"`) | Identifies the brush in the VR Wrist HUD, Desktop Top Bar (`F1–F5` / `[` `]`), and CRDT undo log. |
| `on_pointer_begin(ctx)` | `{ world_pos, normal, hit_collider, pressure, is_vr, diorama_scale }` | Starts a 6DoF VR trigger pull or Desktop ray-drag with full awareness of underlying terrain & building surfaces. |
| `on_pointer_move(ctx)` | Live `90 FPS` preview update | Renders zero-stall preview ribbons/ghosts and emits semantic cues (`edge_snap`, `surface_texture`) to `PresenceHaptics`. |
| `on_pointer_end(ctx)` | Returns `WorldScenePatch` | Commits a compact, deterministic CRDT mutation (`opId`, `authorDid`, `layer`, `entity`) to the shared undo & `Synmesh` stream. |
| `on_terrain_mutated(rect)` | Automatic cross-tool callback | Re-seats grounded flora, stone pavers, and `-0.5 to -1.5 m` building foundation skirts whenever terrain elevation changes. |

### 2.2 Cross-Tool Spatial Intelligence (Why Unification Multiplies Power)
1. **Terrain ↔ Architecture & Flora Re-Seating:** Raising or carving a hill in `terrain_trails` broadcasts `on_terrain_mutated`, automatically adjusting `y` anchors of trees, lanterns, and building foundation skirts so nothing ever floats.
2. **Architecture & Scans ↔ 6DoF Flora Grafting:** Because `architecture_props` (modular walls, pergolas, bridges, and `Meshroom` photogrammetry scans from [OPEN_SOURCE_POLISH_SPECS.md §7.6](./OPEN_SOURCE_POLISH_SPECS.md)) share the same physics space, `flora_biotech` can **drape surface-clinging vines (`src/hanging/`) directly onto a scanned stone archway** or **graft a glowing Bio-Lamp bough across two gazebo pillars**.
3. **One Shared Accessibility Rig (`1:20` Tabletop Diorama ↔ `1:1` Walk-Inside):** Two-handed VR grip (or `B` on Desktop) scales the entire active work zone to comfortable lap/desk height—giving `wheelchair`, `seated`, and `low_impact` builders effortless reach across terrain, rooftops, and supertree canopies alike.
4. **Unified Theme & Wind Coupling:** Changing a Neighborhood's `DESIGN_TOKENS.json` palette or `Area3D` wind vector in `atmosphere_audio` updates architectural neon ribs, Bio-Lamp / Photobioreactor conduit emission colors, and tree wind sway simultaneously.

---

## 3. Unified Scene Graph Schema (`world.json` / `home.json` / `neighborhood.json`)

Validated by [`schemas/world-scene.schema.json`](../../schemas/world-scene.schema.json) and backed by a **Loro CRDT** oplog ([`specs/03-vault-sync-and-anti-abuse.md`](../../specs/03-vault-sync-and-anti-abuse.md)):

* **`metadata`:** `id`, `title`, `kind` (`holovia_home`, `holovia_neighborhood`, `anamnesis_locus`, `standalone_scene`), `license` (creator-chosen, default `CC-BY-SA-4.0` or `CC0-1.0`), `boundsMeters`, `authorDids`.
* **`atmosphere`:** `themeTokens` (`DESIGN_TOKENS.json` overrides), `skyPreset` (`dream_nebula`, `solarpunk_dawn`, `twilight_meadow`, `clear_day`), `sunDirection`, `windVectorXZ`, `fogDensity`, `soundscapeTrack`.
* **`terrain`:** Continuous heightfield parameters (`seed`, `macroAmplitude`, `hillFrequency`) + sparse sculpted height deltas (`sculptPatches[]`), water planes/lotus pools (`waterBodies[]`), winding trail polylines (`trails[]`), and wind-grass scatter regions.
* **`structures`:** Modular architectural bays, roofs, bridges, pergolas, furniture, **the Mailbox**, Bulletin Boards, and imported/scanned `.glb` meshes (`contentSha256` or URI + `[x, y, z]` + Euler/Quaternion + `foundationSkirtMeters`).
* **`flora`:** Array of inline `< 4 KB` deterministic `FloraRecipe` instances ([`schemas/flora-recipe.schema.json`](../../schemas/flora-recipe.schema.json)) + `[x, y, z, yaw, scale]` transforms—keeping entire 200-tree solarpunk forests under `~80 KB` of CRDT state!
* **`anchorsAndLogic`:** `PortalSpawner` mounts, Anamnesis `FlashcardTotem` / Memory Palace spatial anchors, `lociJourney` lab benches, and **sandboxed deterministic blueprints** (timers, state machines, proximity triggers, and signal queues adapted from `ProcThreeTree`'s budget-capped `game.js` compiler—100% immune to infinite loops or arbitrary code execution).

---

## 4. Zero-Lock-In Universal World Export Targets

Every world can be exported from **In-World Architect Mode (`Ctrl+E` / Wrist HUD → Export)** or the **2D/3D Desktop Studio** into seven open, production-ready formats:

### 4.1 Target 1 — Universal glTF 2.0 Binary (`.glb` / `.gltf` + `.usdz`)
* **Who it's for:** Any 3D app, OBS virtual production studio, Resonite / VRChat / ChilloutVR world creators, Babylon.js / Three.js devs, and Apple AR Quick Look (`.usdz`).
* **What transfers:** Baked terrain + path meshes, architectural props, multi-LOD procedural & solarpunk hybrid trees (with vertex colors & tangents), `KHR_lights_punctual` point/directional lights (including **Bio-Lamp Hybrid** and **Algae Bioreactor** lights!), and `-col` suffixed collider meshes.
* **Precision Rule:** In Godot 4.8 `GLTFDocument`, supports uncompressed vertex precision (`IMPORT_FLAG_FORCE_DISABLE_MESH_COMPRESSION`) for `< 0.00001 m` root-to-surface alignment.

### 4.2 Target 2 — Ready-to-Open Godot 4.8 Project (`project.godot` + `World.tscn`)
* **Who it's for:** Indie game developers using World Studio in VR/2D as a rapid 3D level-design and solarpunk environment tool.
* **What transfers:** Complete runnable folder (`project.godot`, `World.tscn`, `models/*.glb` or `.treegen`, `addons/treegen/foliage.gdshader`, SDFGI/SSIL `WorldEnvironment`, `Area3D` wind source, `OmniLight3D` bio-lamps, `StaticBody3D` colliders, and compiled GDScript deterministic blueprints). Open in Godot 4.8 and press **`F5` to play immediately**.

### 4.3 Target 3 — Blender 4.3–5.2+ Filmmaking & Art Pack (`import_world.py` + Collection Instances)
* **Who it's for:** Animators, illustrators/comic artists (painting over 3D layouts!), and Blender learners (`UDC 791` / `org.anamnesis.tool.blender`).
* **What transfers:** Clean layered Blender Collections (`01_Terrain_And_Trails`, `02_Architecture_And_Props`, `03_Flora_And_Solarpunk_BioTech`, `04_Scans`, `05_Lights_And_Cameras`, `06_Colliders`) using memory-efficient **Collection Instances** (`LOD0/1/2` preserved as custom collections), Principled BSDF / Painterly ramp materials, and optional 30 FPS baked blueprint motion keyframes.

### 4.4 Target 4 — Standalone Zero-Server Web / WebXR Explorer (`index.html` + `world.glb`)
* **Who it's for:** Personal websites, itch.io pages, educators sharing a spatial memory palace with students who haven't installed Anamnesis yet, museum kiosks, USB sticks, and Freenet sites.
* **What transfers:** Self-contained offline HTML/JS bundle with WASD/touch/gamepad walk controls, one-click WebXR VR entry, animated foliage wind, and readable spatial signs/flashcard plaques—**zero servers, zero accounts, zero external CDNs**.

### 4.5 Target 5 — Cross-Engine Indie Kits & 2D Sprite/Isometric Sheets
* **Unity 6 URP & Unreal Engine 5 (Lumen / Nanite):** Portable `world-export-manifest.json` + `.glb` models + wind/grass shaders + C#/C++ deterministic blueprint runners.
* **2D Indie Game & Visual Novel Assets:** Orthographic / isometric multi-angle PNG/WebP renders + seamless wind-sway sprite sheets for individual crafted trees, bio-lamps, buildings, or whole courtyard vignettes.

### 4.6 Target 6 — Tabletop RPG Battlemaps, Zines & Architectural Site Plans (`.svg` / `.pdf` / `.png`)
* **Who it's for:** D&D / Pathfinder / Cozy TTRPG Game Masters, educators printing classroom memory-palace maps, urban/park planners, and zine authors.
* **What transfers:** True-scale top-down orthographic vector **`.svg`** (and high-DPI `.png`/`.pdf`) displaying terrain elevation contours, winding trails, building footprints, tree/solar canopies, and glowing Bio-Lamp light radii—with optional **`1.5 m` (`5 ft`) square or hex TTRPG grid overlay** and scale bar! Opens directly in **Inkscape** or **Scribus ("Canva but open", [OPEN_SOURCE_POLISH_SPECS.md §7.5](./OPEN_SOURCE_POLISH_SPECS.md))**.

### 4.7 Target 7 — Physical 3D-Printable Architectural Diorama (`.stl` / `.3mf` + `CairnTag` Coin Recess)
* **Who it's for:** Makers, 3D-printing hobbyists, teachers, and physical紀念 gifts.
* **What transfers:** Slices any chosen region (e.g. a `32 m` Home courtyard or `124 m` UDC hex scaled to `120 mm` desk width), boolean-extrudes the terrain perimeter down to a **100% watertight manifold plinth base**, thickens thin trunks/petals to meet minimum nozzle wall thickness (`>= 1.2 mm`), and optionally hollows a **`30.5 mm × 2.2 mm` underside recess** for an `NTAG215` **CairnTag Coin**—so tapping your phone to the 3D-printed model on your desk launches a `synmesh://` Portal straight into that virtual world!
