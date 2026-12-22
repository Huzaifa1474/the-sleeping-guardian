import { STATE, getPlayerName, saveGameProgress } from '../config/state.js';
import { SECRETS, GUARDIAN_MEMORIES } from '../config/constants.js';
import { getHillHeight } from '../world/terrain.js';
import { buildGrassAndFlowers } from '../world/grass.js';
import { buildVolumetricCloudSea } from '../world/clouds.js';
import { updateStarHUD, showToast } from './hud.js';

export function renderPauseJournal() {
  const starsGrid = document.getElementById('journal-stars-grid');
  if (starsGrid) {
    starsGrid.innerHTML = '';
    SECRETS.forEach((s) => {
      const card = document.createElement('div');
      card.className = `p-3.5 rounded-2xl border ${s.found ? 'bg-amber-400/15 border-amber-300/40' : 'bg-slate-900/60 border-white/10'}`;
      card.innerHTML = `
        <div class="flex items-center justify-between">
          <span class="text-xs font-bold ${s.found ? 'text-amber-200' : 'text-slate-300'}">${s.title}</span>
          <span class="text-[11px] px-2 py-0.5 rounded-full ${s.found ? 'bg-amber-300 text-slate-900 font-semibold' : 'bg-slate-800 text-slate-400'}">
            ${s.found ? '★ Lit' : 'Unfound'}
          </span>
        </div>
        <div class="text-[11px] text-sky-200/80 mt-0.5">${s.region}</div>
        <p class="text-xs text-slate-300 mt-1">${s.desc}</p>
      `;
      starsGrid.appendChild(card);
    });
  }

  const memGrid = document.getElementById('journal-memories-grid');
  if (memGrid) {
    memGrid.innerHTML = '';
    GUARDIAN_MEMORIES.forEach((m) => {
      const unlocked = !!STATE.memoriesFound[m.id];
      const card = document.createElement('div');
      card.className = `p-3.5 rounded-2xl border ${unlocked ? 'bg-purple-400/15 border-purple-300/40' : 'bg-slate-900/60 border-white/10 opacity-70'}`;
      card.innerHTML = `
        <div class="text-xs font-bold ${unlocked ? 'text-purple-200' : 'text-slate-400'}">${m.title}</div>
        <p class="text-xs text-slate-300 mt-1">${unlocked ? m.desc : 'Explore the floating islands and help the hilltop friends to awaken this memory.'}</p>
      `;
      memGrid.appendChild(card);
    });
  }
}

export function togglePauseModal(defaultTab = 'journal') {
  STATE.paused = !STATE.paused;
  if (STATE.paused && document.pointerLockElement && document.exitPointerLock) {
    try { document.exitPointerLock(); } catch (e) {}
  }
  const modal = document.getElementById('pause-modal');
  if (modal) modal.classList.toggle('hidden', !STATE.paused);
  if (STATE.paused) {
    renderPauseJournal();
    switchPauseTab(defaultTab);
  }
}

export function resumeGame() {
  STATE.paused = false;
  const modal = document.getElementById('pause-modal');
  if (modal) modal.classList.add('hidden');
}

export const QUALITY_STORAGE_KEY = 'sleeping_guardian_quality_preset';

export function updateQualityUI(preset) {
  const presets = ['low', 'medium', 'high', 'ultra'];
  presets.forEach((p) => {
    const btn = document.getElementById(`quality-btn-${p}`);
    if (btn) {
      if (p === preset) {
        btn.className = 'px-2.5 py-1.5 rounded-lg bg-amber-400/25 border border-amber-300/40 text-xs text-amber-100 cursor-pointer font-semibold';
      } else {
        btn.className = 'px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 cursor-pointer';
      }
    }
  });
}

export function switchPauseTab(tabName) {
  ['journal', 'memories', 'map', 'settings'].forEach((t) => {
    const tabEl = document.getElementById(`pause-tab-${t}`);
    if (tabEl) tabEl.classList.toggle('hidden', t !== tabName);
    const btn = document.getElementById(`tab-btn-${t}`);
    if (btn) {
      btn.className = (t === tabName)
        ? 'px-4 py-2 rounded-xl text-xs font-semibold bg-amber-400/25 text-amber-200 border border-amber-300/40 cursor-pointer'
        : 'px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800/70 text-slate-200 border border-white/10 cursor-pointer';
    }
  });
  if (tabName === 'settings') {
    let current = 'high';
    try {
      current = localStorage.getItem(QUALITY_STORAGE_KEY) || 'high';
    } catch (e) {}
    updateQualityUI(current);
  }
}

