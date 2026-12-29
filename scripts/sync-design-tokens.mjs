#!/usr/bin/env node
/**
 * sync-design-tokens.mjs — Central Integrum Design Token Pipeline
 *
 * Reads `DESIGN_TOKENS.json` at the repo root and regenerates:
 *   1. `themes/hyprland/integrum.conf`   (Drop-in Hyprland visual, border, blur & spring animation preset)
 *   2. `themes/waybar/config.jsonc`      (Floating Waybar top island layout matching Integrum OS)
 *   3. `themes/waybar/style.css`         (Waybar pill styling derived from DESIGN_TOKENS.json)
 *   4. `themes/css/integrum-tokens.css`  (Shared CSS custom properties & Hyprland tile primitives)
 *   5. Mirrors `DESIGN_TOKENS.json` & `DESIGN_SYSTEM.md` into `Anamnesis/docs/ecosystem/`
 *
 * Usage:
 *   node scripts/sync-design-tokens.mjs
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const ANAMNESIS_DIR = process.env.ANAMNESIS_DIR
  ? path.resolve(process.env.ANAMNESIS_DIR)
  : path.resolve(ROOT, '..', 'Anamnesis');
const STRAMIN_DIR = process.env.STRAMIN_DIR
  ? path.resolve(process.env.STRAMIN_DIR)
  : path.resolve(ROOT, '..', 'Stramin');

const tokensPath = path.join(ROOT, 'DESIGN_TOKENS.json');
const tokens = JSON.parse(fs.readFileSync(tokensPath, 'utf8'));

const stripHash = (hex) => String(hex).replace(/^#/, '').toLowerCase();

function parseBezierNumbers(cssBezier) {
  const m = String(cssBezier).match(/cubic-bezier\(\s*([^)]+)\s*\)/i);
  if (!m) return '0.05, 0.9, 0.1, 1.05';
  return m[1]
    .split(',')
    .map((s) => Number(s.trim()))
    .join(', ');
}

const brand = tokens.palette.brand;
const dark = tokens.palette.themes.dark;
const light = tokens.palette.themes.light;
const tiling = tokens.tiling;
const motion = tokens.motion;

const cyanHex = stripHash(brand.cyan.dark);
const purpleHex = stripHash(brand.purple.dark);
const magentaHex = stripHash(brand.magenta.dark);
const bgHex = stripHash(dark.bg);
const inkHex = stripHash(brand.ink.dark);
const textHex = stripHash(dark.text);
const mutedHex = stripHash(dark.muted);
const okHex = stripHash(dark.ok);
const warnHex = stripHash(dark.warn);
const errHex = stripHash(dark.err);

// In Hyprland, `gaps_in` is applied to each side of a tile (so visual gap = 2 * gaps_in).
const hyprGapsIn = Math.max(2, Math.round(tiling.gapsInPx / 2));
const hyprCurve = parseBezierNumbers(motion.hyprCurve);
const hyprQuick = parseBezierNumbers(motion.quickCurve || 'cubic-bezier(0.15, 0, 0.1, 1)');
const hyprEaseInOut = parseBezierNumbers(motion.easeInOutCurve || 'cubic-bezier(0.65, 0.05, 0.36, 1)');
const shadowRange = tiling.shadow?.range ?? 4;
const shadowPower = tiling.shadow?.renderPower ?? 3;
const shadowColor = tiling.shadow?.color ?? 'rgba(1a1a1aee)';

const hyprlandConf = `# =============================================================================
# Integrum Ecosystem — Official Hyprland Theme & Tiling Preset (Auto-Generated)
# Source of Truth: DESIGN_TOKENS.json (v${tokens.version})
# Regenerate via:  node scripts/sync-design-tokens.mjs
#
# Include in ~/.config/hypr/hyprland.conf:
#   source = /path/to/Integrum/themes/hyprland/integrum.conf
# =============================================================================

$integrum_cyan    = rgb(${cyanHex})
$integrum_purple  = rgb(${purpleHex})
$integrum_magenta = rgb(${magentaHex})
$integrum_bg      = rgb(${bgHex})
$integrum_ink     = rgb(${inkHex})
$integrum_text    = rgb(${textHex})
$integrum_muted   = rgb(${mutedHex})
$integrum_ok      = rgb(${okHex})
$integrum_warn    = rgb(${warnHex})
$integrum_err     = rgb(${errHex})

general {
    gaps_in = ${hyprGapsIn}
    gaps_out = ${tiling.gapsOutPx}
    border_size = ${tiling.borderSizePx}

    # Signature 45deg active gradient ring ONLY on the focused window
    col.active_border = rgba(${cyanHex}ee) rgba(${purpleHex}e0) rgba(${magentaHex}ee) ${tiling.borderAngleDeg}deg
    # Literal Hyprland default neutral inactive border
    col.inactive_border = rgba(595959aa)

    layout = ${tiling.layoutDefault}

    # Normie-friendly mouse/trackpad border grabbing without tiny pixel hunting
    resize_on_border = true
    extend_border_grab_area = 16
    hover_icon_on_border = true
    allow_tearing = false
}

decoration {
    rounding = ${tiling.roundingPx}
    active_opacity = ${tiling.activeOpacity.toFixed(2)}
    inactive_opacity = ${tiling.inactiveOpacity.toFixed(2)}

    shadow {
        enabled = true
        range = ${shadowRange}
        render_power = ${shadowPower}
        color = ${shadowColor}
    }

    # Subtle Hyprland-default 1-pass blur
    blur {
        enabled = true
        size = ${tiling.blur.size}
        passes = ${tiling.blur.passes}
        vibrancy = ${tiling.blur.vibrancy}
        new_optimizations = true
        ignore_opacity = false
        xray = false
    }
}

animations {
    enabled = true

    # Hyprland modern default bezier curves
    bezier = easeOutQuint, ${hyprCurve}
    bezier = easeInOutCubic, ${hyprEaseInOut}
    bezier = linear, 0, 0, 1, 1
    bezier = almostLinear, 0.5, 0.5, 0.75, 1.0
    bezier = quick, ${hyprQuick}

    animation = global, 1, 10, default
    animation = border, 1, 5.39, easeOutQuint
    animation = windows, 1, 4.79, easeOutQuint
    animation = windowsIn, 1, 4.1, easeOutQuint, popin 87%
    animation = windowsOut, 1, 1.49, linear, popin 87%
    animation = fadeIn, 1, 1.73, almostLinear
    animation = fadeOut, 1, 1.46, almostLinear
    animation = fade, 1, 3.03, quick
    animation = workspaces, 1, 1.94, almostLinear, fade
    animation = workspacesIn, 1, 1.21, almostLinear, fade
    animation = workspacesOut, 1, 1.94, almostLinear, fade
}

dwindle {
    pseudotile = true
    preserve_split = true
}

master {
    new_status = master
    mfact = 0.56
}

misc {
    force_default_wallpaper = 0
    disable_hyprland_logo = true
    background_color = $integrum_bg
}

# Subtle frosted blur on floating Waybar top island
layerrule = blur, waybar
layerrule = ignorezero, waybar
`;

const waybarConfig = `{
  // Auto-generated from DESIGN_TOKENS.json (v${tokens.version})
  "layer": "top",
  "position": "top",
  "height": ${tiling.waybar.heightPx},
  "margin-top": ${tiling.waybar.marginTopPx},
  "margin-left": ${tiling.waybar.marginSidePx},
  "margin-right": ${tiling.waybar.marginSidePx},
  "spacing": ${tiling.waybar.moduleGapPx},
  "modules-left": ["custom/integrum", "hyprland/workspaces", "hyprland/window"],
  "modules-center": ["clock"],
  "modules-right": ["pulseaudio", "network", "battery", "tray"],

  "custom/integrum": {
    "format": ">_ integrum",
    "tooltip-format": "Integrum OS · Synmesh Local Vault Ready"
  },
  "hyprland/workspaces": {
    "format": "{name}",
    "on-click": "activate",
    "all-outputs": true,
    "persistent-workspaces": {
      "*": 4
    }
  },
  "hyprland/window": {
    "max-length": 48,
    "separate-outputs": true
  },
  "clock": {
    "format": "{:%a %b %d  ::  %H:%M}",
    "tooltip-format": "<big>{:%Y %B}</big>\\n<tt><small>{calendar}</small></tt>"
  },
  "pulseaudio": {
    "format": "VOL {volume}%",
    "format-muted": "VOL muted"
  },
  "network": {
    "format-wifi": "NET {essid}",
    "format-ethernet": "ETH lan",
    "format-disconnected": "MESH offline"
  },
  "battery": {
    "format": "BAT {capacity}%"
  },
  "tray": {
    "spacing": 8
  }
}
`;

const waybarCss = `/* =============================================================================
 * Integrum Floating Waybar Island Theme (Auto-Generated from DESIGN_TOKENS.json)
 * Arch Hyprland terminal monospace, zero emojis, colorful border outline.
 * Regenerate via: node scripts/sync-design-tokens.mjs
 * ============================================================================= */

