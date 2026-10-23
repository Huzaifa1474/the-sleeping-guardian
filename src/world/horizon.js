import * as THREE from 'three';
import * as BufferGeometryUtils from 'three/addons/utils/BufferGeometryUtils.js';
import { scene } from '../core/renderer.js';
import { WindSystem } from './wind.js';

export let horizonSkyTrainGroup = null;
let horizonTrainAngle = 0;
export const trainSteamPuffs = [];
export const distantSkyRings = [];
export const distantWaterfalls = [];

let steamSpawnTimer = 0;
let nextSteamIndex = 0;

function safeMergeGeometries(geometries) {
  if (!geometries || geometries.length === 0) return null;
  if (geometries.length === 1) return geometries[0];
  const hasIndex = geometries.some((g) => g.index !== null);
  const allIndexed = geometries.every((g) => g.index !== null);
  let processed = geometries;
  if (hasIndex && !allIndexed) {
    processed = geometries.map((g) => (g.index ? g.toNonIndexed() : g));
  }
  const merged = BufferGeometryUtils.mergeGeometries(processed);
  geometries.forEach((g) => g.dispose());
  return merged;
}

export function buildDistantHorizonLandmarks() {
  const horizonGroup = new THREE.Group();

  const viaductStoneMat = new THREE.MeshLambertMaterial({ color: 0xd6d3d1 });
  const viaductShadowStoneMat = new THREE.MeshLambertMaterial({ color: 0x94a3b8 });
  const warmSandstoneMat = new THREE.MeshLambertMaterial({ color: 0xe7e5e4 });
  const distantTurfMat = new THREE.MeshLambertMaterial({ color: 0x3f7d20 });
  const distantCliffMat = new THREE.MeshLambertMaterial({ color: 0x4b6382 });
  const goldRingMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
  const lanternLightMat = new THREE.MeshBasicMaterial({ color: 0xfde047 });

  // 1. GRAND ARCHED STONE SKY-VIADUCT (72 Piers merged by material into 4 draw calls)
  const viaductRadius = 132;
  const pierCount = 72;
  const spanLength = (2 * Math.PI * viaductRadius) / pierCount;

  const viaductStoneGeos = [];
  const viaductShadowStoneGeos = [];
  const warmSandstoneGeos = [];
  const lanternLightGeos = [];

  const mainPillarBase = new THREE.BoxGeometry(2.3, 18.0, 2.6);
  const pierCapBase = new THREE.BoxGeometry(2.8, 1.1, 3.1);
  const haunchBase = new THREE.BoxGeometry(2.4, 1.6, spanLength * 0.34);
  const roadDeckBase = new THREE.BoxGeometry(3.2, 0.85, spanLength + 0.35);
  const parapetBase = new THREE.BoxGeometry(0.32, 0.65, spanLength + 0.35);
  const lampPostBase = new THREE.CylinderGeometry(0.08, 0.1, 1.6, 6);
  const lampOrbBase = new THREE.SphereGeometry(0.26, 8, 8);

  const pierMat4 = new THREE.Matrix4();
  const partMat4 = new THREE.Matrix4();
  const transMat4 = new THREE.Matrix4();

  for (let i = 0; i < pierCount; i++) {
    const theta = (i / pierCount) * Math.PI * 2;
    const vx = Math.cos(theta) * viaductRadius;
    const vz = Math.sin(theta) * viaductRadius;

    pierMat4.makeRotationY(-theta);
    pierMat4.setPosition(vx, 3.8, vz);

    function addPart(baseGeo, localPos, localEuler, targetList) {
      const geo = baseGeo.clone();
      partMat4.identity();
      if (localEuler) partMat4.makeRotationFromEuler(localEuler);
      partMat4.setPosition(localPos);
      transMat4.multiplyMatrices(pierMat4, partMat4);
      geo.applyMatrix4(transMat4);
      targetList.push(geo);
    }

    addPart(mainPillarBase, new THREE.Vector3(0, -5.2, 0), null, viaductShadowStoneGeos);
    addPart(pierCapBase, new THREE.Vector3(0, 3.2, 0), null, viaductStoneGeos);
    [-1, 1].forEach((dir) => {
      addPart(
        haunchBase,
        new THREE.Vector3(0, 3.6, dir * spanLength * 0.24),
        new THREE.Euler(dir * 0.28, 0, 0),
        viaductStoneGeos
      );
    });
    addPart(roadDeckBase, new THREE.Vector3(0, 4.55, 0), null, warmSandstoneGeos);
    addPart(parapetBase, new THREE.Vector3(-1.38, 5.2, 0), null, viaductStoneGeos);
    addPart(parapetBase, new THREE.Vector3(1.38, 5.2, 0), null, viaductStoneGeos);

    if (i % 3 === 0) {
      addPart(lampPostBase, new THREE.Vector3(-1.38, 6.1, 0), null, viaductShadowStoneGeos);
      addPart(lampOrbBase, new THREE.Vector3(-1.38, 7.0, 0), null, lanternLightGeos);
    }
  }

  mainPillarBase.dispose();
  pierCapBase.dispose();
  haunchBase.dispose();
  roadDeckBase.dispose();
  parapetBase.dispose();
  lampPostBase.dispose();
  lampOrbBase.dispose();

  const mStone = safeMergeGeometries(viaductStoneGeos);
  if (mStone) {
    const mesh = new THREE.Mesh(mStone, viaductStoneMat);
    mesh.castShadow = false;
    horizonGroup.add(mesh);
  }
  const mShadowStone = safeMergeGeometries(viaductShadowStoneGeos);
  if (mShadowStone) {
    const mesh = new THREE.Mesh(mShadowStone, viaductShadowStoneMat);
    mesh.castShadow = false;
    horizonGroup.add(mesh);
  }
  const mRoad = safeMergeGeometries(warmSandstoneGeos);
  if (mRoad) {
    const mesh = new THREE.Mesh(mRoad, warmSandstoneMat);
    mesh.castShadow = false;
    horizonGroup.add(mesh);
  }
  const mLanterns = safeMergeGeometries(lanternLightGeos);
  if (mLanterns) {
    const mesh = new THREE.Mesh(mLanterns, lanternLightMat);
    mesh.castShadow = false;
    horizonGroup.add(mesh);
  }

  // 2. DETAILED STEAM-SPIRIT SKY-TRAIN (Brass-trimmed Locomotive + 5 Carriages)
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
  boiler.castShadow = false;

  const brassBands = new THREE.Mesh(new THREE.CylinderGeometry(0.98, 0.98, 0.35, 16), brassTrimMat);
  brassBands.rotation.x = Math.PI / 2;
  brassBands.position.set(0, 1.35, 1.2);
  brassBands.castShadow = false;

  const smokeStack = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.24, 1.35, 12), locoBodyMat);
  smokeStack.position.set(0, 2.55, 2.1);
  smokeStack.castShadow = false;

  const steamDome = new THREE.Mesh(new THREE.SphereGeometry(0.45, 12, 12), brassTrimMat);
  steamDome.position.set(0, 2.35, 0.4);
  steamDome.castShadow = false;

  const cab = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.3, 2.1), carriageCrimsonMat);
  cab.position.set(0, 1.65, -2.1);
  cab.castShadow = false;

  const cabRoof = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.25, 2.4), locoBodyMat);
  cabRoof.position.set(0, 2.85, -2.1);
  cabRoof.castShadow = false;

  const cowCatcher = new THREE.Mesh(new THREE.ConeGeometry(1.1, 1.2, 4), brassTrimMat);
  cowCatcher.rotation.x = Math.PI / 2;
  cowCatcher.rotation.z = Math.PI / 4;
  cowCatcher.position.set(0, 0.65, 3.3);
  cowCatcher.castShadow = false;

  // Warm headlight beam cone projecting ahead of the locomotive
  const headlightBeam = new THREE.Mesh(
    new THREE.ConeGeometry(2.6, 14.0, 16, 1, true),
    new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.18, side: THREE.DoubleSide, depthWrite: false })
  );
  headlightBeam.rotation.x = -Math.PI / 2;
  headlightBeam.position.set(0, 1.5, 10.0);
  headlightBeam.castShadow = false;

  loco.add(boiler, brassBands, smokeStack, steamDome, cab, cabRoof, cowCatcher, headlightBeam);
  loco.userData = { offsetAngle: 0, isLoco: true };
  horizonSkyTrainGroup.add(loco);

  // Cars 1..5: Ornate Passenger Carriages with Clerestory Roofs & Merged Windows
  for (let c = 1; c <= 5; c++) {
    const car = new THREE.Group();
    const lowerHull = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.1, 6.4), carriageCrimsonMat);
    lowerHull.position.y = 0.85;
    lowerHull.castShadow = false;

    const upperSalon = new THREE.Mesh(new THREE.BoxGeometry(2.15, 1.05, 6.2), carriageCreamMat);
    upperSalon.position.y = 1.85;
    upperSalon.castShadow = false;

    // Clerestory arched roof
    const roofMain = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.12, 6.5, 12), locoBodyMat);
    roofMain.rotation.x = Math.PI / 2;
    roofMain.scale.set(1.0, 0.45, 1.0);
    roofMain.position.y = 2.42;
    roofMain.castShadow = false;

    // Merged passenger windows along both sides of this carriage
    const winGeos = [];
    for (let w = -2; w <= 2; w++) {
      const g = new THREE.BoxGeometry(2.24, 0.58, 0.82);
      g.applyMatrix4(new THREE.Matrix4().setPosition(0, 1.85, w * 1.12));
      winGeos.push(g);
    }
    const mergedWins = safeMergeGeometries(winGeos);
    const winMesh = new THREE.Mesh(mergedWins, windowGlowMat);
    winMesh.castShadow = false;
    car.add(winMesh);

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
    puff.castShadow = false;
    scene.add(puff);
    trainSteamPuffs.push({ mesh: puff, age: sp * 0.15, active: false });
  }

  // 3. DISTANT FLOATING SANCTUARY ARCHIPELAGOS (Static geometry merged by material)
  const archipelagos = [
    { angle: 0.42, dist: 255, y: 28, scale: 1.35, hasWaterfall: true },
    { angle: 1.65, dist: 290, y: 36, scale: 1.55, hasWaterfall: true },
    { angle: 2.85, dist: 245, y: 24, scale: 1.20, hasWaterfall: false },
    { angle: 4.15, dist: 310, y: 42, scale: 1.75, hasWaterfall: true },
    { angle: 5.38, dist: 270, y: 31, scale: 1.40, hasWaterfall: true }
  ];

  const archCliffGeos = [];
  const archTurfGeos = [];
  const archSandstoneGeos = [];
  const archStoneGeos = [];

  archipelagos.forEach((arc) => {
    const ax = Math.cos(arc.angle) * arc.dist;
    const az = Math.sin(arc.angle) * arc.dist;
    const s = arc.scale;

    const rootMat4 = new THREE.Matrix4().setPosition(ax, arc.y, az);

    function addArchPart(geo, localPos, localEuler, targetList) {
      partMat4.identity();
      if (localEuler) partMat4.makeRotationFromEuler(localEuler);
      partMat4.setPosition(localPos);
      transMat4.multiplyMatrices(rootMat4, partMat4);
      geo.applyMatrix4(transMat4);
      targetList.push(geo);
    }

    addArchPart(new THREE.ConeGeometry(22 * s, 34 * s, 9), new THREE.Vector3(0, -17 * s, 0), new THREE.Euler(Math.PI, 0, 0), archCliffGeos);
    addArchPart(new THREE.CylinderGeometry(21 * s, 22 * s, 4.5 * s, 12), new THREE.Vector3(0, 2.0 * s, 0), null, archTurfGeos);
    addArchPart(new THREE.CylinderGeometry(12 * s, 15 * s, 5.0 * s, 12), new THREE.Vector3(0, 6.2 * s, 0), null, archTurfGeos);
    addArchPart(new THREE.CylinderGeometry(3.2 * s, 4.6 * s, 18 * s, 12), new THREE.Vector3(0, 16 * s, 0), null, archSandstoneGeos);
    addArchPart(new THREE.SphereGeometry(3.6 * s, 16, 12), new THREE.Vector3(0, 25 * s, 0), null, archStoneGeos);

    // Dynamic rotating celestial astrolabe ring crowns the sanctuary
    const skyRing = new THREE.Mesh(new THREE.TorusGeometry(8.5 * s, 0.35 * s, 10, 36), goldRingMat);
    skyRing.position.set(ax, arc.y + 25 * s, az);
    skyRing.castShadow = false;
    horizonGroup.add(skyRing);
    distantSkyRings.push(skyRing);

    // Dynamic cascading mist waterfall pouring into the cloud sea
    if (arc.hasWaterfall) {
      const wfGeo = new THREE.CylinderGeometry(1.4 * s, 3.2 * s, 38 * s, 10, 1, true);
      const wfMat = new THREE.MeshBasicMaterial({
        color: 0xe0f2fe,
        transparent: true,
        opacity: 0.52,
        side: THREE.DoubleSide
      });
      const wfMesh = new THREE.Mesh(wfGeo, wfMat);
      wfMesh.position.set(ax + 14 * s, arc.y - 16 * s, az);
      wfMesh.castShadow = false;
      horizonGroup.add(wfMesh);
      distantWaterfalls.push(wfMesh);
    }
  });

  const mArchCliff = safeMergeGeometries(archCliffGeos);
  if (mArchCliff) {
    const mesh = new THREE.Mesh(mArchCliff, distantCliffMat);
    mesh.castShadow = false;
    horizonGroup.add(mesh);
  }
  const mArchTurf = safeMergeGeometries(archTurfGeos);
  if (mArchTurf) {
    const mesh = new THREE.Mesh(mArchTurf, distantTurfMat);
    mesh.castShadow = false;
    horizonGroup.add(mesh);
  }
  const mArchSand = safeMergeGeometries(archSandstoneGeos);
  if (mArchSand) {
    const mesh = new THREE.Mesh(mArchSand, warmSandstoneMat);
    mesh.castShadow = false;
    horizonGroup.add(mesh);
  }
  const mArchStone = safeMergeGeometries(archStoneGeos);
  if (mArchStone) {
    const mesh = new THREE.Mesh(mArchStone, viaductStoneMat);
    mesh.castShadow = false;
    horizonGroup.add(mesh);
  }

  // 4. CREPUSCULAR SUNBEAM SHAFTS (God-Rays merged into single geometry)
  const rayMat = new THREE.MeshBasicMaterial({
    color: 0xfffbeb,
    transparent: true,
    opacity: 0.065,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  const rayGeos = [];
  for (let r = 0; r < 7; r++) {
    const rayGeo = new THREE.ConeGeometry(28 + r * 6, 320, 12, 1, true);
    partMat4.identity();
    partMat4.makeRotationFromEuler(new THREE.Euler(0.25, 0, -0.48));
    partMat4.setPosition(-180 - r * 28, 95, 150 + (r - 3) * 42);
    rayGeo.applyMatrix4(partMat4);
    rayGeos.push(rayGeo);
  }
  const mergedRays = safeMergeGeometries(rayGeos);
  if (mergedRays) {
    const rayMesh = new THREE.Mesh(mergedRays, rayMat);
    rayMesh.castShadow = false;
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
