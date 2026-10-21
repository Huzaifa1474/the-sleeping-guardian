import * as THREE from 'three';
import { camera, scene } from './renderer.js';
import { getHillHeight, getRawIslandInfluence } from '../world/terrain.js';
import { updateGrassTrail } from '../world/grass.js';
import { AudioEngine } from './audio.js';
import { STATE } from '../config/state.js';
import { keys, touchJoyVec, touchRunActive, consumeTouchJump, consumeTouchGlider, handleGamepadInput } from './controls.js';
import { checkInteractiveSecrets } from '../gameplay/interaction.js';
import { showToast } from '../ui/hud.js';

export const player = {
  pos: new THREE.Vector3(0, getHillHeight(0, 13.5), 13.5),
  velY: 0,
  yaw: 0,
  pitch: 0.06,
  eyeHeight: 1.68,
  onGround: true,
  isGliding: false,
  headBobTimer: 0,
  stepSoundCooldown: 0
};

// 3D Linen Glider Mesh (attached to camera when soaring)
let gliderMesh = null;
function initGliderMesh() {
  if (gliderMesh) return;
  gliderMesh = new THREE.Group();
  const fabricMat = new THREE.MeshLambertMaterial({ color: 0xfef08a, side: THREE.DoubleSide });
  const trimMat = new THREE.MeshLambertMaterial({ color: 0xdc2626 });
  const woodMat = new THREE.MeshLambertMaterial({ color: 0x78350f });

  // Main triangular wing
  const wingGeo = new THREE.BufferGeometry();
  const v = new Float32Array([
    0, 0.15, -1.1,
    -1.75, -0.15, 0.6,
    1.75, -0.15, 0.6
  ]);
  wingGeo.setAttribute('position', new THREE.BufferAttribute(v, 3));
  wingGeo.computeVertexNormals();
  const wingMesh = new THREE.Mesh(wingGeo, fabricMat);

  // Crossframe struts
  const strut1 = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 3.4, 6), woodMat);
  strut1.rotation.z = Math.PI / 2;
  strut1.position.set(0, -0.12, 0.5);

  const strut2 = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.8, 6), woodMat);
  strut2.rotation.x = Math.PI / 2;
  strut2.position.set(0, -0.05, -0.2);

  const trim = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.02, 1.6), trimMat);
  trim.position.set(0, 0.02, -0.1);

  gliderMesh.add(wingMesh, strut1, strut2, trim);
  gliderMesh.position.set(0, 0.45, -0.65);
  gliderMesh.rotation.x = 0.12;
  gliderMesh.visible = false;
  camera.add(gliderMesh);
  scene.add(camera);
}

export function syncPlayerCamera(bobY = 0) {
  player.pitch = THREE.MathUtils.clamp(player.pitch, -1.2, 1.2);
  camera.up.set(0, 1, 0);
  camera.rotation.order = 'YXZ';
  camera.position.set(player.pos.x, player.pos.y + player.eyeHeight + bobY, player.pos.z);
  camera.rotation.set(player.pitch, player.yaw, 0, 'YXZ');
  if (gliderMesh) {
    gliderMesh.visible = player.isGliding;
  }
}

export function detectCurrentWorldRegion() {
  let reg = 'The Sunlit Hilltop';
  if (STATE.inDreamWorld) {
    reg = 'The Guardian’s Dream World';
  } else if (player.pos.z > 50) {
    reg = 'The Cloud Hermit’s Pagoda';
  } else if (player.pos.z < -45) {
    reg = 'The Sky-Barge Docks';
  } else if (player.pos.x < -18 && player.pos.z > 22) {
    reg = 'The Starfall Lighthouse';
  } else if (player.pos.x > 18 && player.pos.z > 22) {
    reg = 'The Glass Conservatory';
  } else if (player.pos.x < -18 && player.pos.z <= 22 && player.pos.z > -18) {
    reg = 'The Whispering Forest';
  } else if (player.pos.x > 18 && player.pos.z <= 22 && player.pos.z > -18) {
    reg = 'The Windmill Valley';
  } else if (player.pos.x < -10 && player.pos.z <= -18 && player.pos.z >= -45) {
    reg = 'The Broken Observatory';
  } else if (player.pos.x > 10 && player.pos.z <= -18 && player.pos.z >= -45) {
    reg = 'The Cloud Village & Ruins';
  }

  if (reg !== STATE.currentRegion) {
    STATE.currentRegion = reg;
    const el = document.getElementById('hud-region-name');
    if (el) el.textContent = reg;
  }
}

export function toggleGlider() {
  if (player.onGround) return;
  player.isGliding = !player.isGliding;
  AudioEngine.setGliding(player.isGliding);
  if (player.isGliding) {
    player.velY = Math.max(player.velY, -0.6);
  }
}

