# 04 — CairnTag NFC Security, Offline Key Diversification & Parser Spec (`v1.0`)

> **Solves:**
> 1. *"How do we give every tag a unique password/key while working 100% offline with zero servers?"*
> 2. *"How bad can a hacked writable NFC payload be, and how do we neutralize it in hardware and software?"*
> 3. *"Where should we use \$0.30 `NTAG215` vs. cryptographic `NTAG424 DNA`?"*

---

## 1. NFC-Primary Architecture, First-Scan Provisioning & Multi-Tier Silicon

### 1.1 NFC Is Primary; QR Is Branding, Visual Discovery & Camera Fallback
* **NFC (`13.56 MHz`) is the primary interactive medium:** Carries the chip's unforgeable 7-byte silicon `uid_7b`, the hardware-locked Anchor + Steward `Ed25519` signature (`cairntag.org:r2`), and the dynamic rewritable `community_log` / `pwd_steward` memory (or `riscv_harvester` rolling tap proof).
* **Printed QR (`https://cairntag.org/<id>`) is visual branding, discovery & backup:** Signals *"something interactive lives here"* from 2 meters away, gives curious strangers without NFC enabled a zero-friction discovery card, and pairs the printed `<id>` to the NFC chip's `uid_7b` during first-scan field deployment.
* **Location-Neutral IDs by Default (Munzee-Style Flexibility):** Standard `CairnTag` stickers and coins **MUST NOT** bake geographic coordinates or city/country codes into the printed QR string. Instead, tags ship from manufacturing with **location-neutral unallocated IDs**: integer serials **`1`–`1000`** (`https://cairntag.org/1` .. `https://cairntag.org/1000`) reserved exclusively for the **Founder Edition**, and 8-character unambiguous Crockford Base32 IDs (`https://cairntag.org/8K4M9P2X`) for standard editions—never colliding with each other, over a **blank, unlocked `NTAG216`/`215`**.

### 1.2 "Blank-Until-First-Deploy" Field Activation Flow (`< 10 Seconds` Through Resin)
Because `13.56 MHz` NFC reads, writes, and fuses OTP lock bits effortlessly through `1–3 mm` of cured UV/epoxy resin, coins are manufactured in bulk as universal blank cartridges and **gain all their attributes on first field deployment**:

1. **Stick & Scan QR:** User places a blank coin in the real world and scans its QR code (`<id>`) in `CairnEngine` (selecting its role: *Territory Anchor*, *`community_log` Trail Logbook*, *Field Trail / IRL Board Game Stop*, *Memory Palace Anchor*, etc., while the app captures live GNSS `lat/lon/elev` and auto-resolves offline ISO 3166-2 `region_code`).
2. **Tap NFC to Pair, Partition & Hardware-Lock:** User holds their phone to the coin for `~0.4 s`. `CairnEngine`:
   * Reads factory `uid_7b` from Pages `0x00..0x02` (proving physical NFC possession so nobody who merely photographed an unplaced QR code can hijack `<id>`!),
   * Writes **Record 1** (`https://cairntag.org/<id>`), **Record 2** (`cairntag.org:r2` binding `uid_7b + id + attributes + Steward Ed25519 sig`), and **Record 3's fixed NDEF header**,
   * Configures the **rewritable zone** (`7 × 100 B` `community_log` ring buffer on `NTAG216`, or `AUTH0`-protected `pwd_steward` zone),
   * **Permanently blows the hardware OTP lock bits on the immutable zone (`Pages 0x04..0x27`)**, and publishes the signed genesis deployment event to `CairnEngine` / `Synmesh`.

### 1.3 Multi-Tier Passive Strategy (From \$0.10 Lower-Grade Tags to RISC-V Monument Coins)

`CairnTag` explicitly supports **low-cost commodity `NTAG213` / `NTAG215` / `NTAG216` stickers/coins** alongside battery-free **`riscv_harvester`** coins—provided first-scan activation uses **permanent hardware OTP page locks** to bound or eliminate writable memory:

