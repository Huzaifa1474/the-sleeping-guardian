import assert from 'node:assert/strict';

// Set up mock window and localStorage for Node environment
class MockLocalStorage {
  constructor() {
    this.store = new Map();
  }
  getItem(key) {
    return this.store.has(key) ? this.store.get(key) : null;
  }
  setItem(key, value) {
    this.store.set(key, String(value));
  }
  removeItem(key) {
    this.store.delete(key);
  }
  clear() {
    this.store.clear();
  }
  keys() {
    return Array.from(this.store.keys());
  }
}

globalThis.localStorage = new MockLocalStorage();
globalThis.window = {
  addEventListener: () => {},
  navigator: {
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
    platform: 'Win32',
    maxTouchPoints: 0
  }
};

const mockCanvas = {
  getContext: () => null,
  addEventListener: () => {},
  removeEventListener: () => {},
  style: {},
  width: 1280,
  height: 720
};

globalThis.document = {
  getElementById: (id) => (id === 'game-canvas' ? mockCanvas : null),
  createElement: () => mockCanvas
};

globalThis.window.document = globalThis.document;

const {
  STATE,
  SAVE_STORAGE_KEY,
  SaveDataSchema,
  migrateSaveData,
  sanitizePlayerName,
  saveGameProgress,
  loadGameProgress,
  resetGameState,
  getPlayerName
} = await import('../src/config/state.js');

const {
  mapGPUTierToPreset,
  getStoredQualityPreset
} = await import('../src/core/quality.js');

console.log('=== RUNNING PHASE 3 TESTS ===\n');

// 1. PII Sanitization
console.log('1. Testing PII Sanitization...');
assert.equal(sanitizePlayerName('Aria'), 'Aria');
assert.equal(sanitizePlayerName('  Leo  '), 'Leo');
assert.equal(sanitizePlayerName('user@domain.com'), 'Aria', 'Email should be stripped, falling back to Aria');
assert.equal(sanitizePlayerName('Traveler user@domain.com'), 'Traveler', 'Email in name should be stripped');
assert.equal(sanitizePlayerName('John 1234567890'), 'John', 'Phone number sequence should be stripped');
assert.equal(sanitizePlayerName('<b>Traveler</b>'), 'Traveler', 'HTML tags should be stripped');
assert.equal(sanitizePlayerName('ThisIsAVeryLongTravelerNameThatExceedsTheLimit'), 'ThisIsAVeryLongTravelerN', 'Name clamped to 24 chars');
assert.equal(sanitizePlayerName(''), 'Aria', 'Empty name falls back to Aria');
assert.equal(sanitizePlayerName(null), 'Aria', 'Null falls back to Aria');
console.log('✔ PII sanitization passed.');

// 2. Zod Schema Validation
console.log('\n2. Testing Zod Save Schema...');
const validSaveV2 = {
  schemaVersion: 2,
  playerName: 'Luna',
  chapter: 3,
  starsFoundCount: 4,
  guardianAwakened: false,
  foxVisits: 2,
  foxFollowing: true,
  baobabStage: 1,
  windmillsRepaired: 2,
  observatoryRepaired: true,
  memoriesFound: { mem1: true, mem2: true },
  questsCompleted: { quest1: true },
  foundIds: ['biplane', 'hat_stone']
};
const parsedV2 = SaveDataSchema.parse(validSaveV2);
assert.equal(parsedV2.schemaVersion, 2);
assert.equal(parsedV2.playerName, 'Luna');
assert.equal(parsedV2.chapter, 3);
assert.equal(parsedV2.starsFoundCount, 4);
assert.deepEqual(parsedV2.foundIds, ['biplane', 'hat_stone']);

// Core-star progress is capped at the ten stars used by the game.
assert.throws(() => {
  SaveDataSchema.parse({ ...validSaveV2, starsFoundCount: 11 });
}, /starsFoundCount|too_big|Too big/i);

// Ensure invalid schemaVersion fails
assert.throws(() => {
  SaveDataSchema.parse({ ...validSaveV2, schemaVersion: 1 });
}, /expected 2|schemaVersion/i);

// Ensure invalid types fail
assert.throws(() => {
  SaveDataSchema.parse({ ...validSaveV2, chapter: 99 });
}, /chapter|too_big|Too big/i);
console.log('✔ Zod schema validation passed.');

