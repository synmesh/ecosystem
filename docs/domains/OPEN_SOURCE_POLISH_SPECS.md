# Open-Source Polish Opportunities & Adoption Specs

> **Status:** Living roadmap — maintained through the "lead" agent session (v2.1, last updated 2026-12-28).
> **Scope of this document:** *spec and roadmap only — no code yet.* These are release-padding items to make the ecosystem feel incredibly robust as soon as possible.
> **Related:** [ECOSYSTEM_MAP.md](../../ECOSYSTEM_MAP.md) · [CairnEngine VISION](../vision/CairnEngine/VISION.md) · [CairnTag README](https://github.com/synmesh/cairntag/blob/main/README.md) · [Anamnesis VISION](https://github.com/synmesh/Anamnesis/blob/main/VISION.md) · [Core Protocol Specs](../../specs/README.md)

---

## 1. Mission & North Star

> **Open is the default. Closed commercial software is the dumb choice.**

The point is not "some open apps that are nice." The point is **everyday people reach for open technology first**, the way Apple users reach for Apple because it *just works* and everything feels like one thing. We get the **daily, cross-device polish of an Apple ecosystem** — but one that mirrors our values and makes the world better.

- **The dumb-choice test:** for every tool we ship, a first-time user should reach their first win *faster and with less friction* than the commercial equivalent, at zero cost and zero lock-in. If a normal person would still rationally pick the paid app, we have not finished.
- **Polish is the moat, not lock-in.** We don't win by trapping people; we win by being the obviously-better, obviously-cheaper, obviously-free choice.
- **An ecosystem for everyone.** Breadth is a feature. Niche tools (academic, craft, civic, off-grid) are welcome — the goal is coverage across *every* persona, not just the mainstream ones. A seamstress, a PhD student, a trail runner, and a hobbyist tinkerer should each feel this ecosystem was built for them.

---

## 2. The Apple-Polish Bar (design criteria)

Every adopted tool is judged against these, not just "is it open."

1. **First win < 2 minutes.** First-run reaches a real, satisfying result fast (a drafted pattern, a scanned **Holovia** space, a clean PDF).
2. **Zero jargon on the default path.** Advanced power is one click away in escape hatches, never in the way.
3. **Seamless handoff.** Move artifacts and state between apps as effortlessly as AirDrop/Handoff — via **Synmesh** (**Synmesh Bridge** + LocalSend + `iroh`), `events.jsonl` in **the Vault**, and 1-click cross-app opens.
4. **Offline-first & local-first.** Privacy is a feature, not a tradeoff. Raw data never leaves the user's devices.
5. **Self-healing errors.** Plain-English, 1-click auto-fix; no raw system codes.
6. **One design language.** `DESIGN_TOKENS.json` across every tool; consistent iconography, hotkeys, toolbar order.
7. **One identity.** **the Integrum Key** (`did:key`) follows the user everywhere; streaks and activity unify in `events.jsonl` / `fitness.jsonl`.

Apple-parallels to steal (open equivalents):

| Apple magic | Open equivalent |
| :--- | :--- |
| AirDrop / Handoff | **Synmesh** — **LocalSend protocol** (same-LAN) + `iroh`/WebRTC (remote) + **Integrum Key** device directory — §14 |
| iCloud / Continuity | **the Vault** (local-first) + **Synmesh** (Freenet/`iroh` sync) |
| Keychain / Sign in with Apple | **the Integrum Key** (`did:key`, Ed25519) portable identity |
| Find My / AirTag | **Open Find** — CairnTag BT 6.0 Channel Sounding + community network — §15 |
| App Store / "just works" | On-demand `plugins/<id>/` promotion + zero-bloat default |

---

## 3. Ecosystem Personas (breadth coverage)

| Persona | Feels built-for-them via |
| :--- | :--- |
| Maker / sewist | Seamly2D + Ink/Stitch |
| Reader / autodidact | Calibre + Sigil + Kiwix |
| Spatial learner (memory palaces) | Meshroom → **Holovia** |
| Course author / teacher | Scribus ("Canva but open") + Kolibri |
| Student / researcher | JabRef (+ Zotero interop) |
| 3D/CAD tinkerer | FreeCAD beginner workbench |
| Filmmaker / creator | Aegisub + Kdenlive + Natron + PeerTube |
| Civic / community steward | FixMyStreet + OSM stewardship |
| Off-grid / trail | CairnTag + Reticulum |
| Homelabber / seedbox host | CasaOS + Kopia buddy backups |
| Finder (keys / gear / pets) | Open Find (proximity + community network) |
| Composer / musician / game audio designer | Unified Open Music & Adaptive Audio Suite (Classical Notation + Modern DAW + Godot Adaptive Engine + fee[dB]ack) |

---

## 4. Selection Criteria

A candidate earns a place only if it clears **all** of these:

1. **A real "Jellyfin-for-X" gap** — the open engine exists, the last-mile normie UX doesn't.
2. **A self-contained polish surface** — a reader/wizard/workbench, not the whole engine.
3. **An ecosystem loop** — emits an artifact (`*.glb/*.step/*.3mf/*.dxf/*.svg/*.pdf`/EPUB/ZIM) or an event (`events.jsonl`, `fitness.jsonl`) that feeds the ecosystem.

Hard rules from [Anamnesis VISION](https://github.com/synmesh/Anamnesis/blob/main/VISION.md): zero AI-generated creative output, zero CLI for end users, **mirror upstream (never fork lightly)**, on-demand `plugins/<id>/` promotion, "ruthless default path, generous escape hatches."

---

## 5. Decision Ledger

| Tool | Pillar | Status | Note |
| :--- | :--- | :--- | :--- |
| **Seamly2D / Valentina** | Craft — textiles | ✅ **Adopt** | spec §7.1 |
| **Ink/Stitch** | Craft — textiles | ✅ **Adopt** | Seamly's companion; spec §7.2 |
| **Calibre** | Reading — manage/read/convert | ✅ **Adopt** | spec §7.3 |
| **Sigil** | Reading — EPUB author/edit | ✅ **Adopt** | complements Calibre; becomes the **Publish** engine behind the Unified Authoring App (§13) |
| **Scribus** | Authoring — DTP | ✅ **Adopt** | "Canva but open"; becomes the **Lay out** engine (§13), seeded via shipping standalone slices (`qr-sheet-studio` Slice v1 + [`mockup-studio/`](../../mockup-studio/index.html) Slice v2 in §7.5.1) |
| **Meshroom / COLMAP** | Spatial — **Holovia** | ✅ **Adopt** | photogrammetry → **Holovia**; spec §7.6 |
| **Unified Authoring App** | Authoring — consolidation | ✅ **Adopt** | one app — Write / Lay out / Publish — over a Markdown + Pandoc core; §13 |
| **Pandoc (+ citeproc)** | Authoring — export/citation engine | ✅ **Adopt** | the shared document/export core for the Unified Authoring App; §13 |
| **LocalSend** | Handoff / transport | ✅ **Adopt** | the AirDrop primitive; §14 |
| **Humanoit *(Clean-Room MIT Core + Stylized Base Assets)*** | Avatars & Wardrobe | ✅ **Adopt** | replaces MakeHuman UI; spec [`CHARACTER_CREATOR_SPEC.md`](https://github.com/synmesh/Umbau/blob/main/docs/CHARACTER_CREATOR_SPEC.md) & §7.7 |
| **ProcThreeTree / TreeGen Studio *(Clean-Room MIT Core + Solarpunk Hybrids & 6DoF VR Builder)*** | Worlds, Flora & Bio-Tech | ✅ **Adopt** | 2,277 botanical/fungi/rock presets + Bio-Lamp/Bioreactor/Solar trees + 6DoF VR spline builder; spec [`FLORA_AND_GROVE_SPEC.md`](https://github.com/synmesh/Umbau/blob/main/docs/FLORA_AND_GROVE_SPEC.md) & §7.8 |
| **MakeHuman / MPFB *(CC0 Base Topology Reference Only)*** | Avatars | ➖ **Superseded** | UI replaced by §7.7; `CC0-1.0` base mesh retained solely as clean-room topology reference |
| **CasaOS (+ Kopia buddy backup)** | Homelab / seedbox | 🔎 **Explore** | §8.2 |
| **JabRef** | Reference / research | 🔎 **Explore** | niche-but-welcome; becomes the **Cite** engine (§13, §8.3) |
| **FixMyStreet** | Civic / mapping | 🔎 **Explore/adapt** | fold into mapping; §8.4 |
| **Open Find** | Finding / hardware | 🔎 **Explore** | open Find My — proximity + community network; §15 |
| **Unified Music & Adaptive Audio Suite** *(MuseScore + Ardour/LMMS + Godot Adaptive)* | Music & Game Audio (UDC `78`) | ⏳ **Backlog** | classical composition mode + modern DAW + Zelda-style Godot adaptive music; §17 |
| **Kiwix** | Offline content | ⏳ **Backlog** | §9 |
| **Kolibri** | Content ingestion | ⏳ **Backlog** | §9 |
| **FreeCAD beginner workbench** | Craft — CAD | ⏳ **Backlog** | the "big swing"; §9 |
| **Aegisub** | Film (UDC `791`) | ⏳ **Backlog** | §9 |
| **Freenet app skin** | Transport | ⏳ **Backlog** | owned dependency; §9 |
| **Freeplane** | Concept graph | ❌ **Drop** | native graph editor is trivial; keep `.mm`/OPML *import* only |
| **uMap** | Geo authoring | ❌ **Drop** | native cartridge editor covers it |
| **OpenTracks** | Geo recording | ❌ **Drop** | build native `fitness.jsonl` recorder |
| **LibreLingo** | Language | ❌ **Drop** | native Anamnesis FSRS + course archive covers this cleanly |
| **Lute** | Language | ❌ **Drop** | overlapping reading surface; Calibre + native FSRS preferred |
| **Reticulum Sideband** | Transport | ➖ **Owned** | already core |
| **Meshtastic** | Mesh | ❌ **Drop** | density ceiling |
| **GIMP / Blender-core / OsmAnd / Nextcloud** | — | ❌ **Avoid** | not low-hanging |

---

## 6. Release-Padding Sequence

Goal: **look incredibly robust ASAP** — a couple of fast "wow" wins + one flagship + breadth.

- **Phase 0 — Quick wins (low effort, high delight & unblocking):**
  - **Open Canva Slice v2 — Ecosystem UI & UX Flow Mockup Studio** (§7.5.1 · **[Shipping v1: `mockup-studio/`](../../mockup-studio/index.html)**) — Canva-simple, `DESIGN_TOKENS.json`-native multi-screen UI & UX flow mockup builder across `desktop`, `mobile`, `watch`, `ar`, `vr`, and `CairnTag` handhelds; directly unblocks human-authored UI approvals (`AGENTS.md` Rule #1) while laying the 2D artboard foundation for **Lay out** (§13).
  - **Ink/Stitch** (§7.2) — "image → stitchable in 3 clicks" is a one-screen wow.
  - **Sigil** (§7.4) — "doc → clean EPUB" wizard is a small surface.
- **Phase 1 — Core normie (medium):**
  - **Seamly2D** (§7.1) — the flagship craft proof.
  - **Calibre** (§7.3) — reader + first-run; biggest normie reach.
  - **Scribus** (§7.5) — "Canva but open" template layer.
- **Phase 2 — Flagship differentiator (higher effort):**
  - **Meshroom → Holovia** (§7.6) — the single most on-thesis, "wow, open can do *that*" moment.
  - **Integrum Character Studio** (§7.7 · [`CHARACTER_CREATOR_SPEC.md`](https://github.com/synmesh/Umbau/blob/main/docs/CHARACTER_CREATOR_SPEC.md)) — parametric sculpting + anime lock hair grooming + 2D pattern sewing (`Seamly2D` loop) → one VRM 1.0 avatar everywhere.
  - **Integrum Flora & Solarpunk Grove Studio** (§7.8 · [`FLORA_AND_GROVE_SPEC.md`](https://github.com/synmesh/Umbau/blob/main/docs/FLORA_AND_GROVE_SPEC.md)) — 2,277 deterministic botanical/fungi/rock species + Bio-Lamp/Bioreactor/Solar-Collector hybrid trees + 6DoF OpenXR In-VR 3D spline world sculpting (`< 4 KB` CRDT recipes).
- **Phase 3 — Breadth & niche (parallelize once core ships):**
  - **JabRef**, **CasaOS + Kopia**, **FixMyStreet** — fill the "for everyone" persona grid.

---

## 7. Adopted — Polish Specs

### 7.1 Seamly2D / Valentina — parametric pattern drafting

- **What:** open parametric pattern drafting — the "FreeCAD of sewing patterns."
- **The gap:** onboarding wall — users must master point/curve/measure workflow before seeing a garment; dense UI; cryptic errors.
- **Scope:** onboarding + a guided "Essentials" layer; keep the full curve editor as the escape hatch.
- **Upstream mode:** contribute first-run wizard + "Essentials" workspace upstream; ship our course + bridge as the on-demand plugin. **Do not fork.**

**Polish:**
1. First-run **"Trace a simple t-shirt block"** — measurements in → auto draft → live 2D preview.
2. **"Essentials" toolbar** (add block, seam allowance, grainline, export PDF/DXF); "Advanced" tab reveals the full editor.
3. **Plain-English errors + 1-click auto-fix** ("this point is unconstrained — snap to grid?").
4. **Measurement library** + body-profile presets (misses, petite, plus, wheelchair-seated).
5. **Export presets:** layered PDF, SVG, DXF, plotter.

**Ecosystem loop:**
- Plugin `org.anamnesis.tool.seamly2d` → `plugins/<id>/`; UDC `646` (confirm in `classification.rs`).
- Draft-complete → `Craft` activity event → `events.jsonl` (exact kind per `SPEC.md`).
- `.dxf/.svg` + `.vit` measurements ↔ **Integrum Character Studio & VR *Moulage* Atelier** ([`CHARACTER_CREATOR_SPEC.md`](https://github.com/synmesh/Umbau/blob/main/docs/CHARACTER_CREATOR_SPEC.md)) & avatar Wardrobe in **Holovia**; draft on your 1:1 scan-fitted VR dress form, wear on your stylized avatar, print/project 1:1 to sew IRL, or sell Twin Garments in `0%`-cut Holovia Sewist Boutiques.

**Apple-polish bar:** first win = a printed/cuttable pattern in < 2 min, no sewing vocabulary required.
**First milestone:** t-shirt wizard + Essentials toolbar + PDF export. **Effort M · Impact H.**

---

### 7.2 Ink/Stitch — embroidery digitizer (Inkscape extension)

- **What:** the only serious open embroidery digitizer.
- **The gap:** "image → stitchable file" is buried under stitch-type/param arcana.
- **Scope:** presets/automation layer on top; keep manual params for advanced.
- **Upstream mode:** contribute presets + "Stitch Wizard" to Ink/Stitch; ship as `org.anamnesis.tool.inkstitch`.

**Polish:**
1. **"Stitch-ready in 3 clicks"** — import image → auto satin/fill detection → fabric preset → machine format.
2. **Fabric/machine presets** (thread count, stabilizer notes, `.dst/.pes/.exp` export).
3. **Live stitch preview** + stitch-count / thread estimate (cost & time for beginners).
4. **Plain-English warnings** ("too dense for this fabric — reduce satin width?").

**Ecosystem loop:**
- `Craft` flame, UDC `746` (confirm subdivision); `.pes/.dst/.exp` handoff.
- Pairs with Seamly2D as the **"textile craft" duo** (draft → stitch). `Craft` events → `events.jsonl`.

**Apple-polish bar:** first win = a hoop-ready stitch file in < 2 min.
**First milestone:** import-image wizard + auto-detection + one format export. **Effort L-M · Impact M-H.**

---

### 7.3 Calibre — ebook manager, reader, and first-run

- **What:** open ebook library manager + reader + converter.
- **The gap:** "powerful but ugly"; first-run asks about libraries/DB concepts; dated reader.
- **Scope:** reader + first-run + send-to-device. **Leave the conversion backend alone.**
- **Upstream mode:** contribute reader/onboarding upstream; ship a "Reading Nook" skin + bridge.

**Polish:**
1. First-run **"point me at a folder of books"** → auto-import + auto-metadata (no DB jargon).
2. **Clean reader skin** — typography presets, progress, dark/light, dyslexic-font option.
3. **"Send to device"** → "send to my e-reader/phone" (hide convert details; one-tap).
4. **One-click "open in Holovia Reading Nook"** via **Synmesh Bridge**.
5. **UDC shelving** — map tags/collections to UDC classes.

**Ecosystem loop:**
- Plugin `org.anamnesis.tool.calibre`; "Open Reading & Bloom Library" goal (pull book off shelf → Calibre forwards).
- UDC `0`/`8` shelving; `read` activity → streaks.

**Apple-polish bar:** first win = a book open and readable in < 2 min from a folder of files.
**First milestone:** folder-import first-run + clean reader + send-to-device. **Effort M · Impact H.**

---

### 7.4 Sigil — EPUB authoring & editing (complements Calibre)

- **What:** a **dedicated EPUB editor** — edit the book's XHTML/CSS/contents directly with a live preview.
- **Why not just Calibre:** Calibre's editor is competent for metadata/tweak tasks, but Sigil is the focused, more capable **authoring** surface. They split cleanly — **Calibre = manage/read/convert; Sigil = author/edit.** Not redundant; complementary.
- **The gap:** EPUB authoring is intimidating; "write a reader" needs a path from a document to a clean, valid EPUB.
- **Scope:** a first-run "doc → clean EPUB" wizard + a friendly editor mode; keep the full XHTML/CSS inspector as the escape hatch.
- **Upstream mode:** contribute the wizard + starter styles upstream; ship as `org.anamnesis.tool.sigil`.

**Polish:**
1. **"Open this doc → get a clean EPUB"** wizard (import `.md/.docx/.html`, auto-structure chapters, auto-cover, auto-TOC).
2. **WYSIWYG-ish editing mode** (hide raw XHTML by default; "Code" tab for advanced).
3. **Starter style packs** (readable typography, dyslexic-friendly, dark/light).
4. **Validate + fix** — plain-English EPUB validation with 1-click auto-fixes.
5. **"Publish to my library / Bloom-style shelf"** one-click export into the ecosystem.

**Ecosystem loop:**
- Reverses the Bloom Library import direction — lets **learners author open readers**, not just consume.
- UDC `8` (literature/language); `.epub` → Reading Nook / Calibre handoff.
- `Craft` activity (authoring) → `events.jsonl`.

**Apple-polish bar:** first win = a valid, beautiful EPUB from a plain document in < 2 min.
**First milestone:** doc→EPUB wizard + friendly editor + validation. **Effort L-M · Impact M.**

---

### 7.5 Scribus → "Canva but open"

- **What:** open desktop-publishing / print layout. Framing: **"make Canva but open"** = a template-first design layer, with Scribus/Inkscape as the render engine.
  - Nuance (agreed): Scribus is closer to open **InDesign** (pro print); the "Canva" ease is the **template layer on top** — that layer *is* the polish.
- **The gap:** pro-layout UX; normies want templates, not master pages.
- **Scope:** template-first authoring front-end ("Handout / Worksheet / Zine / Flashcards") emitting Scribus/PDF (Inkscape/SVG for graphics); keep Scribus for advanced.
- **Upstream mode:** contribute starter templates/presets to Scribus; ship the friendly front-end as our tool.

**Polish:**
1. **Template gallery** — worksheet, flashcard sheet, zine, neighborhood bulletin, course handout — with style packs.
2. **"Fill this in" forms** (title, body, image slots) → auto-flow into layout.
3. **Clean PDF/print presets** (bleed/margins handled).
4. **"Print at home" vs "send to print shop."**
5. **Flashcard template** → auto-cut guides + CSV/Anki export.
6. **Variable-Data Badge, Sticker & Open QR Sheet Mode *(Shipping Slice v1: [`CairnTag/qr-sheet-studio/`](https://github.com/synmesh/cairntag/blob/main/qr-sheet-studio/index.html))*:** Import a CSV or ID range (`TW-01..20`), layer full-color border artwork + center logo over an ISO 18004 Level-`H` vector QR engine with live contrast/Reed-Solomon safety verification, and export print-shop-ready true-`mm` SVG/PDF sheets with separated `#CutContour` kiss-cut vector lines.

**Ecosystem loop:**
- `Craft` flame (course/deck authoring), UDC `070`/`655` (confirm subdivision).
- `.pdf` → attach to a course module; flashcard sheet → FSRS deck import.

**Apple-polish bar:** first win = a share-ready, on-brand handout in < 2 min.
**First milestone:** 3 templates + fill-form + PDF export. **Effort M-H · Impact H.**

#### 7.5.1 Shipping Slice v2 — Ecosystem UI & UX Flow Mockup Studio ([`mockup-studio/`](../../mockup-studio/index.html))

- **Why this slice comes early (Phase 0):** General-purpose mockup tools force a bad tradeoff: Figma/Canva are closed & cloud-locked, Penpot carries heavy pro-vector/server ceremony just to sketch a 4-screen flow, and Excalidraw knows nothing about Integrum's Hyprland tiling, surfaces, or design tokens. Because `AGENTS.md` Rule #1 requires explicit human-approved UI/UX mockups before coding agents bind native views (`mobile/`, `desktop/`, `Holovia`, `CairnEngine`), an early ecosystem-tailored Open Canva slice unblocks every app while building the exact 2D artboard + vector export core needed for §7.5 / §13 **Lay out**.
- **Scope (Canva-simple, constrained by ecosystem grammar — not a full Bezier/Figma clone):**
  1. **Multi-Surface Device Frames & Ergonomic Masks:** 1-click artboards on an infinite pan/zoom board for `Desktop (Hyprland Tiled)`, `Mobile (iOS / Zero-GMS)`, `Watch (Single Tile + Progress Arc)`, `AR Passthrough` (with a live `>70%` clear central-FOV safe-zone guide), `VR (Diegetic + Lifted Spatial Tiles)`, `CairnCompass` / `CairnExplorer` handhelds, and `cairntag.org/<id>` `< 10s` Spot Cards.
  2. **Magnetic Tile Splits & Token-Native Stencil Palette:** Snap-split frames using real Hyprland `dwindle` / vertical-stack geometry (`14px` outer / `10px` inner gaps, `12px` radius, `2px` `45°` active gradient rings) and drop pre-styled blocks (*Floating Waybar Island*, *Hero Primary-Action Tile*, *Spot Card*, *Three-Bar Flame Pill*, *FSRS Review Card*, *Map / Arrow-Finder Viewport*, *Self-Healing Error Banner*, *Escape-Hatch Drawer*, *Thumb Pill Bar*) driven live by [`DESIGN_TOKENS.json`](../../DESIGN_TOKENS.json) + [`themes/css/integrum-tokens.css`](../../themes/css/integrum-tokens.css), alongside an optional freehand napkin-sketch & sticky-note annotation layer.
  3. **UX Flow Connectors & Interactive Click-Through Preview:** Drag flow arrows from any button/tile to another screen, tag transitions with real ecosystem triggers (`Tap`, `NFC Tap 0xC2`, `QR Scan`, `PortalTicket Handoff`, `LocalSend`, `Offline Fallback`, `72h Rest State`), and hit **Play Flow** to test screen-to-screen transitions live with `hyprCurve` motion.
  4. **Zero-Lock-In Human → Code Handoff Exports:** Saves plain, human-readable `*.mockup.json` files (Loro-CRDT-ready for later P2P co-editing) + deterministic pure-vector `.svg` / high-DPI `.png` sheets (reusing the `qr-sheet-studio` pure-SVG serialization pattern so exports never depend on brittle browser DOM screenshots) + a structured `*.flow.md` screen/transition summary that coding agents can consume unambiguously with zero invented UI.
- **Guardrails:** 100% `AGPL-3.0-or-later` (zero proprietary-watermark canvas SDKs like `tldraw` v2+), 100% offline/local-first static studio, and **zero** AI "prompt-to-UI" generation (humans own 100% of product/UI design; align on a quick human sketch/descriptor of the studio's own workspace before implementation).
- **Apple-polish bar:** first win = a clean, token-accurate 3-screen UX flow wired with arrows and exported to `.mockup.json` + `.svg` in `< 2 minutes`.
- **First milestone:** infinite pan/zoom board + 5 surface frames + magnetic tile splits + 10 core Integrum blocks + SVG flow arrows + `.mockup.json`/`.svg`/`.flow.md` export. **Effort L-M (~3–7 days MVP) · Impact VH (ecosystem force-multiplier).**

#### 7.5.2 Roadmap Extension — Ecosystem-Wide Rice-able Theme Studio (inside [`mockup-studio/`](../../mockup-studio/index.html))

- **Core Principle ("Polished Default Out of the Box, 100% Rice-able Everywhere"):** The official default theme ([`DESIGN_TOKENS.json`](../../DESIGN_TOKENS.json) + universal zero-specificity [`themes/css/integrum-tokens.css`](../../themes/css/integrum-tokens.css)) stays calm, cohesive, and Apple/Hyprland-polished out of the box—and because every app inherits the universal stylesheet's `:where(...)` base primitives and CSS custom properties rather than hardcoding visual overrides, **adjusting a user theme automatically adapts every app and surface across the ecosystem**.
- **Early Seed Already Live in `mockup-studio/`:** `[menu] -> Live Theme & Rice` already lets users switch rice presets, tweak `bg` / `panel` / `accent` / `tail` / `rounding`, and load/save `.integrum-theme.json` packs while watching both the studio chrome and every mocked-up device frame adapt live.
- **Full Ecosystem Theme & Rice Studio Roadmap:**
  1. **Multi-Surface Simultaneous Rice Preview:** Preview one theme across a side-by-side `Integrum OS` Hyprland Desktop + Waybar, Mobile (`iOS` / Zero-GMS `Android`), Watch, AR Passthrough (`>70%` clear FOV contrast check), `Holovia` 3D HUD, and `CairnExplorer` handheld at the same time.
  2. **Visual Hyprland & Token Controls (Zero Dotfile Editing Required, Full Dotfile Export Included):** Tune the 95/5 neon budget (`bg`, `card`, `accent`, 3-stop `45°` panel border gradient & resting opacity, `gaps_in`, `gaps_out`, `rounding`, `border_size`, Kawase blur passes/vibrancy, `hyprCurve` motion easing, and terminal/prose font stacks) with automatic WCAG/APCA legibility guardrails.
  3. **1-Click Cross-Platform Rice Bundle Export & P2P Sharing:** Exports a portable `.integrum-theme.json` pack (shareable over Freenet / Neighborhoods / `LocalSend` and hot-loaded by Web Studios, Tauri Desktop, SwiftUI, Jetpack Compose, and Godot) **plus** drop-in `hyprland.conf`, `waybar/style.css`, and `integrum-tokens.css` files for Linux/Hyprland ricers. **Effort M · Impact H.**

---

### 7.6 Meshroom / COLMAP → "Scan a real place into Holovia"

- **What:** open structure-from-motion photogrammetry (AliceVision/Meshroom; COLMAP backend).
- **The gap:** node-graph/CLI UX; normies use closed Polycam/Scaniverse.
- **Scope:** guided-capture wizard + preset pipeline + `.glb` export. **Do not touch reconstruction internals.**
- **Upstream mode:** ship "Scan-to-Holovia" orchestrating Meshroom/COLMAP; contribute wizard upstream if welcomed.

**Polish:**
1. **Guided capture** — live coverage overlay, min-photo counter, motion-blur/focus warnings.
2. **Preset pipelines** — "Object" / "Room" / "Outdoor scene."
3. **Auto cleanup** — decimation + texture baking to a "Holovia-ready" `.glb` within quality-tier budgets.
4. **"Place in Holovia"** one-click → drop into `holovia-godot` at a chosen anchor + spatial anchor event.
5. **Human-first** — no AI upscaling/fill; raw capture + optional manual masking.

**Ecosystem loop:**
- **Spatial memory palace core** — real classroom/garden/workshop/trail shelter → memory-palace anchor. 100% human-captured, physical→digital.
- `.glb` → single-asset cross-platform pipeline + runtime quality tiers.
- Also serves **CairnEngine** photo-verification and Civic "scan the broken fountain."
- `Craft` activity (capture/scan) → `events.jsonl`.

**Apple-polish bar:** first win = your real space walking around in **Holovia** from a phone photo set, in minutes.
**First milestone:** object wizard → auto-cleaned `.glb` → test **Holovia** space. **Effort M-H · Impact VH (flagship).**

---

### 7.7 Humanoit *(Clean-Room MIT Core + Stylized Base Assets)* → Universal Character Studio

> → Normative architecture, clean-room audit & phased checklist: **[`CHARACTER_CREATOR_SPEC.md`](https://github.com/synmesh/Umbau/blob/main/docs/CHARACTER_CREATOR_SPEC.md)**.

- **What:** `azakhary/humanoit` combines parametric face/body sculpting, interactive strand hair grooming, 2D `mm` sewing-pattern garment drafting/draping, and Godot-compatible game-rig `.glb` export in an **MIT-licensed** Three.js + WebAssembly studio.
- **The catch & our clean-room fix:** Upstream's *code* is MIT/Apache-2.0, **but** its external `package-catalog` downloads Epic/Unreal Engine 5.9 EULA meshes, non-commercial `SAFE-Hair` research weights, and AI-generated swatches via a Node.js + Python CLI daemon. We **strip 100% of third-party downloaders/AI/EULA packages and the CLI daemon on Day 1**, replace the cloth solver with a built-in **Rust `wgpu` / WASM XPBD baker** over **Synmesh**, and author **100% human-sculpted (`CC0-1.0` / `CC-BY-SA-4.0`) stylized Human + Kemono + Mobility-Inclusive base assets** in our 2–3 band `HoloviaToon` cel-shaded aesthetic.
- **Ecosystem loop ("Represent the User Everywhere"):**
  - Saves a `< 4 KB` deterministic `avatar.json` recipe (syncable even over off-grid Reticulum/LoRa) + 3-LOD **VRM 1.0 (`.vrm`)** binaries (`SkeletonProfileHumanoid`, ARKit 52, `VRMC_springBone` tapered anime hair locks, 13 sockets + `mobility_assist`) + auto-rendered 2D cel-shaded expression portraits (`portraits/*.webp`).
  - Follows the user across **Holovia**, **Anamnesis**, **CairnEngine**, 2D Messenger/Mailbox/Watch, **Mimesis**, and any 3rd-party Unity/Unreal/Godot game via `PortalTicket`—ships 50+ Day-1 `MIT` parametric garments via **FreeSewing** (`sa: 0`) + **GarmentCode**, lets sewists import their personal **A0/Projector PDF, `.svg`, and `AAMA .dxf` pattern collections** in `< 60 s` ("Snap to Mannequin"), supports **VR *Moulage* 3D-tape-to-2D-pattern drafting on a 1:1 scan-fitted self-mannequin** + **`0%`-cut P2P Holovia Sewist Boutiques**, and exchanges `.vit` measurements & `.val`/`.svg`/`.dxf` patterns bidirectionally with **Seamly2D** (§7.1) and **Ink/Stitch** (§7.2).

**Apple-polish bar:** first win = a custom cel-shaded avatar live in **Holovia** in `< 90 seconds` via the Quick Creator, with 1-click tabs into the deep Sculpt, Groom, and Pattern Tailor studios. **Effort H · Impact VH (flagship identity layer).**

---

### 7.8 ProcThreeTree / TreeGen Studio *(Clean-Room MIT Core + Solarpunk Hybrids & 6DoF VR Sculptor)* → Living Worlds & Gardens

> → Normative architecture, unified World Studio host, zero-lock-in exports & task roadmap: **[`WORLD_STUDIO_SPEC.md`](./WORLD_STUDIO_SPEC.md)** · **[`FLORA_AND_GROVE_SPEC.md`](https://github.com/synmesh/Umbau/blob/main/docs/FLORA_AND_GROVE_SPEC.md)** · **[`FLORA_AND_GROVE_TASKS.md`](https://github.com/synmesh/Umbau/blob/main/docs/FLORA_AND_GROVE_TASKS.md)** · **[`flora-studio/`](https://github.com/synmesh/Umbau/tree/main/flora-studio/)**.

- **What:** `SamG-Coder/ProcThreeTree` (`v2.30.0`, `MIT`) generates 2,277 procedural trees, shrubs, wildflowers, fungi, hanging vines, and mossy rocks client-side from compact deterministic recipes, with 3D `branchSketch` spline strokes, shear-free `leaf-transforms` organ sockets, a node shader graph, and a native Godot 4 `.treegen` (`TGE1`) multi-LOD + vertex-wind + capsule-collider importer.
- **Our Solarpunk & VR Upgrade:**
  - **Painterly Environment Contrast:** Tunes foliage/bark shaders to matte multi-band painterly ramps (`roughness: 0.86–0.93`, twilight-indigo shadows, **zero harsh ink outlines**) so cel-shaded `HoloviaToon` avatars pop cleanly.
  - **Solarpunk Bio-Hybrid Archetypes:** Extends natural botany with **Bio-Lamp Hybrid Trees** (drooping organic lantern pods + distance-faded `OmniLight3D`s), **Algae Photobioreactor Trees** (grounded `-1.1 m` stone/alloy manifold skirts + glowing `#17e8e2` / `#f42eb1` culture conduits & glass flasks), and **Golden-Angle (`137.5°`) Phyllotaxis Solar-Collector Supertrees** (chamfered lattice struts + heliotropic perovskite solar petals).
  - **In-VR 6DoF OpenXR World Builder:** Trigger-pressure 3D spline drawing (`1:20` seated/wheelchair Bonsai comfort scale ↔ `1:1` walk-under scale) + snap-to-parent grafting serializes 1:1 into `< 4 KB` `flora.json` Loro CRDT recipes for live multiplayer co-gardening across **Holovia** and **Anamnesis** (with 72-hour non-toxic Starlight Dormancy for FSRS mastery groves, `UDC 58 / 582.28 / 602 / 620.9` labs, and opt-in offline `Apache-2.0` `BERT-Tiny` accessibility slider search).

**Apple-polish bar:** first win = pull a glowing Bio-Lamp archway or Solar Supertree out of the ground in VR (or `< 90 s` in 2D) and watch friends stand under it live. **Effort M-H · Impact VH (flagship worldbuilding layer).**

---

## 8. Explore / Investigate

### 8.1 MakeHuman / MPFB — *(Superseded by §7.7; `CC0` Topology Reference Only)*
Standalone UI superseded by **Integrum Character Studio** ([`CHARACTER_CREATOR_SPEC.md`](https://github.com/synmesh/Umbau/blob/main/docs/CHARACTER_CREATOR_SPEC.md)). MakeHuman/MPFB2 and Blender Studio `CC0-1.0` human base meshes remain approved clean-room anatomical topology references for our human-sculpted stylized base meshes.

### 8.2 CasaOS (+ Kopia buddy backups) — homelab / seedbox surface
Adopt as the **"run a seedbox at home"** surface — a one-click **Synmesh / Anamnesis Seed Bank (Freenet + iroh)** app paired with **HexOS-style buddy backups**.
**Suggested backend:** **Kopia** (open, encrypted, dedup, web UI, remote repos) — or BorgBackup/Restic + Syncthing — exposed as a CasaOS app.
**Next:** prototype "Seed Bank" + "Buddy Backup (Kopia)" apps.

### 8.3 JabRef — reference manager (the niche-but-welcome pick)

**What it actually is (plain English):** a **reference manager** — the open alternative to Zotero/EndNote, aimed at people who write things that cite sources. You collect books/papers/web pages into a library, attach PDFs, and then "cite while you write": it inserts `[1]`, `[2]` and auto-builds the bibliography in Word / LibreOffice / LaTeX. Everything lives in a plain-text **BibTeX (`.bib`)** file, so it's fully open and portable forever.

**Why it belongs in "an ecosystem for everyone":** it's the **student / researcher / writer** persona — the missing slice between "learn" and "publish." Lifelong learners writing course notes, essays, or a book need exactly this.

**Honest caveat to decide on:** **Zotero** is *also* open (AGPL) and is already close to normie-polished. **JabRef** is the rougher but leaner **LaTeX/BibTeX-first** power tool.
- If the goal is a **normie reference manager**, Zotero is ~80% there — we'd skin/integrate rather than rebuild.
- If the goal is a **lean, BibTeX-native, power-user** tool (great for LaTeX workflows, and it feeds citation-graph → concept-graph edges), JabRef is the polish target.

**Ecosystem loop (either path):** UDC `0`/`01` (bibliography); citation co-occurrence → suggested concept-graph edges; "cite while you write" → `Craft` activity.
**Effort M · Impact M (breadth).**

### 8.4 FixMyStreet — civic issue reporting (fold into mapping)
Reuse the report flow, tie **"report"** to a **CairnTag NFC/QR tap** + OSM Notes, emit `events.jsonl` **Give Back** credit. Adapt/skin into **Civic & Commons Maintenance** rather than ship standalone.

---

## 9. Backlog (not yet decided)

- **Kiwix** — offline content / ZIM reader; dated UX → the "Jellyfin for offline knowledge." Loop: Bloom Library, Freenet seed packs, zero-internet study.
- **Kolibri** — consumer import skin for offline KA/content ingestion.
- **FreeCAD beginner workbench** — the Ondsel-style "big swing" to make open CAD normie-usable (`.step/.3mf/.ifc` handoff already spec'd).
- **Aegisub** — subtitle editor; completes the UDC `791` Kdenlive→Natron→Aegisub→PeerTube chain.
- **Freenet app skin** — normie skin on the Level-2 backbone app.
- **Freeplane `.mm`/OPML import** — low-cost interop into the *native* concept-graph editor (do **not** adopt the tool itself).

---

## 10. Reference Playbooks (copy, don't polish)

- **Immich** — the canonical "open alternative *more* polished than the closed thing"; study onboarding + mobile app.
- **Home Assistant** — the model for zero-bloat core + on-demand marketplace + curated friendly layer (our exact plugin architecture).
- **Jellyfin** — the named north star; its onboarding friction is the papercut we promise to eliminate for learning.

---

## 11. Strategy Note — "Destroy the business model" done right

We don't win by attacking; we win by making closed commercial software the **irrational** choice — then let the market do the rest. The sustainable path is the one already in [Anamnesis VISION](https://github.com/synmesh/Anamnesis/blob/main/VISION.md): open core, **sustainable revenue from rugged hardware kits, municipal dashboards, and community seedboxes** — not from paywalls or lock-in.

- **The moat is the ecosystem, not the app.** **the Integrum Key**, **the Vault**, **Synmesh** cross-app handoffs, and Apple-level polish are what closed tools can't cheaply copy.
- **Polish is the product.** Every "wow" moment (a scanned **Holovia** space, a 3-click stitch file, a 2-minute pattern) is an argument that open is the default.
- **Breadth compounds.** Each niche tool (JabRef, Seamly2D, Sigil) converts a persona, and personas network together into a movement.

---

## 13. Consolidation — The Unified Authoring App

**User insight (locked):** one app, **opinionated by default but generous with options**. Word → EPUB is already a normie habit; a citation should be "highlight text → right-click → add citation," resolved in the background. That's the "ruthless default path, generous escape hatches" principle applied to authoring — and it covers 80%+ of use cases, feeling like magic when done right.

**The model:**

1. **One open, power-user-readable format (non-negotiable):** the document is plain **Markdown + YAML front-matter + a BibTeX/CSL citation sidecar** in a human-readable folder. Power users open the *same file* in any editor — Sigil, Scribus, JabRef, Vim, a future app — nothing is locked in. This mirrors the "filesystem-as-database, content-vs-state separation" rule.
2. **One "Authoring" app with modes:**
   - **Write** — flowing word processor (the default).
   - **Lay out** — Canva-like template & artboard DTP (Scribus engine underneath for print; bootstrapped early via standalone browser/Tauri slices: [`CairnTag/qr-sheet-studio/`](https://github.com/synmesh/cairntag/blob/main/qr-sheet-studio/index.html) Slice v1 and the **Ecosystem UI & UX Flow Mockup Studio** Slice v2 in §7.5.1, which converge into this unified canvas).
   - **Publish** — EPUB / PDF / DOCX export.
3. **Citations as a background action, not a separate app:** a **References panel** (JabRef/Zotero core) lives *inside* the app. "Add citation" resolves from the library in the background and inserts a cite key; "Bibliography" renders it via CSL. The full JabRef/Zotero is one click away for power users.
4. **Shared export/citation engine: Pandoc + citeproc.** Pandoc is the open "one format → many" converter (Markdown → EPUB/PDF/DOCX/HTML/LaTeX) and citeproc already handles BibTeX/CSL citations — so we don't reimplement conversion or bibliography. (LibreOffice core remains the deep-layout backstop.)

**Result:** one magic-feeling app for the 80% (write → cite → publish in one place), an open format for the 20% who drop into Sigil/Scribus/JabRef, and zero reimplementation. Home Assistant / Jellyfin applied to authoring — **opinionated surface, open core.**

---

## 14. LocalSend — the AirDrop primitive (Synmesh)

**Adopt LocalSend** (open, MIT) as the LAN handoff primitive inside **Synmesh**, making **Integrum** sharing as easy to reach as AirDrop.

- **Why LocalSend:** open, cross-platform, LAN file sharing (REST + mDNS discovery), already normie-beloved. MIT means we can embed or fork freely.
- **The gap vs AirDrop:** LocalSend is same-LAN only and has no persistent identity. The polish:
  1. **`did:key` device directory (the Integrum Key)** — so "Send to my Mac / phone / watch" is one tap (AirDrop knows your devices via iCloud; we know them via **the Integrum Key**).
  2. **One "Send" that routes via Synmesh** — same-LAN → LocalSend protocol; remote → `iroh`/WebRTC. One button, both paths.
  3. **Native affordances** — implement the LocalSend wire protocol in the Rust core so it's a true OS share-sheet target + a global hotkey / context-menu "Send via Synmesh" (not just the Flutter app).
- **Interop bonus:** speak LocalSend's protocol so plain LocalSend users can also send to/from the ecosystem — we inherit their installed base.

---

## 15. Open Find — the open "Find My" (new pillar)

**The core use case (user-locked):** "find my thing in the apartment with an **arrow + distance** guiding me to it." Everything else — lost-elsewhere recovery, the crowd network — is a *valuable bonus*, not the product.

**So the product is precise, short-range finding:**

- **The mobile tracker — "CairnCharm" (locked):** a small attachable beacon for keys / pets / gear, distinct from the *stationary* CairnTag family. RSSI for rough distance, **Bluetooth 6.0 Channel Sounding** for precise distance (the "arrow" itself is a finder-side computation — see below). The hardware half is already ours — **CairnTag's nRF54L15 does Channel Sounding** — so this is a firmware + packaging tier, not new silicon. Each tracker also carries the same QR/NFC `cairntag.org/<id>` identity for a zero-power "if found" path.
- **Finder surfaces (all three):** the same "arrow + distance + chirp" UI runs on the **phone "Find" app, CairnCompass, and CairnExplorer** via one shared Rust finder module — your wayfinder puck and flagship handheld find tags as naturally as a phone does.
- **Proximity fallback (today, simpler):** open BLE tags (RuuviTag) + RSSI + chirp for "which room did I leave it in."

**The crowd is our own mesh (user-locked):** rather than needing billions of iPhones, the **CairnTag network contributes location** — every placed node (CairnTag / TrailHead / BaseCamp) and every passing CairnCompass / CairnExplorer that hears a mobile tag reports its **last-seen** position over Reticulum/Freenet/`iroh`. That's the density we're already building, made privacy-first and ours:
- **L1 — Borrowed bridge (optional):** OpenHaystack rides Apple's Find My network with open firmware — works today, but it's Apple's rails.
- **L3 — Own network (the real path):** the **CairnTag mesh as the finding crowd** — "Find My, but open and ours."

**The arrow without Channel Sounding (sensor fusion):** the arrow is a *finder-side* computation either way — even Channel Sounding only yields precise *distance*, not angle. So fuse the finder's own sensors with the signal:
- **RSSI gradient + dead reckoning:** track the finder's motion (CairnCompass's 9-DOF IMU + magnetometer) while watching RSSI rise/fall → estimate bearing + distance (Kalman/particle filter). "Hotter/colder" made smooth.
- **Why this is the plan, not a hack:** AirTag's stable stationary arrow uses UWB *angle-of-arrival* (a multi-antenna array inside the iPhone). Channel Sounding gives distance only — so direction comes from *moving* the finder regardless. Upgrading RSSI → Channel Sounding only sharpens the distance number.
- **Consequence:** a finder (phone / CairnCompass / CairnExplorer) produces the arrow from a plain RSSI charm — so the *tiny* nRF52805/WLCSP charm path stays open, with Channel Sounding as a later optimization.

**Open Audio roadmap — headphones (and buds) that find themselves:**
- **The moat is the standard, and the standard comes first** — publish **"Open Find for Audio"** *before* any hardware partnership. Every **bud** and the **case** is a CairnCharm host: its own `cairntag.org/<id>` + BLE advertising + a chirp through its own driver, found by the same finder + mesh as a charm.
- **Why the buds are easy mode:** earbuds are **recharged by the case**, so they skip the "tiny + year-long battery" wall a standalone charm faces — they can advertise aggressively and use Channel Sounding freely (the same reason AirPods can).
- **Phase 1:** CairnCharm + finder + mesh last-seen (this spec).
- **Phase 2:** the **"Open Find for Audio" compliance spec** — how a bud + case join the network (identity, `role`, advertising, chirp, last-seen). No hardware yet.
- **Phase 3:** a **self-built reference** on open silicon (Nordic **nRF5340 Audio DK** + Zephyr LE Audio) — prove it, don't partner.
- **Phase 4 (optional, pull-based):** publish the open compliance spec and let hardware vendors adopt it via pull rather than chasing outbound partnerships.
- **The audio reality:** the *codec + transport* is already solved open — **Opus** and **LC3 / LE Audio** are royalty-free and often beat AAC/AptX, and **Zephyr + nRF Connect SDK** ship a working open LE Audio stack. "Cheap hardware sounding decent" is the **Beats trick = DSP tuning**, and that's software (EQ / loudness / psychoacoustic bass / harmonic enhancement) — squarely open-source territory. The two real walls are **ANC** and the **TWS SoC**:
  - **ANC / passthrough on nRF5340 is viable, not the blocker:** the 128 MHz Cortex-M33 + FPU has far more than enough CPU for feedforward ANC and passthrough DSP (a few hundred FIR taps at 48 kHz is ~tens of MMAC/s). The real bottleneck is the **low-latency external codec + mic placement + per-hardware tuning**, not compute. So feedforward ANC + passthrough = prototype-able; **AirPods-grade hybrid ANC wants a dedicated audio SoC or external DSP.**
  - **TWS SoC:** turnkey earbud silicon is proprietary (Qualcomm/Airoha/BES); nRF5340 is the open path but needs more firmware work.

**Status:** Explore. Arrow+distance MVP first; the CairnTag-mesh crowd follows. Add as an **Integrum** ecosystem pillar ("Open Find") next to Weather and Civic. Naming + hardware tier to be formalized in [CairnTag](https://github.com/synmesh/cairntag/blob/main/README.md).

---

## 16. Moonshot — The Open Computational Camera

> → Own project: [Mimesis](../vision/Mimesis/README.md) · capture spike: [PROVE_IT_CHEAP](../vision/Mimesis/PROVE_IT_CHEAP.md).

**The dream (user):** use ML + photogrammetry + multi-camera / multi-sensor fusion to make cheap hardware punch far beyond its class — a phone trading blows with a mid-range mirrorless, then full cinema once you add external "daughter" cameras. (The old Fire Phone's 4-cam dynamic perspective, generalized across an *ecosystem* of devices.)

**Verdict: not a pipe dream — a timing play.** "Software eats the camera" is already proven: phones beat point-and-shoots not with better sensors (Sony supplies everyone) but with better computational photography. Every mechanism below is a *named, real* technique; the moonshot is bundling them into one consumer pipeline — which nobody has done end-to-end.

**The full mechanism (user vision, anchored to techniques):**
- **Free-viewpoint scene + humans:** reconstruct the scene as a 3D/4D asset (3D Gaussian Splatting / NeRF) and the *people* as tracked 3D human models (SMPL-X + neural human rendering), re-posed each frame to match the real person. Result: shoot once, then move the virtual camera anywhere in post — reframe, dolly, change focal length, re-light. The human model *is* the avatar → this is the capture side of the VRM/**Holovia** avatar system and the UDC `791` filmmaking suite.
- **Coordinated multi-sensor exposure → faked dynamic range:** sensors talk to each other and bracket exposure in sync (multi-frame HDR across *multiple devices*, not just one) → the system fakes more dynamic range than any single sensor has.
- **Motion across the sensor → resolution:** sub-pixel hand/camera motion samples the scene at different offsets; fuse frames → true super-resolution. (Commercial proof: "pixel-shift" in high-end cameras moves the sensor half a pixel for the same effect.)
- **Camera/subject motion + lidar → depth → faked zoom & compression:** multi-view stereo + lidar give depth; with a 3D reconstruction you re-render at *any* virtual focal length — so "telephoto compression" (a property of distance/perspective, not the lens) and optical zoom are both synthesized after the fact.

**The capture rig (indie-set architecture):** one central **multi-modal node** — a small computer wired to several RGB cameras + an IR projector/camera + lidar + radar — as the "main camera," surrounded by cheaper supporting cameras (phones, webcams, CairnExplorer) that feed it. This is a portable, affordable volumetric-capture studio; radar + lidar add depth and motion that work in total darkness and through light haze (mmWave radar is light-agnostic; lidar gives direct depth — already on iPhone Pro).

**The one wall that can't be faked — low light:** photon shot noise is fundamental (SNR ∝ √photons). A small sensor collects fewer photons per second; software can denoise and average frames, but it can't recover light that was never captured. So "big sensor" can be faked for resolution, depth-of-field, dynamic range, and zoom — but **not** for low-light photon collection. That's the real reason cinema sensors stay big. (The human re-render is the other frontier: hair / hands / cloth folds / occlusion degrade, but this is improving fast.)

**Softening the wall — IR-guided denoising:** add an **active IR projector + IR camera** for a clean black-and-white luminance channel even when visible light is scarce. The IR gives clean structure/edges; the noisy RGB then only has to recover *color*, which is low-frequency and temporally stable (a shirt stays the same color frame to frame). So the denoiser borrows structure from IR and maps/aggregates the consistent color — "low light" becomes clean-luminance + sparse-color. The floor shifts to *zero* visible light (then color is *estimated* from context, not measured — IR is genuinely grayscale). This is RGB-NIR fusion, and the parts (IR illuminators, IR-cut filters, ToF) are cheap and mature.

**Capture as a model, not pixels (the storage/quality inversion):** like Corridor Crew's driven "CorridorKey" leap, this is a one-person's-drive problem. The inversion: the longer you capture, the *higher* the quality — you're accumulating observations of a *model*, not storing more frames. Once the scene (geometry + materials), the humans (avatar + appearance), and lighting are reconstructed **once**, the rest is just **pose + expression + audio** — a few hundred floats and a compressed Opus stream per second, not megapixels. The file stops growing linearly because you're storing *change*, not pixels — the virtual-production endgame, where footage becomes a re-renderable scene graph.
- **Honest limits:** holds for mostly-static scenes + animating humans (the indie-set case). Truly dynamic scenes (crowds, water, foliage) need 4D representations that *do* grow. And you're trading cheap storage for expensive re-render compute — fine for post, not yet real-time playback.

**Relight, slow-mo, and the render model:**
- **Full relighting = ray tracing + inverse rendering.** Reconstruct geometry + materials (BRDF) + lighting, then path-trace new lighting (Blender **Cycles**, **Mitsuba** — the differentiable renderer used in relightable-splatting research). "Fully relight a scene" sits on the research frontier (intrinsic decomposition into albedo vs light), but **offline** rendering makes the compute tractable.
- **Perfect slow-mo from 24 fps:** a re-posed human model renders at *any* frame rate — body/face motion is continuous, so you interpolate time. Caveat: high-frequency motion (hair, cloth, water) is undersampled at 24 fps and not recoverable from pose alone — that's the job of one high-speed camera (already planned).
- **Render model — real-time preview, background final:** a low-fidelity proxy in the viewport; path-traced finals render when compute is free. The ecosystem's own `iroh` compute-borrow can farm these renders across idle devices.

**The AI line — anchored vs unanchored (a values decision, not just tech):** keep the camera on the right side of the ecosystem's human-first boundary. The criterion:
- **Anchored synthesis (fine — this is the plan):** like a *deepfake*, not text-to-image. Take a handful of intelligently-selected reference raw frames as ground truth, and *fit* the already-close 3D model until it re-renders to match them (analysis-by-synthesis / inverse rendering). The output is *verifiable against reality* — it must reproduce the captured pixels, so it can't invent. Humans remain the source; the model is a *more faithful* likeness of them.
- **Unanchored generation (out):** inventing a scene / face / performance that was never captured — keep it out, or flag it explicitly "generated."
- **Transparency:** record in metadata that the render is model-based + which reference frames it was fit to.

**The "ecosystem as a camera array" (the differentiated play):** phone + old phone + a camera-equipped CairnExplorer + webcam → photogrammetry / splatting → one 3D scene → render any virtual camera. This is Insta360's "reframe" superpower built from devices you already own, and the natural extension of Meshroom → **Holovia**.

**Open building blocks (all maturing):** 3D Gaussian Splatting / Nerfstudio, SMPL-X / GaussianAvatar (humans), Real-ESRGAN / RIFE / NafNet (super-res / interpolation / denoise), Depth-Anything / MiDaS / COLMAP (depth), libcamera + raw (ISP).

**Placement:** future moonshot — don't scope it now; keep the capture pipeline open (raw ingest, open ISP, Meshroom, VRM rig) so this slots in later.

---

## 17. Unified Open Music & Adaptive Audio Suite (Classical Composition + Modern DAW + Godot Adaptive Engine)

> **Status:** Backlog (`⏳`) — roadmap and concept spec only. Zero AI-generated music (`AGENTS.md` Rule #1): humans compose 100% of the notes, orchestration, and sound design; the suite supplies deterministic structural frameworks, transition guardrails, and seamless Godot export.

**The gap:** Composers who want *Legend of Zelda*-style adaptive music (layered stems that morph smoothly as you ride, fight, enter a town, or shift weather—plus bar-aligned phrase transitions and chord-matched hit stingers) currently have to bounce awkwardly between a notation program (`MuseScore`), a DAW (`Ardour`/`LMMS`/`FL Studio`), and proprietary middleware (`FMOD`/`Wwise`). Meanwhile, Godot 4.3+ (and our Godot 4.8 target in `Anamnesis/loci-godot/`) already ships native adaptive primitives (`AudioStreamSynchronized` and `AudioStreamInteractive`)—what's missing is the **composer-friendly authoring suite, structural blueprints, and 1-click export** connecting notation, modern production, and live game states.

### 17.1 One Open, Zero-Lock-In Project Bundle (Paralleling §13 Unified Authoring)

Every piece lives in a plain, human-readable folder on disk so composers can drop into standalone `MuseScore`, `Ardour`, `LMMS`, `fee[dB]ack`, or `Godot` at any time:
* **`score.musicxml` + `score.mid`** — canonical notation, articulation, instrumentation, and tempo/meter data.
* **`stems/`** — lossless (`.wav`/`.flac`) master stems and game-ready `.ogg`/Opus exports.
* **`adaptive.json`** — tempo/meter grid, vertical stem bindings, horizontal state transition graph, pickup/turnaround bridge clips, game-parameter response curves, and a bar-level `chord_map`.

### 17.2 Three Seamless Modes over One Shared Musical Source

1. **Classical Composition Mode *(Notation-First — `MuseScore 4` / `LilyPond` parity)*:**
   * Full engraving-grade staff notation for solo, chamber, and orchestral scores.
   * Built-in counterpoint/voice-leading checks, instrument range indicators, and figured-bass / Roman-numeral harmonic analysis.
   * Expressive articulation playback powered by open `SFZ` / SoundFont orchestral libraries and publication-ready PDF engraving.
2. **Modern Production Mode *(DAW / Piano-Roll / Clip-Matrix — `Ardour` / `LMMS` / `Zrythm` parity)*:**
   * Multi-track audio recording, piano roll, open `CLAP` / `LV2` synths and effects, automation lanes, mixing console, and clip/loop launching.
   * Live-synced to the same underlying musical data so composers move freely between classical score writing and modern production without re-entering notes.
3. **Adaptive / Interactive Score Mode *("Zelda-Style" Dynamic Music for Godot & Beyond)*:**
   * **Vertical Re-orchestration (Layered Stems):** Sample-locked synchronized stems (*Explore*, *Riding/Movement*, *Town/Shop*, *Combat*, *Tension/Low-HP*, *Night/Weather*) smoothly crossfaded, ducked, or filtered by live game parameters.
   * **Horizontal Re-sequencing (Bar/Beat-Quantized Branching + Bridges):** Phrases and sections (*Intro*, *A*, *B*, *Combat*, *Victory*, *Out*) switch cleanly on beat, half-bar, bar, or cadence boundaries with optional pickup fills, turnaround bridges, and chord-aware stingers (e.g., *Wind Waker*-style hit chimes dynamically pitched to the active bar's chord).
   * **Deterministic Structural Blueprints & Transition Guardrails *(Zero AI Music Generation)*:**
     * Ready-made adaptive templates (*Exploration ↔ Combat Matrix*, *Bazaar Proximity Morph*, *Dungeon Escalation*, *Day/Night Weather Arc*).
     * Automatic bar/meter alignment checks across all stems and segments.
     * Real-time harmonic clash warnings when simultaneously active vertical layers rub awkwardly against each other.
     * Highlighted cadence / pivot-chord exit windows, pre-labeled bridge-slot scaffolding, and bar-level `chord_map` tagging.
   * **Live Game-State Simulator:** Interactive sliders and toggles (`intensity`, `combat`, `location`, `weather`, `time_of_day`) so composers audition every layer blend and state transition live while writing.
   * **1-Click Native Godot 4.3–4.8 Export *(Zero `FMOD` / `Wwise` Lock-In)*:** Compiles straight into Godot's built-in nested **`AudioStreamInteractive`** (beat/bar-quantized transitions + filler bridges) + **`AudioStreamSynchronized`** (sample-locked vertical stems) `.tres` resources paired with a drop-in **`AdaptiveMusicController`** GDScript addon (`set_state(...)`, `set_param(...)`, `trigger_stinger(...)` with `chord_map` pitch snapping)—plus open `*.adaptive.json` runtime adapters for WebAudio, Rust, Unity, and Unreal.

### 17.3 Ecosystem Loops

* **`Holovia` & `World Studio` ([`WORLD_STUDIO_SPEC.md`](./WORLD_STUDIO_SPEC.md)):** Drives dynamic `atmosphere_audio` / `soundscapeTrack` scenes that respond to biome, weather, time of day, and party activity.
* **`Anamnesis` (`UDC 78`):** Pairs with music theory/orchestration courses, logs `Craft` flame events to `events.jsonl`, and hands off `.musicxml`/`.mid`/stems in 1 click straight into **`fee[dB]ack`** 3D VR note highways.
* **Filmmaking (`UDC 791` / [`Mimesis`](../vision/Mimesis/README.md)):** Round-trips stems and mixes with `Ardour` and `Kdenlive`.

**Guardrails & Apple-polish bar:** 100% human-authored composition (`AGPL-3.0-or-later`; deterministic theory/structure helpers only—zero AI music generation). First win = load a starter adaptive template, audition a live *Explore ↔ Combat ↔ Town* transition with the simulator sliders, and export a working Godot `.tres` bundle in `< 2 minutes`. **Effort H · Impact H–VH (flagship composer & game-audio suite).**

---

## 18. Open Questions / Next Steps

- [ ] Confirm exact `events.jsonl` activity kinds + `requiresPlugins` ids in `Anamnesis/SPEC.md`.
- [ ] Confirm UDC subdivisions in `core/src/classification.rs` (646, 746, 070, 655, 01).
- [ ] Pick the References engine (JabRef vs Zotero) for the in-app References panel (§13).
- [ ] Resolve Meshroom "Scan-to-Holovia" as on-demand tool vs first-class **Holovia** feature.
- [ ] Prototype CasaOS "Seed Bank" + "Buddy Backup (Kopia)" apps.
- [x] Build **Open Canva Slice v2 — Ecosystem UI & UX Flow Mockup Studio** (§7.5.1 · [`mockup-studio/`](../../mockup-studio/)) in Phase 0 so every upcoming Mobile, Desktop, Handheld, AR/VR, and `cairntag.org` screen flow can be mocked up in `< 2 minutes` and exported to `.mockup.json`, pure-vector `.svg`/`.png`, and `.flow.md`.
- [ ] Expand [`mockup-studio/`](../../mockup-studio/) into the full **Ecosystem-Wide Rice-able Theme Studio** (§7.5.2) — visual Hyprland + multi-surface theme editor exporting portable `.integrum-theme.json` packs + `hyprland.conf` / `waybar` / CSS bundles, paired with cross-app `.integrum-theme.json` hot-loading across Tauri, SwiftUI, Compose, and Godot.
- [ ] Lock Phase 0 build order (retarget toward the Unified Authoring App modes): **Open Canva UI/UX Mockup Slice (§7.5.1) → Ink/Stitch → Seamly2D → Unified Authoring (Write/Publish/Lay out) → Calibre → Meshroom.**
- [ ] Confirm Pandoc + citeproc as the shared document/export/citation core (§13).
- [ ] Define the open authoring format (Markdown + YAML front-matter + BibTeX/CSL sidecar) (§13).
- [ ] Spike LocalSend wire protocol in Rust core + **Integrum Key** (`did:key`) device directory (§14).
- [ ] Prototype a CairnTag BT 6.0 Channel Sounding "find my tag" + Find app (§15).
- [x] Name the mobile tracker tier → **CairnCharm** (locked in §15).
- [ ] Wire CairnCompass / CairnExplorer into the shared finder module, and CairnTag nodes into the last-seen reporting mesh (§15).
- [ ] Spike the sensor-fusion arrow (RSSI + 9-DOF IMU on CairnCompass) *before* committing to Channel Sounding (§15).
- [ ] Draft the "Open Find for Audio" spec (bud + case as CairnCharm hosts) before any hardware partnership (§15).
- [ ] Assess the open LE Audio path (Zephyr + nRF Connect SDK + LC3) and open DSP for "cheap drivers, good sound" (§15).
- [ ] Prototype feedforward ANC + passthrough on nRF5340 + external low-latency codec — prove the DSP (not the CPU) is the wall (§15).
- [ ] Track the computational-camera moonshot building blocks (3DGS / RIFE / Depth-Anything) for a later phase (§16).
- [ ] Run the "prove it cheap" capture spike: 2 phones → 3DGS scene + SMPL-X pose → re-render a new angle, and measure the storage collapse (§16).
- [ ] Define the open adaptive score bundle schema (`adaptive.json`: tempo/meter grid, vertical stem bindings, horizontal transition graph, bridge clips, and bar-level `chord_map`) (§17).
- [ ] Spike the standalone Godot 4.3–4.8 `AdaptiveMusicController` addon (nested `AudioStreamInteractive` + `AudioStreamSynchronized` + chord-aware stingers) inside `Anamnesis/loci-godot/` and `World Studio` (§17).
- [ ] Spec the Unified Open Music & Adaptive Audio Suite bridging Classical Composition Mode (notation/engraving), Modern DAW Mode (piano-roll/audio/CLAP/LV2), and deterministic Zelda-style Adaptive Score templates + live game-state simulator (§17).
