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
const hyprSpring = parseBezierNumbers(motion.hyprCurve);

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

    # Signature 45deg luminous active gradient ring (Cyan -> Cosmic Purple -> Hot Magenta)
    col.active_border = rgba(${cyanHex}f5) rgba(${purpleHex}eb) rgba(${magentaHex}f5) ${tiling.borderAngleDeg}deg
    col.inactive_border = rgba(9a86e030)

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
        range = 28
        render_power = 3
        color = rgba(${inkHex}99)
        color_inactive = rgba(${inkHex}55)
    }

    # Multi-pass Kawase frosted-glass blur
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

    # Signature springy No-Fog Materialization curve
    bezier = integrumSpring, ${hyprSpring}
    bezier = integrumSoft, 0.22, 1.0, 0.36, 1.0

    animation = windows, 1, 4, integrumSpring, popin 82%
    animation = windowsIn, 1, 4, integrumSpring, popin 82%
    animation = windowsOut, 1, 3, integrumSoft, popin 88%
    animation = windowsMove, 1, 4, integrumSpring, slide
    animation = border, 1, 5, integrumSoft
    animation = fade, 1, 4, integrumSoft
    animation = workspaces, 1, 5, integrumSpring, slidefade 16%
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

# Frosted blur on floating Waybar top island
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
    "format": "✦ Integrum",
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
    "format": "{:%a %b %d  ·  %H:%M}",
    "tooltip-format": "<big>{:%Y %B}</big>\\n<tt><small>{calendar}</small></tt>"
  },
  "pulseaudio": {
    "format": "🔊 {volume}%",
    "format-muted": "🔇 Muted"
  },
  "network": {
    "format-wifi": "🛜 {essid}",
    "format-ethernet": "⛓ LAN",
    "format-disconnected": "📡 Offline Mesh"
  },
  "battery": {
    "format": "⚡ {capacity}%"
  },
  "tray": {
    "spacing": 8
  }
}
`;

const waybarCss = `/* =============================================================================
 * Integrum Floating Waybar Island Theme (Auto-Generated from DESIGN_TOKENS.json)
 * Regenerate via: node scripts/sync-design-tokens.mjs
 * ============================================================================= */

* {
  font-family: ${tokens.typography.sans};
  font-size: 13px;
  font-weight: 600;
  min-height: 0;
}

window#waybar {
  background: ${dark.waybarSurface};
  color: ${dark.text};
  border-radius: ${tiling.roundingPx}px;
  border: ${tiling.borderSizePx}px solid rgba(23, 232, 226, 0.34);
  box-shadow: 0 10px 28px rgba(7, 6, 13, 0.52);
}

#custom-integrum {
  margin: 5px 4px 5px 8px;
  padding: 2px 12px;
  border-radius: 999px;
  color: ${dark.accentText};
  font-weight: 800;
  background: linear-gradient(135deg, ${brand.cyan.dark} 0%, ${brand.purple.dark} 55%, ${brand.magenta.dark} 100%);
}

#workspaces {
  margin: 5px 2px;
  padding: 2px 4px;
  border-radius: 999px;
  background: rgba(21, 17, 38, 0.72);
  border: 1px solid ${dark.borderInactive};
}

#workspaces button {
  padding: 2px 10px;
  margin: 0 2px;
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
  background: linear-gradient(135deg, rgba(23, 232, 226, 0.22), rgba(204, 0, 255, 0.26));
  border-color: ${brand.cyan.dark};
  box-shadow: 0 0 12px rgba(23, 232, 226, 0.25);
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
  margin: 5px 3px;
  padding: 2px 11px;
  border-radius: 999px;
  background: rgba(21, 17, 38, 0.75);
  border: 1px solid ${dark.borderInactive};
  color: ${dark.text};
}

#clock {
  border-color: rgba(23, 232, 226, 0.36);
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
  --waybar-surface: ${dark.waybarSurface};
  --card: ${dark.card};
  --card-active: ${dark.cardActive};
  --card-solid: ${dark.cardSolid};
  --border: ${dark.border};
  --border-inactive: ${dark.borderInactive};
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

  /* Hyprland Tiling & Motion Geometry */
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
  --font-sans: ${tokens.typography.sans};
  --font-mono: ${tokens.typography.mono};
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
  --waybar-surface: ${light.waybarSurface};
  --card: ${light.card};
  --card-active: ${light.cardActive};
  --card-solid: ${light.cardSolid};
  --border: ${light.border};
  --border-inactive: ${light.borderInactive};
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

/* Signature Hyprland Tile Ring (zero interior alpha bleed on frosted glass!) */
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
    border-color ${motion.transitionBaseMs}ms ease;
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
  opacity: 0;
  pointer-events: none;
  transition: opacity ${motion.transitionBaseMs}ms var(--hypr-ease);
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
`;

function writeOut(relPath, content) {
  const full = path.join(ROOT, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, 'utf8');
  console.log(`  ✓ ${relPath}`);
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

    public enum Motion {
        public static let fastSec: Double = ${(motion.transitionFastMs / 1000).toFixed(3)}
        public static let baseSec: Double = ${(motion.transitionBaseMs / 1000).toFixed(3)}
        public static let materializationSec: Double = ${(motion.materialization.durationMs / 1000).toFixed(3)}
        /// Signature springy No-Fog Materialization curve: ${motion.hyprCurve}
        public static var hyprSpring: Animation {
            .timingCurve(${hyprSpring}, duration: materializationSec)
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

// Auto-sync embedded fallback tokens inside docs/architecture-explorer/index.html
const explorerPath = path.join(ROOT, 'docs', 'architecture-explorer', 'index.html');
if (fs.existsSync(explorerPath)) {
  const startMarker = '/* @generated-tokens-start */';
  const endMarker = '/* @generated-tokens-end */';
  const html = fs.readFileSync(explorerPath, 'utf8');
  const sIdx = html.indexOf(startMarker);
  const eIdx = html.indexOf(endMarker);
  if (sIdx !== -1 && eIdx !== -1 && eIdx > sIdx) {
    const updated =
      html.slice(0, sIdx + startMarker.length) +
      '\n' +
      cssTokens.trim() +
      '\n    ' +
      html.slice(eIdx);
    fs.writeFileSync(explorerPath, updated, 'utf8');
    console.log('  ✓ docs/architecture-explorer/index.html (embedded token block)');
  }
}

// Keep Anamnesis embedded ecosystem mirror in sync when sibling Anamnesis repo is checked out
const mirrorDir = path.join(ANAMNESIS_DIR, 'docs', 'ecosystem');
if (fs.existsSync(mirrorDir)) {
  fs.copyFileSync(tokensPath, path.join(mirrorDir, 'DESIGN_TOKENS.json'));
  console.log('  ✓ Anamnesis/docs/ecosystem/DESIGN_TOKENS.json');
  const dsPath = path.join(ROOT, 'DESIGN_SYSTEM.md');
  if (fs.existsSync(dsPath)) {
    fs.copyFileSync(dsPath, path.join(mirrorDir, 'DESIGN_SYSTEM.md'));
    console.log('  ✓ Anamnesis/docs/ecosystem/DESIGN_SYSTEM.md');
  }
} else {
  console.log('  • Sibling Anamnesis repo not found at ' + ANAMNESIS_DIR + ' (skipping mirror copy)');
}

// Auto-sync live codebase telemetry & verbatim source snippets into the Architecture Explorer
const { syncArchitectureExplorer } = await import('./sync-architecture-explorer.mjs');
syncArchitectureExplorer();

console.log('Done.');
