// =============================================================================
// IntegrumDesignTokens.swift — Auto-Generated from DESIGN_TOKENS.json (v1.1.0)
// Regenerate via: node scripts/sync-design-tokens.mjs
// Never hardcode ad-hoc hex colors, radii, or easing curves in iOS / watchOS views.
// =============================================================================

import SwiftUI

public enum IntegrumDesignTokens {
    public static let version = "1.1.0"

    public enum Brand {
        public static let cyanDark = Color(red: 0x17 / 255.0, green: 0xe8 / 255.0, blue: 0xe2 / 255.0)
        public static let purpleDark = Color(red: 0xcc / 255.0, green: 0x00 / 255.0, blue: 0xff / 255.0)
        public static let magentaDark = Color(red: 0xf4 / 255.0, green: 0x2e / 255.0, blue: 0xb1 / 255.0)
        public static let inkDark = Color(red: 0x07 / 255.0, green: 0x06 / 255.0, blue: 0x0d / 255.0)
    }

    public enum DarkTheme {
        public static let bgHex = "#080711"
        public static let cardSolidHex = "#161229"
        public static let textHex = "#f3f1fa"
        public static let mutedHex = "#a59ec2"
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
        public static let tileRadiusPt: CGFloat = 12
        public static let gapsInPt: CGFloat = 10
        public static let gapsOutPt: CGFloat = 14
        public static let activeBorderWidthPt: CGFloat = 2
        public static let pillRadiusPt: CGFloat = 999
    }

    public enum Motion {
        public static let fastSec: Double = 0.140
        public static let baseSec: Double = 0.190
        public static let materializationSec: Double = 0.550
        /// Signature springy No-Fog Materialization curve: cubic-bezier(0.05, 0.9, 0.1, 1.05)
        public static var hyprSpring: Animation {
            .timingCurve(0.05, 0.9, 0.1, 1.05, duration: materializationSec)
        }
    }
}
