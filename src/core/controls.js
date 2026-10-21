import * as THREE from 'three';
import { canvas, camera } from './renderer.js';
import { STATE } from '../config/state.js';

export const keys = {};
export let isMouseDragging = false;
export const touchJoyVec = { x: 0, y: 0 };
export let touchRunActive = false;
export let touchJumpQueued = false;
export let touchGliderQueued = false;

let gamepadInteractLatch = false;

// Callbacks registered from other modules
let onTutorialStep = null;
let onAdvanceDialogue = null;
let OnTriggerInteraction = null;
let onTogglePause = null;
let onTogglePhoto = null;
let onUseAbility = null;
let onStartNewGame = null;

export function registerControlHandlers({
  tutorialStep,
  advanceDialogue,
  triggerInteraction,
  togglePause,
  togglePhoto,
  useAbility,
  startNewGame
}) {
  onTutorialStep = tutorialStep;
  onAdvanceDialogue = advanceDialogue;
  OnTriggerInteraction = triggerInteraction;
  onTogglePause = togglePause;
  onTogglePhoto = togglePhoto;
  onUseAbility = useAbility;
  onStartNewGame = startNewGame;
}

export function initControls(player, syncCameraFn) {
  window.addEventListener('blur', () => {
    isMouseDragging = false;
  });

  window.addEventListener('keydown', (e) => {
    if (document.activeElement && document.activeElement.tagName === 'INPUT') {
      if (e.key === 'Enter' && !STATE.started && onStartNewGame) onStartNewGame();
      return;
    }
    keys[e.code] = true;

    if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
      if (onTutorialStep) onTutorialStep('move');
    }
    if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
      if (onTutorialStep) onTutorialStep('run');
    }
    if (e.code === 'Space') {
      if (STATE.started && !STATE.paused && !STATE.inDialogue) e.preventDefault();
      if (onTutorialStep) onTutorialStep('run');
    }
    if (e.code === 'KeyE') {
      e.preventDefault();
      if (STATE.inDialogue) {
        if (onAdvanceDialogue) onAdvanceDialogue();
      } else if (STATE.started && !STATE.paused) {
        if (OnTriggerInteraction) OnTriggerInteraction();
      }
    }
    if (e.code === 'KeyM' && STATE.started && !STATE.inDialogue && onTogglePause) onTogglePause('map');
    if ((e.code === 'KeyO' || e.code === 'KeyH') && STATE.started && !STATE.inDialogue && !STATE.paused && onTogglePhoto) onTogglePhoto();
    if (e.code === 'Digit1' && onUseAbility) onUseAbility('pulse');
    if (e.code === 'Digit2' && onUseAbility) onUseAbility('wind');
    if (e.code === 'Digit3' && onUseAbility) onUseAbility('bloom');
    if (e.code === 'Digit5' && onUseAbility) onUseAbility('dream');
    if (e.code === 'Escape' || e.code === 'KeyP') {
      if (STATE.photoMode && onTogglePhoto) onTogglePhoto();
      else if (STATE.started && onTogglePause) onTogglePause('journal');
    }
  });

  window.addEventListener('keyup', (e) => {
    keys[e.code] = false;
  });

  canvas.addEventListener('mousedown', () => {
    if (!STATE.started || STATE.paused || STATE.inDialogue) return;
    isMouseDragging = true;
    if (!STATE.isTouchDevice && canvas.requestPointerLock) {
      try { canvas.requestPointerLock(); } catch (err) {}
    }
  });

  window.addEventListener('mouseup', () => {
    isMouseDragging = false;
  });

  window.addEventListener('mousemove', (e) => {
    if (!STATE.started || STATE.paused || STATE.inDialogue) return;
    if (document.pointerLockElement === canvas || isMouseDragging) {
      const rawX = e.movementX || 0;
      const rawY = e.movementY || 0;
      if (Math.abs(rawX) > 160 || Math.abs(rawY) > 160) return;
      const moveX = THREE.MathUtils.clamp(rawX, -70, 70);
      const moveY = THREE.MathUtils.clamp(rawY, -70, 70);

      const sens = 0.0022 * STATE.sensitivity;
      const ySign = STATE.invertY ? 1 : -1;
      player.yaw -= moveX * sens;
      player.pitch = THREE.MathUtils.clamp(player.pitch + ySign * moveY * sens, -1.2, 1.2);
      syncCameraFn(0);
      if (onTutorialStep) onTutorialStep('look');
    }
  });

  setupTouchControls(player, syncCameraFn);
}

