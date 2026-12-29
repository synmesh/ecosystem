// =============================================================================
// IntegrumDesignTokens.swift — Auto-Generated from DESIGN_TOKENS.json (v1.2.1)
// Regenerate via: node scripts/sync-design-tokens.mjs
// Never hardcode ad-hoc hex colors, radii, or easing curves in iOS / watchOS views.
// =============================================================================

import SwiftUI

public enum IntegrumDesignTokens {
    public static let version = "1.2.1"

    public enum Brand {
        public static let cyanDark = Color(red: 0x17 / 255.0, green: 0xe8 / 255.0, blue: 0xe2 / 255.0)
        public static let purpleDark = Color(red: 0xcc / 255.0, green: 0x00 / 255.0, blue: 0xff / 255.0)
        public static let magentaDark = Color(red: 0xf4 / 255.0, green: 0x2e / 255.0, blue: 0xb1 / 255.0)
        public static let inkDark = Color(red: 0x07 / 255.0, green: 0x06 / 255.0, blue: 0x0d / 255.0)
    }

    public enum DarkTheme {
        public static let bgHex = "#0b0c10"
        public static let cardSolidHex = "#14161c"
        public static let surfaceElevatedHex = "#1c1f27"
        public static let borderInactiveRgba = "rgba(89, 89, 89, 0.45)"
        public static let textHex = "#f0f2f7"
        public static let mutedHex = "#8f95a6"
        public static let okHex = "#38e8b0"
        public static let warnHex = "#ffd166"
        public static let errHex = "#ff6b9d"
        public static let activeBorderGradient = LinearGradient(
            colors: [Brand.cyanDark, Brand.purpleDark, Brand.magentaDark],
            startPoint: .bottomLeading,
            endPoint: .topTrailing
        )
    }

    public enum Geometry {
        public static let tileRadiusPt: CGFloat = 10
        public static let gapsInPt: CGFloat = 10
        public static let gapsOutPt: CGFloat = 20
        public static let activeBorderWidthPt: CGFloat = 2
        public static let pillRadiusPt: CGFloat = 999
    }

    public enum Typography {
        /// Arch Hyprland terminal monospace design (prefer JetBrainsMono Nerd Font / JetBrains Mono)
        public static let preferredFamily = "JetBrainsMono Nerd Font"
        public static let fallbackFamily = "JetBrains Mono"
        public static let design: Font.Design = .monospaced
    }

    public enum Motion {
        public static let fastSec: Double = 0.120
        public static let baseSec: Double = 0.180
        public static let materializationSec: Double = 0.380
        /// Hyprland-default easeOutQuint curve: cubic-bezier(0.23, 1, 0.32, 1)
        public static var hyprEaseOutQuint: Animation {
            .timingCurve(0.23, 1, 0.32, 1, duration: materializationSec)
        }
    }
}
