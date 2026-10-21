import { AudioEngine } from '../core/audio.js';

export const WindSystem = {
  dirX: 0.85,
  dirZ: -0.52,
  strength: 0.65,
  gustBoost: 0,
  wavePhase: 0,

  update(dt, elapsed) {
    this.gustBoost = Math.max(0, this.gustBoost - dt * 0.6);
    const naturalGust = 0.55 + 0.35 * Math.sin(elapsed * 0.55) + 0.2 * Math.cos(elapsed * 1.35);
    this.strength = Math.min(1.5, naturalGust + this.gustBoost);
    this.wavePhase += dt * (1.8 + this.strength * 2.1);
    AudioEngine.updateWindSound(this.strength);
  }
};
