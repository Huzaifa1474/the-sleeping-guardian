import { SECRETS, GUARDIAN_MEMORIES } from './constants.js';

export const STATE = {
  started: false,
  paused: false,
  inDialogue: false,
  photoMode: false,
  playerName: 'Aria',
  chapter: 1,
  starsFoundCount: 0,
  guardianAwakened: false,
  guardianAwakeningProgress: 0,
  foxVisits: 0,
  foxFollowing: false,
  baobabPulled: false,
  baobabStage: 0,
  windmillsRepaired: 0,
  observatoryRepaired: false,
  villageRestoredCount: 0,
  ruinsSolved: false,
  inDreamWorld: false,
  currentRegion: 'The Sunlit Hilltop',
  weatherIndex: 0,
  sensitivity: 1.0,
  fov: 58,
  invertY: false,
  reducedMotion: false,
  forceTouchUI: false,
  isTouchDevice: typeof window !== 'undefined' && (('ontouchstart' in window) || (navigator.maxTouchPoints > 0)),
  tutorialSteps: { move: false, look: false, run: false, interact: false },
  memoriesFound: {},
  questsCompleted: {},
  endingChosen: null
};

export function getPlayerName() {
  const cleaned = (STATE.playerName || 'Traveler').trim();
  return cleaned.length > 0 ? cleaned : 'Traveler';
}

export function unlockGuardianMemory(memId, showToastCallback) {
  if (!STATE.memoriesFound[memId]) {
    STATE.memoriesFound[memId] = true;
    const m = GUARDIAN_MEMORIES.find(x => x.id === memId);
    if (m && showToastCallback) {
      showToastCallback(`🌙 Unlocked ${m.title}`);
    }
  }
}

export function saveGameProgress(showToastCallback, silent = false) {
  try {
    const data = {
      playerName: STATE.playerName,
      chapter: STATE.chapter,
      starsFoundCount: STATE.starsFoundCount,
      guardianAwakened: STATE.guardianAwakened,
      foxVisits: STATE.foxVisits,
      foxFollowing: STATE.foxFollowing,
      baobabStage: STATE.baobabStage,
      windmillsRepaired: STATE.windmillsRepaired,
      observatoryRepaired: STATE.observatoryRepaired,
      memoriesFound: STATE.memoriesFound,
      questsCompleted: STATE.questsCompleted,
      foundIds: SECRETS.filter(s => s.found).map(s => s.id)
    };
    localStorage.setItem('sleeping_guardian_save_v2', JSON.stringify(data));
    if (!silent && showToastCallback) {
      showToastCallback('💾 Journey saved above the clouds!');
    }
  } catch (e) {
    console.warn('Could not save progress to localStorage', e);
  }
}

export function loadGameProgress(onLoadedCallback, showToastCallback, fromTitle = false) {
  try {
    const raw = localStorage.getItem('sleeping_guardian_save_v2');
    if (!raw) {
      if (fromTitle && onLoadedCallback) onLoadedCallback(false);
      return;
    }
    const data = JSON.parse(raw);
    STATE.playerName = data.playerName || 'Aria';
    STATE.chapter = data.chapter || 1;
    STATE.starsFoundCount = data.starsFoundCount || 0;
    STATE.guardianAwakened = !!data.guardianAwakened;
    STATE.foxVisits = data.foxVisits || 0;
    STATE.foxFollowing = !!data.foxFollowing;
    STATE.baobabStage = data.baobabStage || 0;
    STATE.windmillsRepaired = data.windmillsRepaired || 0;
    STATE.observatoryRepaired = !!data.observatoryRepaired;
    STATE.memoriesFound = data.memoriesFound || {};
    STATE.questsCompleted = data.questsCompleted || {};
    const foundSet = new Set(data.foundIds || []);
    SECRETS.forEach(s => { s.found = foundSet.has(s.id); });

    if (showToastCallback) {
      showToastCallback(`Welcome back to the hill, ${getPlayerName()}!`);
    }
    if (fromTitle && onLoadedCallback) {
      onLoadedCallback(true);
    }
  } catch (e) {
    console.warn('Could not load progress from localStorage', e);
    if (fromTitle && onLoadedCallback) onLoadedCallback(false);
  }
}

export function resetGameState() {
  SECRETS.forEach(s => { s.found = false; });
  STATE.starsFoundCount = 0;
  STATE.chapter = 1;
  STATE.guardianAwakened = false;
  STATE.guardianAwakeningProgress = 0;
  STATE.foxVisits = 0;
  STATE.foxFollowing = false;
  STATE.baobabPulled = false;
  STATE.baobabStage = 0;
  STATE.windmillsRepaired = 0;
  STATE.observatoryRepaired = false;
  STATE.villageRestoredCount = 0;
  STATE.ruinsSolved = false;
  STATE.inDreamWorld = false;
  STATE.memoriesFound = {};
  STATE.questsCompleted = {};
}
