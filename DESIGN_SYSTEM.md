# Integrum Ecosystem Design System & Human Interface Guidelines

> **Single Source of Truth:** Machine-readable tokens live in [`DESIGN_TOKENS.json`](./DESIGN_TOKENS.json). Every app in the **Integrum** ecosystem (`Integrum OS` Desktop Shell, Anamnesis Desktop & Extension, **Holovia** 3D/VR/AR, Character Studio, Flora/World Studio, CairnTag QR Studio, Mobile, Watch, **CairnEngine**, and 3rd-party apps adopting the theme kit) derives its palette, tiling geometry, radii, blur, typography, and motion from that single file.

---

## 1. Aesthetic Identity

**Target Look:** *Hyprland-default Arch terminal minimalism (~95% calm neutral obsidian/graphite, monospace terminal typography, zero emojis) framed by colorful `2px` `45°` Hyprland panel outlines.*

* **The 95/5 Neon Budget + Colorful Hyprland Panel Outlines:**
  * **~95% Neutral Architecture:** Deep neutral obsidian/graphite surfaces (`#0b0c10` / `#14161c`), calm flat backdrop (no loud multi-corner radial aurora blobs), clean light 1-pass frosted glass (`blur(10px) saturate(112%)`, `size: 3`, `passes: 1`), and tight neutral dark drop shadows (`range: 4`, `render_power: 3`, zero colored neon halos).
  * **Colorful Panel Outlines (The Signature Home for Neon):** Panels and floating tiles wear the crisp `2px` `45°` Electric Cyan (`#17e8e2`) → Cosmic Purple (`#cc00ff`) → Hot Magenta (`#f42eb1`) Hyprland border — subtle (`opacity: 0.42`) at rest on panels (`0.65` on floating Waybars/topbars) and full `opacity: 1.0` on `:hover`, `:focus-within`, and `.tile-active`.
* **Arch Hyprland Terminal Typography:**
  * Default UI typeface across desktop, web tools, studios, extensions, and 3D HUD is the terminal monospace stack: `"JetBrainsMono Nerd Font", "JetBrains Mono", "FiraCode Nerd Font", "Fira Code", "Iosevka", "SF Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "DejaVu Sans Mono", monospace` with `tabular-nums` and `"liga" 1, "calt" 1` ligatures (100% offline, zero CDN). Long-form reading prose may opt into `--font-prose`.
* **Zero Emojis in UI Chrome (Preserve Content Emojis · Emoticons & ASCII Art OK):**
  * Never use Unicode color emojis in **UI chrome** (bars, tabs, buttons, Waybar modules, headings, or status badges). Use plain ASCII tags (`>_`, `[ok]`, `[!]`, `[x]`, `VOL`, `NET`, `BAT`), classic emoticons (`:)`, `^_^`, `o_o`), ASCII art, or custom human-drawn SVG/vector art instead.
  * **Always preserve emojis verbatim** inside user-authored, archived, or imported content (lessons, courses, notes, messages, logs).

| Rule | Do (Restrained Hyprland Terminal) | Don't (Over-Saturated Neon Soup) |
| :--- | :--- | :--- |
| **Panel Outlines** | Crisp `2px` `45°` cyan → purple → magenta Hyprland border (`0.42` rest → `1.0` hover/focus/active; Waybar `0.65` → `1.0`) | Never wash interiors or add fuzzy outer neon halos |
| **Buttons / CTAs** | At most **1 solid-accent primary CTA per view** (`--accent` fill, crisp dark/light ink); all other buttons neutral `--surface-elevated` + `1px` `--border` | Never fill buttons with 3-stop rainbow gradients (`--grad-brand`) or neon outer shadows |
| **Background & Glass** | Flat calm `#0b0c10` obsidian / `#f4f5f8` light slate with subtle 1-pass frosted glass (`size: 3, passes: 1`) | Never wash 3 corners with bright radial cyan/purple/magenta aurora blobs or purple-tinted cards |
| **Typography** | Arch Hyprland monospace (`JetBrainsMono Nerd Font` / `JetBrains Mono` / `Fira Code`) with `tabular-nums` | Never mix glossy SaaS sans chrome with terminal UI |
| **Iconography** | Zero emojis in UI chrome — ASCII tags (`>_`, `[ok]`, `[!]`, `[x]`), emoticons (`:)`, `^_^`), ASCII art, or human-drawn SVGs; preserve emojis inside user/archived/imported content | Never put Unicode color emojis in buttons, tabs, bars, or badges (and never strip them from content) |
| **Shadows & Elevation** | Tight neutral dark shadows (`range: 4, render_power: 3`, `0 4px 16px rgba(0,0,0,0.36)`) | Never add fuzzy colored outer `box-shadow` glow halos around tiles, pills, or logos |
| **Earned Neon Sites** | `2px` `45°` panel/Waybar outlines · 1 primary CTA · thin active tab/workspace hairline · progress/slider fill · focused input hairline · live status dot · gaze reticle | Anything decorative, static, or flooded across every button/card interior |