// 3. Save Migration
console.log('\n3. Testing Save Data Migration...');
const oldUnversionedSave = {
  playerName: 'OldTraveler',
  chapter: 2,
  starsFoundCount: 5,
  guardianAwakened: true,
  foxVisits: 3,
  foxFollowing: false,
  baobabStage: 2,
  windmillsRepaired: 1,
  observatoryRepaired: false,
  memoriesFound: { m1: true },
  questsCompleted: { q1: true },
  foundIds: ['biplane']
};
const migrated = migrateSaveData(oldUnversionedSave);
assert.equal(migrated.schemaVersion, 2, 'Migration must add schemaVersion: 2');
assert.equal(migrated.playerName, 'OldTraveler');
assert.equal(migrated.chapter, 2);
assert.equal(migrated.guardianAwakened, true);
assert.equal(migrated.starsFoundCount, 5);
assert.deepEqual(migrated.foundIds, ['biplane']);

// Migration of partial/empty unversioned save
const minimalSave = {};
const migratedMinimal = migrateSaveData(minimalSave);
assert.equal(migratedMinimal.schemaVersion, 2);
assert.equal(migratedMinimal.playerName, 'Aria');
assert.equal(migratedMinimal.chapter, 1);
assert.equal(migratedMinimal.starsFoundCount, 0);
assert.deepEqual(migratedMinimal.foundIds, []);
console.log('✔ Save migration passed.');

// 4. Fresh Save & Load Flow
console.log('\n4. Testing Fresh Save & Load Flow...');
globalThis.localStorage.clear();
resetGameState();
STATE.playerName = 'Zephyr';
STATE.chapter = 4;
STATE.starsFoundCount = 7;
STATE.guardianAwakened = true;
STATE.foxVisits = 4;
STATE.windmillsRepaired = 3;
STATE.baobabPulled = true;
STATE.villageRestoredCount = 1;
STATE.ruinsSolved = true;
STATE.endingChosen = 'B';
STATE.weatherIndex = 2;
STATE.sensitivity = 1.4;
STATE.fov = 72;
STATE.invertY = true;
STATE.reducedMotion = true;
STATE.forceTouchUI = true;

let toastMessage = '';
saveGameProgress((msg) => { toastMessage = msg; });
assert.ok(toastMessage.includes('Journey saved'));

const savedRaw = globalThis.localStorage.getItem(SAVE_STORAGE_KEY);
assert.ok(savedRaw, 'Save must exist in localStorage');
const savedObj = JSON.parse(savedRaw);
assert.equal(savedObj.schemaVersion, 2, 'Saved object must have schemaVersion: 2');
assert.equal(savedObj.playerName, 'Zephyr');

// Reset and load
resetGameState();
assert.equal(STATE.chapter, 1);
assert.equal(STATE.starsFoundCount, 0);

let loadedSuccess = null;
loadGameProgress((success) => { loadedSuccess = success; }, (msg) => { toastMessage = msg; });
assert.equal(loadedSuccess, true);
assert.equal(STATE.playerName, 'Zephyr');
assert.equal(STATE.chapter, 4);
assert.equal(STATE.starsFoundCount, 7);
assert.equal(STATE.guardianAwakened, true);
assert.equal(STATE.baobabPulled, true);
assert.equal(STATE.villageRestoredCount, 1);
assert.equal(STATE.ruinsSolved, true);
assert.equal(STATE.endingChosen, 'B');
assert.equal(STATE.weatherIndex, 2);
assert.equal(STATE.sensitivity, 1.4);
assert.equal(STATE.fov, 72);
assert.equal(STATE.invertY, true);
assert.equal(STATE.reducedMotion, true);
assert.equal(STATE.forceTouchUI, true);
assert.ok(toastMessage.includes('Welcome back'));
console.log('✔ Fresh save and load flow passed.');

// 5. Old Unversioned Save Backward Compatibility Flow
console.log('\n5. Testing Old Unversioned Save Loading & Automatic Upgrade...');
globalThis.localStorage.clear();
resetGameState();
// Write an unversioned legacy save directly to localStorage
globalThis.localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(oldUnversionedSave));