* {
  font-family: ${tokens.typography.terminal || tokens.typography.mono};
  font-size: 12.5px;
  font-weight: 500;
  min-height: 0;
}

window#waybar {
  background: ${dark.waybarSurface};
  color: ${dark.text};
  border-radius: ${tiling.roundingPx}px;
  border: 1.5px solid rgba(23, 232, 226, 0.45);
  box-shadow: ${dark.shadowCard};
}

#custom-integrum {
  margin: 5px 4px 5px 8px;
  padding: 2px 10px;
  border-radius: 999px;
  color: ${dark.text};
  font-weight: 650;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid ${dark.border};
}

#workspaces {
  margin: 5px 2px;
  padding: 2px 3px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid ${dark.border};
}

#workspaces button {
  padding: 2px 10px;
  margin: 0 1px;
  border-radius: 999px;
  color: ${dark.muted};
  background: transparent;
  border: 1px solid transparent;
  transition: all ${motion.transitionFastMs}ms ease;
}

#workspaces button:hover {
  color: ${dark.text};
  background: ${dark.hover};
}

#workspaces button.active {
  color: ${dark.text};
  background: ${dark.surfaceElevated};
  border-color: rgba(23, 232, 226, 0.72);
  font-weight: 600;
}

#window {
  color: ${dark.muted};
  padding: 0 8px;
  font-weight: 500;
}

