# The Sleeping Guardian — Agent Bootstrap & Upgrade Contract

> **Read this before touching any code.**
> Repo: `D:\the-sleeping-guardian`
> Last updated: 2026-10-22
> Status: active

---

## 0. How to use this file

You are an AI coding agent working on **The Sleeping Guardian**, a first-person 3D fairy-tale game.

Rules of engagement:

1. **Run the preflight (Section 2) before your first edit in any session.** Report the result.
2. **Do not install everything at once.** Install only the tier needed by the current task.
3. **The user's explicit request always wins** over this file. If you must deviate, say so in one sentence and continue.
4. **This file is the source of truth for quality bars.** If `README.md` disagrees, this file wins.
5. Before implementing a graphics/UI task, load the relevant installed skill (Section 5) and read its `SKILL.md`.

---

## 1. Project snapshot

| Item | Value |
|---|---|
| Type | Browser-based first-person 3D exploration game |
| Language | JavaScript (ES modules), no TypeScript yet |
| 3D engine | Three.js `^0.160` (Dec 2023) |
| Build | Vite `^5` |
| UI | 35 KB `index.html`, build-time Tailwind utilities, delegated `data-action` events |
| Styles | `src/styles/main.css` (2 KB) + Tailwind utility classes |
| Audio | Custom procedural Web Audio API engine (no audio files) |
| Content | 10 stars, 11 island secrets, 8 memories, 4 endings, 10 sky regions |
| Procedural load | 48,000 grass blades, 2,200 flowers, 560 cloud puffs |
| Physics | Hand-rolled heightmap + gravity (`src/core/physics.js`) |
| Current bundle | ~555 KB JS, ~34 KB HTML, ~1.6 KB CSS (uncompressed, in `dist/`) |
| Tests / lint / types | None |

### Known gaps (ranked)

| # | Gap | Severity | Fix phase |
|---|---|---|---|
| 1 | No post-processing (no bloom, grading, SMAA, DOF) | Critical for looks | 1 |
| 2 | `preserveDrawingBuffer: true` always on | High perf cost | 1 |
| 3 | Tailwind Play CDN in production | Blocks first paint, not a build | 1 |
| 4 | Fixed `pixelRatio` up to 2, no adaptive quality | Mobile perf | 1 |
| 5 | `ACESFilmicToneMapping` desaturates the pastel palette | Looks muddy | 1 |
| 6 | `frustumCulled = false` on the cloud instanced mesh | Wasted GPU | 1 |
| 7 | 35 KB HTML + delegated UI actions | Maintainability, CSP | addressed |
| 8 | Three r160 vs current release (API drift) | Wrong-agent-advice risk | 3 |
| 9 | `dist/` committed to git | Repo hygiene | 1 |
| 10 | No TypeScript / tests / lint | Regression risk | 3, 7 |

---

## 2. Preflight (mandatory)

Run from `D:\the-sleeping-guardian`:

```powershell
node -v                 # expect >= 20
npm ci                  # reproducible install
npm run build           # must pass BEFORE any edit
git status --short      # confirm no surprise edits
```

Then record a baseline in `docs/baseline.md` (create the folder if missing):

```markdown
## Baseline <date>
- Build: PASS
- JS bundle: ___ KB (raw) / ___ KB (gzip)
- renderer.info.render.calls: ___
- renderer.info.render.triangles: ___
- FPS title screen: ___
- FPS hilltop: ___
- First load (localhost, cold): ___ ms
```

Measure draw calls and triangles with:

```js
// paste in the browser console while the game runs
console.table(renderer.info.render);
```

**Stop and report to the user if:** `npm ci` fails, `npm run build` fails, or Node is older than 20.

**Never** upgrade `three` as part of preflight. That is a dedicated, approved task (Phase 3).

---

## 3. Dependency policy

Before adding any package, answer these in the PR/commit message:

1. What specific problem does it solve?
2. What is its gzip size (check bundlephobia or `npx size-limit`)?
3. What is the license?
4. What did we consider and reject?
5. Can `three/addons/*` already do this?

Hard rules:

