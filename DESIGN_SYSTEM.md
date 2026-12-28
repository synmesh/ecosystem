# Integrum Ecosystem Design System & Human Interface Guidelines

> **Single Source of Truth:** Machine-readable tokens live in [`DESIGN_TOKENS.json`](./DESIGN_TOKENS.json). Every app in the **Integrum** ecosystem (`Integrum OS` Desktop Shell, Anamnesis Desktop & Extension, **Holovia** 3D/VR/AR, Character Studio, Flora/World Studio, CairnTag QR Studio, Mobile, Watch, **CairnEngine**, and 3rd-party apps adopting the theme kit) derives its palette, tiling geometry, radii, blur, typography, and motion from that single file.

---

## 1. Aesthetic Identity

**Target Look:** *Retro-futuristic cozy solarpunk with a cyberpunk edge — framed through a crisp, Hyprland-inspired dynamic tiling grammar.*

* **2D UI & Tiled Desktop (`Integrum OS`, Desktop Apps, Web Studios, Extension):**
  * **Cosmic Breathing Room (`gapsOut: 14px`, `gapsIn: 10px`):** Nothing is glued edge-to-edge against screen borders. Panels, viewports, and cards sit as **detached rounded tiles (`12px–14px` radius)** floating over deep starry cosmic indigo (`#080711`) with subtle radial aurora washes peeking between tiles.
  * **Floating Waybar-Style Top Island:** Top navigation bars float detached from the top/side screen edges (`10px` top, `14px` side margins) with pill-shaped workspace switchers (`1 · Learn`, `2 · Review`, `3 · World`, `4 · Sync`), live status pills, and zero legacy titlebar chrome.
  * **Signature `2px` `45°` Luminous Gradient Active Borders:** Active, focused, or hovered tiles ignite with a crisp `2px` `45deg` gradient ring (`#17e8e2` Electric Cyan → `#cc00ff` Cosmic Purple → `#f42eb1` Hot Magenta), while inactive tiles recede quietly to `rgba(154, 134, 224, 0.18)` so focus is effortless at a glance.
  * **Multi-Pass Kawase Frosted Glass:** Translucent dark-indigo tiles (`rgba(18, 14, 34, 0.78)`, `blur(16px) saturate(145%)`) give depth and vibrancy without sacrificing contrast or text legibility.
* **3D / VR Environments:** Painterly, tactile backgrounds (`roughness: 0.85–1.0`, warm wood/stone + bioluminescent flora, zero harsh outlines) paired with crisp 2–3 band cel-shaded characters (`#07060d` / `#000000` ink outlines) so people pop cleanly off the world.
* **AR / Passthrough Overlay:** High-legibility translucent tiles (`arPassthrough` tokens) anchored cleanly to real-world space without cluttering or blocking more than ~30% of the user's central field of view.

---

## 2. Central Token Pipeline ("Update Once, Update Everywhere")

Do not hardcode ad-hoc hex colors, border widths, or radii in individual app components. Run `node scripts/sync-design-tokens.mjs` whenever [`DESIGN_TOKENS.json`](./DESIGN_TOKENS.json) evolves:

```text
DESIGN_TOKENS.json
   ├──► Hyprland + Floating Waybar Theme Bundle (themes/hyprland/integrum.conf, themes/waybar/*)
   ├──► Shared CSS Variables & Tile Primitives (themes/css/integrum-tokens.css, desktop/src/app.css, Studios)
   ├──► Godot 3D HUD & Holo-Tablet Theme (Anamnesis/loci-godot/scripts/loci_theme.gd)
   ├──► Swift / Kotlin Theme Constants (Watch, iOS, Android)
   └──► Unity / Unreal Theme ScriptableObjects (3rd-party apps)
```

---

## 3. Non-Negotiable UX Principles (Hyprland Beauty, Apple-Grade Normie Polish)