#clock,
#pulseaudio,
#network,
#battery,
#tray {
  margin: 5px 2px;
  padding: 2px 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid ${dark.border};
  color: ${dark.text};
}

#tray {
  margin-right: 8px;
}
`;

const cssTokens = `/* =============================================================================
 * integrum-tokens.css — Shared CSS Variables & Hyprland Tile Primitives
 * Auto-generated from DESIGN_TOKENS.json (v${tokens.version})
 * Regenerate via: node scripts/sync-design-tokens.mjs
 * ============================================================================= */

:root,
:root[data-theme="dark"] {
  color-scheme: dark;
  --cyan: ${brand.cyan.dark};
  --magenta: ${brand.magenta.dark};
  --pink: ${brand.magenta.dark};
  --purple: ${brand.purple.dark};
  --ink: ${brand.ink.dark};
  --bg: ${dark.bg};
  --surface: ${dark.surface};
  --surface-elevated: ${dark.surfaceElevated};
  --waybar-surface: ${dark.waybarSurface};
  --card: ${dark.card};
  --card-active: ${dark.cardActive};
  --card-solid: ${dark.cardSolid};
  --border: ${dark.border};
  --border-inactive: ${dark.borderInactive};
  --border-hover: ${dark.borderHover};
  --border-glow: ${dark.borderGlow};
  --text: ${dark.text};
  --muted: ${dark.muted};
  --accent: ${dark.accent};
  --accent-strong: ${dark.accentStrong};
  --accent-pink: ${dark.accentPink};
  --accent-soft: ${dark.accentSoft};
  --accent-text: ${dark.accentText};
  --hover: ${dark.hover};
  --ok: ${dark.ok};
  --warn: ${dark.warn};
  --err: ${dark.err};
  --grad-brand: ${dark.gradBrand};
  --grad-bar: ${dark.gradBar};
  --grad-border-active: ${dark.gradBorderActive};
  --shadow-card: ${dark.shadowCard};
  --shadow-tile-active: ${dark.shadowTileActive};

  /* Hyprland-Default Tiling & Motion Geometry */
  --tile-gap-in: ${tiling.gapsInPx}px;
  --tile-gap-out: ${tiling.gapsOutPx}px;
  --tile-border-size: ${tiling.borderSizePx}px;
  --tile-radius: ${tiling.roundingPx}px;
  --radius-sm: ${tokens.radii.sm};
  --radius-md: ${tokens.radii.md};
  --radius-lg: ${tokens.radii.lg};
  --radius-pill: ${tokens.radii.pill};
  --tile-blur: ${tiling.blur.cssBackdrop};
  --hypr-ease: ${motion.hyprCurve};
  --hypr-quick: ${motion.quickCurve || 'cubic-bezier(0.15, 0, 0.1, 1)'};
  --font-terminal: ${tokens.typography.terminal || tokens.typography.mono};
  --font-sans: ${tokens.typography.sans};
  --font-mono: ${tokens.typography.mono};
  --font-prose: ${tokens.typography.prose || tokens.typography.sans};
  --panel-outline-rest: ${tokens.neonBudget?.panelOutlineRestOpacity ?? 0.42};
  --waybar-outline-rest: ${tokens.neonBudget?.waybarOutlineRestOpacity ?? 0.65};
}

