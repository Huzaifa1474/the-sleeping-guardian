import * as THREE from 'three';

export const canvas = document.getElementById('game-canvas');

export const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  preserveDrawingBuffer: true
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.06;

export const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1e57a8);
scene.fog = new THREE.FogExp2(0x8ec5fc, 0.00085);

export const camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.1, 1600);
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

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