- **No runtime CDN dependencies.** Everything is bundled.
- **One library per job.** Never ship `gsap` + `motion` + `tween.js` for the same animation need.
- **Ask before adding any dependency > 50 KB gzip.**
- Prefer the smallest tool that does the job.
- Pin major versions in `package.json`; commit the lockfile.
- Never install a package "just in case". Task-scoped only.

---

## 4. Approved libraries

### Tier A — visual + performance foundation (install first)

```powershell
npm i postprocessing three-mesh-bvh detect-gpu
npm i zod idb-keyval
npm i -D tailwindcss @tailwindcss/vite
```

| Package | Use when |
|---|---|
| `postprocessing` | Bloom, SMAA, DOF, vignette, LUT grading, tone mapping. Default post stack. |
| `three-mesh-bvh` | Fast raycasts for interaction; collision against terrain/props. |
| `detect-gpu` | Pick the quality preset from the device GPU tier. |
| `zod` | Validate and migrate save data. |
| `idb-keyval` | IndexedDB persistence for saves and captured photos. |
| `tailwindcss` + `@tailwindcss/vite` | Build-time Tailwind. Replaces the Play CDN. |

### Tier B — polish (add per feature)

```powershell
npm i gsap three-custom-shader-material three.quarks maath
npm i -D vite-plugin-glsl
```

| Package | Use when |
|---|---|
| `gsap` | Timelines: Guardian awakening, camera moves, chapter transitions. |
| `three-custom-shader-material` | Inject GLSL into `MeshStandardMaterial` while keeping PBR lighting. |
| `three.quarks` | Fireflies, petals, stardust, fireworks. |
| `maath` | `damp`, easing, random helpers. Removes hand-rolled lerp code. |
| `vite-plugin-glsl` | Import `.glsl`/`.frag`/`.vert` with `#include`. |

### Tier C — only with explicit approval

```powershell
npm i @dimforge/rapier3d-compat     # real physics (WASM, ~1 MB)
npm i svelte @sveltejs/vite-plugin-svelte lucide-svelte motion   # UI rebuild path
npm i @theatre/core && npm i -D @theatre/studio                  # camera/light sequencer
npm i tone standardized-audio-context                            # audio upgrades
npm i -D typescript                                              # TS migration
npm i -D @playwright/test vitest @biomejs/biome vite-plugin-pwa  # QA/tooling
```

Never add `leonxlnx/taste-skill` (flagged by Socket and Snyk).

### Asset / debug tooling (dev-only)

```powershell
npm i -D @gltf-transform/cli sharp spectorjs size-limit
```

| Tool | Use |
|---|---|
| `@gltf-transform/cli` | Draco + Meshopt + KTX2 + WebP compression. |
| `sharp` | Batch texture resizing for mobile. |
| `spectorjs` | Capture and inspect a WebGL frame. |
| `size-limit` | Enforce bundle budgets in CI. |

---

## 5. Agent skills to install

Skills extend **your** knowledge; they do not change the app. Install once per machine:

```powershell
npx skills add cloudai-x/threejs-skills -g -y
npx skills add majidmanzarpour/threejs-game-skills -g -y
npx skills add anthropics/skills@frontend-design -g -y
npx skills add vercel-labs/agent-skills@web-design-guidelines -g -y
npx skills add cloudflare/skills@web-perf -g -y
npx skills add currents-dev/playwright-best-practices-skill -g -y
```

| Pack | Why it matters here |
|---|---|
| `cloudai-x/threejs-skills` | 13 skills verified against **three r186**. Use `threejs-postprocessing`, `threejs-shaders`, `threejs-lighting`, `threejs-textures`, `threejs-loaders`, `threejs-performance`, `threejs-asset-pipeline`. |
| `majidmanzarpour/threejs-game-skills` | Game-specific. Use `threejs-aaa-graphics-builder` for any "still looks basic" pass, `threejs-game-ui-designer` for HUD, `threejs-debug-profiler` for perf. |
| `anthropics/skills@frontend-design` | Title screen, journal, menus — avoids generic AI aesthetics. |
| `vercel-labs/agent-skills@web-design-guidelines` | Spacing, type, interaction, accessibility. |
| `cloudflare/skills@web-perf` | Core Web Vitals and load time. |
| `currents-dev/playwright-best-practices-skill` | Reliable E2E + screenshot tests. |

Procedure when a task matches a skill:

