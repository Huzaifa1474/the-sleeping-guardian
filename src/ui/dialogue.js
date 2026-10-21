import { STATE } from '../config/state.js';
import { AudioEngine } from '../core/audio.js';

let currentDialogueQueue = [];
let currentDialogueIndex = 0;
let currentDialogueCallback = null;

export function openDialogueBox({ speaker, lines, onComplete }) {
  STATE.inDialogue = true;
  if (document.pointerLockElement && document.exitPointerLock) {
    try { document.exitPointerLock(); } catch (e) {}
  }
  currentDialogueQueue = lines;
  currentDialogueIndex = 0;
  currentDialogueCallback = onComplete || null;

  document.getElementById('dialogue-speaker').textContent = speaker;
  document.getElementById('dialogue-modal').classList.remove('hidden');
  renderCurrentDialogueLine();
}

export function renderCurrentDialogueLine() {
  const line = currentDialogueQueue[currentDialogueIndex] || '';
  document.getElementById('dialogue-text').textContent = line;
  document.getElementById('dialogue-step-badge').textContent = `${currentDialogueIndex + 1} / ${currentDialogueQueue.length}`;
  AudioEngine.playSoftNote(440 + currentDialogueIndex * 40, 0.5, 0.03);
}

export function advanceDialogue() {
  if (!STATE.inDialogue) return;
  currentDialogueIndex++;
  if (currentDialogueIndex < currentDialogueQueue.length) {
    renderCurrentDialogueLine();
  } else {
    document.getElementById('dialogue-modal').classList.add('hidden');
    STATE.inDialogue = false;
    if (currentDialogueCallback) {
      const cb = currentDialogueCallback;
      currentDialogueCallback = null;
      cb();
    }
  }
}
