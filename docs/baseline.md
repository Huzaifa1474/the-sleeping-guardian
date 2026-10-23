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

## Phase 2 Performance Budget Fix (2026-10-22)
- **Build**: PASS (Vite 5)
- **JS bundle**: 734.64 KB (raw) / 231.23 KB (gzip) (Budget: <= 350 KB gzip -> PASS)
- **CSS bundle**: 40.22 KB (raw) / 7.56 KB (gzip)
- **HTML bundle**: 35.10 KB (raw) / 7.96 KB (gzip)
- **renderer.info.render.calls (Title Screen)**: 266 (Phase 1 was 487; Budget: <= 300 -> PASS)
- **renderer.info.render.triangles (Title Screen)**: 1,971,098 (Phase 1 was 3,641,819; Budget: <= 2.0 M -> PASS)
- **renderer.info.render.calls (Hilltop)**: 248 (Phase 1 was 444; Budget: <= 300 -> PASS, -44% reduction)
- **renderer.info.render.triangles (Hilltop)**: 1,966,158 (Phase 1 was 3,638,239; Budget: <= 2.0 M -> PASS, -46% reduction)
- **FPS**: 60 fps target maintained on native hardware (headless software rasterizer: ~35-46 fps)
- **Shadow Light Policy**: Exactly 1 directional shadow light (`sunLight`, 2048x2048 PCFSoftShadowMap). Shadows enabled only on terrain, Guardian, and hero props (crashed biplane, pagoda, lighthouse, conservatory). `castShadow = false` on all props < 2m and distant horizon geometry.
- **Geometry & Draw Call Optimizations**:
  - **Volumetric Cloud Sea**: Kept 560 clusters & 7 lobes on High preset; switched base puff to detail 3 icosahedron (320 tris per puff in Three r160) strictly fulfilling Requirement 2.2; partitioned cloud sea into 8 spatial chunks with tight iterative bounding spheres that actively cull off-screen chunks (~1,414 puffs culled when looking towards summit); properly disposed temporary base geometry to eliminate WebGL memory leaks.
  - **Distant Horizon Landmarks**: Merged 72 viaduct piers into 4 material draw calls; merged 5 distant archipelagos static geometries into 4 material draw calls; merged 7 crepuscular sunbeams into 1 draw call; merged train passenger windows per car.
  - **Hilltop Secrets & Animals**: Merged crashed biplane static parts by material into 3 meshes + propeller (hero prop with shadows); merged boa/hat stone, quiet fox, little sheep, crate airholes, Malayan tapir, and shoebill static parts by material (`castShadow = false`).
  - **Connected Regions**: Merged Whispering Forest 6 tree trunks, 6 main crowns, 6 top crowns by material; merged Windmills 3 stone bases, 3 towers, 3 roofs, and per-rotor sails/cloths; merged broken observatory dome base and cap; merged Cloud Village 4 pavilion posts; merged Starfall Lighthouse static base/gallery (`castShadow = true`); merged astrolabe rings; merged Glass Conservatory 5 iron ribs (`castShadow = true`) and 8 lotus petals; merged Sky-Barge Docks 6 timber pilings; merged Cloud Hermit's Pagoda 4 columns, 3 roof tiers (`castShadow = true`), 2 stone lanterns, and 2 weeping cherry trees.
  - **Meadow Grass & Wildflowers**: Kept 48,000 grass tufts (96,000 blades) and 2,200 wildflowers on high preset; optimized curved blade segments from 6 to 4 (-384,000 tris); upgraded wildflower blossom geometry to detail 1 icosahedron (80 tris per flower) providing soft rounded petal contours rather than coarse faceted stone polygons while maintaining the triangle budget.
  - **Screenshots**: Captured visual verification in `docs/screenshots/phase2_title.png` and `docs/screenshots/phase2_hilltop.png`.

## Phase 3 Hardware Quality & Schema Validation (2026-10-23)
- **Build**: PASS (Vite 5)
- **JS bundle**: 839.51 KB (raw) / 262.60 KB (gzip) (Budget: <= 350 KB gzip -> PASS)
- **CSS bundle**: 40.22 KB (raw) / 7.56 KB (gzip)
- **HTML bundle**: 35.22 KB (raw) / 7.99 KB (gzip)
- **Installed Packages**: `detect-gpu` (^5.0.38) and `zod` (^3.24.2)
- **Hardware Tier Auto-Detection**: Created `src/core/quality.js` with `initQuality()`. Benchmark tiers auto-map: Tier $\ge 3 \rightarrow$ High, Tier $2 \rightarrow$ Medium, Tier $\le 1 \rightarrow$ Low. Respects and persists manual player preferences in `localStorage` under `sleeping_guardian_quality_preset`.
- **Save State Versioning & Zod Schema**: Implemented `SaveDataSchema` with `schemaVersion: 2` in `src/config/state.js`.
  - Canonical key preserved: `sleeping_guardian_save_v2`.
  - Automatic migration from unversioned / legacy saves (`sleeping_guardian_save_v1`, `sleeping_guardian_save`).
  - Corrupt / damaged saves are never crashed: backed up to `sleeping_guardian_save_v2.corrupt.<timestamp>`, fresh game initialized, and user notified via toast.
  - Strictly zero PII stored (names sanitized to strip emails, phone numbers, and script injection).
- **Unit & Integration Tests**: All 8 test suites in `tests/phase3_verification.test.js` and live browser in-situ tests in `tests/verify_phase3_headless.js` pass.