:root[data-theme="light"] {
  color-scheme: light;
  --cyan: ${brand.cyan.light};
  --magenta: ${brand.magenta.light};
  --pink: ${brand.magenta.light};
  --purple: ${brand.purple.light};
  --ink: ${brand.ink.light};
  --bg: ${light.bg};
  --surface: ${light.surface};
  --surface-elevated: ${light.surfaceElevated};
  --waybar-surface: ${light.waybarSurface};
  --card: ${light.card};
  --card-active: ${light.cardActive};
  --card-solid: ${light.cardSolid};
  --border: ${light.border};
  --border-inactive: ${light.borderInactive};
  --border-hover: ${light.borderHover};
  --border-glow: ${light.borderGlow};
  --text: ${light.text};
  --muted: ${light.muted};
  --accent: ${light.accent};
  --accent-strong: ${light.accentStrong};
  --accent-pink: ${light.accentPink};
  --accent-soft: ${light.accentSoft};
  --accent-text: ${light.accentText};
  --hover: ${light.hover};
  --ok: ${light.ok};
  --warn: ${light.warn};
  --err: ${light.err};
  --grad-brand: ${light.gradBrand};
  --grad-bar: ${light.gradBar};
  --grad-border-active: ${light.gradBorderActive};
  --shadow-card: ${light.shadowCard};
  --shadow-tile-active: ${light.shadowTileActive};
}

/* Signature Hyprland 2px 45deg Panel Outline (subtle at rest, full on hover/focus/active) */
:where(.hypr-tile) {
  position: relative;
  background: var(--card);
  backdrop-filter: var(--tile-blur);
  -webkit-backdrop-filter: var(--tile-blur);
  border: 1px solid var(--border-inactive);
  border-radius: var(--tile-radius);
  box-shadow: var(--shadow-card);
  transition:
    transform ${motion.transitionBaseMs}ms var(--hypr-ease),
    box-shadow ${motion.transitionBaseMs}ms var(--hypr-ease),
    background-color ${motion.transitionBaseMs}ms ease,
    border-color ${motion.transitionFastMs}ms ease;
}

.hypr-tile::after {
  content: "";
  position: absolute;
  inset: -1px;
  border-radius: inherit;
  padding: var(--tile-border-size);
  background: var(--grad-border-active);
  -webkit-mask:
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  opacity: var(--panel-outline-rest, 0.42);
  pointer-events: none;
  transition: opacity ${motion.transitionFastMs}ms var(--hypr-quick);
}

.hypr-tile:hover::after,
.hypr-tile:focus-within::after,
.hypr-tile.tile-active::after {
  opacity: 1;
}

.hypr-tile:focus-within,
.hypr-tile.tile-active {
  background: var(--card-active);
  box-shadow: var(--shadow-tile-active);
}

/* =============================================================================
 * Zero-Specificity Universal App Defaults (:where() = 0,0,0 specificity)
 * Every app inherits the polished default theme & adapts automatically when
 * users rice any token, while app-specific classes can override effortlessly.
 * ============================================================================= */

:where(*, *::before, *::after) {
  box-sizing: border-box;
}

