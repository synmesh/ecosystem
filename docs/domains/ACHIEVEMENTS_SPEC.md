# Universal Achievements & Stamps Spec (`v1` Draft)

> **Status:** Pre-Code Ecosystem Specification  
> **Core Principle:** Every achievement—whether a real-world `CairnTag` country stamp, a cross-app fitness milestone, an `Anamnesis` study badge, or a classic video-game trophy—is computed **locally, retroactively, and offline-safe** from append-only events in **the Vault**.  
> **Related Specs:** [UNIFIED_ACTIVITY_AND_PROFILES.md](./UNIFIED_ACTIVITY_AND_PROFILES.md) · [ECOSYSTEM_MAP.md](../../ECOSYSTEM_MAP.md) · [CairnTag Launch Card & Seeding](https://codeberg.org/synmesh/cairntag/src/branch/main/LAUNCH_CARD_AND_SEEDING.md)

---

## 1. Design Principles (Non-Negotiable)

1. **Zero Server / Zero Account Wall:** Achievements are derived deterministically from append-only logs (`events.jsonl`, `fitness.jsonl`, and game-scoped event streams in **the Vault**). No central server is required to unlock or verify them.
2. **Offline-First & Retroactive:** If you scan a `CairnTag` offline or play a cartridge on a plane, the event sits in your local outbox. New achievement packs can also unlock retroactively from past history.
3. **Non-Toxic by Design:**
   * **Zero FOMO:** No expiring seasonal rewards or paywalled badges.
   * **Zero Punishment:** Respects the 72-hour rest/recovery buffer (no wiped streaks).
   * **Inclusive Parity:** `standard`, `wheelchair`, `seated`, and `low_impact` mobility modes earn equivalent achievements.
4. **Privacy-Preserving Sharing:** Opt-in shared stamps expose *only* coarse metadata (e.g., *"Unlocked `DE-BW`"*, *"Cleared Level 10"*, *"Found 3 Founding Cairns"*)—never raw GPS tracks, home coordinates, biometrics, or exact timestamps.
5. **Open Definition Format:** Any first-party app, `CairnEngine` cartridge, or third-party app can ship an `achievements.json` manifest (namespaced by `appId`) so games get full standard trophy support automatically.

---

## 2. Achievement Pillars

### A. Atlas & Physical World (`CairnTag` Stamps)
Passport-style stamps unlocked by tapping/scanning physical markers (works offline using embedded ISO 3166-2 `region_code`):
* **First Contact:** Scan or tap your first `CairnTag`.
* **New Country Stamp:** Visit at least one `CairnTag` in a new country (`TW`, `HK`, `MO`, `SG`, `CN`, `GB`, `FR`, `DE`, `CH`, `NL`, `US`, etc.).
* **New State / Province / Canton Stamp:** Visit a `CairnTag` in a new ISO 3166-2 subdivision (`US-MN`, `US-MO`, `US-IL`, `DE-BW`, `TW-TPE`, etc.).
* **Continent Hopper:** Collect stamps across 2, 3, 4, or 5 continents.
* **Founding Witness:** Discover a marker tagged `status: "founding"` from the initial global seed.
* **Off-the-Grid:** Log a `CairnTag` tap with zero cellular/Wi-Fi connectivity.
* **High & Low:** Reach distinct elevation bands (using `elev_m` / `survey_benchmark` tags).

### B. Standard Gaming Achievements (App & Cartridge Manifests)
Full first-class support for traditional game trophies across `CairnEngine` cartridges, **Holovia** worlds, and third-party apps:
* **Progression & Story:** Completing tutorials, stages, chapters, quests, or cartridge campaigns (*e.g., "First Claim", "Supply Line Complete"*).
* **Collection & Completion:** Finding all items in a region/pack, unlocking entries, filling a cartridge codex (*100% Clear*).
* **Skill, Mastery & Precision:** Clean runs, combos, accuracy thresholds, high-score tiers, or zero-error finishes.
* **Speed & Efficiency:** Par times, auto-split PBs (personal bests), optimal-route finishes.
* **Discovery & Secrets:** Hidden markers, Easter eggs, off-path encounters, unmapped viewpoints (*marked `hidden: true` until discovered*).
* **Co-op & Multiplayer:** Completing a party loop, synchronized tap with friends, finishing a group quest or tournament cleanly.
* **Challenge & Self-Imposed Modifiers:** Optional hard modes (*e.g., offline-only navigation, no-hint Field Trail, solo supply run*).
* **Tiers:** Optional rarity/weight tiers (`bronze`, `silver`, `gold`, `keystone`) for classic trophy-case pacing without pay-to-win or RNG loot boxes.

### C. Stewardship (`Give Back`)
* **Good Neighbor:** Submit your first *“Still here”* maintenance confirmation on a `CairnTag`.
* **Trail Keeper:** Replace or repair a faded/damaged marker.
* **Open Cartographer:** Contribute verified OpenStreetMap micro-surveys (`wheelchair`, `surface`, `lit`, `kerb`).
* **Signal Bearer:** Relay LXMF/Data Mule packets or operate a `TrailHead` / `BaseCamp` node.

### D. Movement & Unified Fitness (`fitness.jsonl`)
* **Any App Counts:** Earn active-time, distance, or rolling weekly milestones across *any* connected tracker, GPS game, or VR workout.
* **Cross-Surface Mover:** Log activity on 2+ surfaces (`mobile`, `watch`, `ar`, `vr`) in the same week.

### E. Learning & Cross-Domain (`Anamnesis` + `Holovia`)
* **Method of Loci:** Complete an `Anamnesis` review anchored to a real-world `CairnTag`.
* **Library Milestones:** Reading/review depth across UDC categories.
* **Open Doors:** Step through a friend's **Holovia** Portal or visit a new Neighborhood.

---

## 3. Offline-First `region_code` Standard

To award **Country** and **State / Province** stamps with zero internet and zero reverse-geocoding:
* Every `CairnTag` record (and `waypoints[]` entry) carries an optional ISO 3166-2 **`region_code`**:
  * Country code alone: `SG`, `HK`, `MO` (when no subdivision applies)
  * Country + subdivision: `US-MN`, `US-MO`, `US-IL`, `DE-BW`, `FR-IDF`, `CH-ZH`, `GB-LND`, `TW-TPE`, `NL-NH`
* The achievement engine splits on `-` to credit both the **country stamp** (`US`) and the **subdivision stamp** (`US-MN`).

---

## 4. Schema (`achievements.json` & Unlocked Record)

### Achievement Definition (`AchievementDef`)
```json
{
  "id": "atlas.country.stamp",
  "appId": "org.integrum.cairn",
  "category": "atlas",
  "tier": "bronze",
  "repeatableBy": "country_code",
  "hidden": false,
  "title": {
    "en": "Country Stamp",
    "zh-Hant": "國家印記",
    "zh-Hans": "国家印记",
    "fr": "Tampon pays",
    "de": "Länderstempel"
  },
  "description": {
    "en": "Discover a CairnTag in a new country."
  },
  "rule": {
    "source": "fitness.jsonl|events.jsonl",
    "eventType": "waypoint_visit",
    "distinctField": "region_code.country"
  },
  "display": {
    "style": "passport_stamp",
    "iconRef": "icons/stamp_globe.svg"
  }
}
```

### Standard Game Achievement Example
```json
{
  "id": "cairn.cartridge.supply.zero_hint",
  "appId": "org.integrum.cairn.supply-lines",
  "category": "gaming_challenge",
  "tier": "gold",
  "hidden": false,
  "title": { "en": "Pure Wayfinder" },
  "description": { "en": "Complete a Field Trail without opening any hint." },
  "rule": {
    "source": "events.jsonl",
    "eventType": "cartridge_complete",
    "where": { "hintsUsed": 0 }
  },
  "display": {
    "style": "trophy",
    "iconRef": "icons/trophy_compass.svg"
  }
}
```

### Derived Unlock Record (Local View in **the Vault**)
```json
{
  "achievementId": "atlas.country.stamp",
  "scopeKey": "TW",
  "unlockedAt": "2026-12-28T09:14:00Z",
  "sourceEventId": "fit_0193c920-...",
  "shareable": true
}
```

---

## 5. Cross-Surface Display

* **Mobile / Desktop:** Unified **Passport & Trophy Shelf** (filterable by *Atlas Stamps*, *Games*, *Stewardship*, *Movement*, *Learning*, *Social*).
* **Holovia (3D Home):** Unlocked stamps and game trophies can be pinned to a wall shelf, map board, or desk display—kept human-made (zero AI art).
* **Public Sharing (Opt-In):** Generates a clean, minimal stamp summary card (e.g., `TW · HK · US-MN · DE-BW`) with zero raw coordinates or timestamps leaked.
