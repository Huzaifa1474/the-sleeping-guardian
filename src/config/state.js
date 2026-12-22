import { z } from 'zod';
import { SECRETS, GUARDIAN_MEMORIES } from './constants.js';

export const SAVE_STORAGE_KEY = 'sleeping_guardian_save_v3';
export const LEGACY_SAVE_KEYS = ['sleeping_guardian_save_v2', 'sleeping_guardian_save_v1', 'sleeping_guardian_save'];

/**
 * Sanitize player names to strictly avoid storing any PII (emails, phone numbers, HTML scripts)
 * and clamp within comfortable display bounds.
 * @param {unknown} name
 * @returns {string}
 */
export function sanitizePlayerName(name) {
  if (typeof name !== 'string') return 'Aria';
  let cleaned = name.trim();
  // Strip email patterns
  cleaned = cleaned.replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, '');
  // Strip sequences of 7+ digits (phone numbers, IDs)
  cleaned = cleaned.replace(/\b\d{7,}\b/g, '');
  // Strip HTML tags and dangerous characters
  cleaned = cleaned.replace(/<[^>]*>/g, '').replace(/[<>{}\\\/]/g, '');
  // Collapse duplicate whitespace
  cleaned = cleaned.replace(/\s+/g, ' ').trim();
  // Limit to max 24 characters
  if (cleaned.length > 24) cleaned = cleaned.slice(0, 24).trim();
  return cleaned.length > 0 ? cleaned : 'Aria';
}

/**
 * Zod Schema for Save Data (Schema Version 3)
 */
export const SaveDataSchema = z.object({
  schemaVersion: z.literal(3),
  playerName: z.string().transform(sanitizePlayerName).default('Aria'),
  chapter: z.number().int().min(1).max(5).default(1),
  starsFoundCount: z.number().int().min(0).max(10).default(0),
  guardianAwakened: z.boolean().default(false),
  foxVisits: z.number().int().min(0).default(0),
  foxFollowing: z.boolean().default(false),
  baobabStage: z.number().int().min(0).max(10).default(0),
  windmillsRepaired: z.number().int().min(0).max(10).default(0),
  observatoryRepaired: z.boolean().default(false),
  baobabPulled: z.boolean().default(false),
  villageRestoredCount: z.number().int().min(0).default(0),
  ruinsSolved: z.boolean().default(false),
  inDreamWorld: z.boolean().default(false),
  endingChosen: z.enum(['A', 'B', 'C', 'D']).nullable().default(null),
  weatherIndex: z.number().int().min(0).max(3).default(0),
  sensitivity: z.number().min(0.3).max(2.5).default(1),
  fov: z.number().int().min(50).max(90).default(58),
  invertY: z.boolean().default(false),
  reducedMotion: z.boolean().default(false),
  forceTouchUI: z.boolean().default(false),
  currentRegion: z.string().default('The Sunlit Hilltop'),
  playerPosition: z.object({ x: z.number(), y: z.number(), z: z.number() }).nullable().default(null),
  memoriesFound: z.record(z.string(), z.boolean()).default({}),
  questsCompleted: z.record(z.string(), z.boolean()).default({}),
  foundIds: z.array(z.string()).default([])
});

/**
 * Migrate unversioned, v1, v2, or legacy save data to Schema Version 3.
 * @param {unknown} rawObj
 * @returns {z.infer<typeof SaveDataSchema>}
 */
