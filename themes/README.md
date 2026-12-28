# Integrum Theme Kit — Hyprland, Floating Waybar & CSS Tokens

Every file in this directory is generated from [`../DESIGN_TOKENS.json`](../DESIGN_TOKENS.json) via:

```bash
node scripts/sync-design-tokens.mjs
```

## What Is Generated

| Target | Path | Purpose |
| :--- | :--- | :--- |
| **Hyprland Compositor Preset** | [`hyprland/integrum.conf`](./hyprland/integrum.conf) | `14px` outer / `10px` inner gaps, `12px` rounding, `2px` `45°` luminous `#17e8e2 → #cc00ff → #f42eb1` active tile border, 3-pass Kawase blur, normie-friendly mouse border grab area, and springy `integrumSpring` bezier curves. |
| **Floating Waybar Island** | [`waybar/config.jsonc`](./waybar/config.jsonc) · [`waybar/style.css`](./waybar/style.css) | Detached top pill bar with workspace pills, active window readout, clock, and system telemetry pills. |
| **Web / Tauri / Studio CSS** | [`css/integrum-tokens.css`](./css/integrum-tokens.css) | Shared CSS variables and `.hypr-tile` frosted-glass + mask-composite 45° gradient border primitive. |

## Quick Live Test on Linux / Hyprland

1. Add a single line at the bottom of `~/.config/hypr/hyprland.conf`:
   ```ini
   source = ~/Integrum/themes/hyprland/integrum.conf
   ```
2. Launch Waybar with the floating Integrum island:
   ```bash
   waybar -c ~/Integrum/themes/waybar/config.jsonc -s ~/Integrum/themes/waybar/style.css
   ```
3. Tweak any color, gap, radius, or bezier curve in [`../DESIGN_TOKENS.json`](../DESIGN_TOKENS.json) and re-run `node scripts/sync-design-tokens.mjs` — Hyprland hot-reloads on save!
