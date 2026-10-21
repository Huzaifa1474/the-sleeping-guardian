import { STATE } from '../config/state.js';

export const AudioEngine = {
  ctx: null,
  muted: false,
  windGain: null,
  windFilter: null,
  musicTimer: null,

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    this.ctx = new AudioCtx();

    // Procedural pink-noise wind buffer
    const bufferSize = this.ctx.sampleRate * 3;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.03;
      b6 = white * 0.115926;
    }

    const whiteNoise = this.ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    this.windFilter = this.ctx.createBiquadFilter();
    this.windFilter.type = 'bandpass';
    this.windFilter.frequency.value = 320;
    this.windFilter.Q.value = 1.8;

    this.windGain = this.ctx.createGain();
    this.windGain.gain.value = 0.14;

    whiteNoise.connect(this.windFilter);
    this.windFilter.connect(this.windGain);
    this.windGain.connect(this.ctx.destination);
    whiteNoise.start(0);

    const scale = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25];
    this.musicTimer = setInterval(() => {
      if (this.muted || !STATE.started || STATE.paused) return;
      if (Math.random() < 0.68) {
        const freq = scale[Math.floor(Math.random() * scale.length)];
        this.playSoftNote(freq, 2.7, 0.035);
      }
    }, 2600);
  },

  updateWindSound(strength) {
    if (!this.ctx || this.muted || !this.windFilter || !this.windGain) return;
    const now = this.ctx.currentTime;
    this.windFilter.frequency.setTargetAtTime(230 + strength * 270, now, 0.25);
    this.windGain.gain.setTargetAtTime(0.08 + strength * 0.11, now, 0.25);
  },

  playSoftNote(freq, duration = 1.8, peakGain = 0.05) {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peakGain, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  },

  playStarChime() {
    if (!this.ctx || this.muted) return;
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
      setTimeout(() => this.playSoftNote(f, 1.9, 0.075), idx * 130);
    });
  },

  playGuardianAwakenChord() {
    if (!this.ctx || this.muted) return;
    [261.63, 329.63, 392.00, 493.88, 587.33, 783.99].forEach((f, idx) => {
      setTimeout(() => this.playSoftNote(f, 3.8, 0.065), idx * 180);
    });
  },

  playFootstepGrass(running = false) {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(running ? 135 : 105, now);
    osc.frequency.exponentialRampToValueAtTime(48, now + 0.09);
    gain.gain.setValueAtTime(0.028, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.11);
  },

  setGliding(active) {
    if (!this.ctx || this.muted || !this.windGain || !this.windFilter) return;
    const now = this.ctx.currentTime;
    if (active) {
      this.windGain.gain.setTargetAtTime(0.24, now, 0.15);
      this.windFilter.frequency.setTargetAtTime(480, now, 0.15);
    } else {
      this.windGain.gain.setTargetAtTime(0.12, now, 0.35);
      this.windFilter.frequency.setTargetAtTime(320, now, 0.35);
    }
  },

  playLighthouseBell() {
    if (!this.ctx || this.muted) return;
    [220.0, 440.0, 554.37, 659.25].forEach((f, i) => {
      setTimeout(() => this.playSoftNote(f, 3.6, 0.06), i * 140);
    });
  },

  playSingingBowl() {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    [380, 382.4].forEach((f) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.045, now + 0.3);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 4.5);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 4.6);
    });
  },

  playGramophoneTune() {
    if (!this.ctx || this.muted) return;
    const melody = [392.0, 493.88, 587.33, 783.99, 659.25, 587.33, 493.88];
    melody.forEach((f, i) => {
      setTimeout(() => this.playSoftNote(f, 1.4, 0.04), i * 260);
    });
  },

  playCloudBounce() {
    if (!this.ctx || this.muted) return;
    const bounceNotes = [329.63, 440.0, 554.37, 659.25, 880.0];
    bounceNotes.forEach((f, i) => {
      setTimeout(() => this.playSoftNote(f, 2.2, 0.07), i * 90);
    });
  },

  toggleMute(btnEl) {
    this.init();
    this.muted = !this.muted;
    if (this.windGain && this.ctx) {
      this.windGain.gain.setValueAtTime(this.muted ? 0 : 0.12, this.ctx.currentTime);
    }
    if (btnEl) {
      btnEl.textContent = this.muted ? '🔇 Muted' : '🔊 Wind & Music';
    }
    return this.muted;
  }
};
