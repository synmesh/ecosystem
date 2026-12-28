# 01 — Zero-Server Identity, Device Delegation & Lockout Prevention (`v1.0`)

> **Solves:** *"How do we prevent permanent lockout or stolen-device compromise when we refuse to run central account servers—without ruining the `< 2 minute` zero-login onboarding?"*

---

## 1. Why Bare `did:key` Is Not Enough

A bare `did:key` is a raw public key. If a user's only phone falls in a river or gets stolen:
1. They **cannot rotate** the key without changing their identity across every friend, Mailbox, and Neighborhood.
2. They **cannot revoke** the stolen phone.
3. Recovering a key without recovering **the Vault** (`events.jsonl`, `fitness.jsonl`, `mailbox.jsonl`, `friends.json`) still loses their life history.

`synmesh` replaces bare single-key identity with a **Self-Certifying Key Log (`did:synmesh`) + 4-Layer Zero-Server Recovery**, while keeping first launch **100% silent and zero-prompt**.

---

## 2. Two-Tier Key Hierarchy (`Root` + Per-Device Subkeys)

### 2.1 Identity Identifier (`did:synmesh`)
1. On first-ever launch (when no local Vault exists), the runtime silently generates a 256-bit master `RecoveryEntropy` seed and derives the initial **Root Ed25519 Keypair** (`root_pk_0`, `root_sk_0`).
2. The user's permanent, lifelong ecosystem identifier is derived from the **genesis entry** of their key log:
   ```text
   did:synmesh:<base58btc(sha256(jcs(genesis_entry))[0..24])>
   ```
   *Backward compatibility:* An existing `did:key:z6Mk...` or `anm_...` peer ID **MAY** be wrapped in a `genesis` entry via `legacyAliases[]` so current Anamnesis profiles migrate with zero data loss.

### 2.2 Per-Device Subkeys (Hardware-Bound)
* Every physical device (Mac, Linux PC, iPhone, Android, Watch, Quest, `CairnExplorer`, CasaOS Seed Bank) generates its **own non-exportable `DeviceKey`** (Ed25519 signing + X25519 encryption) inside the OS hardware keystore:
  * **macOS / iOS:** Keychain / Secure Enclave (`kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly`)
  * **Android:** Android Keystore / StrongBox
  * **Windows:** DPAPI / TPM Platform Crypto Provider
  * **Linux / Steam Deck:** `org.freedesktop.secrets` (Secret Service) with Argon2id fallback
* **Rule:** Raw private keys **MUST NEVER** be stored in plaintext JSON inside `<archiveRoot>/state/`.
* The Root Key (or an already-enrolled `admin`-scoped Device Key) signs a `delegate_device` certificate into `<userStateRoot>/state/keylog.jsonl` granting that device scoped capabilities (`admin` for user-owned PCs/phones; `companion` for watches/headsets/handhelds).

### 2.3 Hash-Chained `state/keylog.jsonl`
Every identity mutation is an append-only, JCS-canonicalized (RFC 8785), Ed25519-signed record chained by `prevHash`:

| `op` | Signed By | Effect |
| :--- | :--- | :--- |
| `genesis` | `root_sk_0` | Establishes `did:synmesh:...`, initial `recoveryCommitment` (hash of next recovery public key), and Device #1. |
| `delegate_device` | Active `root_sk` or `admin` `device_sk` | Enrolls a new device (`deviceId`, `label`, `signingKey`, `encryptionKey`, `irohNodeId`, `role`). |
| `revoke_device` | Active `root_sk` or another `admin` `device_sk` | Permanently revokes a lost/stolen `deviceId`. All peers immediately drop `iroh` connections and stop encrypting MLS/Mailbox epochs to that device. |
| `rotate_root` | Pre-committed `recovery_sk` (or $k$-of-$n$ reconstructed root) | Rotates the Root Key after total loss or compromise, revokes untrusted devices, and commits to a fresh recovery key—**keeping the exact same `did:synmesh:...` forever**. |

Schema: [`../schemas/keylog-entry.schema.json`](../schemas/keylog-entry.schema.json).

---

## 3. Zero-Server Lockout Prevention (The 4 Layers)

Users never touch a server we run, never create a password, and never get nagged on first launch.