| Mode / Tier | Silicon | Typical BOM | Hardware OTP-Locked Zone | Writable Zone | Best For |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`locked_ro_mini`** *(Ultra-Budget)* | **NXP `NTAG213`** (144 B, Type 2) *(or Ultralight EV1)* | **\$0.08 – \$0.20** | **100% of user memory:** Record 1 (`https://cairntag.org/<id>`), static & dynamic lock bits permanently blown. | **None (`0 B`).** | Cheapest DIY stickers, urban benches, high-loss spots. **Zero writable surface—impossible to hack over RF.** |
| **`locked_ro`** *(Standard Lite)* | **NXP `NTAG215`** (504 B, Type 2) | **\$0.20 – \$0.50** | **100% of user memory:** Record 1 (`https://cairntag.org/<id>`) + Record 2 (UID-bound **Ed25519-signed** Spot Card). | **None (`0 B`).** | Offline country/region stamps, `survey_benchmark` coordinates, static spot notes. **Impossible to overwrite over RF.** |
| **`community_log`** *(Anyone-Writable Dynamic Logbook!)* | **`NTAG215`** (504 B) / **`NTAG216`** (888 B) | **\$0.20 – \$0.55** | Record 1 (`URL`) + Record 2 (`cairntag.org:r2` immutable Anchor) **+ Record 3 NDEF Header (`cairntag.org:log`, fixed length)** all permanently OTP-locked! | **World-writable fixed ring buffer** (`3 × 100 B` slots on `NTAG215`; `7 × 100 B` slots on `NTAG216`) of **visitor-signed status enums**. | **Zero-steward dynamic trail tags!** *Any* user's app can log offline check-ins & trail conditions without relying on 1–2 stewards—with zero graffiti/malware risk (§3.2). |
| **`riscv_harvester`** *(RISC-V Monument Coin — Zero NDA, Recommended)* | **`ST25DV04K` + WCH `CH32V003`** (`RV32EC` RISC-V, battery-free RF-harvested) | **\$1.10 – \$1.80** *(small)*<br>**\$0.65 – \$0.95** *(reel)* | Hardware-locked **Zone 1** URL prefix + `AGPL-3.0` RISC-V rolling tap proof (`?v=2&c=<ctr>&sig=...`). | **Zone 2 / I²C Dynamic Buffer:** Authenticated steward edits + on-tap RISC-V `Ed25519` / `BLAKE3` tap signature harvested purely from phone 13.56 MHz RF (`0V` idle, zero battery, **zero NXP NDA**). | **Founding Seed** monuments, **IRL Board Game / race anti-cheat checkpoints**, civic bike lockers & open-hardware showcases. |
| **`ntag424_dna`** *(Commercial Off-the-Shelf Fallback)* | **NXP `NTAG424 DNA`** (416 B, Type 4, EAL4+) | **\$1.20 – \$2.20** *(small)*<br>**\$0.60 – \$0.90** *(reel)* | File 2 URL prefix + rolling AES-128 `SUN` tap counter (`?v=1&m=...` or legacy `?m=...`). | **File 3 (128 B) + NDEF notes:** AES-128 encrypted RF auth (`AuthenticateEV2First`) + UID-bound **Ed25519 signature**. | Pre-made factory anti-clone coins/stickers where a single-die Type 4 tag is needed before custom coin PCBA. |
| **`pwd_steward`** *(Club Opt-In)* | `NTAG215` / `NTAG216` | \$0.25 – \$0.55 | Record 1 (`URL`) **+ Record 2 NDEF Header (`cairntag.org:r2`, fixed length)** permanently OTP-locked. | Payload body behind `AUTH0`: offline `HMAC` per-tag `PWD` + mandatory **Ed25519 signature**. | Club-maintained free-text notes when `NTAG424 DNA` isn't available. |

### Crucial Architectural Nuance: Eliminating NXP's NDA Wall (`riscv_harvester`) & Versioned Rolling Tap URLs (`?v=1` / `?v=2`)
* **Why `riscv_harvester` (`ST25DV04K` + \$0.10 `CH32V003` RISC-V) is the flagship Monument Coin:**
  * NXP gates `NTAG424 DNA`'s full command specification behind a corporate NDA, and its hardware `SUN` CMAC uses symmetric AES-128 (`Key 3`), requiring a shared secret to verify rolling tap proofs.
  * By pairing **`ST25DV04K`** (100% public non-NDA datasheet, `V_EH` 13.56 MHz energy-harvesting output) + a ceramic reservoir capacitor + **WCH `CH32V003`** (32-bit `RV32EC` RISC-V MCU running 100% open `AGPL-3.0` firmware), a phone tap harvests enough RF energy (`> 2.7V` at ~1–3 mA) to cold-boot the RISC-V chip at `0V` with **zero battery**, increment a monotonic non-volatile counter, and write a fresh signed tap proof (`?v=2&c=<ctr>&sig=<ed25519_or_open_mac>`) over `I2C` into `ST25DV`.
  * **Backwards-Compatible URL Versioning Rule:** All parsers **MUST** version rolling tap query parameters so `riscv_harvester` coins, legacy `NTAG424 DNA` tags, and future custom open-PDK 13.56 MHz RISC-V transponder ICs coexist permanently without breaking deployed tags (see [`../HARDWARE_ROADMAP_AND_OPENNESS.md`](../docs/domains/HARDWARE_ROADMAP_AND_OPENNESS.md)):
    * `v=1` (or unversioned legacy `?m=<uid><ctr><cmac>`): Symmetric AES-128 `NTAG424 DNA` `SUN` CMAC.
    * `v=2` (`?v=2&c=<ctr_hex>&sig=<sig_hex>`): Open `AGPL-3.0` RISC-V tap proof (`Ed25519` public-key signature verifiable 100% offline by *any* stranger without shared secrets, or `BLAKE3` keyed MAC in compact high-speed race mode).
