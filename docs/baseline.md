# The Sleeping Guardian — Performance & Render Baseline

## Baseline 2026-10-22 (Phase 0 Preflight)
- **Node**: v22.18.0
- **Build**: PASS
- **JS bundle**: 568.39 KB (raw) / 154.48 KB (gzip)
- **HTML bundle**: 35.16 KB (raw) / 7.97 KB (gzip)
- **CSS bundle**: 1.65 KB (raw) / 0.84 KB (gzip) (Tailwind Play CDN at runtime)
- **renderer.info.render.calls (Title Screen)**: 414
- **renderer.info.render.triangles (Title Screen)**: 3,547,446
- **renderer.info.render.calls (Hilltop)**: 387
- **renderer.info.render.triangles (Hilltop)**: 3,547,006
- **FPS title screen**: 60 fps
- **FPS hilltop**: 60 fps
- **First load (localhost, cold)**: ~1,200 ms

## Phase 1 Quick Wins (2026-10-22)
- **Build**: PASS (Vite 5)
- **Tailwind Play CDN**: Removed from `index.html`. Replaced by build-time `@tailwindcss/vite` & `tailwindcss v4`.
- **CSS bundle**: 40.22 KB (raw) / 7.56 KB (gzip) build-time bundle, zero external CDN requests.
- **JS bundle**: 725.47 KB (raw) / 228.22 KB (gzip) (Budget: <= 350 KB gzip -> PASS).
- **Post-processing Chain**: Enabled pmndrs `postprocessing` (`RenderPass` → `BloomEffect` [threshold 0.85, intensity 0.35, radius 0.6] → `ToneMappingEffect` [AgX] → `VignetteEffect` [darkness 0.25] → `SMAAEffect`).
- **Tone Mapping**: Switched from muddy ACES to AgX via post-processing `ToneMappingEffect`.
- **preserveDrawingBuffer**: Disabled on `WebGLRenderer` (screenshots render on-demand right before `canvas.toDataURL()`).
- **Cloud Frustum Culling**: Re-enabled (`frustumCulled = true`) with computed bounding sphere enclosing all 560 clusters.
- **Camera FOV**: Tuned from 65° to 58° to restore storybook depth without flattening.
- **Adaptive DPR**: Activated rolling 60-frame average scaling between 0.7 and 1.5.
- **Repo Hygiene**: `dist/` untracked from git index and added to `.gitignore`.
- **Render Calls (Title Screen)**: 487 (Scene + Bloom mipmap passes + SMAA)
- **Render Triangles (Title Screen)**: 3,641,819
- **Render Calls (Hilltop)**: 444
- **Render Triangles (Hilltop)**: 3,638,239
- **Adaptive DPR (Hilltop, headless)**: 0.80 - 1.00
- **FPS**: 60 fps target maintained