1. Read the skill's `SKILL.md` (and referenced files) first.
2. Follow its `Common Mistakes` section — it lists outdated three APIs.
3. If the skill contradicts the installed three version, the installed version wins. Say so.

### Project-local art-direction skill

The project skill is installed at:

```
D:\the-sleeping-guardian\.opencode\skills\sleeping-guardian-art-direction\SKILL.md
```

Every future agent session then starts already knowing this game's palette, material rules, and performance budgets.

---

## 6. Visual standards

### 6.1 Renderer target

```js
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.AgXToneMapping;   // requires three >= r162; otherwise upgrade first
renderer.toneMappingExposure = 1.0;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5)); // adaptive, see 7.2
// NEVER set preserveDrawingBuffer: true globally
```

- Remove `preserveDrawingBuffer`. For screenshots, call `renderer.render(scene, camera)` immediately before `canvas.toDataURL()`.
- If still on r160 and unable to upgrade, keep ACES but raise saturation ~8% on materials to compensate. Note it as tech debt.

### 6.2 Post-processing chain

Use `postprocessing` (pmndrs). Order matters:

```
RenderPass
  → BloomEffect        (threshold 0.85, strength 0.35, radius 0.6)
  → ToneMappingEffect  (AgX)
  → LUT3DEffect / grading
  → VignetteEffect     (darkness 0.25)
  → SMAAEffect
```

- Bloom only on genuinely emissive things: stars, lanterns, guardian core, lighthouse beam.
- Do **not** bloom the grass or UI.
- DOF only in Photo Mode.
- Film grain: ≤ 0.02, optional.
- Keep a single `EffectComposer`; resize it with the renderer.

### 6.3 Lighting

- **One** shadow-casting light: the warm sun key.
- **One** hemisphere/ambient fill (sky blue → ground warm).
- Optional rim/back light, no shadows.
- Max 2 shadow maps in the whole scene.
- Shadow map: 2048 desktop / 1024 mobile; tightly fit the shadow camera; set `normalBias`.
- Exposure 0.95–1.05. Never blow out the cream highlights.

### 6.4 Palette (use tokens, not literals)

```css
--sg-sky-deep:  #1E57A8;
--sg-sky-mist:  #8EC5FC;
--sg-sun-cream: #FFFBEB;
--sg-sun-amber: #FBBF24;
--sg-sun-gold:  #FDE047;
--sg-ink:       #0B192C;
--sg-panel:     rgba(10, 22, 40, 0.80);
--sg-forest:    #2F6B4F;
--sg-rose:      #F43F5E;
--sg-dream:     #A78BFA;
```

- Never use `#000000` or `#FFFFFF`. Shadows go blue-violet, highlights go warm cream.
- Keep one dominant hue per region (hilltop = amber, forest = emerald, lighthouse = gold, dream = violet).

### 6.5 Materials

- `MeshStandardMaterial` for props. `MeshLambertMaterial` only for distance LOD.
- Roughness 0.65–0.95. Metalness 0 except brass/copper (0.6–0.8 metalness, 0.35 roughness).
- No chrome, no mirror water, no hard specular.
- Add per-instance color variation; avoid flat single-color surfaces.
- Emissive only for stars, lanterns, guardian core, lighthouse.
- All custom shaders must receive fog and respond to `uTime` + `uWindStrength`.

### 6.6 Camera

- FOV 55–60 (default 58, preserving the storybook scale).
- Near 0.1, far 1600.
- No roll. Pitch clamp ±1.2 rad.
- Smooth jump/landing; never snap the camera.
- Head bob ≤ 0.06 amplitude; disable under `prefers-reduced-motion`.

### 6.7 UI look

- Storybook, not dashboard. Two typefaces max (Cormorant Garamond + Inter is fine).
- SVG icons only (`lucide`). **No emoji as UI icons.** Emoji may stay inside dialogue prose.
- Contrast ≥ 4.5:1 for body text.
- Touch targets ≥ 44×44 px.
- Panels: glass blur + 1 px warm border + soft shadow. No pure black panels.

---

## 7. Performance budget

### 7.1 Budgets

