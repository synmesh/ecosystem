# Security Policy

Thank you for helping keep the **Synmesh / Integrum** open ecosystem safe.

---

## Reporting a Vulnerability

**Please do NOT open a public issue** for security vulnerabilities, cryptographic flaws, NFC tampering bypasses, IPC auth escapes, or privacy leaks.

Instead, report privately through one of these channels:
1. **Codeberg Private Issue / Maintainer Contact:** Contact the `@synmesh` maintainers directly on Codeberg (`https://codeberg.org/synmesh`).
2. **Encrypted Email (PGP):** Use the contact listed in the `synmesh` organization profile at `https://codeberg.org/synmesh`.

Include:
* Affected repository (`ecosystem`, `core`, `Anamnesis`, `cairntag`, or `holovia-studios`) and commit/tag.
* Reproduction steps or a minimal proof of concept.
* Potential impact on user keys, local Vault privacy, NFC tags, or network safety.

---

## Never Commit or Post Secrets

* Never post real `did:synmesh` private keys, Drawer Master-Key `CairnTag` payloads, or private home coordinates.
* Never attach real `founding_seed_log.csv` files containing unannounced or private tag coordinates to public issues or pull requests.

---

## Scope

Security-critical surfaces across the ecosystem:
* `core/crates/cairntag-core` — `#![no_std]` NFC framing, `Ed25519`/`X25519`/`BLAKE3-AEAD`, OTP lock-bit verification, RF compliance lockouts.
* `core/crates/synmesh-core` — `did:synmesh` keylog rotation, Vault privacy stripping (`local_biometrics`), capability-verified resolvers.
* `core/crates/synmesh-net` & `synmesh-host` — `0600` Unix socket, `:47291` DNS-rebinding & `Origin`/`Bearer` guards, default-deny peer gates.
* `core/crates/cairntag-edge` — PoW ingest verification and 4-tier anti-griefing opt-out checks.
* `ecosystem/specs/01..05*.md` — normative cryptographic & protocol designs.
