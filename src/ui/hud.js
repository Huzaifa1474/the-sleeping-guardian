import { STATE, getPlayerName } from '../config/state.js';
import { CHAPTER_NAMES } from '../config/constants.js';

let toastTimer = null;

export function updateStarHUD() {
  const container = document.getElementById('star-pips-container');
  if (container) {
    container.innerHTML = '';
    for (let i = 1; i <= 10; i++) {
      const pip = document.createElement('span');
      const isLit = i <= STATE.starsFoundCount;
      pip.className = `star-pip ${isLit ? 'lit' : 'unlit'}`;
      pip.textContent = '★';
      container.appendChild(pip);
    }
  }
  const countTxt = document.getElementById('star-count-text');
  if (countTxt) countTxt.textContent = `${STATE.starsFoundCount} / 10`;

  const chapEl = document.getElementById('hud-chapter-badge');
  if (chapEl) chapEl.textContent = CHAPTER_NAMES[STATE.chapter] || CHAPTER_NAMES[1];

  const objEl = document.getElementById('hud-quest-objective');
  if (objEl) {
    if (STATE.starsFoundCount < 10) {
      objEl.textContent = `Discover the 10 hilltop stars (${10 - STATE.starsFoundCount} remaining), ${getPlayerName()}, then touch the Guardian’s hand.`;
    } else if (!STATE.guardianAwakened) {
      objEl.textContent = `All 10 stars shine, ${getPlayerName()}! Return to the summit and touch the Guardian’s hand to wake it.`;
    } else if (STATE.windmillsRepaired < 3) {
      objEl.textContent = `Explore the eastern Windmill Valley (${STATE.windmillsRepaired}/3 windmills turning) and the Whispering Forest.`;
    } else {
      objEl.textContent = `Visit the Observatory, Cloud Village, or press Key 5 to enter the Guardian’s Dream Sanctuary.`;
    }
  }
}

export function showToast(msg) {
  const t = document.getElementById('toast-banner');
  if (!t) return;
  t.textContent = msg;
  t.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.add('hidden'), 4200);
}

export function markTutorialStep(step) {
  if (STATE.tutorialSteps[step]) return;
  STATE.tutorialSteps[step] = true;
  const el = document.getElementById(`tut-${step}`);
  if (el) {
    el.classList.add('text-emerald-300', 'line-through', 'opacity-75');
    el.innerHTML = el.innerHTML.replace('○', '✓');
  }
  if (STATE.tutorialSteps.move && STATE.tutorialSteps.look && STATE.tutorialSteps.run && STATE.tutorialSteps.interact) {
    setTimeout(dismissTutorial, 1800);
  }
}

export function dismissTutorial() {
  const b = document.getElementById('tutorial-banner');
  if (b) b.classList.add('hidden');
}