| Metric | Desktop | Mobile |
|---|---|---|
| Frame rate | 60 fps | ≥ 30 fps |
| Frame time | ≤ 16.6 ms | ≤ 33 ms |
| JS time / frame | ≤ 6 ms | ≤ 10 ms |
| Draw calls | ≤ 300 | ≤ 180 |
| Triangles | ≤ 2.0 M | ≤ 700 K |
| Shadow maps | 1–2 | 1 |
| Texture memory | ≤ 256 MB | ≤ 96 MB |
| Initial JS (gzip) | ≤ 350 KB | ≤ 350 KB |
| First interactive | ≤ 4 s | ≤ 8 s |

If a change exceeds a budget, either optimize it or ask the user before merging.

### 7.2 Rules

- **Adaptive DPR:** rolling 60-frame average; scale between 0.7 and `min(devicePixelRatio, 1.5)`.
- **No per-frame allocations.** Reuse `Vector3`, `Quaternion`, `Matrix4` module-level temporaries.
- **Instance everything repeated ≥ 3×** (`InstancedMesh`).
- **Merge static geometry by material** (`BatchedMesh` or manual merge).
- **Keep frustum culling on.** Give instanced meshes a correct bounding sphere instead of disabling culling.
- **Dispose** geometries, materials, textures, and render targets when rebuilding a system.
- **Cap textures at 2048²**, KTX2/Basis where possible.
- Shadow maps update only when the sun or a caster moves.
- No `console.log` in production builds.
- Profile with Spector.js and Chrome DevTools before and after any perf change.

---

## 8. Code standards

- ES modules, **named exports**, one concern per file.
- No `window.*` globals. Export an `initApp()` that returns the handles the UI needs.
- No inline `onclick`. Use `data-action="..."` + one delegated listener.
- One `requestAnimationFrame` loop. Physics on a **fixed timestep** (1/60) with an accumulator; render interpolation optional.
- All tunables go in `src/config/`. No magic numbers in systems.
- Comments explain **why**, not what.
- Never silently swallow errors. Log with context, and show a player-facing toast for recoverable failures.
- TypeScript migration: `strict: true`, no `any`, `unknown` + `zod` at boundaries. Migrate one module per PR; do not mix feature work with type migration.
- Keep the existing `src/` folder structure: `config/`, `core/`, `world/`, `gameplay/`, `ui/`, `styles/`.

### Save data

- `localStorage` key: `sleeping_guardian_save_v3` (migrates v2, v1, and unversioned legacy keys).
- Save schema is versioned; write a migration for every breaking change.
- Validate on load with `zod`. On invalid data: keep the old file, start fresh, tell the player.
- Photos/screenshots go to IndexedDB (`idb-keyval`), never `localStorage`.
- Never store secrets or player PII.

---

## 9. Asset pipeline

```
Blender → glTF (.glb) → gltf-transform (draco/meshopt/KTX2) → src/assets/
```

- Source files: `assets-src/blender/*.blend` (not shipped).
- Shipped models: `public/models/*.glb`, KTX2 textures beside them.
- Naming: `region_prop_variant`, lowercase, e.g. `hilltop_biplane_a.glb`.
- Every imported model: correct scale, origin at ground, Y-up, applied transforms.
- Budget per hero prop: ≤ 50 K triangles; background props ≤ 5 K.
- Textures: 1024² default, 2048² max, KTX2.
- Never ship uncompressed PNG albedo maps.

---

## 10. Execution order

| Phase | Scope | Effort | Exit criteria |
|---|---|---|---|
| **0** | Preflight + baseline | S | Build passes, baseline recorded |
| **1** | Quick wins: remove Tailwind CDN, add post FX, AgX, adaptive DPR, remove `preserveDrawingBuffer`, enable cloud culling, gitignore `dist/` | S–M | Visibly better; ≥ 20% faster; build passes |
| **2** | Install skills + project art-direction skill | S | Skills listed by the harness; art rules loaded |
| **3** | TypeScript migration + three upgrade (separate PRs) | M–L | `tsc --noEmit` passes; game runs on current three |
| **4** | UI rebuild: Tailwind v4 build, Svelte/Preact components, lucide icons, delegated events | M | No CDN, no inline handlers, all panels accessible |
| **5** | Asset pipeline + hero assets (Guardian, fox, biplane, architecture) | L | First .glb in game, KTX2 textures, budget met |
| **6** | Physics upgrade (Rapier) or ECS — **only if needed** | M | No regressions in movement/interaction |
| **7** | QA: Vitest, Playwright, Biome, size-limit, CI, Sentry | M | CI green; bundle budget enforced |

