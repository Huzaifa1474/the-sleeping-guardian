# The Sleeping Guardian — A Sky-Hill Fairy Tale

A hand-painted, first-person 3D fairy-tale exploration game inspired by studio animation and philosophical fables. Built with Three.js, custom GLSL shaders, procedural Web Audio API sound synthesis, and modular ES architecture.

---

## 🌟 Overview

Stand upon the wind-rippled hill above the cumulus sea, gather ten quiet stars, and wake the ancient friend who waited for the sky to remember.

### Key Highlights
- **Custom GLSL Shader Systems**:
  - **Procedural 3D FBM Volumetric Cumulus Cloud Sea**: Multi-layered cauliflower billows with silver-lining forward scattering, five-band cel ramps, and soft sky bounce.
  - **Lush 3D V-Tuft Curved Grass Shaders**: Anisotropic wind-wave flutter, player footstep trample deformation that springs back dynamically, and drifting cloud shadow projection.
  - **Dynamic Anime Sky Dome**: Procedural cirrus wisps, Rayleigh atmospheric gradients, and crepuscular god-rays.
- **Pure Procedural Web Audio Engine**: Zero external audio downloads. Synthesizes gentle pink-noise hilltop wind, reactive note progressions, star chimes, and awakening chords in real time.
- **Deep Exploration & Story**:
  - 10 Core Stars + 19 Island Landmark Secrets across 10 connected sky regions.
  - 10 Recoverable Guardian Memories.
  - Fully animated companion wildlife (seagulls with boid flapping, butterflies, drifting petals, companion fox).
  - 4 Branching Endings in Chapter 5.
  - Integrated Generative 2D Concept Art & 3D Reference Studio.
  - Postcard Photo Mode with instant PNG capture.

---

## 📁 Project Architecture

```
the-sleeping-guardian/
├── index.html                   # Semantic markup: HUD, Reticle, Modals, Canvas
├── package.json                 # Project dependencies (Three.js) & scripts (Vite)
├── vite.config.js               # Vite build and dev server configuration
├── README.md                    # Project documentation & guide
└── src/
    ├── main.js                  # Application entry point, main loop & DOM event bindings
    ├── styles/
    │   └── main.css             # Glass-panel styling, fonts, pills, star-pips, scrollbars
    ├── config/
    │   ├── constants.js         # Secrets definitions, 10 memories, weather presets, chapters
    │   └── state.js             # Global game state, localStorage save/load logic
    ├── core/
    │   ├── renderer.js          # Three.js WebGLRenderer, Scene, Camera, Sunlight, Fog
    │   ├── audio.js             # Procedural Web Audio API sound synthesis
    │   ├── physics.js           # Player movement, terrain heightmap collision, jumping
    │   └── controls.js          # Keyboard, pointer-lock mouse drag, touch joystick, gamepad
    ├── world/
    │   ├── wind.js              # Dynamic wind vector, gusts, sound modulation
    │   ├── terrain.js           # Island influence math, heightmaps, bridges, cliff underside
    │   ├── sky.js               # Anime sky dome shader & procedural cirrus wisps
    │   ├── clouds.js            # 3D FBM volumetric cumulus cloud sea shader & instancing
    │   ├── grass.js             # Curved V-tuft blade geometry, GPU foliage shader, wildflowers
    │   ├── horizon.js           # Arched viaduct, steam sky-train, floating archipelagos, waterfalls
    │   ├── wildlife.js          # Flying seagulls, fluttery butterflies, drifting blossom petals
    │   ├── guardian.js          # 3D Sleeping Guardian model, eyelids, glowing core, ribbon bow
    │   └── secrets.js           # Biplane, fox, sheep, baobab, rose, tapir, windmills, observatory
    ├── gameplay/
    │   ├── interaction.js       # Proximity detection, reticle hover, star secrets dialogue runner
    │   ├── abilities.js         # Guardian gifts: Starlight Guide, Gust Call, Bloom, Dream Gate
    │   └── story.js             # Guardian awakening sequence & Chapter 5 branching endings
    └── ui/
        ├── hud.js               # Star pips, chapter badge, quest objective, toast banners
        ├── dialogue.js          # Typewriter line progression, speaker badges
        ├── journal.js           # Pause menu: 10 Stars grid, Memories, Map & Fast Travel, Settings
        ├── conceptStudio.js     # Procedural 2D canvas concept art painter
        └── photoMode.js         # Postcard mode, sky lighting cycle, PNG screenshot exporter
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- npm

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Local Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production
```bash
npm run build
```
The optimized bundle will be created inside the `dist/` directory.

### 4. Preview Production Build
```bash
npm run preview
```

---

## 🎮 Controls

| Action | Keyboard / Mouse | Touch Screen | Gamepad |
| :--- | :--- | :--- | :--- |
| **Walk** | `W`, `A`, `S`, `D` or Arrow Keys | Left Virtual Joystick | Left Analog Stick |
| **Look** | Mouse Drag / Pointer Lock | Swipe / Drag Right Screen | Right Analog Stick |
| **Run** | Hold `Shift` | Tap "Run" Button | Left Stick Click / Speed |
| **Jump** | `Spacebar` | Tap "Jump" Button | `A` / Bottom Face Button |
| **Linen Glider** | `G` (or Space in midair) | Tap "🪂 Glider" Button | Right Bumper / Y |
| **Interact / Advance** | `E` | Tap "Interact" Button | `X` / Left Face Button |
| **Journal & Map** | `Esc` or `M` | Tap "📖 Journal & Map" | Start / Menu Button |
| **Photo Mode** | `O` or `H` | Tap "📷 Photo" Button | - |
| **Starlight Guide** | `1` | Guardian Gifts Bar | - |
| **Gust Call** | `2` | Guardian Gifts Bar | - |
| **Meadow Bloom** | `3` | Guardian Gifts Bar | - |
| **Dream Gate** | `5` | Guardian Gifts Bar | - |

---

## 🗺️ The Ten Connected Sky Regions

1. **The Sunlit Hilltop**: The starting sanctuary with the Sleeping Guardian, crashed biplane, gentle fox, and the rose under glass.
2. **The Whispering Forest**: Reached via the western stone bridge, dense with ancient emerald boughs and the tapir's lost dream.
3. **The Windmill Valley**: Reached via the eastern stone bridge, home to three timber-and-stone windmills stabilizing cloud currents.
4. **The Broken Observatory**: North-west floating island with an ancient brass telescope aimed at the constellations of the makers.
5. **The Cloud Village & Ruins**: North-east pavilion and carved stone mural detailing the origin of the ten stars.
6. **The Starfall Lighthouse & Celestial Spire**: South-west pinnacle with a spiral stone tower casting a rotating golden starlight beam across the clouds.
7. **The Glass Conservatory & Botanical Terraces**: South-east Victorian glass greenhouse with arched iron ribs, fountain pool, and radiant cloud lotus.
8. **The Sky-Barge Docks & Great Viaduct Pier**: Northern timber boardwalk extending into the cloud abyss, mooring the celestial skiff "Zephyr" and vintage horn gramophone.
9. **The Cloud Hermit's Pagoda & Weeping Cherry Grove**: Far-south three-tiered vermilion pagoda shaded by pink cherry blossoms, steaming tea, and resonant bronze singing bowl.
10. **The Guardian's Dream World**: Celestial high sanctuary at Y = 42 surrounded by revolving astrolabe rings where the Guardian's future is decided.

---

## 📜 Credits & License
Inspired by classic hand-animated cinema and philosophical fables. Built with Three.js and Vite. Open source and modular.
