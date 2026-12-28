# Prove It Cheap — Mimesis Capture Spike

> **Goal:** prove the core thesis with ~$0 and existing open tools — cheap capture → 3D model → re-render a *novel* camera angle → measure the storage collapse.

## Success criteria
1. A rendered frame from a camera angle that was never physically captured.
2. The **storage-collapse number** — raw footage GB vs. model MB + pose KB + audio MB.
3. A **"what broke" list** (hair / hands / cloth / occlusion) — this becomes the roadmap.

## Prerequisites
- 2 phones (or 1 phone + 1 webcam), 1080p+, **exposure & focus locked**.
- A PC with an NVIDIA GPU (CUDA, ≥8 GB VRAM).
- Python 3.10+ / mamba.

## Phase 0 — Environment
```bash
mamba create -n mimesis python=3.10 -y && mamba activate mimesis
pip install torch torchvision --index-url https://download.pytorch.org/whl/cu121  # match your CUDA
```

## Phase 1 — Capture
1. Pick a mostly-static scene + one person.
2. Lock exposure & focus on both phones.
3. **Empty-scene pass:** ~10 s of the scene *without* the person.
4. **Action pass:** 30–60 s — phone A static (wide master), phone B orbiting the person; person does simple motion (walk, wave, turn).
5. Export MP4s at identical settings.

## Phase 2 — Scene (3D Gaussian Splatting)
Reconstruct from the empty-scene pass.
```bash
# friendly path (bundles COLMAP + 3DGS):
pip install nerfstudio
ns-process-data video --data data/empty_scene.mp4 --output-dir data/empty_scene
ns-train splatfacto --data data/empty_scene
# -> exports a scene .ply you can re-render from any pose
```

## Phase 3 — Human pose (SMPL-X)
```bash
git clone https://github.com/ethanweber/WHAM   # or zju3dv/WHAM, nkolot/OSX, shubham-goel/4D-Humans
# -> per-frame SMPL-X joint angles + global transform (a few KB)
```

## Phase 4 — Re-render a novel angle
- Scene: load the `.ply` in a splat viewer (`antimatter15/splat`) or render via nerfstudio / Blender.
- Human: place a re-posed SMPL-X proxy mesh at the pose track. Photoreal human (GaussianAvatar / InstantAvatar) is the **stretch**, not this spike.
- Render an orbit / dolly shot that was never filmed.

## Phase 5 — Measure the collapse
```bash
du -sh data/raw_footage        # GB
du -sh scene.ply               # MB
du -sh pose.npz audio.opus     # KB + MB
```
Headline: **"X GB footage → Y MB scene + Z KB pose + W MB audio."**

## What to expect to break
Hair, hands, cloth folds, occlusion, view-dependent specular. Write each down; **do not fix them in this spike** — they are the roadmap.