:where(html, body) {
  background-color: var(--bg);
  color: var(--text);
  font-family: var(--font-sans);
  font-variant-numeric: tabular-nums;
  font-feature-settings: "liga" 1, "calt" 1;
  line-height: ${tokens.typography.lineHeight || 1.55};
}

:where(.ig-waybar) {
  position: relative;
  background: var(--waybar-surface);
  backdrop-filter: var(--tile-blur);
  -webkit-backdrop-filter: var(--tile-blur);
  border: 1px solid var(--border);
  border-radius: var(--tile-radius);
  box-shadow: var(--shadow-card);
}

:where(.ig-waybar)::after {
  content: "";
  position: absolute;
  inset: -1px;
  border-radius: inherit;
  padding: var(--tile-border-size);
  background: var(--grad-border-active);
  -webkit-mask:
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  opacity: var(--waybar-outline-rest, 0.65);
  pointer-events: none;
  transition: opacity ${motion.transitionFastMs}ms var(--hypr-quick);
}

:where(.ig-waybar:hover)::after,
:where(.ig-waybar:focus-within)::after {
  opacity: 1;
}

:where(button, .ig-btn) {
  font-family: var(--font-sans);
  font-variant-numeric: tabular-nums;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--text);
  background: var(--surface-elevated);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: 5px 10px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
  transition:
    border-color ${motion.transitionFastMs}ms ease,
    background-color ${motion.transitionFastMs}ms ease,
    color ${motion.transitionFastMs}ms ease;
}

:where(button:hover, .ig-btn:hover) {
  border-color: var(--border-hover);
  background: var(--hover);
}

:where(button.is-active, .ig-btn.is-active) {
  background: var(--surface-elevated);
  color: var(--text);
  border-color: var(--accent);
}

/* Single solid-accent primary CTA per view (forbidGradientButtons & forbidNeonOuterGlow) */
:where(button.primary, .ig-btn-primary) {
  background: var(--accent);
  color: var(--accent-text);
  border-color: transparent;
  font-weight: 700;
}

:where(button.primary:hover, .ig-btn-primary:hover) {
  background: var(--accent);
  color: var(--accent-text);
  filter: brightness(1.06);
}

:where(input:not([type="checkbox"]):not([type="radio"]):not([type="color"]), select, textarea) {
  font-family: var(--font-sans);
  font-variant-numeric: tabular-nums;
  font-size: 0.78rem;
  color: var(--text);
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 5px 8px;
  transition: border-color ${motion.transitionFastMs}ms ease;
}

:where(input:not([type="checkbox"]):not([type="radio"]):not([type="color"]):focus, select:focus, textarea:focus) {
  outline: none;
  border-color: var(--accent);
}
`;

function writeOut(relPath, content) {
  const full = path.join(ROOT, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, 'utf8');
  console.log(`  [ok] ${relPath}`);
}

console.log(`Syncing Integrum Design Tokens (v${tokens.version})...`);
writeOut('themes/hyprland/integrum.conf', hyprlandConf);
writeOut('themes/waybar/config.jsonc', waybarConfig);
writeOut('themes/waybar/style.css', waybarCss);
writeOut('themes/css/integrum-tokens.css', cssTokens);

const swiftTokens = `// =============================================================================
// IntegrumDesignTokens.swift — Auto-Generated from DESIGN_TOKENS.json (v${tokens.version})
// Regenerate via: node scripts/sync-design-tokens.mjs
// Never hardcode ad-hoc hex colors, radii, or easing curves in iOS / watchOS views.
// =============================================================================

import SwiftUI

public enum IntegrumDesignTokens {
    public static let version = "${tokens.version}"

    public enum Brand {
        public static let cyanDark = Color(red: 0x17 / 255.0, green: 0xe8 / 255.0, blue: 0xe2 / 255.0)
        public static let purpleDark = Color(red: 0xcc / 255.0, green: 0x00 / 255.0, blue: 0xff / 255.0)
        public static let magentaDark = Color(red: 0xf4 / 255.0, green: 0x2e / 255.0, blue: 0xb1 / 255.0)
        public static let inkDark = Color(red: 0x07 / 255.0, green: 0x06 / 255.0, blue: 0x0d / 255.0)
    }