* **How `NTAG424 DNA` (`v=1` fallback) still works safely without central corporate servers:**
  1. **Unbreakable Offline Steward Edits (`Key 1 / Key 2`):** Unlike `NTAG215`'s 32-bit cleartext `PWD` (which a Flipper Zero / Proxmark3 can sniff during a write), `NTAG424 DNA` `AuthenticateEV2First` encrypts the entire RF write session with AES-128 (`CommMode.Full`). Nobody without the Steward's diversified key can ever modify the tag.
  2. **Zero-Server P2P Anti-Cheat (`Key 3`):** In an **IRL Board Game**, race, or municipal bike-locker network, the **Game Host's phone**, local running club, or neighborhood **`BaseCamp`** holds the diversified `Key 3` keyring and verifies players' rolling `SUN` tap URLs directly over `iroh` P2P / Reticulum! And for **Founding Seed** monuments, the Founding Seeder's witness key verifies authentic physical NFC taps (so people can't spoof `Founding Witness` from their couch by scanning a launch-post photo of the QR code, while the printed QR still shows the friendly public card!).
  3. **Universal Offline Verification (Zero Secret Needed):** File 3 (or Record 2 on `NTAG215` / Zone 2 on `ST25DV`) carries a **64-byte asymmetric `Ed25519` signature** from the Steward. Any offline phone or `CairnCompass` verifies the Spot Note, `region_code`, and `survey_benchmark` elevation using only the Steward's *public* key (`did:synmesh`), requiring zero shared secrets!

---

## 2. Unique Password / AES Key Per Tag — 100% Offline (Deterministic Key Diversification)

Stewards **never** store a spreadsheet of 5,000 tag passwords and **never** query the internet to unlock a tag in the backcountry.

Every NFC IC (`NTAG215`, `NTAG424 DNA`, `ST25DV`) has a factory-burned, immutable **7-byte silicon `UID`** (`04:xx:xx:xx:xx:xx:xx`) readable locally over 13.56 MHz RF in `< 2 ms`.

1. **One Local Master Secret:** The Steward's device holds a single 256-bit `StewardMasterSecret` inside its OS hardware keystore (syncable offline to co-stewards via an encrypted Synmesh Steward Keyring).
2. **Instant Offline Derivation on Tap:**
   When a Steward taps a tag in a zero-signal canyon to update its trail note:
   * Phone reads `uid_7b` (7 bytes) and `tag_id` (ASCII, e.g., `US-MN-04`) directly from the chip.
   * **For `NTAG424 DNA` (NIST SP 800-108 / NXP AN10922 KDF):**
     ```text
     K_write = HKDF-SHA256(StewardMasterSecret, salt = uid_7b, info = "cairntag/ntag424/write/v1|" || tag_id)[0..16]
     K_sun   = HKDF-SHA256(StewardMasterSecret, salt = uid_7b, info = "cairntag/ntag424/sun/v1|"   || tag_id)[0..16]
     ```
   * **For `NTAG215` (`pwd_steward`):**
     ```text
     material = HMAC-SHA256(StewardMasterSecret, "cairntag/ntag21x/pwd/v1|" || uid_7b || "|" || tag_id)
     PWD_32   = material[0..4]
     PACK_16  = material[4..6]
     ```
