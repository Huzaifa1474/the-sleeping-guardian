import * as THREE from 'three';
import './styles/main.css';

import { canvas, renderer, scene, camera, sunLight, composer, updateAdaptiveDPR } from './core/renderer.js';
import { AudioEngine } from './core/audio.js';
import { player, syncPlayerCamera, updatePlayerPhysics, detectCurrentWorldRegion, toggleGlider } from './core/physics.js';
import { initControls, registerControlHandlers } from './core/controls.js';
import { STATE, getPlayerName, saveGameProgress, loadGameProgress, resetGameState } from './config/state.js';
import { WindSystem } from './world/wind.js';
import { skyDomeUniforms } from './world/sky.js';
import { buildSculptedIslandsAndBridges, terrainCustomUniforms, getHillHeight } from './world/terrain.js';
import { buildVolumetricCloudSea, cloudCustomUniforms } from './world/clouds.js';
import { buildGrassAndFlowers, grassUniforms } from './world/grass.js';
import { buildDistantHorizonLandmarks, updateHorizonAnimations } from './world/horizon.js';
import { buildLivingWildlife, updateWildlifeAnimations } from './world/wildlife.js';
import {
  buildGuardianRobot,
  updateGuardianAnimations,
  guardianLeftEye,
  guardianRightEye
} from './world/guardian.js';
import { buildAllSecretsOnHill, updateSecretsAnimations } from './world/secrets.js';
import { triggerInteraction } from './gameplay/interaction.js';
import { useGuardianAbility as useAbilityCore } from './gameplay/abilities.js';
import { selectGameEnding as selectEndingCore } from './gameplay/story.js';
import { updateStarHUD, showToast, markTutorialStep, dismissTutorial } from './ui/hud.js';
import { openDialogueBox, advanceDialogue } from './ui/dialogue.js';
import {
  renderPauseJournal,
  togglePauseModal,
  resumeGame,
  switchPauseTab,
  fastTravelToRegion as fastTravelCore,
  returnToSummit as returnToSummitCore,
  applyQualityPreset,
  updateSettingsFromUI as updateSettingsCore,
  updatePlayerName
} from './ui/journal.js';
import { initQuality, getStoredQualityPreset } from './core/quality.js';
import {
  openConceptStudioModal,
  closeConceptStudioModal,
  onChangeConceptSubject,
  drawProceduralConceptPlate
} from './ui/conceptStudio.js';
import {
  togglePhotoMode,
  capturePostcardScreenshot as capturePostcardCore,
  cycleTimeAndWeather as cycleWeatherCore,
  toggleCreditsModal,
  applyWeatherPreset
} from './ui/photoMode.js';

// Setup control event hooks
registerControlHandlers({
  tutorialStep: markTutorialStep,
  advanceDialogue: advanceDialogue,
  triggerInteraction: triggerInteraction,
  togglePause: togglePauseModal,
  togglePhoto: togglePhotoMode,
  useAbility: (type) => useAbilityCore(type, player, syncPlayerCamera),
  startNewGame: startNewGameFromTitle
});

export function startGameFromTitle() {
  const nameInput = document.getElementById('player-name-input');
  if (nameInput && nameInput.value.trim()) {
    STATE.playerName = nameInput.value.trim();
  }
  const pauseName = document.getElementById('pause-name-input');
  if (pauseName) pauseName.value = STATE.playerName;

  AudioEngine.init();
  STATE.started = true;
  STATE.paused = false;
  player.yaw = 0;
  player.pitch = 0.06;
  syncPlayerCamera(0);

  const titleScreen = document.getElementById('title-screen');
  if (titleScreen) {
    titleScreen.classList.add('hidden');
    titleScreen.classList.remove('flex');
    titleScreen.style.display = 'none';
  }
  const hud = document.getElementById('hud-layer');
  if (hud) {
    hud.classList.remove('hidden');
    hud.classList.add('flex');
  }
  updateStarHUD();

  const n = getPlayerName();
  openDialogueBox({
    speaker: 'The Sky-Hill Breeze',
    lines: [
      `Welcome above the cloud sea, ${n}. Warm sunlight shines from behind your left shoulder, and the wind ripples through the clover toward the summit.`,
      `Ten quiet stars are scattered among the wildflowers and creatures on this hill, ${n}; find them and touch the sleeping Guardian’s hand to wake it.`
    ]
  });
}