loadGameProgress((success) => { loadedSuccess = success; }, (msg) => { toastMessage = msg; });
assert.equal(loadedSuccess, true);
assert.equal(STATE.playerName, 'OldTraveler');
assert.equal(STATE.chapter, 2);
assert.equal(STATE.starsFoundCount, 5);

// Verify that it automatically upgraded the stored save in localStorage to schemaVersion: 2
const upgradedRaw = globalThis.localStorage.getItem(SAVE_STORAGE_KEY);
const upgradedObj = JSON.parse(upgradedRaw);
assert.equal(upgradedObj.schemaVersion, 2, 'Stored save must now have schemaVersion: 2');
console.log('✔ Old save loading and auto-upgrade passed.');

// 6. Corrupt Save Handling & Preservation
console.log('\n6. Testing Corrupt Save Handling...');
// 6a: Corrupted JSON string
globalThis.localStorage.clear();
resetGameState();
const corruptJson = '{"playerName": "BadSave", broken JSON text...';
globalThis.localStorage.setItem(SAVE_STORAGE_KEY, corruptJson);

let corruptToast = '';
let corruptSuccess = null;
loadGameProgress((success) => { corruptSuccess = success; }, (msg) => { corruptToast = msg; });

assert.equal(corruptSuccess, false, 'Corrupt save load callback must return false');
assert.ok(corruptToast.includes('damaged and backed up'), 'Toast must inform player of damaged save');
assert.equal(globalThis.localStorage.getItem(SAVE_STORAGE_KEY), null, 'Corrupt save must be removed from primary key');

// Check that backup file was preserved
const allKeys = globalThis.localStorage.keys();
const backupKey = allKeys.find(k => k.startsWith('sleeping_guardian_save_v2.corrupt.'));
assert.ok(backupKey, `A backup key must exist: ${backupKey}`);
assert.equal(globalThis.localStorage.getItem(backupKey), corruptJson, 'Backup must preserve the exact corrupt data');
assert.equal(STATE.chapter, 1, 'Game state must be reset to chapter 1');
assert.equal(STATE.starsFoundCount, 0, 'Stars count must be reset to 0');

// 6b: Corrupted Schema / Incompatible types
globalThis.localStorage.clear();
resetGameState();
const invalidSchemaData = JSON.stringify({
  schemaVersion: 2,
  chapter: "not-a-number",
  foundIds: 99999
});
globalThis.localStorage.setItem(SAVE_STORAGE_KEY, invalidSchemaData);

corruptToast = '';
corruptSuccess = null;
loadGameProgress((success) => { corruptSuccess = success; }, (msg) => { corruptToast = msg; });

assert.equal(corruptSuccess, false);
assert.ok(corruptToast.includes('damaged and backed up'));
const backupKey2 = globalThis.localStorage.keys().find(k => k.startsWith('sleeping_guardian_save_v2.corrupt.'));
assert.ok(backupKey2);
assert.equal(globalThis.localStorage.getItem(backupKey2), invalidSchemaData);
console.log('✔ Corrupt save handling and backup passed.');

// 7. GPU Tier Mapping
console.log('\n7. Testing GPU Tier to Preset Mapping...');
assert.equal(mapGPUTierToPreset(0), 'low');
assert.equal(mapGPUTierToPreset(1), 'low');
assert.equal(mapGPUTierToPreset(2), 'medium');
assert.equal(mapGPUTierToPreset(3), 'high');
assert.equal(mapGPUTierToPreset(4), 'high');
assert.equal(mapGPUTierToPreset(undefined), 'medium');
assert.equal(mapGPUTierToPreset(null), 'medium');
assert.equal(mapGPUTierToPreset('invalid'), 'medium');
console.log('✔ GPU tier mapping passed.');

// 8. Quality Preset Persistence Check
console.log('\n8. Testing Quality Preset Persistence...');
globalThis.localStorage.clear();
assert.equal(getStoredQualityPreset(), null);
globalThis.localStorage.setItem('sleeping_guardian_quality_preset', 'low');
assert.equal(getStoredQualityPreset(), 'low');
globalThis.localStorage.setItem('sleeping_guardian_quality_preset', 'ultra');
assert.equal(getStoredQualityPreset(), 'ultra');
console.log('✔ Quality preset persistence passed.');

console.log('\n=== ALL PHASE 3 TESTS PASSED PERFECTLY! ===');
