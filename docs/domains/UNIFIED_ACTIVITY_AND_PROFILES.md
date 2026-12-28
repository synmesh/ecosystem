# Unified Activity & Profiles Spec (`v1`)

> **Core Principle:** Exercising in **any** app in the ecosystem—a minimal Watch run tracker, an INTVL-style GPS territory game, an AR fieldwork overlay, or a full VR fitness game—writes to one append-only activity log so you have **one unified Fitness Profile** alongside your **one unified Learning Profile**.

---

## 1. Append-Only Event Logs in **the Vault** (Content vs. State Separation)

* **Learning Events:** `<userStateRoot>/state/events.jsonl` (defined in `SPEC.md` §3C).
* **Physical / Fitness Events:** `<userStateRoot>/state/fitness.jsonl` (or emitted with `"modality": "physical"` through the **Synmesh Bridge** `/api/v1/events` so both logs in **the Vault** stay in sync).
* **Retroactive & Offline-Safe:** Neither profile stores a brittle mutable streak counter. Both profiles are **computed dynamically** from append-only events using `id` / `dedupeKey` for idempotent offline sync from Watch, Mobile, AR, VR, and Desktop.

---

## 2. Unified `PhysicalEvent` Schema (`fitness.jsonl`)

Any fitness, GPS, AR, or VR movement app emits events in this shape:

```json
{
  "id": "fit_0193c920-...",
  "dedupeKey": "org.integrum.cairn:run:2026-12-26T07:30:00Z",
  "timestamp": "2026-12-26T07:30:00Z",
  "client": "org.integrum.cairn",
  "surface": "mobile",
  "activityType": "run",
  "modality": "outdoor_gps",
  "durationSec": 1840,
  "distanceM": 5120,
  "elevationGainM": 42,
  "intensity": "moderate",
  "mobilityMode": "standard",
  "territory": {
    "hexIds": ["8828308281fffff", "8828308283fffff"],
    "claimedCount": 2
  },
  "waypoints": [
    {
      "id": "wp_oak_bridge_01",
      "kind": "nfc",
      "title": "Oak Bridge Trailhead",
      "concepts": ["bio:ecology:riparian-zone"],
      "courseId": "field-ecology-101"
    }
  ],
  "localBiometrics": {
    "avgHeartRateBpm": 148,
    "maxHeartRateBpm": 169,
    "caloriesEst": 380
  }
}
```

### Standard `activityType` & `modality` Values
* **`activityType`:** `walk`, `run`, `cycle`, `hike`, `wheelchair_push`, `vr_cardio`, `vr_rhythm`, `strength`, `mobility`, `sport`, `expedition`
* **`modality`:** `outdoor_gps`, `ar_field`, `vr_spatial`, `indoor_tracked`, `manual_log`
* **`mobilityMode`:** `standard`, `wheelchair`, `seated`, `low_impact` (ensures inclusive scaling & fair goals)

---

## 3. How Multiple Apps Build One Unified Fitness Profile

Every app reads the same `fitness.jsonl` (or queries `/api/v1/fitness/profile`) to compute a single, consistent **Unified Fitness Profile**:
* **Weekly / Rolling Volume:** Total active minutes, distance, and sessions across *all* apps combined (e.g., 20 min VR boxing + 5 km outdoor run + 15 min mobility = 1 unified daily/weekly picture).
* **Rest & Recovery Buffer (Non-Toxic Guardrail):** Mirrors the **Anamnesis Flame**'s **72-hour rest buffer** and warm ember floor—rest days, illness, or recovery never punish or wipe your progress.
* **Territory & Cartography State:** Your claimed GPS hexes / explored OpenStreetMap regions and discovered physical waypoints (`qr`, `nfc`, `geocache`) live in one shared territory layer so you can plan routes in 3D/Desktop, run them on Mobile/AR, and view your expanded map back in your **Holovia** Home.
* **Cross-Domain Flame / Companion Hooks:** Completing movement milestones can optionally fuel a companion quest or **Holovia** companion encouragement message (e.g., *"You hit 15 km this week!"*) without forcing fitness apps to implement FSRS flashcards.

---

## 4. Physical Waypoints & Real-World Memory Anchors (NFC / QR / Geocaching)

Apps do not need to implement physical caches on day 1. Reserving the `waypoints[]` field and `integrum://waypoint/<id>` URI (normalized identically with CairnTag's `https://cairntag.org/<id>`) means:
* An open physical waypoint (primarily an **NFC tag**, or a QR/geocache marker) placed in the real world can be scanned by Mobile or recognized by AR Glasses (`ar` surface).
* Waypoints can optionally bind to Anamnesis **`concepts[]`**, **`courseId`**, or **`lessonId`**—extending the classical Method of Loci into real-world places so tapping an NFC tag triggers contextual FSRS review, audio/notes, or territory/quest unlocks across the **Integrum** ecosystem.

---

## 5. Strict Local-Only Biometrics & Location Privacy

* **Private by Default:** `localBiometrics` (heart rate, weight, body-tracking pose) and raw GPS coordinates **never** leave the user's own devices or sync to public Freenet feeds.
* **Opt-In Sharing Only:** When a user chooses to share to a Neighborhood or `posts.jsonl`, only high-level summaries (e.g., *"Completed a 5 km run"* or *"Claimed 2 hexes in Riverside Park"*) are published—never home addresses, start/end coordinates, or raw health data.