3. **Blast-Radius Isolation:** Because `HKDF-SHA256` and `HMAC-SHA256` are cryptographically one-way, even if an attacker physically decapsulates or RF-sniffs one park-bench tag's `PWD_32`, they learn **nothing** about `StewardMasterSecret` and cannot unlock **any other tag on Earth**.

---

## 3. Hardware Memory-Layout Defense (Neutralizing Hacked Writable Regions)

If a DIY steward uses `NTAG215` (`pwd_steward`) and a bad actor sniffs `PWD_32`, a naive NDEF layout would let the attacker overwrite Record 2's NDEF header into an **Android Application Record (`android.com:pkg`)**, a **rogue Wi-Fi Auto-Join record (`application/vnd.wfa.wsc`)**, a phishing URL, or a `4 GB` malformed length header.

### 3.1 The Locked-Header Page Alignment Rule (`NTAG215` / `NTAG216`)
`NTAG21x` locks pages permanently in 4-byte increments, while `AUTH0` defines the first password-writable page:

```text
Page 0x00..0x03 : Factory UID (7B) + Static Lock Bytes + Capability Container (READ-ONLY)
Page 0x04..0x0F : NDEF TLV + Record 1 ("https://cairntag.org/US-MN-04", MB=1, ME=0) (PERMANENTLY OTP-LOCKED)
Page 0x10..0x15 : Record 2 NDEF Header:
                    MB=0, ME=1, SR=0, TNF=0x04 (External)
                    TYPE = "cairntag.org:r2"
                    PAYLOAD_LENGTH = 0x00000168 (fixed 360 bytes)
                  (PERMANENTLY OTP-LOCKED! Dynamic lock bits blown for Pages 0x04..0x15!)
────────────────────────────────────────── AUTH0 = Page 0x16 ──────────────────────────────────────────
Page 0x16..0x70 : Fixed 360-byte Record 2 Payload Body (CBOR + 64-byte Ed25519 Signature) + 0xFE TLV End
```

**Why this neutralizes OS-level attacks completely:**
* Record 1 (`https://cairntag.org/<id>`) and Record 2's NDEF type (`cairntag.org:r2`) and exact byte length (`360`) are **frozen in blown silicon lock bits forever**.
* Even with `PWD_32` compromised, the chip **physically cannot emit** an Android AAR, a second `https://` URI, a Wi-Fi config prompt, or an oversized NDEF length. At worst, an attacker can write 360 bytes of garbage into the `cairntag.org:r2` body—which immediately fails the mandatory Ed25519 signature check below!

### 3.2 Anyone-Writable Dynamic Mode (`community_log`) — Safe Zero-Steward Tags!
To let **any user's app** dynamically update a cheap passive `NTAG215` / `NTAG216` tag in the field (so tags stay alive without relying on 1 or 2 stewards!), `community_log` leaves the scratchpad pages world-writable (`AUTH0 = 0xFF`) while making abuse mathematically futile:

```text
Pages 0x04..0x27 (PERMANENTLY HARDWARE OTP-LOCKED IN SILICON):
  • Record 1 : URI "https://cairntag.org/<id>" (immutable forever)
  • Record 2 : External "cairntag.org:r2" (~112 B compact Founder Anchor: regionCode, lat/lon/elev, Founder Ed25519 sig)
  • Record 3 NDEF Header : External "cairntag.org:log", PAYLOAD_LENGTH = 300 B (NTAG215) or 700 B (NTAG216)
────────────────────────────── WORLD-WRITABLE RING BUFFER (Pages 0x28+) ──────────────────────────────
  • Slot 0..N-1 (exactly 100 bytes each; 3 slots on NTAG215, 7 slots on NTAG216):
      [0..2]   day_u16          (UTC days since 1970-01-01)
      [2]      status_enum      (0=Healthy, 1=Wet/Muddy, 2=Snow/Ice, 3=Blocked/Hazard, 4=TagDamaged, 5=Stocked, 6=Empty)
      [3]      activity_flags   (cartridge / party check-in bitmask)
      [4..36]  visitor_pubkey   (visitor's 32-byte Ed25519 device/root public key)
      [36..100] sig_64          (Ed25519 sig over "cairntag-log-v1:" || uid_7b || tag_id || bytes[0..36])
```

