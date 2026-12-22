import { STATE, getPlayerName } from '../config/state.js';
import { WEATHER_PRESETS } from '../config/constants.js';
import { skyDomeUniforms } from '../world/sky.js';
import { cloudCustomUniforms } from '../world/clouds.js';
import { showToast } from './hud.js';

export function togglePhotoMode() {
  STATE.photoMode = !STATE.photoMode;
  const hudEl = document.getElementById('hud-layer');
  const reticleEl = document.getElementById('reticle');
  const photoBarEl = document.getElementById('photo-mode-bar');

  if (hudEl) hudEl.classList.toggle('hidden', STATE.photoMode);
  if (reticleEl) reticleEl.classList.toggle('hidden', STATE.photoMode);
  if (photoBarEl) photoBarEl.classList.toggle('hidden', !STATE.photoMode);
}

export function capturePostcardScreenshot(renderer, scene, camera, canvas, composer) {
  if (composer) {
    composer.render(0.016);
  } else {
    renderer.render(scene, camera);
  }
  const link = document.createElement('a');
  link.download = `sleeping-guardian-${getPlayerName().toLowerCase()}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
  showToast('📷 Saved Sky-Hill Postcard PNG!');
}

export function applyWeatherPreset(index, sunLight, notify = true) {
  STATE.weatherIndex = ((index % WEATHER_PRESETS.length) + WEATHER_PRESETS.length) % WEATHER_PRESETS.length;
  const p = WEATHER_PRESETS[STATE.weatherIndex];
  skyDomeUniforms.uTopColor.value.setHex(p.top);
  skyDomeUniforms.uMidColor.value.setHex(p.mid);
  skyDomeUniforms.uHorizonColor.value.setHex(p.hor);
  cloudCustomUniforms.uCrownColor.value.setHex(p.cloudCrown);
  cloudCustomUniforms.uSunHighlight.value.setHex(p.cloudSun);
  cloudCustomUniforms.uMidLavender.value.setHex(p.cloudLav);
  cloudCustomUniforms.uShadowBlue.value.setHex(p.cloudMid);
  cloudCustomUniforms.uDeepShadow.value.setHex(p.cloudDeep);
  if (sunLight) sunLight.intensity = p.sunInt;
  const btn = document.getElementById('hud-weather-btn');
  if (btn) btn.textContent = p.name;
  if (notify) showToast(`Sky changed to ${p.name}`);
}

export function cycleTimeAndWeather(sunLight) {
  applyWeatherPreset(STATE.weatherIndex + 1, sunLight);
}

export function toggleCreditsModal() {
  const modal = document.getElementById('credits-modal');
  if (modal) modal.classList.toggle('hidden');
}