export function migrateSaveData(rawObj) {
  if (!rawObj || typeof rawObj !== 'object') {
    throw new Error('Save data is not a valid object');
  }

  const numericFields = ['chapter', 'starsFoundCount', 'foxVisits', 'baobabStage', 'windmillsRepaired', 'villageRestoredCount', 'weatherIndex', 'sensitivity', 'fov'];
  const booleanFields = ['guardianAwakened', 'foxFollowing', 'observatoryRepaired', 'baobabPulled', 'ruinsSolved', 'inDreamWorld', 'invertY', 'reducedMotion', 'forceTouchUI'];
  for (const field of numericFields) {
    if (rawObj[field] !== undefined && (typeof rawObj[field] !== 'number' || !Number.isFinite(rawObj[field]))) {
      throw new Error(`Invalid save field: ${field}`);
    }
  }
  for (const field of booleanFields) {
    if (rawObj[field] !== undefined && typeof rawObj[field] !== 'boolean') {
      throw new Error(`Invalid save field: ${field}`);
    }
  }
  if (rawObj.foundIds !== undefined && !Array.isArray(rawObj.foundIds)) {
    throw new Error('Invalid save field: foundIds');
  }

  // Normalize every older save shape into the current v3 shape.
  const migrated = {
    schemaVersion: 3,
    playerName: sanitizePlayerName(typeof rawObj.playerName === 'string' ? rawObj.playerName : 'Aria'),
    chapter: (typeof rawObj.chapter === 'number' && rawObj.chapter >= 1 && rawObj.chapter <= 5) ? Math.floor(rawObj.chapter) : 1,
    starsFoundCount: typeof rawObj.starsFoundCount === 'number' ? Math.max(0, Math.min(10, Math.floor(rawObj.starsFoundCount))) : 0,
    guardianAwakened: Boolean(rawObj.guardianAwakened),
    foxVisits: typeof rawObj.foxVisits === 'number' ? Math.max(0, Math.floor(rawObj.foxVisits)) : 0,
    foxFollowing: Boolean(rawObj.foxFollowing),
    baobabStage: typeof rawObj.baobabStage === 'number' ? Math.max(0, Math.floor(rawObj.baobabStage)) : 0,
    windmillsRepaired: typeof rawObj.windmillsRepaired === 'number' ? Math.max(0, Math.floor(rawObj.windmillsRepaired)) : 0,
    observatoryRepaired: Boolean(rawObj.observatoryRepaired),
    baobabPulled: Boolean(rawObj.baobabPulled),
    villageRestoredCount: typeof rawObj.villageRestoredCount === 'number' ? Math.max(0, Math.floor(rawObj.villageRestoredCount)) : 0,
    ruinsSolved: Boolean(rawObj.ruinsSolved),
    inDreamWorld: Boolean(rawObj.inDreamWorld),
    endingChosen: ['A', 'B', 'C', 'D'].includes(rawObj.endingChosen) ? rawObj.endingChosen : null,
    weatherIndex: typeof rawObj.weatherIndex === 'number' ? Math.max(0, Math.min(3, Math.floor(rawObj.weatherIndex))) : 0,
    sensitivity: typeof rawObj.sensitivity === 'number' ? Math.max(0.3, Math.min(2.5, rawObj.sensitivity)) : 1,
    fov: typeof rawObj.fov === 'number' ? Math.max(50, Math.min(90, Math.floor(rawObj.fov))) : 58,
    invertY: Boolean(rawObj.invertY),
    reducedMotion: Boolean(rawObj.reducedMotion),
    forceTouchUI: Boolean(rawObj.forceTouchUI),
    currentRegion: typeof rawObj.currentRegion === 'string' ? rawObj.currentRegion : 'The Sunlit Hilltop',
    playerPosition: rawObj.playerPosition && typeof rawObj.playerPosition === 'object'
      && Number.isFinite(rawObj.playerPosition.x)
      && Number.isFinite(rawObj.playerPosition.y)
      && Number.isFinite(rawObj.playerPosition.z)
      ? { x: rawObj.playerPosition.x, y: rawObj.playerPosition.y, z: rawObj.playerPosition.z }
      : null,
    memoriesFound: (rawObj.memoriesFound && typeof rawObj.memoriesFound === 'object' && !Array.isArray(rawObj.memoriesFound))
      ? Object.fromEntries(Object.entries(rawObj.memoriesFound).map(([k, v]) => [k, Boolean(v)]))
      : {},
    questsCompleted: (rawObj.questsCompleted && typeof rawObj.questsCompleted === 'object' && !Array.isArray(rawObj.questsCompleted))
      ? Object.fromEntries(Object.entries(rawObj.questsCompleted).map(([k, v]) => [k, Boolean(v)]))
      : {},
    foundIds: Array.isArray(rawObj.foundIds) ? rawObj.foundIds.filter(id => typeof id === 'string') : []
  };

  return SaveDataSchema.parse(migrated);
}

/**
 * Handle a corrupt save: backup to a timestamped key, reset game state, and notify the user.
 */