Rules:

- **One phase per PR.** Never mix a migration with a feature.
- Each phase ends with: build passes, no console errors, before/after metrics in the PR description.
- If a phase grows beyond its scope, stop and re-plan with the user.

---

## 11. Definition of done (every task)

- [ ] `npm run build` passes
- [ ] No new console errors/warnings
- [ ] Works with keyboard, mouse, touch, and gamepad (if input-related)
- [ ] Respects `prefers-reduced-motion` and the settings quality preset
- [ ] Draw calls / triangles within budget
- [ ] No new `window.*` globals or inline handlers
- [ ] New textures/geometries disposed on teardown
- [ ] Save data still loads (old saves migrate)
- [ ] Before/after screenshot for visual changes
- [ ] Metrics recorded for performance changes

---

## 12. Do not do

- Do not commit `dist/` or `node_modules/`.
- Do not add CDN `<script>` tags.
- Do not set `preserveDrawingBuffer` globally.
- Do not disable frustum culling to "fix" missing objects — fix the bounds.
- Do not use `#000000`, `#FFFFFF`, chrome materials, or neon bloom everywhere.
- Do not use emoji as UI icons.
- Do not rewrite to React Three Fiber, Babylon.js, Godot, or Unity without explicit approval.
- Do not upgrade `three` inside an unrelated task.
- Do not add multiple animation libraries for the same job.
- Do not mix a TypeScript migration with a feature change.
- Do not install Tier C libraries "for later".

---

## 13. Decision gates (stop and ask the user)

1. Switching engines (Godot / Babylon / Unity / Bevy).
2. Full TypeScript rewrite vs. incremental.
3. Any dependency > 50 KB gzip.
4. Changing the save schema in a breaking way.
5. Removing or replacing existing game content (stars, secrets, regions, endings).
6. Anything that drops mobile support below 30 fps.
7. Any change to the art direction (palette, tone mapping, camera FOV).

---

## 14. Ready-to-paste kickoff prompt

```text
Read AGENTS.md and the sleeping-guardian-art-direction skill first.

1. Run the Section 2 preflight and report Node version, build status, bundle size,
   draw calls, triangles, and FPS on the title screen and hilltop.
2. Do not install anything beyond Tier A.
3. Then start with Phase 1 (quick wins) and stop after it so I can review.

Constraints:
- Keep the hand-painted fairy-tale look.
- No CDN scripts, no window globals, no inline onclick.
- Budget: 60 fps desktop, 30 fps mobile, <= 300 draw calls, <= 350 KB gzip JS.
- Show me a before/after screenshot and the metric delta when done.
```

---

## Appendix A — target file map

```
the-sleeping-guardian/
├── AGENTS.md                       # this file
├── .opencode/skills/sleeping-guardian-art-direction/SKILL.md
├── docs/
│   ├── baseline.md                 # measured metrics
│   └── decisions.md                # ADR log
├── src/
│   ├── main.ts                     # entry, initApp()
│   ├── config/                     # constants, state, quality presets
│   ├── core/                       # renderer, loop, audio, physics, input
│   ├── world/                      # terrain, sky, clouds, grass, props, regions
│   ├── gameplay/                   # interaction, abilities, story, saves
│   ├── ui/                         # components, hud, journal, dialogue, photo
│   ├── shaders/                    # *.glsl, *.frag, *.vert
│   └── styles/
├── public/
│   ├── models/
│   └── textures/
├── assets-src/                     # .blend and source art (not shipped)
└── tests/
```

## Appendix B — command cheat sheet

```powershell
npm ci                         # clean install
npm run dev                    # dev server
npm run build                  # production build
npm run preview                # preview build
npx tsc --noEmit               # type check (after Phase 3)
npx biome check .              # lint + format
npx vitest run                 # unit tests
npx playwright test            # E2E
npx size-limit                 # bundle budget
npx gltf-transform optimize in.glb out.glb --compress draco --texture-compress ktx2
```