1. **Hyprland Tiling Magic, Zero Dotfile / CLI Wall:**
   * Enthusiasts love Hyprland because dynamic tiling eliminates window-juggling and bulky titlebars, while fluid bezier glides (`cubic-bezier(0.05, 0.9, 0.1, 1.05)`) make computing feel alive. Normal users only bounce off tiling WMs because of hidden hotkeys and `hyprland.conf` editing.
   * **Every tiling action in Integrum is visually discoverable with a mouse, trackpad, touch, or gamepad:** drag any tile by its subtle top grab-pill or edge to split/swap magnetically (with a glowing cyan/purple drop preview), click a `Tile ↔ Float` pill for fixed-aspect dialogs, and switch workspaces via numbered pills in the floating top bar—while power-user `Super` keyboard shortcuts work identically underneath.
2. **Ruthless Default Path, Generous Escape Hatches:**
   * Launch screens present **one primary action** (e.g., *Start Workout*, *Continue Lesson*, *Step Through Portal*).
   * Advanced telemetry, P2P diagnostics, raw UDC codes, and JSON exports live one click away in clean secondary drawers—never cluttering the first tile.
3. **Zero CLI for End Users:**
   * Every setup step is visual: QR/NFC pairing, automatic local **Synmesh Bridge** discovery, one-click portal launches, and zero terminal commands or manual IP/port entry for normal users.
4. **Self-Explaining & Self-Healing Error States:**
   * Never fail silently or show raw error codes alone.
   * Every error explains **what happened** in plain English, offers a **1-click auto-fix** (e.g., reconnect **Synmesh Bridge**, clean `.part` file, retry sync), and tucks technical logs into a copyable drawer.
5. **Springy "No-Fog" Materialization:**
   * Avoid harsh pop-in, jarring instant snaps, or opaque fog walls. New tiles, workspace splits, routes, and 3D panels glide and settle smoothly along the signature spring curve (`cubic-bezier(0.05, 0.9, 0.1, 1.05)`).
6. **Non-Toxic Engagement & Human-First Ethos:**
   * 72-hour **Anamnesis Flame** rest buffer, warm ember floors, zero punitive streak-shaming, zero RNG loot boxes, zero paywalls on earned progress, and **zero AI-generated art, 3D models, textures, music, sound effects, or lore**.

---

## 4. Flatscreen Tile ↔ 3D Spatial Panel Continuum

Because Integrum apps avoid overlapping legacy titlebars and pixel-thin resize corners:
* **On 2D Desktop (`desktop`):** Multi-pane apps (Anamnesis Course Player, Character Studio, World/Flora Studio, QR Sheet Studio) organize their own internal panes as clean `10px`-gapped rounded tiles under a floating Waybar header—matching the surrounding `Integrum OS` / Hyprland desktop shell seamlessly.
* **Lifting into 3D (`vr` / `ar`):** Plugging in the Open Spatial Visor or entering **Holovia** lifts those exact `12px`-rounded Wayland tiles off the flat monitor into 3D space around your desk or Reading Nook, keeping the exact same `2px` luminous `gradBorderActive` ring on whichever spatial tile you gaze or point at.

---

## 5. Surface Adaptation Rules

| Surface | Primary Role | Layout & Ergonomics Rule |
| :--- | :--- | :--- |
| **VR (`vr`)** | Full immersion (Home, Library, VR games/fitness) | Diegetic UI (watch, mailbox, bulletin board, curved wrist/rack palettes) + lifted 2D Wayland tiles with luminous gaze-focus borders. |
| **AR (`ar`)** | Real-world spatial overlays (glasses / phone AR / passthrough) | Anchor lightweight translucent tiles, route breadcrumbs, heart-rate/pace arcs, or flashcards cleanly to real-world space; keep >70% central vision clear. |
| **Desktop (`desktop`)** | Deep creation, study, route planning, management | Floating Waybar pill header + `dwindle`/grid tiled panes (`14px` outer gap, `10px` inner gap, `2px` `45°` active gradient border), full mouse + keyboard parity. |
| **Mobile (`mobile`)** | Outdoor GPS, 2D Neighborhoods/Mailbox, quick capture/review | Single-column stacked rounded tiles, thumb-reachable bottom pill bar, offline-first GPS/event buffering. |
| **Watch (`watch`)** | Glanceable HUD, biometric/cadence sensor, quick prompts | Single rounded tile with glowing gradient progress arc; max 1–2 data points + 1 tap action per screen. |