export function fastTravelToRegion(target, player, syncCameraFn, detectRegionFn) {
  STATE.inDreamWorld = false;
  if (target === 'hilltop') player.pos.set(0, getHillHeight(0, 12), 12);
  else if (target === 'forest') player.pos.set(-33, getHillHeight(-33, 2), 2);
  else if (target === 'windmills') player.pos.set(31, getHillHeight(31, 2), 2);
  else if (target === 'observatory') player.pos.set(-20, getHillHeight(-20, -28), -28);
  else if (target === 'village') player.pos.set(21, getHillHeight(21, -28), -28);
  else if (target === 'lighthouse') player.pos.set(-30, getHillHeight(-30, 36), 36);
  else if (target === 'conservatory') player.pos.set(30, getHillHeight(30, 36), 36);
  else if (target === 'docks') player.pos.set(0, getHillHeight(0, -52), -52);
  else if (target === 'pagoda') player.pos.set(0, getHillHeight(0, 56), 56);
  else if (target === 'dream') {
    if (!STATE.guardianAwakened) {
      showToast('✦ The Dream Sanctuary opens after the Guardian awakens. ✦');
      return;
    }
    STATE.inDreamWorld = true;
    STATE.chapter = 5;
    player.pos.set(0, 42.5, 8);
  }
  player.velY = 0;
  player.pitch = 0.05;
  if (syncCameraFn) syncCameraFn(0);
  resumeGame();
  if (detectRegionFn) detectRegionFn();
  showToast(`✦ Traveled to ${STATE.currentRegion} ✦`);
}

export function returnToSummit(player, syncCameraFn, detectRegionFn) {
  fastTravelToRegion('hilltop', player, syncCameraFn, detectRegionFn);
}

export function applyQualityPreset(preset, persist = true, showNotification = true) {
  if (persist) {
    try {
      localStorage.setItem(QUALITY_STORAGE_KEY, preset);
    } catch (e) {
      console.warn('Could not save quality preset to localStorage', e);
    }
  }

  if (preset === 'low') {
    buildGrassAndFlowers(20000, 800);
    buildVolumetricCloudSea(260);
  } else if (preset === 'medium') {
    buildGrassAndFlowers(34000, 1400);
    buildVolumetricCloudSea(360);
  } else if (preset === 'high') {
    buildGrassAndFlowers(48000, 2200);
    buildVolumetricCloudSea(560);
  } else {
    buildGrassAndFlowers(72000, 3200);
    buildVolumetricCloudSea(620);
  }

  updateQualityUI(preset);

  if (showNotification) {
    showToast(`Graphics preset set to ${preset.toUpperCase()}`);
  }
}

export function updateSettingsFromUI(camera) {
  const sensInput = document.getElementById('setting-sensitivity');
  const fovInput = document.getElementById('setting-fov');
  const invYInput = document.getElementById('setting-invert-y');
  const redMotInput = document.getElementById('setting-reduced-motion');
  const touchUiInput = document.getElementById('setting-touch-ui');

  if (sensInput) STATE.sensitivity = parseFloat(sensInput.value) || 1.0;
  if (fovInput) STATE.fov = parseInt(fovInput.value, 10) || 58;
  if (invYInput) STATE.invertY = invYInput.checked;
  if (redMotInput) STATE.reducedMotion = redMotInput.checked;
  if (touchUiInput) STATE.forceTouchUI = touchUiInput.checked;

  const sensLabel = document.getElementById('sens-val-label');
  const fovLabel = document.getElementById('fov-val-label');
  if (sensLabel) sensLabel.textContent = `${STATE.sensitivity.toFixed(1)}x`;
  if (fovLabel) fovLabel.textContent = `${STATE.fov}°`;

  if (camera) {
    camera.fov = STATE.fov;
    camera.updateProjectionMatrix();
  }

  saveGameProgress(null, true);

  const tc = document.getElementById('touch-controls');
  if (tc) {
    if (STATE.isTouchDevice || STATE.forceTouchUI) {
      tc.classList.remove('hidden');
      tc.classList.add('flex');
    } else {
      tc.classList.add('hidden');
      tc.classList.remove('flex');
    }
  }
}

export function updatePlayerName() {
  const inp = document.getElementById('pause-name-input');
  if (inp && inp.value.trim()) {
    STATE.playerName = inp.value.trim();
    updateStarHUD();
    showToast(`Traveler name updated to ${STATE.playerName}`);
  }
}