export function updatePlayerPhysics(dt) {
  if (!STATE.started) return;
  if (!gliderMesh) initGliderMesh();

  if (STATE.paused || STATE.inDialogue) {
    syncPlayerCamera(0);
    return;
  }

  let moveForward = 0;
  let moveRight = 0;
  let isRunning = keys['ShiftLeft'] || keys['ShiftRight'] || touchRunActive;
  let wantJump = keys['Space'] || consumeTouchJump();
  let wantGliderKey = keys['KeyG'] || consumeTouchGlider();

  if (keys['KeyW'] || keys['ArrowUp']) moveForward += 1;
  if (keys['KeyS'] || keys['ArrowDown']) moveForward -= 1;
  if (keys['KeyD'] || keys['ArrowRight']) moveRight += 1;
  if (keys['KeyA'] || keys['ArrowLeft']) moveRight -= 1;

  moveForward -= touchJoyVec.y;
  moveRight += touchJoyVec.x;

  const { gpMoveRight, gpMoveForward, gpJump } = handleGamepadInput(dt, player);
  moveRight += gpMoveRight;
  moveForward += gpMoveForward;
  if (gpJump) wantJump = true;

  // Midair glider deployment
  if (!player.onGround && (wantGliderKey || (wantJump && player.velY < 0.2))) {
    if (!player.isGliding) {
      player.isGliding = true;
      AudioEngine.setGliding(true);
      player.velY = Math.max(player.velY, -0.5);
    }
  }

  const len = Math.hypot(moveForward, moveRight);
  if (len > 1) {
    moveForward /= len;
    moveRight /= len;
  }

  const baseSpeed = player.isGliding ? 10.5 : (isRunning ? 8.8 : 5.2);
  const forwardX = -Math.sin(player.yaw);
  const forwardZ = -Math.cos(player.yaw);
  const rightX = Math.cos(player.yaw);
  const rightZ = -Math.sin(player.yaw);

  const vx = (forwardX * moveForward + rightX * moveRight) * baseSpeed;
  const vz = (forwardZ * moveForward + rightZ * moveRight) * baseSpeed;

  const nextX = player.pos.x + vx * dt;
  const nextZ = player.pos.z + vz * dt;

  // While gliding or in dream world or over island terrain, allow movement
  if (player.isGliding || STATE.inDreamWorld || getRawIslandInfluence(nextX, nextZ) > 1.75) {
    player.pos.x = nextX;
    player.pos.z = nextZ;
  }

  const radialDist = Math.hypot(player.pos.x, player.pos.z);
  if (!STATE.inDreamWorld && radialDist < 2.4) {
    const pushOut = 2.4 / Math.max(0.01, radialDist);
    player.pos.x *= pushOut;
    player.pos.z *= pushOut;
  }

  const groundY = getHillHeight(player.pos.x, player.pos.z);

  // Jump off the ground
  if (player.onGround && wantJump) {
    player.velY = 6.8;
    player.onGround = false;
    AudioEngine.playFootstepGrass(true);
  }

  // Gliding gravity vs normal falling gravity
  if (player.isGliding) {
    player.velY -= 4.2 * dt;
    player.velY = Math.max(player.velY, -1.65);

    // Warm cloud thermal updrafts between islands
    const updrafts = [[0, 26], [-18, 22], [18, 22], [0, -32]];
    for (let u = 0; u < updrafts.length; u++) {
      if (Math.hypot(player.pos.x - updrafts[u][0], player.pos.z - updrafts[u][1]) < 6.0) {
        player.velY = Math.min(player.velY + 11.5 * dt, 4.6);
      }
    }
  } else {
    player.velY -= 16.5 * dt;
  }

  player.pos.y += player.velY * dt;

  // Landing
  if (player.pos.y <= groundY) {
    player.pos.y = groundY;
    player.velY = 0;
    player.onGround = true;
    if (player.isGliding) {
      player.isGliding = false;
      AudioEngine.setGliding(false);
    }
  }

  // Soft Cloud Sea Cushion & Rescue
  if (!STATE.inDreamWorld && player.pos.y < 0.6) {
    player.velY = 12.8;
    player.isGliding = true;
    AudioEngine.setGliding(true);
    AudioEngine.playCloudBounce();
    showToast('☁️ The warm cloud sea caught you and sent you soaring back up!');
  }

  detectCurrentWorldRegion();

  const horizSpeed = Math.hypot(vx, vz);
  if (player.onGround && horizSpeed > 0.4) {
    player.headBobTimer += dt * (isRunning ? 12.5 : 8.2);
    player.stepSoundCooldown -= dt;
    if (player.stepSoundCooldown <= 0) {
      AudioEngine.playFootstepGrass(isRunning);
      player.stepSoundCooldown = isRunning ? 0.34 : 0.52;
    }
  } else {
    player.headBobTimer = 0;
  }

  const bobAmp = STATE.reducedMotion ? 0 : (isRunning ? 0.062 : 0.036);
  const bobY = Math.sin(player.headBobTimer) * bobAmp;
  syncPlayerCamera(bobY);

  if (player.onGround) {
    updateGrassTrail(dt, player.pos);
  }

  checkInteractiveSecrets(player);
}
