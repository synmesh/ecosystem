// =============================================================================
// IntegrumDesignTokens.kt — Auto-Generated from DESIGN_TOKENS.json (v1.1.0)
// Regenerate via: node scripts/sync-design-tokens.mjs
// Never hardcode ad-hoc hex colors, radii, or easing curves in Android Compose views.
// =============================================================================

package org.integrum.cairn.theme

object IntegrumDesignTokens {
    const val VERSION: String = "1.1.0"

    object BrandArgb {
        const val CYAN_DARK: Long = 0xFF17E8E2
        const val PURPLE_DARK: Long = 0xFFCC00FF
        const val MAGENTA_DARK: Long = 0xFFF42EB1
        const val INK_DARK: Long = 0xFF07060D
    }

    object DarkThemeArgb {
        const val BG: Long = 0xFF080711
        const val CARD_SOLID: Long = 0xFF161229
        const val TEXT: Long = 0xFFF3F1FA
        const val MUTED: Long = 0xFFA59EC2
        const val OK: Long = 0xFF38E8B0
        const val WARN: Long = 0xFFFFD166
        const val ERR: Long = 0xFFFF6B9D
    }

    object GeometryDp {
        const val TILE_RADIUS_DP: Int = 12
        const val GAPS_IN_DP: Int = 10
        const val GAPS_OUT_DP: Int = 14
        const val ACTIVE_BORDER_WIDTH_DP: Int = 2
        const val PILL_RADIUS_DP: Int = 999
    }

    object MotionMs {
        const val FAST_MS: Int = 140
        const val BASE_MS: Int = 190
        const val TILE_REFLOW_MS: Int = 260
        const val MATERIALIZATION_MS: Int = 550
    }
}
