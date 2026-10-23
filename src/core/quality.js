import { getGPUTier } from 'detect-gpu/dist/detect-gpu.esm.js';

export const QUALITY_STORAGE_KEY = 'sleeping_guardian_quality_preset';

let detectedTierLogged = false;

/**
 * Retrieve the player's manually saved quality preset from localStorage, if any.
 * @returns {string|null}
 */
export function getStoredQualityPreset() {
  try {
    return localStorage.getItem(QUALITY_STORAGE_KEY);
  } catch (e) {
    return null;
  }
}

/**
 * Map detect-gpu benchmark tier (0-3+) to game quality preset (low/medium/high).
 * @param {number} tier
 * @returns {'low'|'medium'|'high'}
 */
export function mapGPUTierToPreset(tier) {
  if (typeof tier !== 'number' || isNaN(tier)) return 'medium';
  if (tier >= 3) return 'high';
  if (tier === 2) return 'medium';
  return 'low';
}

let applyQualityPresetFn = null;

async function getApplyQualityPreset() {
  if (!applyQualityPresetFn) {
    const mod = await import('../ui/journal.js');
    applyQualityPresetFn = mod.applyQualityPreset;
  }
  return applyQualityPresetFn;
}

/**
 * Initialize graphics quality:
 * 1. Calls getGPUTier() and maps to low/medium/high.
 * 2. Logs the detected tier once in dev builds.
 * 3. Respects a preset the player has already chosen manually; otherwise applies detected preset.
 * 4. Applies through applyQualityPreset() in src/ui/journal.js.
 * @returns {Promise<string>}
 */
export async function initQuality() {
  const applyPreset = await getApplyQualityPreset();
  let detectedPreset = 'medium';
  let gpuTier = null;

  try {
    gpuTier = await getGPUTier();
    const tierNum = typeof gpuTier?.tier === 'number' ? gpuTier.tier : 2;
    detectedPreset = mapGPUTierToPreset(tierNum);
    if (import.meta.env?.DEV && !detectedTierLogged) {
      console.log(`[Quality] Detected GPU tier: ${tierNum} -> auto-mapped preset: "${detectedPreset}"`, gpuTier);
      detectedTierLogged = true;
    }
  } catch (err) {
    if (import.meta.env?.DEV && !detectedTierLogged) {
      console.warn('[Quality] detect-gpu failed, falling back to medium:', err);
      detectedTierLogged = true;
    }
    detectedPreset = 'medium';
  }

  // Respect a preset the player has already chosen manually
  const storedPreset = getStoredQualityPreset();
  if (storedPreset && ['low', 'medium', 'high', 'ultra'].includes(storedPreset)) {
    if (import.meta.env?.DEV) {
      console.log(`[Quality] Player has manually selected preset: "${storedPreset}". Keeping manual preference.`);
    }
    applyPreset(storedPreset, false, false);
    return storedPreset;
  }

  // First run: apply auto-detected preset (do not persist so player can change later or detect can re-evaluate)
  applyPreset(detectedPreset, false, false);
  return detectedPreset;
}
