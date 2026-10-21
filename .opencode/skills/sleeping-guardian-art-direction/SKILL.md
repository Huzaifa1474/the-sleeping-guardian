---
name: sleeping-guardian-art-direction
description: Art direction, rendering, material, and UI standards for The Sleeping Guardian. Use when adding or changing visuals, shaders, lighting, post-processing, materials, props, regions, HUD, menus, or camera behaviour in this project.
---

# The Sleeping Guardian — Art Direction

A hand-painted, storybook 3D fairy tale above a cumulus sea. Cel-adjacent, warm, soft, hopeful. Nothing should read as "default Three.js demo".

## Pillars

1. **Painted, not rendered.** Soft edges, broad value shapes, tinted shadows, warm highlights. No chrome, no mirror reflections, no hard specular.
2. **One idea per region.** Each of the ten sky regions owns a dominant hue and a silhouette. Do not mix palettes inside a region.
3. **Air is a character.** Fog, god rays, drifting petals, and wind must be visible in every exterior shot.
4. **Quiet scale.** Big sky, small traveler. Keep the horizon visible; avoid claustrophobic framing.
5. **Wonder, not spectacle.** Effects support a moment. Never stack bloom + particles + shake.

## Palette tokens

| Token | Hex | Use |
|---|---|---|
| `--sg-sky-deep` | `#1E57A8` | Upper sky, distant haze |
| `--sg-sky-mist` | `#8EC5FC` | Fog, horizon band |
| `--sg-sun-cream` | `#FFFBEB` | Highlights, lit stone |
| `--sg-sun-amber` | `#FBBF24` | Sun, HUD accents, stars |
| `--sg-sun-gold` | `#FDE047` | Emissive cores, collected stars |
| `--sg-ink` | `#0B192C` | Deepest shadow, panels |
| `--sg-forest` | `#2F6B4F` | Whispering Forest |
| `--sg-rose` | `#F43F5E` | Rose, vermilion pagoda accents |
| `--sg-dream` | `#A78BFA` | Dream World, astrolabe rings |

Rules:
- Never `#000000` or `#FFFFFF`. Shadow = blue-violet. Highlight = warm cream.
- UI uses the same tokens as the world. No new hex values in components.
- Region hue map: Hilltop amber · Forest emerald · Windmill wheat · Observatory indigo · Village slate · Lighthouse gold · Conservatory jade · Docks teal · Pagoda rose · Dream violet.

## Lighting recipe

- Key: warm sun (`0xFFF3D1`), ~35° elevation, from behind-left of the player.
- Fill: hemisphere sky `0xFFFBEB` → ground `0x3B76B8`.
- Rim: optional cool back light (`0x9CC7FF`), no shadows.
- One shadow-casting light only. 2048 map desktop / 1024 mobile. Tight shadow camera, `normalBias` set.
- Exposure 0.95–1.05. Cream must not clip.
- Tone mapping: AgX. ACES only as a documented fallback on three < r162.

## Post-processing

Order: `Render → Bloom → ToneMapping → LUT/grade → Vignette → SMAA`.

- Bloom: threshold 0.85, strength 0.35, radius 0.6.
- Only stars, lanterns, guardian core, lighthouse beam, and magic effects may bloom.
- Vignette: darkness 0.25, soft.
- Grain: ≤ 0.02, off by default.
- DOF: Photo Mode only.

## Materials

- `MeshStandardMaterial` for hero props. `MeshLambertMaterial` only for distant LOD.
- Roughness 0.65–0.95. Metalness 0 except brass/copper (0.6–0.8 metalness, 0.35 roughness).
- Vertex-color variation on every repeated prop. Never a flat single-color surface.
- Emissive only for: stars, lanterns, guardian core, lighthouse, dream rings.
- All custom shaders must accept `uTime`, `uWindStrength`, and scene fog.
- Grass must keep: wind wave, footstep trample, cloud-shadow projection.

## Shader conventions

- Files live in `src/shaders/`, imported via `vite-plugin-glsl`.
- Uniform names: `uTime`, `uWindStrength`, `uWindDir`, `uPlayerPos`, `uSunDir`, `uCloudShadow`.
- Prefix helpers with `sg_` to avoid collisions.
- No texture lookups in loops. No branches on `discard` unless required.
- Every shader must compile on WebGL2 with no warnings.

## Camera

- FOV 55–60. Near 0.1, far 1600.
- No roll. Pitch clamp ±1.2 rad.
- Head bob ≤ 0.06, disabled under `prefers-reduced-motion`.
- Title screen: slow orbit, 0.08 rad/s, horizon visible.
- Cuts are forbidden in gameplay; use eased moves (≥ 400 ms).

## UI tone

- Storybook, not dashboard: serif display (Cormorant Garamond), sans body (Inter).
- Glass panels: warm border, soft shadow, blur. No pure black.
- SVG icons only. Emoji allowed in dialogue prose, never as an icon.
- Buttons: 44 px minimum hit target, visible focus ring, ≥ 4.5:1 contrast.
- Motion: 180–320 ms ease-out. Spring only for star collection and rewards.
- Toast/notification: one at a time, bottom-center, auto-dismiss 4 s.

## Animation

- Idle motion everywhere: grass, cloth, ribbons, water, clouds. Nothing is static.
- Secondary motion lags the primary by 80–150 ms.
- Easing: `easeOutCubic` for arrivals, `easeInOutSine` for loops.
- The Guardian breathes at ~0.25 Hz; eyelids at ~0.05 Hz.
- Wildlife never moves in straight lines. Add noise to all flight paths.

## Anti-patterns (reject on sight)

- Bloom used as a substitute for good lighting.
- Neon/purple gradients on UI panels.
- Chrome, mirror, or glass with hard reflections.
- Pure black shadows or pure white highlights.
- Six different accent colors in one HUD.
- Emoji icons in buttons.
- Camera shake on every action.
- Particles spawned per frame without pooling.
- Flat, untextured primitives presented as "stylized".

## Review checklist

- [ ] Silhouette reads at 50 m.
- [ ] Value structure holds in grayscale.
- [ ] Shadow hue is cool, highlight hue is warm.
- [ ] Only emissive objects bloom.
- [ ] Region has one dominant hue.
- [ ] Horizon visible in exterior shots.
- [ ] No pure black/white.
- [ ] UI uses palette tokens and SVG icons.
- [ ] 60 fps desktop / 30 fps mobile.
- [ ] Reduced-motion mode still plays the game.
