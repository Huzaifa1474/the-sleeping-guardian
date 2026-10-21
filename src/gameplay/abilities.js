import { STATE, getPlayerName } from '../config/state.js';
import { SECRETS } from '../config/constants.js';
import { AudioEngine } from '../core/audio.js';
import { WindSystem } from '../world/wind.js';
import { getHillHeight } from '../world/terrain.js';
import { showToast, updateStarHUD } from '../ui/hud.js';

export function useGuardianAbility(type, player, syncCameraFn) {
  if (!STATE.started) return;
  const n = getPlayerName();

  if (type === 'pulse') {
    const nextUnfound = SECRETS.find(s => !s.found && s.isCoreStar) || SECRETS.find(s => !s.found);
    AudioEngine.playStarChime();
    if (nextUnfound) {
      showToast(`✦ Starlight Guide points toward: ${nextUnfound.title} (${nextUnfound.region}) ✦`);
    } else {
      showToast(`✦ Every star and secret across the cloud sea is shining brightly, ${n}! ✦`);
    }
  } else if (type === 'wind') {
    WindSystem.gustBoost = 0.88;
    AudioEngine.playSoftNote(392, 1.4, 0.06);
    showToast(`🍃 A warm gust ripples through the shader grass and windmills, ${n}.`);
  } else if (type === 'bloom') {
    AudioEngine.playStarChime();
    showToast(`🌸 Golden wildflowers blossom around your footsteps, ${n}.`);
  } else if (type === 'dream') {
    STATE.inDreamWorld = !STATE.inDreamWorld;
    if (STATE.inDreamWorld) {
      STATE.chapter = 5;
      player.pos.set(0, 42.5, 8);
      player.yaw = 0;
      player.pitch = 0;
      showToast(`🌙 Entered the Guardian’s Dream Sanctuary, ${n}.`);
    } else {
      player.pos.set(0, getHillHeight(0, 10), 10);
      showToast(`☀️ Returned to the Sunlit Hilltop, ${n}.`);
    }
    if (syncCameraFn) syncCameraFn(0);
    updateStarHUD();
  }
}