**Why an anyone-writable `community_log` tag cannot be weaponized or vandalized:**
1. **Immutable Core:** URL, coordinates, `regionCode`, and `survey_benchmark` live in OTP-locked Records 1 & 2, and Record 3's NDEF header + length are also OTP-locked—zero Android AAR, URL hijack, or GPS spoofing is physically possible.
2. **Zero Free-Text Graffiti or Phishing:** Visitors write **constrained `status_enum` bytes**, never raw free-form text. It is impossible to encode hate speech, scam links, or XSS into a 1-byte enum—and every status auto-translates across all UI languages (`en`, `zh-Hant`, `zh-Hans`, `fr`, `de`).
3. **Self-Healing Against Vandalism:** If someone uses a generic NFC app or Flipper Zero to scribble random bytes over the writable region, those slots fail `sig_64` verification and are cleanly ignored by readers. The very next real user who taps *"Log visit / Still here"* automatically overwrites the invalid slot with a fresh signed entry—**self-healing the physical tag!**
4. **Offline Friend Discovery & Data-Mule Relay:** If a friend in your `friends.json` tapped that zero-signal mountain sticker 2 hours earlier, your app matches their `visitor_pubkey` offline (*"🧭 Alex tapped here today — Snow / Ice"*) and carries all valid signed slots back to **Synmesh** once someone reaches connectivity.

---

## 4. Mandatory UID-Bound `Ed25519` Signature (`cairntag.org:r2`)

Every Record 2 (`NTAG215`) or File 3 (`NTAG424 DNA`) offline payload **MUST** carry a 64-byte `Ed25519` signature (compact deterministic CBOR or JCS JSON; schema in [`../schemas/cairntag-record2.schema.json`](../schemas/cairntag-record2.schema.json)).

### 4.1 Signed Transcript
```text
transcript = b"cairntag-r2-sig-v1:"
          || uid_7b                     // 7-byte factory silicon UID read from Pages 0..2 / ISO 14443A
          || len_u8(tag_id) || tag_id   // e.g. "US-MN-04" (must match Record 1 URL path!)
          || cbor_deterministic(claims) // seq, regionCode, latE7, lonE7, elevCm, benchmark, updatedDay, note
```
* **Anti-Tamper:** Modifying 1 bit of the note, `regionCode`, or `elevCm` invalidates `sig`. The reader **silently drops Record 2**, displays the safe `cairntag.org/<id>` card from Record 1 / local cache, and queues an offline `"tampered_payload"` maintenance flag for the steward.
* **Anti-Clone:** Copying bytes onto a blank tag changes `uid_7b`, invalidating `sig` automatically.
* **Anti-Rollback:** `seq` (uint16) increments on every steward edit; clients cache the highest seen `seq` per `tag_id` so an attacker cannot replay an older signed payload ("Trail open" over "Bridge washed out").

---

## 5. Untrusted-Bytes Parser Hardening (`no_std` Rust & App WebViews)

Every NFC byte read from the real world **MUST** be treated as hostile untrusted input across phone apps, web cards, `CairnCompass`, and `CairnExplorer`:

1. **Hard Size & Depth Caps (Zero Allocation Bombs):**
   * Reject any NDEF payload `> 512 bytes` before allocation.
   * **Forbid compression** (`zlib`, `gzip`, `zstd`, `lz4`) on NFC payloads—eliminates zip-bombs in `no_std` firmware completely.
   * Maximum CBOR nesting depth = `3`; fixed-schema decoding with zero recursion and zero unchecked slice indexing (`#[forbid(unsafe_code)]`).
2. **Strict Plain-Text Spot Notes (Zero XSS / Zero Phishing Links):**
   * `note` (`max 180 UTF-8 bytes`) **MUST** be rendered strictly as escaped plain text (`textContent`, never `innerHTML` or Markdown).
   * Strip ASCII control characters (`0x00..0x1F` except `\n`), bidirectional Unicode spoofing overrides (`U+202A..U+202E`, `U+2066..U+2069`), and **reject or strip any substring matching URL/URI patterns (`http://`, `https://`, `www.`, `bit.ly/`, `://`)** inside `note`. Spot Notes are human trail/place prose—never clickable links!
3. **Physical Plausibility Guard on `survey_benchmark` Calibration:**
   * An altimeter / QNH benchmark in Record 2 **MUST** only calibrate a user's barometer if:
     1. `sig` verifies against a recognized Steward / Benchmark public key, **AND**
     2. When coarse GNSS is available (`hdop < 20`), horizontal distance `haversine(tag_coords, device_gnss) <= 500 m` and `|tag_elev - gnss_elev| <= 300 m`.
   * Prevents a moved tag (or spoofed benchmark) from dangerously miscalibrating a hiker's backcountry altimeter.