export function startNewGameFromTitle() {
  resetGameState();
  player.pos.set(0, getHillHeight(0, 13.5), 13.5);
  player.yaw = 0;
  player.pitch = 0.06;
  syncPlayerCamera(0);
  startGameFromTitle();
}

export function handleLoadGame(fromTitle = false) {
  loadGameProgress(
    (success) => {
      if (success) {
        if (STATE.playerPosition) {
          player.pos.set(STATE.playerPosition.x, STATE.playerPosition.y, STATE.playerPosition.z);
        }
        applyWeatherPreset(STATE.weatherIndex, sunLight, false);
        camera.fov = STATE.fov;
        camera.updateProjectionMatrix();
        if (STATE.guardianAwakened && guardianLeftEye && guardianRightEye) {
          guardianLeftEye.material.color.setHex(0xfde047);
          guardianRightEye.material.color.setHex(0xfde047);
        }
        if (fromTitle) startGameFromTitle();
      } else {
        if (fromTitle) startNewGameFromTitle();
      }
    },
    showToast,
    fromTitle
  );
}

export function handleToggleAudioMute() {
  const btn = document.getElementById('hud-mute-btn');
  AudioEngine.toggleMute(btn);
}

export function handleFastTravel(target) {
  fastTravelCore(target, player, syncPlayerCamera, detectCurrentWorldRegion);
}

export function handleReturnToSummit() {
  returnToSummitCore(player, syncPlayerCamera, detectCurrentWorldRegion);
}

export function handleUseGuardianAbility(type) {
  useAbilityCore(type, player, syncPlayerCamera);
}

export function handleSelectGameEnding(code) {
  selectEndingCore(code, player, syncPlayerCamera);
}

export function handleCapturePostcard() {
  capturePostcardCore(renderer, scene, camera, canvas, composer);
}

export function handleCycleWeather() {
  cycleWeatherCore(sunLight);
}

export function handleUpdateSettings() {
  updateSettingsCore(camera);
}

export function handleSaveProgress(silent = false) {
  saveGameProgress(showToast, silent);
}

const UI_ACTIONS = Object.freeze({
  advanceDialogue,
  applyQualityPreset,
  capturePostcardScreenshot: handleCapturePostcard,
  closeConceptStudioModal,
  cycleTimeAndWeather: handleCycleWeather,
  dismissTutorial,
  fastTravelToRegion: handleFastTravel,
  loadGameProgress: handleLoadGame,
  onChangeConceptSubject,
  openConceptStudioModal,
  resumeGame,
  returnToSummit: handleReturnToSummit,
  saveGameProgress: handleSaveProgress,
  selectGameEnding: handleSelectGameEnding,
  startNewGameFromTitle,
  switchPauseTab,
  toggleAudioMute: handleToggleAudioMute,
  toggleCreditsModal,
  toggleGlider,
  togglePauseModal,
  togglePhotoMode,
  triggerInteraction,
  updateSettingsFromUI: handleUpdateSettings,
  updatePlayerName,
  useGuardianAbility: handleUseGuardianAbility
});

// Use event delegation for the static UI, keeping behavior out of HTML attributes.
function dispatchUIAction(event) {
  const control = event.target.closest('[data-action]');
  if (!control) return;

  const action = UI_ACTIONS[control.dataset.action];
  if (typeof action !== 'function') return;

  const rawArgument = control.dataset.actionArg;
  const argument = rawArgument === 'true' ? true : rawArgument === 'false' ? false : rawArgument;
  action(argument);
}

document.addEventListener('click', dispatchUIAction);
document.addEventListener('change', dispatchUIAction);