### Layer 1: Any 2nd Paired Device (Automatic, Zero Effort)
* **How it works:** As soon as a user pairs a second device via QR over **Synmesh** (e.g., Desktop + Phone, or Phone + Home CasaOS/`BaseCamp` Seed Bank), both devices hold `admin` device keys and mirror **the Vault**.
* **If one device dies or is stolen:** Open the surviving device → Settings → Devices → **"Lost or Stolen → Remove"**. It appends `revoke_device` to `keylog.jsonl`, rotates the MLS Vault encryption epoch, and broadcasts the update to friends and Freenet. Pair replacement device via QR in 10 seconds.

### Layer 2: Printable Emergency Card & "Drawer Backup CairnTag" (Solo-Device Safety Net)
* **Zero-Nag Timing Rule:** Never prompt during onboarding. Prompt **quietly once** as a dismissible banner only *after* the user has accumulated meaningful state (e.g., 3+ days of activity, first added friend, or 3+ claimed `CairnTag`s):
  > *"This is your only connected device. Save a 1-tap Emergency Backup Key so a broken phone never costs your progress."*
* **Two Human-Friendly Formats (Zero Jargon):**
  1. **Printable / Saveable Emergency Card (PDF / Image):** Clean visual card containing a high-ECC QR code + 24 plain words encoding the 256-bit `RecoveryEntropy`.
  2. **Physical "Backup CairnTag" (NFC `NTAG215` / `ICODE SLIX`):** Tap a spare \$0.50 `CairnTag Lite` sticker, optionally add a 4–6 digit PIN (stretched via Argon2id), and toss it in your desk drawer. Tapping a brand-new phone to your drawer tag restores everything in seconds.

### Layer 3: Trusted Circle Social Recovery (2-of-3 Friends, Zero Servers)
Inspired by Dark Crystal / Apple Recovery Contacts—implemented 100% peer-to-peer:
1. User picks $n$ trusted friends (default **3**, threshold $k = \mathbf{2}$; a home Seed Bank can count as 1 guardian).
2. `synmesh` splits `RecoveryEntropy` using **Shamir's Secret Sharing over $\text{GF}(256)$** into $n$ shares.
3. Each share (~128 bytes + metadata) is sealed with `X25519 + ChaCha20-Poly1305` to that friend's public key and delivered over **Synmesh** into their `<userStateRoot>/state/custody_shares/<hash>.bin`.
4. **Properties:**
   * No single friend learns anything (information-theoretically secure below $k$).
   * Friends don't even know *who the other guardians are* unless told.
   * **Recovery flow:** On a fresh device, tap **"Recover with Friends"** → scan a QR or paste a 1-time recovery response code from any 2 of your 3 guardians (over QR in person, Signal, SMS, or LocalSend) → `RecoveryEntropy` reconstructs locally → signs `rotate_root` → identity is back!

### Layer 4: Deterministic Encrypted Vault Restore (Getting Your *Data* Back Too)
Recovering keys is useless if `events.jsonl`, `fitness.jsonl`, and `friends.json` died with your single laptop. Because text/JSONL logs compress down to a few megabytes per year:
1. From `RecoveryEntropy`, any recovering device deterministically derives via **HKDF-SHA256**:
   * `vault_locator_key = HKDF(RecoveryEntropy, "synmesh/vault-locator/v1")` (used as the Freenet contract key & friend buddy-backup slot ID—completely unlinkable to `did:synmesh` by outsiders!)
   * `vault_snapshot_key = HKDF(RecoveryEntropy, "synmesh/vault-cipher/v1")` (`XChaCha20-Poly1305` symmetric key)
2. Whenever online, `synmesh` periodically compacts and encrypts a zstd-compressed Vault snapshot (`keylog.jsonl`, `friends.json`, `events.jsonl`, `fitness.jsonl`, `mailbox.jsonl`, `home.json`) and pushes the opaque ciphertext blob (< 5–25 MB) to:
   * Your own paired devices,
   * Your Trusted Circle friends' reciprocal **Buddy-Backup quota** (default 32 MB/friend—*"I hold Alex's encrypted blob; Alex holds mine"*), and
   * The Freenet Smart Seed Bank network under `vault_locator_key`.
3. **Result:** Entering your Emergency Card, tapping your Drawer `CairnTag`, or combining 2-of-3 friend codes **automatically locates, downloads, and decrypts your entire Vault history with zero servers maintained by the project.**
