# Integrum Theme Kit — Hyprland, Floating Waybar & CSS Tokens

Every file in this directory is generated from [`../DESIGN_TOKENS.json`](../DESIGN_TOKENS.json) via:

```bash
node scripts/sync-design-tokens.mjs
```

## What Is Generated

| Target | Path | Purpose |
| :--- | :--- | :--- |
| **Hyprland Compositor Preset** | [`hyprland/integrum.conf`](./hyprland/integrum.conf) | `20px` outer / `10px` inner gaps, `10px` rounding, `2px` `45°` `#17e8e2 → #cc00ff → #f42eb1` active tile border (inactive: `rgba(595959aa)`), 1-pass blur (`size = 3`), tight dark shadows (`range = 4`), normie-friendly mouse border grab area, and default `easeOutQuint` / `quick` bezier curves. |
| **Floating Waybar Island** | [`waybar/config.jsonc`](./waybar/config.jsonc) · [`waybar/style.css`](./waybar/style.css) | Zero-emoji Arch Hyprland terminal bar (`>_ integrum`, `VOL`, `NET`, `ETH`, `MESH`, `BAT`) in monospace with a crisp cyan outline and monochrome status pills. |
| **Web / Tauri / Studio CSS** | [`css/integrum-tokens.css`](./css/integrum-tokens.css) | Shared CSS variables with Arch Hyprland terminal monospace (`--font-terminal` / `--font-sans` / `--font-mono`), opt-in `--font-prose`, and `.hypr-tile` colorful `2px` `45°` panel outlines (`0.42` rest → `1.0` hover/focus/active). |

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
