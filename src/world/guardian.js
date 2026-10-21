import * as THREE from 'three';
import { scene } from '../core/renderer.js';
import { getHillHeight } from './terrain.js';
import { STATE } from '../config/state.js';

export const guardianGroup = new THREE.Group();
export let guardianHeadGroup = null;
export let guardianLeftEye = null;
export let guardianRightEye = null;
export let guardianLeftEyelid = null;
export let guardianRightEyelid = null;
export let guardianRightArm = null;
export let guardianCoreGlow = null;
export const ribbonTailLeftNodes = [];
export const ribbonTailRightNodes = [];

export function buildGuardianRobot() {
  const summitY = getHillHeight(0, 0);
  guardianGroup.position.set(0, summitY - 0.12, 0);

  const ceramicWhiteMat = new THREE.MeshStandardMaterial({ color: 0xe5e7eb, roughness: 0.72, metalness: 0.08 });
  const warmStoneTrimMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.65, metalness: 0.15 });
  const mossMat = new THREE.MeshLambertMaterial({ color: 0x4d7c0f });
  const lushMossMat = new THREE.MeshLambertMaterial({ color: 0x65a30d });
  const bronzeRimMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.45, metalness: 0.45 });
  const ribbonMat = new THREE.MeshLambertMaterial({ color: 0xdc2626, side: THREE.DoubleSide });

  const lowerBelly = new THREE.Mesh(new THREE.SphereGeometry(2.22, 32, 24), ceramicWhiteMat);
  lowerBelly.scale.set(1.16, 0.92, 1.08);
  lowerBelly.position.y = 1.55;
  lowerBelly.castShadow = true;
  lowerBelly.receiveShadow = true;
  guardianGroup.add(lowerBelly);

  const upperChest = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 2.28, 1.55, 28), warmStoneTrimMat);
  upperChest.position.y = 2.45;
  upperChest.castShadow = true;
  guardianGroup.add(upperChest);

  const chestCrest = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.065, 14, 28), bronzeRimMat);
  chestCrest.position.set(0, 2.15, 2.16);
  guardianGroup.add(chestCrest);

  guardianCoreGlow = new THREE.Mesh(
    new THREE.CircleGeometry(0.36, 24),
    new THREE.MeshBasicMaterial({ color: 0x64748b })
  );
  guardianCoreGlow.position.set(0, 2.15, 2.18);
  guardianGroup.add(guardianCoreGlow);

  [-2.05, 2.05].forEach((sx) => {
    const pauldron = new THREE.Mesh(new THREE.SphereGeometry(0.76, 20, 18), warmStoneTrimMat);
    pauldron.scale.set(1.1, 0.9, 1.05);
    pauldron.position.set(sx, 2.65, 0.25);
    pauldron.castShadow = true;
    guardianGroup.add(pauldron);
  });

  for (let m = 0; m < 22; m++) {
    const angle = (m / 22) * Math.PI * 2;
    const patch = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.42 + (m % 3) * 0.14, 1),
      m % 2 === 0 ? mossMat : lushMossMat
    );
    patch.scale.set(1.35, 0.45, 1.25);
    patch.position.set(Math.cos(angle) * 1.55, 3.05 + Math.sin(m * 1.7) * 0.22, Math.sin(angle) * 1.4);
    guardianGroup.add(patch);
  }

  const leftArm = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 2.15, 18), ceramicWhiteMat);
  leftArm.position.set(-2.1, 1.25, 1.25);
  leftArm.rotation.set(0.78, 0, -0.32);
  leftArm.castShadow = true;
  guardianGroup.add(leftArm);

  const leftHand = new THREE.Mesh(new THREE.SphereGeometry(0.58, 18, 18), ceramicWhiteMat);
  leftHand.position.set(-1.75, 0.34, 2.68);
  guardianGroup.add(leftHand);

  guardianRightArm = new THREE.Group();
  guardianRightArm.position.set(1.9, 1.45, 0.95);
  const rArmMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 2.15, 18), ceramicWhiteMat);
  rArmMesh.position.set(0, -0.3, 0.85);
  rArmMesh.rotation.x = 1.05;
  guardianRightArm.add(rArmMesh);

  const rightHand = new THREE.Mesh(new THREE.SphereGeometry(0.62, 20, 20), ceramicWhiteMat);
  rightHand.position.set(-0.15, -1.12, 2.18);
  for (let f = -1; f <= 1; f++) {
    const finger = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.15, 0.45, 12), warmStoneTrimMat);
    finger.rotation.x = 1.35;
    finger.position.set(-0.15 + f * 0.22, -1.26, 2.68);
    guardianRightArm.add(finger);
  }
  const handMoss = new THREE.Mesh(new THREE.DodecahedronGeometry(0.44, 1), lushMossMat);
  handMoss.scale.set(1.25, 0.42, 1.25);
  handMoss.position.set(-0.15, -0.68, 2.18);
  guardianRightArm.add(rightHand, handMoss);
  guardianGroup.add(guardianRightArm);

  guardianHeadGroup = new THREE.Group();
  guardianHeadGroup.position.set(0, 3.85, 0.28);
  guardianHeadGroup.rotation.x = 0.24;

  const headMesh = new THREE.Mesh(new THREE.SphereGeometry(1.42, 32, 24), ceramicWhiteMat);
  headMesh.scale.set(1.16, 0.94, 1.04);
  headMesh.castShadow = true;
  guardianHeadGroup.add(headMesh);

  const headMoss = new THREE.Mesh(new THREE.SphereGeometry(1.12, 18, 12), mossMat);
  headMoss.scale.set(1.1, 0.38, 1.0);
  headMoss.position.set(-0.1, 1.12, -0.1);
  guardianHeadGroup.add(headMoss);

  const eyeSocketGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.22, 24);
  eyeSocketGeo.rotateX(Math.PI / 2);
  const eyeRimL = new THREE.Mesh(eyeSocketGeo, bronzeRimMat);
  eyeRimL.position.set(-0.54, 0.08, 1.32);
  const eyeRimR = eyeRimL.clone();
  eyeRimR.position.x = 0.54;
  guardianHeadGroup.add(eyeRimL, eyeRimR);

  const eyeLensGeo = new THREE.SphereGeometry(0.31, 20, 20);
  guardianLeftEye = new THREE.Mesh(eyeLensGeo, new THREE.MeshBasicMaterial({ color: 0x94a3b8 }));
  guardianRightEye = new THREE.Mesh(eyeLensGeo, new THREE.MeshBasicMaterial({ color: 0x94a3b8 }));
  guardianLeftEye.position.set(-0.54, 0.08, 1.36);
  guardianRightEye.position.set(0.54, 0.08, 1.36);
  guardianHeadGroup.add(guardianLeftEye, guardianRightEye);

  const lidGeo = new THREE.SphereGeometry(0.34, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.54);
  guardianLeftEyelid = new THREE.Mesh(lidGeo, warmStoneTrimMat);
  guardianRightEyelid = new THREE.Mesh(lidGeo, warmStoneTrimMat);
  guardianLeftEyelid.position.copy(guardianLeftEye.position);
  guardianRightEyelid.position.copy(guardianRightEye.position);
  guardianLeftEyelid.rotation.x = 0.32;
  guardianRightEyelid.rotation.x = 0.32;
  guardianHeadGroup.add(guardianLeftEyelid, guardianRightEyelid);

  const bowGroup = new THREE.Group();
  bowGroup.position.set(0.34, 1.26, 0.16);
  bowGroup.rotation.z = -0.15;

  const knot = new THREE.Mesh(new THREE.SphereGeometry(0.19, 14, 14), ribbonMat);
  const loopL = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.12, 12, 22), ribbonMat);
  loopL.position.set(-0.36, 0.08, 0);
  loopL.scale.set(1.22, 0.78, 0.65);
  const loopR = loopL.clone();
  loopR.position.set(0.36, 0.08, 0);
  bowGroup.add(knot, loopL, loopR);

  for (let seg = 0; seg < 8; seg++) {
    const segGeo = new THREE.PlaneGeometry(0.24, 0.29);
    const segL = new THREE.Mesh(segGeo, ribbonMat);
    const segR = new THREE.Mesh(segGeo, ribbonMat);
    segL.position.set(-0.18 - seg * 0.08, -0.15 - seg * 0.21, -seg * 0.06);
    segR.position.set(0.18 + seg * 0.06, -0.15 - seg * 0.21, -seg * 0.06);
    bowGroup.add(segL, segR);
    ribbonTailLeftNodes.push(segL);
    ribbonTailRightNodes.push(segR);
  }

  guardianHeadGroup.add(bowGroup);
  guardianGroup.add(guardianHeadGroup);
  scene.add(guardianGroup);
}

