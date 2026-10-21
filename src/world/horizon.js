import * as THREE from 'three';
import { scene } from '../core/renderer.js';
import { WindSystem } from './wind.js';

export let horizonSkyTrainGroup = null;
let horizonTrainAngle = 0;
export const trainSteamPuffs = [];
export const distantSkyRings = [];
export const distantWaterfalls = [];

let steamSpawnTimer = 0;
let nextSteamIndex = 0;

export function buildDistantHorizonLandmarks() {
  const horizonGroup = new THREE.Group();

  const viaductStoneMat = new THREE.MeshLambertMaterial({ color: 0xd6d3d1 });
  const viaductShadowStoneMat = new THREE.MeshLambertMaterial({ color: 0x94a3b8 });
  const warmSandstoneMat = new THREE.MeshLambertMaterial({ color: 0xe7e5e4 });
  const distantTurfMat = new THREE.MeshLambertMaterial({ color: 0x3f7d20 });
  const distantCliffMat = new THREE.MeshLambertMaterial({ color: 0x4b6382 });
  const goldRingMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
  const lanternLightMat = new THREE.MeshBasicMaterial({ color: 0xfde047 });

  // 1. GRAND ARCHED STONE SKY-VIADUCT (Radius = 132, with true vaulted masonry piers, arches & lanterns)
  const viaductRadius = 132;
  const pierCount = 72;
  const spanLength = (2 * Math.PI * viaductRadius) / pierCount;

  for (let i = 0; i < pierCount; i++) {
    const theta = (i / pierCount) * Math.PI * 2;
    const vx = Math.cos(theta) * viaductRadius;
    const vz = Math.sin(theta) * viaductRadius;

    const pierGroup = new THREE.Group();
    pierGroup.position.set(vx, 3.8, vz);
    pierGroup.rotation.y = -theta;

    // Tapered stone masonry pier descending deep into the cloud sea
    const mainPillar = new THREE.Mesh(new THREE.BoxGeometry(2.3, 18.0, 2.6), viaductShadowStoneMat);
    mainPillar.position.y = -5.2;

    // Flared pier capital & cutwater buttress
    const pierCap = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.1, 3.1), viaductStoneMat);
    pierCap.position.y = 3.2;

    // Vaulted Roman/Ghibli Arch Haunches on either side of the pier
    [-1, 1].forEach((dir) => {
      const haunch = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.6, spanLength * 0.34), viaductStoneMat);
      haunch.position.set(0, 3.6, dir * spanLength * 0.24);
      haunch.rotation.x = dir * 0.28;
      pierGroup.add(haunch);
    });

    // Continuous upper viaduct roadbed deck + twin stone parapet walls
    const roadDeck = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.85, spanLength + 0.35), warmSandstoneMat);
    roadDeck.position.y = 4.55;

    const parapetIn = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.65, spanLength + 0.35), viaductStoneMat);
    parapetIn.position.set(-1.38, 5.2, 0);
    const parapetOut = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.65, spanLength + 0.35), viaductStoneMat);
    parapetOut.position.set(1.38, 5.2, 0);

    pierGroup.add(mainPillar, pierCap, roadDeck, parapetIn, parapetOut);

    // Warm glowing viaduct beacon lanterns every 3rd pier
    if (i % 3 === 0) {
      const lampPost = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 1.6, 6), viaductShadowStoneMat);
      lampPost.position.set(-1.38, 6.1, 0);
      const lampOrb = new THREE.Mesh(new THREE.SphereGeometry(0.26, 8, 8), lanternLightMat);
      lampOrb.position.set(-1.38, 7.0, 0);
      pierGroup.add(lampPost, lampOrb);
    }

    horizonGroup.add(pierGroup);
  }

  // 2. DETAILED STEAM-SPIRIT SKY-TRAIN (Brass-trimmed Locomotive + 5 Ornate Clerestory Carriages + Steam Puffs)
  horizonSkyTrainGroup = new THREE.Group();
  const locoBodyMat = new THREE.MeshLambertMaterial({ color: 0x1e293b });
  const brassTrimMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.3, metalness: 0.7 });
  const carriageCreamMat = new THREE.MeshLambertMaterial({ color: 0xfffbeb });
  const carriageCrimsonMat = new THREE.MeshLambertMaterial({ color: 0x991b1b });
  const windowGlowMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });

  // Car 0: Detailed Steam Locomotive
  const loco = new THREE.Group();
  const boiler = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 4.6, 16), locoBodyMat);
  boiler.rotation.x = Math.PI / 2;
  boiler.position.set(0, 1.35, 0.6);

  const brassBands = new THREE.Mesh(new THREE.CylinderGeometry(0.98, 0.98, 0.35, 16), brassTrimMat);
  brassBands.rotation.x = Math.PI / 2;
  brassBands.position.set(0, 1.35, 1.2);

  const smokeStack = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.24, 1.35, 12), locoBodyMat);
  smokeStack.position.set(0, 2.55, 2.1);

  const steamDome = new THREE.Mesh(new THREE.SphereGeometry(0.45, 12, 12), brassTrimMat);
  steamDome.position.set(0, 2.35, 0.4);

  const cab = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.3, 2.1), carriageCrimsonMat);
  cab.position.set(0, 1.65, -2.1);
  const cabRoof = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.25, 2.4), locoBodyMat);
  cabRoof.position.set(0, 2.85, -2.1);

  const cowCatcher = new THREE.Mesh(new THREE.ConeGeometry(1.1, 1.2, 4), brassTrimMat);
  cowCatcher.rotation.x = Math.PI / 2;
  cowCatcher.rotation.z = Math.PI / 4;
  cowCatcher.position.set(0, 0.65, 3.3);

  // Warm headlight beam cone projecting ahead of the locomotive
  const headlightBeam = new THREE.Mesh(
    new THREE.ConeGeometry(2.6, 14.0, 16, 1, true),
    new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.18, side: THREE.DoubleSide, depthWrite: false })
  );
  headlightBeam.rotation.x = -Math.PI / 2;
  headlightBeam.position.set(0, 1.5, 10.0);

  loco.add(boiler, brassBands, smokeStack, steamDome, cab, cabRoof, cowCatcher, headlightBeam);
  loco.userData = { offsetAngle: 0, isLoco: true };
  horizonSkyTrainGroup.add(loco);

  // Cars 1..5: Ornate Passenger Carriages with Clerestory Roofs & Glowing Windows
  for (let c = 1; c <= 5; c++) {
    const car = new THREE.Group();
    const lowerHull = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.1, 6.4), carriageCrimsonMat);
    lowerHull.position.y = 0.85;
    const upperSalon = new THREE.Mesh(new THREE.BoxGeometry(2.15, 1.05, 6.2), carriageCreamMat);
    upperSalon.position.y = 1.85;

    // Clerestory arched roof
    const roofMain = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.12, 6.5, 12), locoBodyMat);
    roofMain.rotation.x = Math.PI / 2;
    roofMain.scale.set(1.0, 0.45, 1.0);
    roofMain.position.y = 2.42;

    // Individual warm lit passenger windows along both sides
    for (let w = -2; w <= 2; w++) {
      const winPane = new THREE.Mesh(new THREE.BoxGeometry(2.24, 0.58, 0.82), windowGlowMat);
      winPane.position.set(0, 1.85, w * 1.12);
      car.add(winPane);
    }

    car.add(lowerHull, upperSalon, roofMain);
    car.userData = { offsetAngle: -c * 0.056, isLoco: false };
    horizonSkyTrainGroup.add(car);
  }
  scene.add(horizonSkyTrainGroup);

  // Pool of 18 Volumetric Steam Puffs rising from the Sky-Train Locomotive
  const steamGeo = new THREE.IcosahedronGeometry(0.85, 2);
  const steamMat = new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true, opacity: 0.75 });
  for (let sp = 0; sp < 18; sp++) {
    const puff = new THREE.Mesh(steamGeo, steamMat.clone());
    puff.position.set(viaductRadius, -50, 0);
    scene.add(puff);
    trainSteamPuffs.push({ mesh: puff, age: sp * 0.15, active: false });
  }

  // 3. DISTANT FLOATING SANCTUARY ARCHIPELAGOS, CITADELS & WATERFALLS (Radius 230..360)
  const archipelagos = [
    { angle: 0.42, dist: 255, y: 28, scale: 1.35, hasWaterfall: true },
    { angle: 1.65, dist: 290, y: 36, scale: 1.55, hasWaterfall: true },
    { angle: 2.85, dist: 245, y: 24, scale: 1.20, hasWaterfall: false },
    { angle: 4.15, dist: 310, y: 42, scale: 1.75, hasWaterfall: true },
    { angle: 5.38, dist: 270, y: 31, scale: 1.40, hasWaterfall: true }
  ];

  archipelagos.forEach((arc) => {
    const ax = Math.cos(arc.angle) * arc.dist;
    const az = Math.sin(arc.angle) * arc.dist;
    const s = arc.scale;

    const sanctGroup = new THREE.Group();
    sanctGroup.position.set(ax, arc.y, az);

    // Inverted craggy floating rock base
    const rockUnder = new THREE.Mesh(new THREE.ConeGeometry(22 * s, 34 * s, 9), distantCliffMat);
    rockUnder.rotation.x = Math.PI;
    rockUnder.position.y = -17 * s;

    // Lush green terraced mesa crown
    const mesaTop = new THREE.Mesh(new THREE.CylinderGeometry(21 * s, 22 * s, 4.5 * s, 12), distantTurfMat);
    mesaTop.position.y = 2.0 * s;

    const upperTerrace = new THREE.Mesh(new THREE.CylinderGeometry(12 * s, 15 * s, 5.0 * s, 12), distantTurfMat);
    upperTerrace.position.y = 6.2 * s;

    // Ancient White Citadel Spire & Sanctuary Dome
    const citadelTower = new THREE.Mesh(new THREE.CylinderGeometry(3.2 * s, 4.6 * s, 18 * s, 12), warmSandstoneMat);
    citadelTower.position.y = 16 * s;

    const citadelDome = new THREE.Mesh(new THREE.SphereGeometry(3.6 * s, 16, 12), viaductStoneMat);
    citadelDome.position.y = 25 * s;

    // Slowly rotating celestial astrolabe ring crowning the distant sanctuary
    const skyRing = new THREE.Mesh(new THREE.TorusGeometry(8.5 * s, 0.35 * s, 10, 36), goldRingMat);
    skyRing.position.y = 25 * s;
    sanctGroup.add(rockUnder, mesaTop, upperTerrace, citadelTower, citadelDome, skyRing);
    distantSkyRings.push(skyRing);

    // Cascading Mist Waterfall pouring off the floating island cliff into the cloud sea
    if (arc.hasWaterfall) {
      const wfGeo = new THREE.CylinderGeometry(1.4 * s, 3.2 * s, 38 * s, 10, 1, true);
      const wfMat = new THREE.MeshBasicMaterial({
        color: 0xe0f2fe,
        transparent: true,
        opacity: 0.52,
        side: THREE.DoubleSide
      });
      const wfMesh = new THREE.Mesh(wfGeo, wfMat);
      wfMesh.position.set(14 * s, -16 * s, 0);
      sanctGroup.add(wfMesh);
      distantWaterfalls.push(wfMesh);
    }

    horizonGroup.add(sanctGroup);
  });

  // 4. CREPUSCULAR SUNBEAM SHAFTS (God-Rays slanting down from the sun direction across the far cloud sea)
  const rayMat = new THREE.MeshBasicMaterial({
    color: 0xfffbeb,
    transparent: true,
    opacity: 0.065,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  for (let r = 0; r < 7; r++) {
    const rayGeo = new THREE.ConeGeometry(28 + r * 6, 320, 12, 1, true);
    const rayMesh = new THREE.Mesh(rayGeo, rayMat);
    rayMesh.position.set(-180 - r * 28, 95, 150 + (r - 3) * 42);
    rayMesh.rotation.z = -0.48;
    rayMesh.rotation.x = 0.25;
    horizonGroup.add(rayMesh);
  }

  scene.add(horizonGroup);
}

export function updateHorizonAnimations(dt, elapsed, wStr) {
  if (horizonSkyTrainGroup) {
    horizonTrainAngle += dt * 0.042;
    const viaductR = 132;
    let locoWorldX = 0, locoWorldZ = 0;

    horizonSkyTrainGroup.children.forEach((car) => {
      const a = horizonTrainAngle + car.userData.offsetAngle;
      const cx = Math.cos(a) * viaductR;
      const cz = Math.sin(a) * viaductR;
      car.position.set(cx, 8.75, cz);
      car.rotation.y = -a;
      if (car.userData.isLoco) {
        locoWorldX = cx;
        locoWorldZ = cz;
      }
    });

    steamSpawnTimer += dt;
    if (steamSpawnTimer > 0.16 && trainSteamPuffs.length > 0) {
      steamSpawnTimer = 0;
      const p = trainSteamPuffs[nextSteamIndex];
      nextSteamIndex = (nextSteamIndex + 1) % trainSteamPuffs.length;
      p.active = true;
      p.age = 0;
      p.mesh.position.set(locoWorldX, 11.6, locoWorldZ);
      p.mesh.scale.setScalar(0.55);
      p.mesh.material.opacity = 0.78;
    }

    trainSteamPuffs.forEach((p) => {
      if (!p.active) return;
      p.age += dt;
      p.mesh.position.y += dt * 2.6;
      p.mesh.position.x += WindSystem.dirX * wStr * dt * 1.8;
      p.mesh.position.z += WindSystem.dirZ * wStr * dt * 1.8;
      const sc = 0.55 + p.age * 1.35;
      p.mesh.scale.setScalar(sc);
      p.mesh.material.opacity = Math.max(0, 0.78 * (1.0 - p.age / 2.6));
      if (p.age >= 2.6) {
        p.active = false;
        p.mesh.position.y = -50;
      }
    });
  }

  distantSkyRings.forEach((ring, i) => {
    ring.rotation.y = elapsed * (0.25 + i * 0.05);
    ring.rotation.x = Math.sin(elapsed * 0.4 + i) * 0.35;
  });
  distantWaterfalls.forEach((wf, i) => {
    wf.scale.x = 0.95 + Math.sin(elapsed * 3.5 + i) * 0.08;
    wf.material.opacity = 0.46 + Math.cos(elapsed * 4.2 + i) * 0.08;
  });
}