export function setupTouchControls(player, syncCameraFn) {
  const tc = document.getElementById('touch-controls');
  if (STATE.isTouchDevice || STATE.forceTouchUI) {
    tc.classList.remove('hidden');
    tc.classList.add('flex');
  }

  const joyZone = document.getElementById('joystick-zone');
  const joyKnob = document.getElementById('joystick-knob');
  if (!joyZone || !joyKnob) return;
  let joyTouchId = null;

  joyZone.addEventListener('touchstart', (e) => {
    e.preventDefault();
    const t = e.changedTouches[0];
    joyTouchId = t.identifier;
    updateJoystickTouch(t);
  }, { passive: false });

  joyZone.addEventListener('touchmove', (e) => {
    e.preventDefault();
    for (let i = 0; i < e.changedTouches.length; i++) {
      if (e.changedTouches[i].identifier === joyTouchId) {
        updateJoystickTouch(e.changedTouches[i]);
      }
    }
  }, { passive: false });

  const resetJoy = () => {
    joyTouchId = null;
    touchJoyVec.x = 0;
    touchJoyVec.y = 0;
    joyKnob.style.transform = 'translate(0px, 0px)';
  };
  joyZone.addEventListener('touchend', resetJoy);
  joyZone.addEventListener('touchcancel', resetJoy);

  function updateJoystickTouch(touch) {
    const rect = joyZone.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const maxR = rect.width * 0.38;
    let dx = touch.clientX - cx;
    let dy = touch.clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > maxR) {
      dx = (dx / dist) * maxR;
      dy = (dy / dist) * maxR;
    }
    joyKnob.style.transform = `translate(${dx}px, ${dy}px)`;
    touchJoyVec.x = dx / maxR;
    touchJoyVec.y = dy / maxR;
    if (onTutorialStep) onTutorialStep('move');
  }

  let lookTouchId = null;
  let lastLookX = 0;
  let lastLookY = 0;
  canvas.addEventListener('touchstart', (e) => {
    if (!STATE.started || STATE.paused || STATE.inDialogue) return;
    const t = e.changedTouches[0];
    lookTouchId = t.identifier;
    lastLookX = t.clientX;
    lastLookY = t.clientY;
  }, { passive: true });

  canvas.addEventListener('touchmove', (e) => {
    if (!STATE.started || STATE.paused || STATE.inDialogue) return;
    for (let i = 0; i < e.changedTouches.length; i++) {
      const t = e.changedTouches[i];
      if (t.identifier === lookTouchId) {
        const dx = THREE.MathUtils.clamp(t.clientX - lastLookX, -60, 60);
        const dy = THREE.MathUtils.clamp(t.clientY - lastLookY, -60, 60);
        lastLookX = t.clientX;
        lastLookY = t.clientY;
        const sens = 0.0042 * STATE.sensitivity;
        const ySign = STATE.invertY ? 1 : -1;
        player.yaw -= dx * sens;
        player.pitch = THREE.MathUtils.clamp(player.pitch + ySign * dy * sens, -1.2, 1.2);
        syncCameraFn(0);
        if (onTutorialStep) onTutorialStep('look');
      }
    }
  }, { passive: true });

  const runBtn = document.getElementById('touch-btn-run');
  const jumpBtn = document.getElementById('touch-btn-jump');
  const gliderBtn = document.getElementById('touch-btn-glider');
  if (runBtn) {
    runBtn.addEventListener('touchstart', (e) => {
      e.preventDefault();
      touchRunActive = !touchRunActive;
      runBtn.classList.toggle('bg-amber-500/40', touchRunActive);
    });
  }
  if (jumpBtn) {
    jumpBtn.addEventListener('touchstart', (e) => {
      e.preventDefault();
      touchJumpQueued = true;
    });
  }
  if (gliderBtn) {
    gliderBtn.addEventListener('touchstart', (e) => {
      e.preventDefault();
      touchGliderQueued = true;
    });
  }
}

export function consumeTouchJump() {
  const queued = touchJumpQueued;
  touchJumpQueued = false;
  return queued;
}

export function consumeTouchGlider() {
  const queued = touchGliderQueued;
  touchGliderQueued = false;
  return queued;
}

export function handleGamepadInput(dt, player) {
  const pads = navigator.getGamepads ? navigator.getGamepads() : [];
  const gp = pads && pads[0];
  let gpMoveRight = 0;
  let gpMoveForward = 0;
  let gpJump = false;

  if (gp) {
    if (Math.abs(gp.axes[0]) > 0.15) gpMoveRight += gp.axes[0];
    if (Math.abs(gp.axes[1]) > 0.15) gpMoveForward -= gp.axes[1];
    if (Math.abs(gp.axes[2]) > 0.15) player.yaw -= gp.axes[2] * 2.1 * dt * STATE.sensitivity;
    if (Math.abs(gp.axes[3]) > 0.15) {
      const ySign = STATE.invertY ? 1 : -1;
      player.pitch = THREE.MathUtils.clamp(player.pitch + ySign * gp.axes[3] * 1.7 * dt * STATE.sensitivity, -1.2, 1.2);
    }
    if (gp.buttons[0] && gp.buttons[0].pressed) gpJump = true;
    if (gp.buttons[2] && gp.buttons[2].pressed) {
      if (!gamepadInteractLatch) {
        gamepadInteractLatch = true;
        if (OnTriggerInteraction) OnTriggerInteraction();
      }
    } else {
      gamepadInteractLatch = false;
    }
  }

  return { gpMoveRight, gpMoveForward, gpJump };
}