    public enum DarkTheme {
        public static let bgHex = "${dark.bg}"
        public static let cardSolidHex = "${dark.cardSolid}"
        public static let surfaceElevatedHex = "${dark.surfaceElevated}"
        public static let borderInactiveRgba = "${dark.borderInactive}"
        public static let textHex = "${dark.text}"
        public static let mutedHex = "${dark.muted}"
        public static let okHex = "${dark.ok}"
        public static let warnHex = "${dark.warn}"
        public static let errHex = "${dark.err}"
        public static let activeBorderGradient = LinearGradient(
            colors: [Brand.cyanDark, Brand.purpleDark, Brand.magentaDark],
            startPoint: .bottomLeading,
            endPoint: .topTrailing
        )
    }

    public enum Geometry {
        public static let tileRadiusPt: CGFloat = ${tiling.roundingPx}
        public static let gapsInPt: CGFloat = ${tiling.gapsInPx}
        public static let gapsOutPt: CGFloat = ${tiling.gapsOutPx}
        public static let activeBorderWidthPt: CGFloat = ${tiling.borderSizePx}
        public static let pillRadiusPt: CGFloat = 999
    }

    public enum Typography {
        /// Arch Hyprland terminal monospace design (prefer JetBrainsMono Nerd Font / JetBrains Mono)
        public static let preferredFamily = "JetBrainsMono Nerd Font"
        public static let fallbackFamily = "JetBrains Mono"
        public static let design: Font.Design = .monospaced
    }

    public enum Motion {
        public static let fastSec: Double = ${(motion.transitionFastMs / 1000).toFixed(3)}
        public static let baseSec: Double = ${(motion.transitionBaseMs / 1000).toFixed(3)}
        public static let materializationSec: Double = ${(motion.materialization.durationMs / 1000).toFixed(3)}
        /// Hyprland-default easeOutQuint curve: ${motion.hyprCurve}
        public static var hyprEaseOutQuint: Animation {
            .timingCurve(${hyprCurve}, duration: materializationSec)
        }
    }
}
`;

const kotlinTokens = `// =============================================================================
// IntegrumDesignTokens.kt — Auto-Generated from DESIGN_TOKENS.json (v${tokens.version})
// Regenerate via: node scripts/sync-design-tokens.mjs
// Never hardcode ad-hoc hex colors, radii, or easing curves in Android Compose views.
// =============================================================================

package org.integrum.cairn.theme

object IntegrumDesignTokens {
    const val VERSION: String = "${tokens.version}"

    object BrandArgb {
        const val CYAN_DARK: Long = 0xFF${cyanHex.toUpperCase()}
        const val PURPLE_DARK: Long = 0xFF${purpleHex.toUpperCase()}
        const val MAGENTA_DARK: Long = 0xFF${magentaHex.toUpperCase()}
        const val INK_DARK: Long = 0xFF${inkHex.toUpperCase()}
    }

    object DarkThemeArgb {
        const val BG: Long = 0xFF${bgHex.toUpperCase()}
        const val CARD_SOLID: Long = 0xFF${stripHash(dark.cardSolid).toUpperCase()}
        const val SURFACE_ELEVATED: Long = 0xFF${stripHash(dark.surfaceElevated).toUpperCase()}
        const val BORDER_INACTIVE: Long = 0x73595959
        const val TEXT: Long = 0xFF${textHex.toUpperCase()}
        const val MUTED: Long = 0xFF${mutedHex.toUpperCase()}
        const val OK: Long = 0xFF${okHex.toUpperCase()}
        const val WARN: Long = 0xFF${warnHex.toUpperCase()}
        const val ERR: Long = 0xFF${errHex.toUpperCase()}
    }

    object GeometryDp {
        const val TILE_RADIUS_DP: Int = ${tiling.roundingPx}
        const val GAPS_IN_DP: Int = ${tiling.gapsInPx}
        const val GAPS_OUT_DP: Int = ${tiling.gapsOutPx}
        const val ACTIVE_BORDER_WIDTH_DP: Int = ${tiling.borderSizePx}
        const val PILL_RADIUS_DP: Int = 999
    }

