import * as THREE from 'three';
import {
  EffectComposer,
  RenderPass,
  EffectPass,
  BloomEffect,
  ToneMappingEffect,
  ToneMappingMode,
  VignetteEffect,
  SMAAEffect
} from 'postprocessing';

export const canvas = document.getElementById('game-canvas');

export const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: false,
  powerPreference: 'high-performance'
});

function showWebGLRecoveryMessage() {
  let message = document.getElementById('webgl-recovery-message');
  if (!message) {
    message = document.createElement('div');
    message.id = 'webgl-recovery-message';
    message.setAttribute('role', 'alert');
    message.className = 'fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/95 p-6 text-center text-slate-100';
    message.innerHTML = '<div class="max-w-md"><h2 class="serif-title text-2xl font-bold text-amber-200">The sky needs a moment</h2><p class="mt-3 text-sm text-slate-300">Your graphics context was interrupted. Reload the journey to restore the world.</p><button type="button" class="warm-pill mt-5 rounded-xl px-5 py-2 text-sm" data-recovery-reload>Reload journey</button></div>';
    document.body.appendChild(message);
    message.querySelector('[data-recovery-reload]').addEventListener('click', () => window.location.reload());
  }
  message.hidden = false;
}

canvas.addEventListener('webglcontextlost', (event) => {
  event.preventDefault();
  showWebGLRecoveryMessage();
}, false);

canvas.addEventListener('webglcontextrestored', () => {
  const message = document.getElementById('webgl-recovery-message');
  if (message) message.hidden = true;
}, false);

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NoToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.info.autoReset = false;

export const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1e57a8);
scene.fog = new THREE.FogExp2(0x8ec5fc, 0.00085);

export const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 1600);
camera.up.set(0, 1, 0);
camera.rotation.order = 'YXZ';

// Warm Sunlight coming from behind the player on the left (-X, +Y, +Z)
export const sunDir = new THREE.Vector3(-48, 56, 44).normalize();

export const hemiLight = new THREE.HemisphereLight(0xfffbeb, 0x3b76b8, 0.96);
hemiLight.position.set(0, 120, 0);
scene.add(hemiLight);

export const sunLight = new THREE.DirectionalLight(0xfff3d1, 1.45);
sunLight.position.set(-72, 84, 64);
sunLight.castShadow = true;
sunLight.shadow.mapSize.width = 2048;
sunLight.shadow.mapSize.height = 2048;
sunLight.shadow.camera.near = 5;
sunLight.shadow.camera.far = 240;
const shadowD = 62;
sunLight.shadow.camera.left = -shadowD;
sunLight.shadow.camera.right = shadowD;
sunLight.shadow.camera.top = shadowD;
sunLight.shadow.camera.bottom = -shadowD;
scene.add(sunLight);

// Post-processing pipeline (RenderPass -> Bloom -> AgX ToneMapping -> Vignette -> SMAA)
export const composer = new EffectComposer(renderer);

const renderPass = new RenderPass(scene, camera);
composer.addPass(renderPass);

export const bloomEffect = new BloomEffect({
  luminanceThreshold: 0.85,
  luminanceSmoothing: 0.05,
  mipmapBlur: true,
  intensity: 0.35,
  radius: 0.6
});

export const toneMappingEffect = new ToneMappingEffect({
  mode: ToneMappingMode.AGX
});

export const vignetteEffect = new VignetteEffect({
  darkness: 0.25,
  offset: 0.3
});

export const smaaEffect = new SMAAEffect();

const effectPass = new EffectPass(camera, bloomEffect, toneMappingEffect, vignetteEffect, smaaEffect);
composer.addPass(effectPass);

// Adaptive DPR: rolling 60-frame average; scale between 0.7 and min(devicePixelRatio, 1.5)
const maxAllowedDPR = Math.min(window.devicePixelRatio || 1, 1.5);
const minAllowedDPR = 0.7;
let currentDPR = maxAllowedDPR;
let frameCount = 0;
let accumulatedTime = 0;

export function updateAdaptiveDPR(dt) {
  frameCount++;
  accumulatedTime += dt;
  if (frameCount >= 60) {
    const avgFps = frameCount / Math.max(accumulatedTime, 0.001);
    frameCount = 0;
    accumulatedTime = 0;

    let targetDPR = currentDPR;
    if (avgFps < 52 && currentDPR > minAllowedDPR) {
      targetDPR = Math.max(minAllowedDPR, +(currentDPR - 0.1).toFixed(2));
    } else if (avgFps > 58 && currentDPR < maxAllowedDPR) {
      targetDPR = Math.min(maxAllowedDPR, +(currentDPR + 0.05).toFixed(2));
    }

    if (Math.abs(targetDPR - currentDPR) > 0.02) {
      currentDPR = targetDPR;
      renderer.setPixelRatio(currentDPR);
      composer.setSize(window.innerWidth, window.innerHeight);
    }
  }
}

export function getCurrentDPR() {
  return currentDPR;
}

window.addEventListener('resize', () => {
  const w = window.innerWidth;
  const h = window.innerHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
  composer.setSize(w, h);
});
