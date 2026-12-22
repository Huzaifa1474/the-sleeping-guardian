import { STATE, getPlayerName, unlockGuardianMemory, saveGameProgress } from '../config/state.js';
import { AudioEngine } from '../core/audio.js';
import { updateStarHUD, showToast } from '../ui/hud.js';
import { openDialogueBox } from '../ui/dialogue.js';
import { guardianLeftEye, guardianRightEye, guardianCoreGlow } from '../world/guardian.js';
import { getHillHeight } from '../world/terrain.js';

export function awakenTheGuardian() {
  if (STATE.guardianAwakened || STATE.starsFoundCount < 10) {
    return;
  }
  STATE.guardianAwakened = true;
  STATE.chapter = Math.max(STATE.chapter, 2);
  unlockGuardianMemory(8, showToast);
  AudioEngine.playGuardianAwakenChord();
  updateStarHUD();

  if (guardianLeftEye && guardianRightEye) {
    guardianLeftEye.material.color.setHex(0xfde047);
    guardianRightEye.material.color.setHex(0xfde047);
  }
  if (guardianCoreGlow) {
    guardianCoreGlow.material.color.setHex(0xfef08a);
  }

  const n = getPlayerName();
  openDialogueBox({
    speaker: 'The Awakened Guardian',
    lines: [
      `Slowly, a warm golden light blooms behind the robot’s round lenses. Mossy shoulders rise with a deep, peaceful breath as its eyelids lift, ${n}.`,
      `“Hello, ${n}…” a gentle, resonant voice hums like wind chimes. “I dreamed of the plane, the fox, the rose, and your footsteps in the clover.”`,
      `“Now that I am awake, ${n}, the stone bridges to the Whispering Forest, Windmill Valley, Observatory, and Dream Sanctuary are open to us.”`
    ]
  });
  saveGameProgress(showToast, true);
}

export function selectGameEnding(code, player, syncCameraFn) {
  if (!STATE.guardianAwakened || !STATE.inDreamWorld || !['A', 'B', 'C', 'D'].includes(code)) {
    showToast('✦ The Guardian’s dream is not ready for this choice yet. ✦');
    return;
  }
  const endingModal = document.getElementById('ending-modal');
  if (endingModal) endingModal.classList.add('hidden');
  STATE.endingChosen = code;
  STATE.inDreamWorld = false;
  player.pos.set(0, getHillHeight(0, 8), 8);
  player.yaw = 0;
  player.pitch = 0.08;
  if (syncCameraFn) syncCameraFn(0);
  AudioEngine.playGuardianAwakenChord();

  const n = getPlayerName();
  const endings = {
    A: [
      `You and the Guardian return to the sunlit summit, ${n}. Its warm golden eyes watch over the fox, the sheep, and the wildflowers.`,
      `“I will stay right here on our hill, ${n},” the Guardian hums softly. “As long as the wind blows, no traveler will ever feel alone.”`
    ],
    B: [
      `The Guardian weaves a shimmering road of cumulus clouds toward the distant horizon, ${n}, ready to seek its long-lost makers.`,
      `Before stepping onto the sky-bridge, it ties a small piece of its red ribbon to your biplane, ${n}, promising to return with stories of the stars.`
    ],
    C: [
      `The Guardian kneels in the clover and shares its warm starlight core with the soil, ${n}. Thousands of luminous flowers burst into bloom across every island.`,
      `Though its stone shell becomes a living garden, ${n}, its voice still sings in every rustling leaf and wind chime.`
    ],
    D: [
      `The Guardian stands gently beside you, ${n}, tending the windmills and cloud gardens without sorrow or slumber.`,
      `“Waiting is no longer heavy when we help the living world grow together, ${n}.”`
    ]
  };

  openDialogueBox({
    speaker: `Ending ${code} • A Quiet Promise`,
    lines: endings[code] || endings.A
  });
  saveGameProgress(showToast, true);
}