    object Typography {
        const val PREFERRED_FAMILY: String = "JetBrainsMono Nerd Font"
        const val FALLBACK_FAMILY: String = "JetBrains Mono"
        const val USE_MONOSPACE: Boolean = true
    }

    object MotionMs {
        const val FAST_MS: Int = ${motion.transitionFastMs}
        const val BASE_MS: Int = ${motion.transitionBaseMs}
        const val TILE_REFLOW_MS: Int = ${motion.tileReflowMs}
        const val MATERIALIZATION_MS: Int = ${motion.materialization.durationMs}
    }
}
`;

writeOut('themes/swift/IntegrumDesignTokens.swift', swiftTokens);
writeOut('themes/kotlin/IntegrumDesignTokens.kt', kotlinTokens);

// Auto-sync embedded fallback tokens inside standalone HTML studios/explorers
const embeddedHtmlTargets = [
  'docs/architecture-explorer/index.html',
];
for (const relHtml of embeddedHtmlTargets) {
  const htmlPath = path.join(ROOT, relHtml);
  if (fs.existsSync(htmlPath)) {
    const startMarker = '/* @generated-tokens-start */';
    const endMarker = '/* @generated-tokens-end */';
    const html = fs.readFileSync(htmlPath, 'utf8');
    const sIdx = html.indexOf(startMarker);
    const eIdx = html.indexOf(endMarker);
    if (sIdx !== -1 && eIdx !== -1 && eIdx > sIdx) {
      const updated =
        html.slice(0, sIdx + startMarker.length) +
        '\n' +
        cssTokens.trim() +
        '\n    ' +
        html.slice(eIdx);
      fs.writeFileSync(htmlPath, updated, 'utf8');
      console.log(`  [ok] ${relHtml} (embedded token block)`);
    }
  }
}

// Auto-sync tokens, shared schema & rebuild flagship sibling Stramin studio when checked out
const straminBuildPath = path.join(STRAMIN_DIR, 'scripts', 'build.mjs');
if (fs.existsSync(straminBuildPath)) {
  const straminTokensDir = path.join(STRAMIN_DIR, 'tokens');
  fs.mkdirSync(straminTokensDir, { recursive: true });
  fs.writeFileSync(path.join(straminTokensDir, 'integrum-tokens.css'), cssTokens, 'utf8');
  console.log('  [ok] Stramin/tokens/integrum-tokens.css');

  const srcMockupSchema = path.join(ROOT, 'schemas', 'ui-flow-mockup.schema.json');
  const straminSchemaDir = path.join(STRAMIN_DIR, 'schemas');
  if (fs.existsSync(srcMockupSchema) && fs.existsSync(straminSchemaDir)) {
    fs.copyFileSync(srcMockupSchema, path.join(straminSchemaDir, 'ui-flow-mockup.schema.json'));
    console.log('  [ok] Stramin/schemas/ui-flow-mockup.schema.json');
  }

  const { buildStramin } = await import(straminBuildPath);
  buildStramin();
} else {
  console.log('  • Sibling Stramin repo not found at ' + STRAMIN_DIR + ' (skipping Stramin token sync & build)');
}

// Keep Anamnesis embedded ecosystem mirror in sync when sibling Anamnesis repo is checked out
const mirrorDir = path.join(ANAMNESIS_DIR, 'docs', 'ecosystem');
if (fs.existsSync(mirrorDir)) {
  fs.copyFileSync(tokensPath, path.join(mirrorDir, 'DESIGN_TOKENS.json'));
  console.log('  [ok] Anamnesis/docs/ecosystem/DESIGN_TOKENS.json');
  const dsPath = path.join(ROOT, 'DESIGN_SYSTEM.md');
  if (fs.existsSync(dsPath)) {
    fs.copyFileSync(dsPath, path.join(mirrorDir, 'DESIGN_SYSTEM.md'));
    console.log('  [ok] Anamnesis/docs/ecosystem/DESIGN_SYSTEM.md');
  }
} else {
  console.log('  • Sibling Anamnesis repo not found at ' + ANAMNESIS_DIR + ' (skipping mirror copy)');
}

// Auto-sync live codebase telemetry & verbatim source snippets into the Architecture Explorer
const { syncArchitectureExplorer } = await import('./sync-architecture-explorer.mjs');
syncArchitectureExplorer();

console.log('Done.');