* **2D UI & Tiled Desktop (`Integrum OS`, Desktop Apps, Web Studios, Extension):**
  * **Hyprland-Default Breathing Room (`gapsOut: 20px`, `gapsIn: 10px`, `rounding: 10px`):** Detached rounded tiles (`10px` radius, `20px` outer / `10px` inner gaps, `gaps_in = 5` per side in Hyprland) float cleanly over calm obsidian `#0b0c10` with zero edge-to-edge clutter.
  * **Quiet Floating Waybar Top Island:** Top navigation bars float detached from screen edges (`12px` top, `20px` side margins, `40px` height) with crisp `1px solid var(--border)` chrome, neutral monochrome status pills, and a clean active workspace pill with a sharp accent hairline.
* **3D / VR Environments:** Painterly, tactile backgrounds (`roughness: 0.85–1.0`, warm wood/stone + bioluminescent flora, zero harsh outlines) paired with crisp 2–3 band cel-shaded characters (`#07060d` / `#000000` ink outlines) so people pop cleanly off the world.
* **AR / Passthrough Overlay:** High-legibility neutral translucent tiles (`arPassthrough` tokens) anchored cleanly to real-world space without cluttering or blocking more than ~30% of the user's central field of view.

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
   * Enthusiasts love Hyprland because dynamic tiling eliminates window-juggling and bulky titlebars, while crisp `easeOutQuint` glides (`cubic-bezier(0.23, 1, 0.32, 1)`) make computing feel responsive and calm. Normal users only bounce off tiling WMs because of hidden hotkeys and `hyprland.conf` editing.
   * **Every tiling action in Integrum is visually discoverable with a mouse, trackpad, touch, or gamepad:** drag any tile by its subtle top grab-pill or edge to split/swap magnetically (with a crisp cyan drop preview), click a `Tile ↔ Float` pill for fixed-aspect dialogs, and switch workspaces via numbered pills in the floating top bar—while power-user `Super` keyboard shortcuts work identically underneath.
2. **Ruthless Default Path, Generous Escape Hatches:**
   * Launch screens present **one primary action** (e.g., *Start Workout*, *Continue Lesson*, *Step Through Portal*).
   * Advanced telemetry, P2P diagnostics, raw UDC codes, and JSON exports live one click away in clean secondary drawers—never cluttering the first tile.
3. **Zero CLI for End Users:**
   * Every setup step is visual: QR/NFC pairing, automatic local **Synmesh Bridge** discovery, one-click portal launches, and zero terminal commands or manual IP/port entry for normal users.
4. **Self-Explaining & Self-Healing Error States:**
   * Never fail silently or show raw error codes alone.
   * Every error explains **what happened** in plain English, offers a **1-click auto-fix** (e.g., reconnect **Synmesh Bridge**, clean `.part` file, retry sync), and tucks technical logs into a copyable drawer.
5. **Crisp "No-Fog" Materialization:**
   * Avoid harsh pop-in, jarring instant snaps, or opaque fog walls. New tiles, workspace splits, routes, and 3D panels glide and settle crisply along Hyprland's default `easeOutQuint` curve (`cubic-bezier(0.23, 1, 0.32, 1)`).
6. **Non-Toxic Engagement & Human-First Ethos:**
   * 72-hour **Anamnesis Flame** rest buffer, warm ember floors, zero punitive streak-shaming, zero RNG loot boxes, zero paywalls on earned progress, and **zero AI-generated art, 3D models, textures, music, sound effects, or lore**.

---

## 4. Flatscreen Tile ↔ 3D Spatial Panel Continuum

Because Integrum apps avoid overlapping legacy titlebars and pixel-thin resize corners:
* **On 2D Desktop (`desktop`):** Multi-pane apps (Anamnesis Course Player, Character Studio, World/Flora Studio, QR Sheet Studio) organize their own internal panes as clean `10px`-gapped, `10px`-rounded tiles under a quiet floating Waybar header—matching the surrounding `Integrum OS` / Hyprland desktop shell seamlessly.
* **Lifting into 3D (`vr` / `ar`):** Plugging in the Open Spatial Visor or entering **Holovia** lifts those exact `10px`-rounded Wayland tiles off the flat monitor into 3D space around your desk or Reading Nook, keeping the exact same `2px` `45°` `gradBorderActive` ring strictly on whichever spatial tile you gaze or point at.

---

## 5. Surface Adaptation Rules

| Surface | Primary Role | Layout & Ergonomics Rule |
| :--- | :--- | :--- |
| **VR (`vr`)** | Full immersion (Home, Library, VR games/fitness) | Diegetic UI (watch, mailbox, bulletin board, curved wrist/rack palettes) + lifted 2D Wayland tiles with crisp gaze-focus active border. |
| **AR (`ar`)** | Real-world spatial overlays (glasses / phone AR / passthrough) | Anchor lightweight neutral translucent tiles, route breadcrumbs, heart-rate/pace arcs, or flashcards cleanly to real-world space; keep >70% central vision clear. |
| **Desktop (`desktop`)** | Deep creation, study, route planning, management | Quiet floating Waybar pill header + `dwindle`/grid tiled panes (`20px` outer gap, `10px` inner gap, `10px` rounding, `2px` `45°` active border on focused tile only), full mouse + keyboard parity. |
| **Mobile (`mobile`)** | Outdoor GPS, 2D Neighborhoods/Mailbox, quick capture/review | Single-column stacked rounded tiles, thumb-reachable bottom pill bar, offline-first GPS/event buffering. |
| **Watch (`watch`)** | Glanceable HUD, biometric/cadence sensor, quick prompts | Single rounded tile with crisp accent progress arc; max 1–2 data points + 1 tap action per screen. |
