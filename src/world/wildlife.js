import * as THREE from 'three';
import { scene } from '../core/renderer.js';
import { getHillHeight } from './terrain.js';
import { WindSystem } from './wind.js';

export const seagulls = [];
export const butterflies = [];
export const driftingPetals = [];

export function buildLivingWildlife() {
  const whiteMat = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide });
  const petalMat = new THREE.MeshBasicMaterial({ color: 0xfecdd3, side: THREE.DoubleSide });

  for (let s = 0; s < 10; s++) {
    const gull = new THREE.Group();
    const wingGeo = new THREE.PlaneGeometry(0.72, 0.24);
    const wingL = new THREE.Mesh(wingGeo, whiteMat);
    const wingR = new THREE.Mesh(wingGeo, whiteMat);
    wingL.position.x = -0.35;
    wingR.position.x = 0.35;
    gull.add(wingL, wingR);
    scene.add(gull);
    seagulls.push({
      group: gull,
      wingL,
      wingR,
      angle: (s / 10) * Math.PI * 2,
      radius: 22 + (s % 3) * 11,
      height: 18 + (s % 4) * 3.2,
      speed: 0.22 + (s % 3) * 0.05
    });
  }

  for (let b = 0; b < 26; b++) {
    const bf = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.18), whiteMat);
    const angle = Math.random() * Math.PI * 2;
    const r = 3 + Math.random() * 16;
    const bx = Math.cos(angle) * r;
    const bz = Math.sin(angle) * r;
    bf.position.set(bx, getHillHeight(bx, bz) + 0.8, bz);
    scene.add(bf);
    butterflies.push({
      mesh: bf,
      centerX: bx,
      centerZ: bz,
      phase: Math.random() * Math.PI * 2
    });
  }

  for (let p = 0; p < 60; p++) {
    const petal = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 0.08), petalMat);
    petal.position.set((Math.random() - 0.5) * 44, 4 + Math.random() * 12, (Math.random() - 0.5) * 44);
    scene.add(petal);
    driftingPetals.push({
      mesh: petal,
      speed: 0.8 + Math.random() * 0.7,
      phase: Math.random() * Math.PI * 2
    });
  }
}

export function updateWildlifeAnimations(dt, elapsed, wStr) {
  seagulls.forEach((g) => {
    g.angle += dt * g.speed;
    g.group.position.set(
      Math.cos(g.angle) * g.radius,
      g.height + Math.sin(elapsed * 1.2 + g.angle) * 0.8,
      Math.sin(g.angle) * g.radius
    );
    g.group.rotation.y = -g.angle;
    const flap = Math.sin(elapsed * 5.5 + g.angle) * 0.42;
    g.wingL.rotation.z = flap;
    g.wingR.rotation.z = -flap;
  });

  butterflies.forEach((bf) => {
    const t = elapsed * 2.2 + bf.phase;
    const bx = bf.centerX + Math.sin(t) * 1.2;
    const bz = bf.centerZ + Math.cos(t * 0.8) * 1.2;
    bf.mesh.position.set(bx, getHillHeight(bx, bz) + 0.65 + Math.sin(t * 3.1) * 0.25, bz);
    bf.mesh.rotation.y = t;
  });

  driftingPetals.forEach((p) => {
    p.mesh.position.x += WindSystem.dirX * wStr * p.speed * dt * 2.4;
    p.mesh.position.z += WindSystem.dirZ * wStr * p.speed * dt * 2.4;
    p.mesh.position.y -= dt * 0.35;
    p.mesh.rotation.x += dt * 1.5;
    p.mesh.rotation.y += dt * 1.2;
    if (p.mesh.position.x > 26) p.mesh.position.x = -26;
    if (p.mesh.position.z < -26) p.mesh.position.z = 26;
    if (p.mesh.position.y < 2) p.mesh.position.y = 15;
  });
}