export function backupAndResetCorruptedSave(rawContent, reason, showToastCallback, onLoadedCallback, fromTitle) {
  const timestamp = Date.now();
  const backupKey = `${SAVE_STORAGE_KEY}.corrupt.${timestamp}`;
  try {
    localStorage.setItem(backupKey, typeof rawContent === 'string' ? rawContent : JSON.stringify(rawContent));
    localStorage.removeItem(SAVE_STORAGE_KEY);
    console.warn(`[Save] Corrupt save file detected (${reason}). Backed up to "${backupKey}".`);
  } catch (e) {
    console.warn('[Save] Could not write corrupt backup to localStorage', e);
  }

  resetGameState();

  if (showToastCallback) {
    showToastCallback('⚠️ Save file was damaged and backed up. Starting a fresh journey.');
  }

  if (onLoadedCallback) {
    onLoadedCallback(false);
  }
}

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
  playerPosition: null,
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
  const cleaned = sanitizePlayerName(STATE.playerName);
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
    const rawData = {
      schemaVersion: 3,
      playerName: sanitizePlayerName(STATE.playerName),
      chapter: STATE.chapter,
      starsFoundCount: STATE.starsFoundCount,
      guardianAwakened: STATE.guardianAwakened,
      foxVisits: STATE.foxVisits,
      foxFollowing: STATE.foxFollowing,
      baobabStage: STATE.baobabStage,
      windmillsRepaired: STATE.windmillsRepaired,
      observatoryRepaired: STATE.observatoryRepaired,
      baobabPulled: STATE.baobabPulled,
      villageRestoredCount: STATE.villageRestoredCount,
      ruinsSolved: STATE.ruinsSolved,
      inDreamWorld: STATE.inDreamWorld,
      endingChosen: STATE.endingChosen,
      weatherIndex: STATE.weatherIndex,
      sensitivity: STATE.sensitivity,
      fov: STATE.fov,
      invertY: STATE.invertY,
      reducedMotion: STATE.reducedMotion,
      forceTouchUI: STATE.forceTouchUI,
      currentRegion: STATE.currentRegion,
      playerPosition: STATE.playerPosition,
      memoriesFound: STATE.memoriesFound,
      questsCompleted: STATE.questsCompleted,
      foundIds: SECRETS.filter(s => s.found).map(s => s.id)
    };
    const validated = SaveDataSchema.parse(rawData);
    localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(validated));
    if (!silent && showToastCallback) {
      showToastCallback('💾 Journey saved above the clouds!');
    }
  } catch (e) {
    console.warn('Could not save progress to localStorage', e);
  }
}

export function loadGameProgress(onLoadedCallback, showToastCallback, fromTitle = false) {
  let raw = null;
  try {
    raw = localStorage.getItem(SAVE_STORAGE_KEY);
    // Backward compatibility with older keys if present
    if (!raw) {
      for (const key of LEGACY_SAVE_KEYS) {
        raw = localStorage.getItem(key);
        if (raw) break;
      }
    }
  } catch (e) {
    console.warn('Could not read save from localStorage', e);
    if (onLoadedCallback) onLoadedCallback(false);
    return;
  }

  if (!raw) {
    if (onLoadedCallback) onLoadedCallback(false);
    return;
  }

  let parsed = null;
  try {
    parsed = JSON.parse(raw);
  } catch (parseErr) {
    backupAndResetCorruptedSave(raw, 'Invalid JSON syntax', showToastCallback, onLoadedCallback, fromTitle);
    return;
  }

  let validated = null;
  try {
    validated = migrateSaveData(parsed);
  } catch (schemaErr) {
    backupAndResetCorruptedSave(raw, schemaErr.message, showToastCallback, onLoadedCallback, fromTitle);
    return;
  }

  STATE.playerName = validated.playerName;
  STATE.chapter = validated.chapter;
  STATE.starsFoundCount = validated.starsFoundCount;
  STATE.guardianAwakened = !!validated.guardianAwakened;
  STATE.foxVisits = validated.foxVisits;
  STATE.foxFollowing = !!validated.foxFollowing;
  STATE.baobabStage = validated.baobabStage;
  STATE.windmillsRepaired = validated.windmillsRepaired;
  STATE.observatoryRepaired = !!validated.observatoryRepaired;
  STATE.baobabPulled = !!validated.baobabPulled;
  STATE.villageRestoredCount = validated.villageRestoredCount;
  STATE.ruinsSolved = !!validated.ruinsSolved;
  STATE.inDreamWorld = !!validated.inDreamWorld;
  STATE.endingChosen = validated.endingChosen;
  STATE.weatherIndex = validated.weatherIndex;
  STATE.sensitivity = validated.sensitivity;
  STATE.fov = validated.fov;
  STATE.invertY = !!validated.invertY;
  STATE.reducedMotion = !!validated.reducedMotion;
  STATE.forceTouchUI = !!validated.forceTouchUI;
  STATE.currentRegion = validated.currentRegion;
  STATE.playerPosition = validated.playerPosition;
  STATE.memoriesFound = validated.memoriesFound || {};
  STATE.questsCompleted = validated.questsCompleted || {};

  const foundSet = new Set(validated.foundIds || []);
  SECRETS.forEach(s => { s.found = foundSet.has(s.id); });

  // Update localStorage to the canonical v3 schema
  try {
    localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(validated));
  } catch (e) {}

  if (showToastCallback) {
    showToastCallback(`Welcome back to the hill, ${getPlayerName()}!`);
  }
  if (onLoadedCallback) {
    onLoadedCallback(true);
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
  STATE.endingChosen = null;
  STATE.weatherIndex = 0;
  STATE.memoriesFound = {};
  STATE.questsCompleted = {};
  STATE.playerPosition = null;
}
