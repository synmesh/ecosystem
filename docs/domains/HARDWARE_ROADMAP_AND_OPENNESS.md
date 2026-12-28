# Open Hardware Suite, RISC-V Strategy & Zero-Breakage Openness Roadmap (`v1.0`)

> **Status:** Architectural & Sequencing Roadmap (`v1.0` Draft)  
> **Hardware License Target:** **CERN-OHL-S-2.0** (strongly reciprocal open hardware)  
> **Software & Firmware License:** **`AGPL-3.0-or-later`** · **Specs:** **CC BY-SA 4.0**  
> **Related Docs:** [README.md](../../README.md) · [ECOSYSTEM_MAP.md](../../ECOSYSTEM_MAP.md) · [CairnTag/README.md](https://codeberg.org/synmesh/cairntag/src/branch/main/README.md) · [04-cairntag-nfc-security.md](../../specs/04-cairntag-nfc-security.md) · [OPEN_SOURCE_POLISH_SPECS.md](./OPEN_SOURCE_POLISH_SPECS.md) · [Mimesis/README.md](../vision/Mimesis/README.md)

---

## 1. Strategic Thesis: Winning "RISC-V for Non-Enthusiasts"

Previous open-hardware and RISC-V efforts remained trapped in an enthusiast niche because they shipped bare Linux desktops with missing apps, CLI setup hurdles, and no ecosystem magic—forcing normal users to experience a new CPU instruction set as friction.

We invert that equation by building a **vertically integrated, 100% open physical-to-digital ecosystem** where **RISC-V (`RV32` embedded + `RVA23` 64-bit application processors)** is our primary silicon target across **World Anchors, Home Appliances, Spatial Computers, Handhelds, Laptops, and Desktops**:

1. **Invisible ISA, Tangible Magic (`< 2 Minute` First Win):** Non-technical users never buy "an ISA." They buy a zero-ad, zero-subscription living-room TV & backup cube, featherweight spatial glasses, an unkillable trail navigator, or a repairable laptop that pairs on a single **NFC palmrest/top-deck tap** with zero accounts or cloud logins.
2. **The Apple `M1` + Valve `SteamOS` Dual Playbook on `RVA23`:**
   * **Native Day-1 Suite:** Every flagship app and polished FOSS workbench ([OPEN_SOURCE_POLISH_SPECS.md](./OPEN_SOURCE_POLISH_SPECS.md) — **Holovia**, **Anamnesis**, **CairnEngine**, Unified Authoring, Calibre, Seamly2D, Ink/Stitch, Meshroom, Kdenlive) is 100% open-source and compiles natively to **`RVA23U64` (`riscv64gc` + RVV 1.0)** at full native speed.
   * **Invisible "Rosetta 2" for Legacy x86 (`Box64` + `binfmt_misc`):** `Box64` (`riscv64` DynaRec) + Wine/Proton + DXVK/VKD3D are baked transparently into the OS so double-clicking legacy x86 binaries or Steam games works without terminal flags—falling back to plain-English **Self-Healing Error** cards with 1-click native alternatives when kernel-level DRM blocks translation.
3. **Radical Honesty on Openness (Open ISA $\neq$ Open Computer):**
   * RISC-V opens the instruction set, **not** automatically the surrounding GPU firmware, radio PHYs, DDR training microcode, or transistor RTL.
   * Wherever shipping polished hardware today requires a temporary closed-blob compromise, we **isolate that component behind a versioned open wire protocol and a standard modular bus/socket** so future open-RTL / open-PDK replacements drop in **with zero backwards-compatibility breakage**.

---

## 2. Five Non-Negotiable Hardware Architecture Pillars

### 2.1 Unified Flatscreen $\leftrightarrow$ Spatial OS (`Integrum OS`) + Isolated Rust Security Enclave
* **Host Kernel (`Linux`, `GPL-2.0`):** Leverage mainline Linux for `RVA23`, Mesa Vulkan, `io_uring`, Wi-Fi 7, USB4, and NVMe driver velocity rather than spending a decade rewriting peripheral drivers from scratch.
* **Isolated Security & Power Microkernel (`Hubris` / `Tock` in `no_std` Rust):** Run a tiny, formally auditable pure-Rust microkernel on a dedicated **RISC-V Security Enclave & Embedded Controller** completely isolated from Linux—guarding `did:synmesh` keys, hardware mic/camera/radio kill states, and Field-Jump battery/PD safety.
* **One Compositor for 2D & 3D (`Smithay` + `Monado` + `Holovia`, Hyprland-Inspired Tiling UX):**
  * Built on an **immutable, atomic-rollback OS image** (impossible for end users to brick).
  * Fuses **`Smithay` (Rust Wayland)**, **`Monado` (conformant open-source OpenXR)**, **`WiVRn` (open wireless XR streaming)**, and **`Holovia`** (styled directly by [`DESIGN_TOKENS.json`](../../DESIGN_TOKENS.json), combining **Hyprland's** dynamic tiling aesthetic with **Stardust XR's** spatial continuum).
  * **Hyprland Aesthetic & Dynamic Tiling Without the Dotfile Wall:** Defaults to crisp `dwindle` / `master` dynamic tiling with cosmic breathing room (`14px` outer / `10px` inner gaps), zero legacy titlebar chrome, `12px` rounded multi-pass Kawase frosted-glass surfaces, springy `cubic-bezier(0.05, 0.9, 0.1, 1.05)` window glides, a floating Waybar-style top pill HUD, and `2px` `45°` luminous cyan→purple→magenta active tile borders. Every tiling action is 100% discoverable via mouse/trackpad/touch (magnetic drag-to-split/swap zones with glowing previews + 1-click `Tile ↔ Float` pill), while supporting full `Super` tiling hotkeys and shipping a first-party [`themes/hyprland/`](../../themes/hyprland/integrum.conf) + Waybar bundle generated straight from `DESIGN_TOKENS.json` for upstream Linux/Hyprland users today.
  * **Seamless 2D Tile $\leftrightarrow$ 3D Spatial Lift:** On a monitor or laptop: crisp 60/120 Hz dynamically tiled flatscreen apps (or a 10-foot Big-Screen couch grid on TV). Plug in the Open Spatial Visor or put on a headset: those *exact same* running rounded Wayland tiles lift cleanly off the flat bezel into 3D space inside your **Holovia** Virtual Home or Neighborhood—keeping their `2px` luminous active focus ring while headset users and flatscreen/TV friends share the exact same spaces and Party Portals.

### 2.2 The DisplayPort Mandate (Zero Onboard HDMI Ports)
The **HDMI Forum** actively blocks open-source Linux drivers (forbidding open HDMI 2.1 features in `amdgpu`) and charges annual cartel fees + per-unit royalties behind NDAs incompatible with `CERN-OHL-S-2.0` and `AGPL-3.0`.
* **Native Outputs Only:** Every display-capable box, desktop, and laptop ships exclusively with **VESA DisplayPort (`DP 1.4 / 2.1`)** and **USB-C / USB4 DisplayPort Alt-Mode** (native on `RVA23` SoCs like `SpacemiT K3` with zero HDMI bridge IC overhead), carrying **both 4K/144Hz video and multi-channel digital audio** over one royalty-free link.
* **In-Box Legacy TV Adapter (`CEC-Tunneling-over-AUX` Mandatory):** Living-room hardware includes a compact, pre-certified **DisplayPort-to-HDMI adapter** in the box (letting the adapter IC absorb HDMI compliance while subtly signaling HDMI as the legacy interface). The bundled adapter **MUST** wire the physical HDMI `CEC` pin to a **`CEC-Tunneling-over-AUX`** converter IC (paired with Linux `CONFIG_DRM_DP_CEC`), preserving 1-button TV auto-wake, input switching, and soundbar volume control.
* **Dedicated Open Audio Ports:** Pair DisplayPort digital audio with a royalty-free **combo 3.5 mm Analog + Optical Mini-TOSLINK (`S/PDIF`) jack**, **USB-C Audio (`UAC2`)**, and **Bluetooth 6.0 LE Audio / `LC3` Auracast**.

### 2.3 Universal Open Radio & High-Speed Interconnect Stack
Where form factor and power budget permit, devices standardize on open IEEE/ETSI/USB-IF transports at both extreme range and maximum throughput:

| Tier | Standard | Role Across the Hardware Suite |
| :--- | :--- | :--- |
| **Long-Range Open Mesh** | **Wi-Fi HaLow (`IEEE 802.11ah`)** + **LoRa / Sub-GHz FSK** | **Mandatory mesh backbone:** HaLow delivers `1–2 km` megabit throughput (`.pmtiles` maps, Opus voice, Freenet sync); LoRa/FSK delivers `5–15+ km` backcountry & blackout resilience. *(Track **`DECT NR+` `ETSI TS 103 636`** 1.9 GHz license-free mesh as an urban high-density expansion.)* |
| **Fastest Wireless LAN** | **Wi-Fi 7 (`IEEE 802.11be`)** | Multi-link, ultra-low-latency `WiVRn` spatial headset streaming + multi-gigabit LAN `LocalSend` / Vault sync. |
| **Fastest Wired / Dock** | **USB4 (`40 / 80 Gbps`)** + **2.5 / 10GbE** | Royalty-free USB-IF spec; enables 1-cable docking from a thin RISC-V laptop to a desktop **open-driver AMD Radeon eGPU**, DisplayPort monitor, and PD power, plus 1-cable spatial glasses tethering. |
| **Precision Finding & Audio** | **BT 6.0 (Channel Sounding + `LC3` Auracast)** + **`802.15.4` (Thread + `802.15.4z/ab` UWB)** | ±0.2–0.5 m **Open Find** ranging everywhere; multi-antenna **UWB Angle-of-Arrival** on stationary home/laptop hubs for instant directional arrows; zero-latency multi-listener TV **Auracast** audio; local-first Matter/Thread smart home. |
| **Physical Tap Continuity** | **13.56 MHz NFC (`ISO 14443-A` / `ISO 15693`)** | Built into handhelds, living-room hubs, desktop top decks, and laptop palmrests for zero-login "Tap-to-Move-In" identity restore, route handoff, and field tag encoding. |

### 2.4 The Personal & Commons Mesh Supercomputer
Every `RVA23` and desktop node acts as a seamless distributed compute tile over `Synmesh`—with **zero cryptocurrency tokens or speculative grift**:
1. **Tier 1 — Implicit Personal Supercomputer:** Devices delegated under the user's own `did:synmesh` `keylog.jsonl` automatically advertise `compute.worker` capabilities (`RVV 1.0` vector lanes, Vulkan GPU shaders, NPU TOPS, wall-power vs. battery state) over LAN `LocalSend` + `iroh` QUIC. Heavy jobs launched on a thin laptop or phone (**Meshroom → Holovia** photogrammetry, **Mimesis** inverse rendering / Blender Cycles relighting, `.vtt` speech transcription) silently fan out across the user's plugged-in Living-Room Cube and Desktop.
2. **Tier 2 — Neighborhood & Global Commons Supercomputer (3rd "Giving" Flame):** Users can opt idle wall-powered boxes into executing **capability-sandboxed, deterministic `WASM + Vulkan` compute slices** (`wasmtime` `riscv64` JIT):
   * **Friend & Neighborhood Mutual Aid:** Help friends or active **Holovia Neighborhoods** render custom 3D worlds and creative projects overnight.
   * **Civic & Open Science Commons:** Modern, zero-jargon **Folding@Home / BOINC** pooling neighborhood `BaseCamp` barometric microclimate simulations, open medical/climate research, and open-commons OCR—verified via **2-of-3 redundant deterministic hash quorums** and rewarded purely through the non-toxic **3rd "Giving / Acts of Service" Flame** ([Anamnesis/VISION.md](https://codeberg.org/synmesh/Anamnesis/src/branch/main/VISION.md)).

### 2.5 Maximally Upgradeable, Repairable "Hardware-Store BOM"
* **Modular Compute & Radios:** Socketed Compute Modules (SoMs), tool-free M.2 `2280` NVMe bays, socketed M.2 radio cards, and external standard USB-C PD power + Field-Jump `< 250 ms` zero-battery boot across the lineup.
* **Down to the Smallest Screw:** Restrict mechanical fasteners across the entire hardware family to **3 standard ISO metric Torx stainless sizes (`M2`, `M2.5`, `M3`)**, brass heat-set inserts, standard cylindrical cells (`14500`, `21700`), and standard silicone O-ring cord gauges.
* **Self-Hosted CAD:** Every powered device stores its own `CERN-OHL-S-2.0` KiCad schematics, BOM, and editable FreeCAD/STEP enclosure files right on its local flash.

---

## 3. Bottom-Up Hardware Order of Operations, Compromises & Escape Paths

```mermaid
flowchart TD
    R1["Rung 1: CairnTag Lite ($0.20 NTAG215) + Battery-Free RISC-V Monument Coin (ST25DV + CH32V003)"]
    R2["Rung 2: Active RISC-V CairnTag (CH592 / ESP32-C6 + CS HAT) & CairnCharm (Open Find)"]
    R3["Rung 3: CairnCompass Puck & Solar TrailHead (RISC-V Pack Server + HaLow + LoRa)"]
    R4["Rung 4: Plug-In RISC-V Home Satellites (ESP32-C6 Room Anchors + ESP32-P4 Bulletin Frame)"]
    R5["Rung 5: RVA23 RISC-V Living-Room TV/SeedBox Cube (DisplayPort + NVMe) & Civic BaseCamp"]
    R6["Rung 6: Open Tethered Spatial Visor (~90 g RISC-V + Open FPGA) + Swappable-21700 RISC-V Pocket Puck"]
    R7["Rung 7: CairnExplorer Handheld & Open Audio (LE Audio / Auracast Self-Finding Buds)"]
    R8["Rung 8: Signature RISC-V Desktop (PCIe Open-Driver GPU) & Repairable RISC-V Laptop"]
    R9["Rung 9: Mimesis Multi-Sensor Open-ISP Camera Array & Custom Open-PDK Silicon"]

    R1 --> R2 --> R3 --> R4 --> R5 --> R6 --> R7 --> R8 --> R9
```

### Master Sequencing & Zero-Breakage Openness Matrix

| Rung | Hardware Tier | Role & Why Here in Sequence | Initial Openness Compromises (Honest Audit) | Zero-Breakage Escape Path to 100% Open Hardware |
| :---: | :--- | :--- | :--- | :--- |
| **1** | **`CairnTag Lite` & `CairnTag RISC-V Monument Coin`** | Zero-battery passive anchors (`$0.20` bulk `NTAG215` + `~$1.20–$1.80` **battery-free `ST25DV` + `$0.10` `CH32V003` RISC-V** RF-harvested crypto coin). Kills NXP's `NTAG424 DNA` NDA wall before Unit #1! | `NTAG215`, `ST25DV04K`, and commercial `CH32V003` are proprietary wafer masks (though **100% non-NDA public datasheets** and `AGPL-3.0` RISC-V firmware on the Monument Coin). | Standard ISO 14443-A / 15693 NDEF + **versioned rolling tap URLs** (`?v=1&m=...` legacy AES vs. `?v=2&c=...&sig=...` RISC-V `AGPL-3.0` crypto). Future open-PDK 13.56 MHz RISC-V transponder ICs emit `v=2` natively; old tags verify forever. |
| **2** | **Active `CairnTag` & `CairnCharm`** | Battery-free Field-Jump node (`CH592` / `ESP32-C6` pure RISC-V default) + `CairnCharm` Open Find beacon (`nRF54L15` where BT 6.0 Channel Sounding is needed). | `nRF54L15` uses ARM M33 + closed Nordic SoftDevice BLE/CS PHY blob; `ESP32-C6` links a small RF PHY calibration `.a` blob. | Strictly standard BLE 5.4 / BT 6.0 CS GATT & Reticulum air packets + **frozen 6-pin Maker HAT bus (`3.3V, GND, I2C, GPIO, ADC, VBAT`)**. Future open-PHY RISC-V BT 6.0 boards keep 100% of deployed HATs and finders compatible. |
| **3** | **`CairnCompass` & `CairnTag TrailHead`** | Sunlight MIP wayfinder puck + solar off-grid `.pmtiles` kiosk & weather beacon (`ESP32-C6`/`P4` RISC-V pack server + HaLow + LoRa). | Semtech `SX1262` LoRa CSS modulation IP; Morse Micro `MM6108` HaLow transceiver firmware blob; closed `u-blox`/`Quectel` GNSS baseband firmware. | **Reticulum (`RNS`) routes by `did:synmesh` hashes, decoupled from radio PHYs.** `SX1262` also runs royalty-free FSK; GNSS sits behind a **4-pin `UART NMEA + 1PPS` contract** ready for open-SDR RISC-V correlators. |
| **4** | **Plug-In RISC-V Home Satellites** | Pure-RISC-V `ESP32-C6` wall-plug **Room Anchors** (Open Find room presence + Thread/Matter + AQ) & `ESP32-P4`+`C6` `< 200 ms` instant-boot **Entryway Bulletin & NFC Handoff Frame**. | Espressif RF PHY calibration blob; closed e-paper/LCD panel driver IC silicon. | Speaks pure `Synmesh` (`LocalSend` / `iroh` / Reticulum) + standard IEEE `802.15.4` Thread/Matter. Any future open-MAC RISC-V wireless chip joins the home mesh identically. |
| **5** | **Living-Room `RVA23` TV/SeedBox Cube & Civic `BaseCamp`** | **Shared modular carrier PCB** in two shells: Apple TV-sized living-room media/couch-console/SeedBank/Kopia/supercomputer cube (**DisplayPort + USB-C DP Alt-Mode + in-box CEC DP-to-HDMI adapter**; anchored by flagship Godot 4 **FOSS Legends** Kart Racer & Platform Brawler titles uniting free-culture mascots + players' **Holovia** VRM avatars with prominent creator credits!) & IP67 outdoor `BaseCamp`. | Commercial `RVA23` SoM (`SpacemiT K3` class) uses open `OpenSBI`, mainline Linux, and open **Mesa `imagination` Vulkan**, but retains DDR training blobs, GPU/VPU microcontroller blobs, closed SoC RTL, and M.2 Wi-Fi 7/NVMe controller firmware. | **Socket every blob-bearing subsystem:** Replaceable Compute Module (SoM), tool-free M.2 `2280` NVMe, socketed M.2 radio cards. Users later pop in a blob-free `oreboot` + open-RTL `XiangShan`/`Vortex` SoM inside the exact same aluminum cube. |
| **6** | **Open Tethered Spatial Visor & RISC-V Pocket Puck** | **High-priority spatial wedge!** ~90 g DisplayPort-over-USB-C visor (**pure-RISC-V MCU + open-toolchain `Lattice ECP5` FPGA** running SLAM/hand cameras + IMU, zero closed XR2 SoC or face battery!). Plugs into TV SeedBox, Laptop, or a **swappable-`21700` `RVA23` Pocket Compute Puck**. | Proprietary micro-OLED display silicon and initial off-the-shelf monochrome global-shutter SLAM camera dies. | Standard **DisplayPort Alt-Mode + USB 3 OpenXR/`Monado` HID/UVC wire framing**. Pocket Puck reuses the Rung-5/7 SoM + `21700` ecosystem; SLAM cameras upgrade to open-PDK CMOS vision sensors (see §4) without changing the visor protocol. |
| **7** | **`CairnExplorer` Handheld & Open Audio (`CairnBuds`)** | Flagship dual-brain L1+L5 GNSS / MapLibre handheld ([EXPLORER_GEN1_BUILD_GUIDE.md](https://codeberg.org/synmesh/cairntag/src/branch/main/EXPLORER_GEN1_BUILD_GUIDE.md)) + self-finding Bluetooth `LE Audio / LC3 / Auracast` earbuds/headphones ([OPEN_SOURCE_POLISH_SPECS.md §15](./OPEN_SOURCE_POLISH_SPECS.md)). | If `RVA23` SoM `S3` sleep exceeds `~20 mW` on Unit #001, Gen-1 `CairnExplorer` may ship an ARM SoM on its `DF40` mezzanine first; Gen-1 Open Audio uses `nRF5340`/`nRF54` + fixed-function ANC codec IC. | `CairnExplorer`'s dual-100-pin `DF40` mezzanine + `SPI2 DMA` supervisor framing accepts a drop-in `RVA23` RISC-V SoM upgrade. Open Audio uses **100% standard `LC3` / Auracast + open `CairnCharm` packets**, so Gen-2 RISC-V `RVV` DSP buds pair seamlessly. |
| **8** | **Signature RISC-V Desktop & Repairable RISC-V Laptop** | Out-of-order `RVA23` PCs (`Ascalon` / `K-next` / `UltraRISC`) running unified 2D/3D `Integrum OS`, DisplayPort 2.1 + USB4, top-deck/palmrest `PN7160` NFC, modular Mesh Card, open `AGPL-3.0` Rust **RISC-V Embedded Controller**, and PCIe **open-driver AMD Radeon (`amdgpu`/`RADV`)** on Desktop / eGPU. | AMD GPUs have 100% open Mesa `RADV` drivers, **but** closed GPU silicon & signed GSP/SMU microcode; commercial RVA23 CPUs have closed RTL & DDR blobs. | Apps target **`RVA23U64` + Wayland + Vulkan 1.3 + OpenXR + `synmesh.sock`**. Standard PCIe/USB4/modular mainboards let future `coreboot`/`oreboot` + open-RTL **XiangShan** CPU + **Vortex** 3D GPU mainboards drop into the same chassis. |
| **9** | **`Mimesis` Open-ISP Camera Rig & Custom Open-PDK Silicon** | Multi-sensor `Mimesis` volumetric array (`ECP5` open FPGA shutter-sync + raw `libcamera` ISP) + **custom open-GDSII ASICs** taped out on open PDKs (`SkyWater SKY130`, `GF180MCU`, `IHP SG13G2` 130nm SiGe BiCMOS $\rightarrow$ future open 28/22nm nodes) via `OpenROAD`/`LibreLane`. | High-MP cinema CMOS sensors initially rely on non-NDA industrial sensors (`apertus° AXIOM` model) until stitchable open-PDK sensor dies scale up. | **Custom Open Silicon Rollout Order** (each retrofits existing buses!):<br>1. **`VaultEnclave`:** `OpenTitan`-derived RISC-V hardware key enclave & Field-Jump supervisor (`SPI`/`I2C` drop-in).<br>2. **Open 13.56 MHz RISC-V NFC IC:** Emits `?v=2` taps.<br>3. **Open CMOS SLAM/QR Sensors + `Mimesis` Multi-Sensor Super-Res.**<br>4. **Open-RTL `XiangShan` + `Vortex` `UCIe` Chiplets** on drop-in SoMs. |

---

## 4. Pushing Open 3D GPUs & Open Image Sensors Forward

### 4.1 Two-Stage Open 3D GPU Strategy
1. **Near-Term (Driver & Engine Velocity):** Use **Holovia** (Godot 4 Vulkan) as a public benchmark workload to test, fund, and upstream optimizations into **Mesa's RISC-V Vulkan drivers** (`imagination`, `RADV`, `Zink`) and Godot's `riscv64` export templates.
2. **Long-Term (Open GPU Silicon):** Partner with and build upon open-RTL RISC-V GPU architectures such as **Vortex (`Vortex 3.0+`)**, which implements configurable open-source RISC-V GPGPU + fixed-function 3D rasterization/texturing RTL paired with a Mesa Vulkan backend (`vortexpipe`).

### 4.2 Three-Stage Open Image Sensor Strategy (Powered by `Mimesis`)
1. **Low-Res Open-GDSII Vision Sensors First (`SKY130` / `GF180MCU`):** Open-PDK CMOS active-pixel sensors at `180nm`/`130nm` feature larger `5–10 µm` pixels on compact MPW dies—ideal for **first-generation 100% open-silicon QR/`CairnTag` scanners, optical flow sensors, IR structured-light trackers, and Spatial Visor SLAM/hand-tracking cameras**.
2. **Non-NDA Industrial Global-Shutter Bridge (`apertus° AXIOM` Playbook):** For high-resolution capture today, select industrial CMOS sensors with **public, non-NDA datasheets** feeding raw Bayer frames into an **open-toolchain FPGA (`Yosys`/`nextpnr`) + open `libcamera` ISP**, ensuring zero black-box ISP processing touches captured reality.
3. **`Mimesis` Physics Force-Multiplier:** Larger `6–8 µm` pixels on mature open semiconductor nodes collect *more* photons per pixel (superior shot-noise floor), lacking only single-die megapixel density. Because **[Mimesis](../vision/Mimesis/README.md)** fuses synchronized multi-sensor arrays with sub-pixel motion super-resolution and IR-guided luminance structure, an array of modest open-silicon CMOS sensors can reconstruct high-resolution, wide-dynamic-range 3D scenes long before open foundries require bleeding-edge stacked BSI lithography.

---

## 5. The Four Golden Backwards-Compatibility Freeze Rules

To ensure a \$0.20 `CairnTag Lite` placed on a park bench in Year 1 works seamlessly with a 100% open-GDSII RISC-V spatial computer in Year 15:

1. **Freeze Versioned Wire Protocols, Never Silicon Quirks:** Readers and peers negotiate `https://cairntag.org/<id>?v=...`, `did:synmesh` `keylog.jsonl`, Reticulum/LXMF hashes, `iroh` QUIC ALPNs, standard Bluetooth `LC3` Auracast, OpenXR, and DisplayPort + `CEC-Tunneling-over-AUX`—never vendor-specific register maps.
2. **Quarantine Every Closed Blob Behind an Open Electrical Bus:** Any component that ships with a vendor binary blob today (SoC, Wi-Fi/HaLow MAC, BLE CS controller, GNSS baseband) **MUST** sit across a clean, documented connector (`SoM mezzanine`, `M.2`, `PCIe`, `USB4`, `6-pin I2C/GPIO HAT`, or `4-pin UART+1PPS`) so an open-silicon module can replace it cleanly later.
3. **Strict Endian & ISA Neutrality in the Vault:** Every Vault log (`events.jsonl`, `fitness.jsonl`, `mailbox.jsonl`), Loro CRDT snapshot, Freenet WASM contract, `.pmtiles` map, `.zim` archive, and `.glb`/VRM asset is 100% architecture-independent—allowing x86, ARM, and RISC-V devices to pool storage and compute invisibly under one identity.
4. **Open Boot & Local Source Sovereignty:** Prefer `OpenSBI` + `coreboot`/`oreboot` everywhere, keep Embedded Controllers on `AGPL-3.0` RISC-V firmware, and ship complete buildable source + CAD layouts locally on-device so owners never depend on a central website surviving.