// Keep the small compatibility surface used by keyboard controls and runtime modules.
Object.assign(window, {
  renderer,
  composer,
  startGameFromTitle,
  startNewGameFromTitle,
  loadGameProgress: () => handleLoadGame(true),
  saveGameProgress: handleSaveProgress,
  togglePauseModal,
  toggleAudioMute: handleToggleAudioMute,
  triggerInteraction,
  dismissTutorial,
  advanceDialogue,
  openConceptStudioModal,
  closeConceptStudioModal,
  switchPauseTab,
  applyQualityPreset,
  updateSettingsFromUI: handleUpdateSettings,
  updatePlayerName,
  returnToSummit: handleReturnToSummit,
  resumeGame,
  onChangeConceptSubject,
  useGuardianAbility: handleUseGuardianAbility,
  cycleTimeAndWeather: handleCycleWeather,
  togglePhotoMode,
  capturePostcardScreenshot: handleCapturePostcard,
  toggleCreditsModal,
  toggleGlider,
  selectGameEnding: handleSelectGameEnding,
  fastTravelToRegion: handleFastTravel
});

const clock = new THREE.Clock();
const PHYSICS_STEP = 1 / 60;
let physicsAccumulator = 0;
let devStatsTimer = 0;
let devStatsFrames = 0;

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.1);
  const elapsed = clock.getElapsedTime();

  WindSystem.update(dt, elapsed);
  physicsAccumulator = Math.min(physicsAccumulator + dt, 0.25);
  while (physicsAccumulator >= PHYSICS_STEP) {
    updatePlayerPhysics(PHYSICS_STEP);
    physicsAccumulator -= PHYSICS_STEP;
  }
  if (!STATE.playerPosition) STATE.playerPosition = { x: 0, y: 0, z: 0 };
  STATE.playerPosition.x = player.pos.x;
  STATE.playerPosition.y = player.pos.y;
  STATE.playerPosition.z = player.pos.z;

  // Update shader uniforms
  grassUniforms.uTime.value = elapsed;
  grassUniforms.uWindStrength.value = WindSystem.strength;
  cloudCustomUniforms.uTime.value = elapsed;
  skyDomeUniforms.uTime.value = elapsed;
  terrainCustomUniforms.uTime.value = elapsed;

  // Update object animations
  updateHorizonAnimations(dt, elapsed, WindSystem.strength);
  updateGuardianAnimations(dt, elapsed, WindSystem.strength, WindSystem.wavePhase);
  updateSecretsAnimations(dt, elapsed, WindSystem.strength, player.pos);
  updateWildlifeAnimations(dt, elapsed, WindSystem.strength);

  if (!STATE.started) {
    const orbitAngle = elapsed * 0.08;
    camera.up.set(0, 1, 0);
    camera.rotation.order = 'YXZ';
    camera.position.set(Math.sin(orbitAngle) * 18, 15.2, Math.cos(orbitAngle) * 18);
    camera.rotation.set(-0.11, orbitAngle, 0, 'YXZ');
  }

  // Reset render metrics per frame, then render via post-processing composer
  renderer.info.reset();
  composer.render(dt);
  updateAdaptiveDPR(dt);

  // Dev-only stats readout (once per second when ?stats is in URL)
  if (import.meta.env.DEV && location.search.includes('stats')) {
    devStatsTimer += dt;
    devStatsFrames++;
    if (location.search.includes('autostart') && !STATE.started && elapsed > 3.5) {
      startGameFromTitle();
    }
    if (devStatsTimer >= 1.0) {
      const fps = Math.round(devStatsFrames / devStatsTimer);
      const calls = renderer.info.render.calls;
      const tris = renderer.info.render.triangles;
      const mode = STATE.started ? 'Hilltop' : 'Title';
      console.log(`[SG Stats] [${mode}] FPS: ${fps} | Draw Calls: ${calls} | Triangles: ${tris.toLocaleString()}`);
      devStatsTimer = 0;
      devStatsFrames = 0;
    }
  }
}

window.addEventListener('DOMContentLoaded', () => {
  buildSculptedIslandsAndBridges();
  buildDistantHorizonLandmarks();
  buildGuardianRobot();
  buildAllSecretsOnHill();
  buildLivingWildlife();
  initControls(player, syncPlayerCamera);
  drawProceduralConceptPlate('guardian');

  // Initialize graphics quality: applies manual preference or runs detect-gpu
  const initialPreset = getStoredQualityPreset() || 'high';
  applyQualityPreset(initialPreset, false, false);
  initQuality();

  animate();
});
