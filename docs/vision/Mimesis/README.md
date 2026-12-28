# Mimesis — The Open Computational Camera

> **Status:** Pre-code moonshot + research spike (**working codename**).
> **License:** AGPL-3.0 (code) · CC BY-SA 4.0 (docs).
> **Ecosystem:** part of the **Integrum** open ecosystem — see [ECOSYSTEM_MAP](../../../ECOSYSTEM_MAP.md) and the moonshot brief in [OPEN_SOURCE_POLISH_SPECS.md §16](../../domains/OPEN_SOURCE_POLISH_SPECS.md).

## The Thesis

**Capture as a model, not pixels.** Fuse cheap cameras and sensors (RGB, IR, lidar, radar) into one all-seeing capture system, reconstruct the scene *and* the people as 3D models, then store **change** (pose + expression + audio) instead of frames — so footage becomes a re-renderable scene graph: any camera, focal length, lighting, or frame rate, *after the fact*.

**Mimesis** = *faithful representation of reality* (Greek μίμησις, Aristotle's *Poetics*) — the sibling of **Anamnesis** ("un-forgetting"). Anamnesis remembers knowledge; Mimesis re-presents the physical world as a living, re-renderable model.

## Core Mechanisms

- **Free-viewpoint scene + humans** — 3D Gaussian Splatting / NeRF for the scene; SMPL-X + neural human rendering for the people (re-posed each frame to match reality). The human model *is* the avatar → drops into the VRM/**Holovia** rig.
- **Coordinated multi-sensor exposure → faked dynamic range** — sensors bracket exposure in sync across devices.
- **Motion across the sensor → resolution** — sub-pixel super-resolution (pixel-shift's free cousin).
- **Motion + lidar → depth → faked zoom & compression** — re-render at any virtual focal length.
- **IR-guided low-light denoising** — active IR gives clean structure; the noisy RGB only recovers the (low-frequency, temporally-stable) color.
- **Relight + slow-mo + background render** — path tracing (Cycles / Mitsuba) for full relighting; arbitrary frame rates from pose; real-time proxy + offline final.

## The AI Line — anchored vs unanchored

The model may use AI, but it stays on the human-first side of the line:

- **Anchored synthesis (fine — this is the plan):** like a *deepfake*, not text-to-image. Take a handful of **intelligently-selected reference raw frames** as ground truth, and *fit* the already-close 3D model until it re-renders to match them (analysis-by-synthesis / inverse rendering). The output is *verifiable against reality* — it must reproduce the captured pixels, so it can't invent. Humans remain the source; the model is a *more faithful* likeness of them.
- **Unanchored generation (out):** inventing a scene / face / performance that was never captured.
- **Transparency:** record in metadata that the render is model-based + which reference frames it was fit to.

## Precedents & Expectations

- **The lineage:** the Wachowskis' *bullet-time* (The Matrix, 1999) faked a moving camera by interpolating between ~120 synchronized still cameras arranged in a ring ("time-slice" photography). Mimesis generalizes it: instead of interpolating between discrete cameras, **reconstruct the scene and move the camera arbitrarily** — no physical ring, plus arbitrary *time* (slow-mo) and *lighting* (relight). The daughter-camera array is the bullet-time rig, made software.
- **The first POC will be janky — that's correct.** Their early flow-motion tests were rough (visible cameras, interpolation artifacts) and still became iconic. Prove the *principle* (a camera move a single camera can't do), not the polish. The [runbook](./PROVE_IT_CHEAP.md) is built for this: a proxy mesh instead of a photoreal human, and "write down what breaks — don't fix it."

## First Step

The **"prove it cheap"** spike — see [PROVE_IT_CHEAP.md](./PROVE_IT_CHEAP.md): two phones, a 3DGS scene, a SMPL-X pose track, one novel-angle re-render, and the storage-collapse number.