export function updateGuardianAnimations(dt, elapsed, wStr, wPhase) {
  for (let s = 0; s < ribbonTailLeftNodes.length; s++) {
    const flutter = Math.sin(wPhase * 1.9 - s * 0.55) * (0.16 + wStr * 0.25);
    ribbonTailLeftNodes[s].rotation.z = 0.25 + flutter;
    ribbonTailLeftNodes[s].rotation.x = Math.cos(wPhase * 1.4 - s * 0.4) * 0.22;
    ribbonTailRightNodes[s].rotation.z = -0.2 + flutter * 0.9;
    ribbonTailRightNodes[s].rotation.x = Math.sin(wPhase * 1.5 - s * 0.4) * 0.22;
  }

  if (guardianHeadGroup) {
    if (STATE.guardianAwakened) {
      STATE.guardianAwakeningProgress = Math.min(1, STATE.guardianAwakeningProgress + dt * 0.45);
      const p = STATE.guardianAwakeningProgress;
      guardianHeadGroup.rotation.x = THREE.MathUtils.lerp(0.24, -0.04, p) + Math.sin(elapsed * 0.8) * 0.03;
      guardianHeadGroup.rotation.y = Math.sin(elapsed * 0.45) * 0.18;
      if (guardianLeftEyelid && guardianRightEyelid) {
        guardianLeftEyelid.rotation.x = THREE.MathUtils.lerp(0.32, -0.35, p);
        guardianRightEyelid.rotation.x = THREE.MathUtils.lerp(0.32, -0.35, p);
      }
    } else {
      guardianHeadGroup.position.y = 3.85 + Math.sin(elapsed * 1.2) * 0.035;
    }
  }
}
