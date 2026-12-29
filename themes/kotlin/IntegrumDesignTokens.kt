// =============================================================================
// IntegrumDesignTokens.kt — Auto-Generated from DESIGN_TOKENS.json (v1.2.1)
// Regenerate via: node scripts/sync-design-tokens.mjs
// Never hardcode ad-hoc hex colors, radii, or easing curves in Android Compose views.
// =============================================================================

package org.integrum.cairn.theme

object IntegrumDesignTokens {
    const val VERSION: String = "1.2.1"

    object BrandArgb {
        const val CYAN_DARK: Long = 0xFF17E8E2
        const val PURPLE_DARK: Long = 0xFFCC00FF
        const val MAGENTA_DARK: Long = 0xFFF42EB1
        const val INK_DARK: Long = 0xFF07060D
    }

    object DarkThemeArgb {
        const val BG: Long = 0xFF0B0C10
        const val CARD_SOLID: Long = 0xFF14161C
        const val SURFACE_ELEVATED: Long = 0xFF1C1F27
        const val BORDER_INACTIVE: Long = 0x73595959
        const val TEXT: Long = 0xFFF0F2F7
        const val MUTED: Long = 0xFF8F95A6
        const val OK: Long = 0xFF38E8B0
        const val WARN: Long = 0xFFFFD166
        const val ERR: Long = 0xFFFF6B9D
    }

    object GeometryDp {
        const val TILE_RADIUS_DP: Int = 10
        const val GAPS_IN_DP: Int = 10
        const val GAPS_OUT_DP: Int = 20
        const val ACTIVE_BORDER_WIDTH_DP: Int = 2
        const val PILL_RADIUS_DP: Int = 999
    }

    object Typography {
        const val PREFERRED_FAMILY: String = "JetBrainsMono Nerd Font"
        const val FALLBACK_FAMILY: String = "JetBrains Mono"
        const val USE_MONOSPACE: Boolean = true
    }

    object MotionMs {
        const val FAST_MS: Int = 120
        const val BASE_MS: Int = 180
        const val TILE_REFLOW_MS: Int = 240
        const val MATERIALIZATION_MS: Int = 380
    }
}
