import * as THREE from 'three';
import * as BufferGeometryUtils from 'three/addons/utils/BufferGeometryUtils.js';
import { scene } from '../core/renderer.js';
import { getHillHeight } from './terrain.js';
import { SECRETS } from '../config/constants.js';
import { STATE } from '../config/state.js';

export const secretBeacons = [];
export let biplanePropeller = null;
export let foxGroup = null;
export let sheepGroup = null;
export let tapirGroup = null;
export let shoebillGroup = null;
export let baobabMeshGroup = null;
export const windmillRotors = [];
export const dreamWorldGroup = new THREE.Group();
export let lighthouseBeam = null;
export let gramoDisc = null;
export let radiantLotusMesh = null;
export let singingBowlGroup = null;
export let cherryPetalsGroup = null;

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

export function buildAllSecretsOnHill() {
  const woodMat = new THREE.MeshLambertMaterial({ color: 0x854d0e });
  const darkWoodMat = new THREE.MeshLambertMaterial({ color: 0x451a03 });
  const creamMat = new THREE.MeshLambertMaterial({ color: 0xfef3c7 });
  const redMat = new THREE.MeshLambertMaterial({ color: 0xdc2626 });
  const stoneMat = new THREE.MeshLambertMaterial({ color: 0x94a3b8 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.35, metalness: 0.65 });
  const goldMat = new THREE.MeshBasicMaterial({ color: 0xfde047 });

  // 1. Detailed Crashed Biplane (Hero Prop)
  const planeGroup = new THREE.Group();
  const py = getHillHeight(-7.5, 10.5);
  planeGroup.position.set(-7.5, py + 0.42, 10.5);
  planeGroup.rotation.set(0.46, 0.65, -0.16);

  const creamGeos = [];
  const redGeos = [];
  const darkWoodGeos = [];

  // Fuselage (cream)
  const gFuse = new THREE.CylinderGeometry(0.42, 0.22, 3.2, 16);
  gFuse.rotateX(Math.PI / 2);
  creamGeos.push(gFuse);

  // Cowling (red)
  const gCowl = new THREE.CylinderGeometry(0.44, 0.42, 0.58, 16);
  gCowl.rotateX(Math.PI / 2);
  gCowl.translate(0, 0, 1.62);
  redGeos.push(gCowl);

  // Cockpit rim (dark wood)
  const gRim = new THREE.TorusGeometry(0.32, 0.06, 10, 18);
  gRim.rotateX(Math.PI / 2);
  gRim.translate(0, 0.36, -0.15);
  darkWoodGeos.push(gRim);

  // Top wing (red)
  const gTopWing = new THREE.BoxGeometry(4.2, 0.09, 0.78);
  gTopWing.translate(0, 0.68, 0.35);
  redGeos.push(gTopWing);

  // Bottom wing (cream)
  const gBotWing = new THREE.BoxGeometry(3.8, 0.09, 0.74);
  gBotWing.translate(0, -0.18, 0.35);
  creamGeos.push(gBotWing);

  // Struts (dark wood)
  [-1.35, 1.35].forEach((wx) => {
    const gStrut = new THREE.CylinderGeometry(0.035, 0.035, 0.86, 8);
    gStrut.translate(wx, 0.25, 0.35);
    darkWoodGeos.push(gStrut);
  });

  // Wheels (dark wood)
  [-0.55, 0.55].forEach((lx) => {
    const gWheel = new THREE.TorusGeometry(0.22, 0.07, 10, 16);
    gWheel.rotateY(Math.PI / 2);
    gWheel.translate(lx, -0.58, 0.85);
    darkWoodGeos.push(gWheel);
  });

  // Tail fin (red)
  const gTailFin = new THREE.BoxGeometry(0.08, 0.68, 0.55);
  gTailFin.translate(0, 0.34, -1.45);
  redGeos.push(gTailFin);

  // Tail plane (cream)
  const gTailPlane = new THREE.BoxGeometry(1.35, 0.07, 0.45);
  gTailPlane.translate(0, 0.12, -1.45);
  creamGeos.push(gTailPlane);

  const mCream = safeMergeGeometries(creamGeos);
  const mRed = safeMergeGeometries(redGeos);
  const mDarkWood = safeMergeGeometries(darkWoodGeos);

  const mCreamMesh = new THREE.Mesh(mCream, creamMat);
  mCreamMesh.castShadow = true;
  const mRedMesh = new THREE.Mesh(mRed, redMat);
  mRedMesh.castShadow = true;
  const mDarkWoodMesh = new THREE.Mesh(mDarkWood, darkWoodMat);
  mDarkWoodMesh.castShadow = true;

  biplanePropeller = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.15, 0.06), darkWoodMat);
  biplanePropeller.position.set(0, 0, 1.96);
  biplanePropeller.castShadow = true;

  planeGroup.add(mCreamMesh, mRedMesh, mDarkWoodMesh, biplanePropeller);
  scene.add(planeGroup);

  // 2. Hat-shaped Stone ("a boa constrictor digesting an elephant")
  const hatGroup = new THREE.Group();
  const hy = getHillHeight(8.2, 9.2);
  hatGroup.position.set(8.2, hy, 9.2);
  const gBrim = new THREE.CylinderGeometry(1.4, 1.65, 0.24, 24);
  const gBack = new THREE.SphereGeometry(0.74, 22, 18);
  gBack.scale(1.32, 0.95, 0.88);
  gBack.translate(-0.18, 0.48, 0);
  const gHead = new THREE.SphereGeometry(0.44, 18, 14);
  gHead.translate(0.65, 0.34, 0);
  const mHat = safeMergeGeometries([gBrim, gBack, gHead]);
  const hatMesh = new THREE.Mesh(mHat, stoneMat);
  hatMesh.castShadow = false;
  hatGroup.add(hatMesh);
  scene.add(hatGroup);

  // 3. Baobab Sprout
  baobabMeshGroup = new THREE.Group();
  const by = getHillHeight(-11.2, 1.8);
  baobabMeshGroup.position.set(-11.2, by, 1.8);
  const bTrunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.32, 1.15, 12), woodMat);
  bTrunk.position.y = 0.55;
  bTrunk.castShadow = false;
  const bCrown1 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.58, 1), new THREE.MeshLambertMaterial({ color: 0x4d7c0f }));
  bCrown1.position.set(0, 1.25, 0);
  bCrown1.castShadow = false;
  const bCrown2 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.42, 1), new THREE.MeshLambertMaterial({ color: 0x65a30d }));
  bCrown2.position.set(0.32, 1.12, 0.18);
  bCrown2.castShadow = false;
  baobabMeshGroup.add(bTrunk, bCrown1, bCrown2);
  scene.add(baobabMeshGroup);

  // 4. The Quiet Fox
  foxGroup = new THREE.Group();
  const fy = getHillHeight(11.8, 1.2);
  foxGroup.position.set(11.8, fy, 1.2);
  const foxMat = new THREE.MeshLambertMaterial({ color: 0xea580c });

  const foxOrangeGeos = [];
  const foxCreamGeos = [];

  const gFoxBody = new THREE.CylinderGeometry(0.22, 0.30, 0.68, 14);
  gFoxBody.translate(0, 0.36, 0);
  foxOrangeGeos.push(gFoxBody);

  const gFoxChest = new THREE.SphereGeometry(0.21, 12, 12);
  gFoxChest.translate(0, 0.45, 0.16);
  foxCreamGeos.push(gFoxChest);

  const gFoxHead = new THREE.SphereGeometry(0.25, 16, 14);
  gFoxHead.translate(0, 0.74, 0.16);
  foxOrangeGeos.push(gFoxHead);

  const gFoxSnout = new THREE.ConeGeometry(0.11, 0.28, 10);
  gFoxSnout.rotateX(Math.PI / 2);
  gFoxSnout.translate(0, 0.72, 0.42);
  foxCreamGeos.push(gFoxSnout);

  [-0.14, 0.14].forEach((ex) => {
    const gEar = new THREE.ConeGeometry(0.08, 0.24, 8);
    gEar.translate(ex, 0.98, 0.14);
    foxOrangeGeos.push(gEar);
  });

  const gFoxTail = new THREE.ConeGeometry(0.19, 0.65, 12);
  gFoxTail.rotateX(-0.88);
  gFoxTail.translate(0, 0.34, -0.38);
  foxOrangeGeos.push(gFoxTail);

  const gFoxTailTip = new THREE.SphereGeometry(0.14, 10, 10);
  gFoxTailTip.translate(0, 0.52, -0.62);
  foxCreamGeos.push(gFoxTailTip);

  const mFoxOrange = safeMergeGeometries(foxOrangeGeos);
  const mFoxCream = safeMergeGeometries(foxCreamGeos);
  const mFoxOrangeMesh = new THREE.Mesh(mFoxOrange, foxMat);
  const mFoxCreamMesh = new THREE.Mesh(mFoxCream, creamMat);
  mFoxOrangeMesh.castShadow = false;
  mFoxCreamMesh.castShadow = false;
  foxGroup.add(mFoxOrangeMesh, mFoxCreamMesh);
  scene.add(foxGroup);

  // 5. Rose Under a Glass Dome
  const roseGroup = new THREE.Group();
  const ry = getHillHeight(-5.2, -7.8);
  roseGroup.position.set(-5.2, ry, -7.8);
  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.62, 0.48, 22), stoneMat);
  pedestal.position.y = 0.24;
  pedestal.castShadow = false;
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.42, 8), new THREE.MeshLambertMaterial({ color: 0x15803d }));
  stem.position.y = 0.65;
  stem.castShadow = false;
  const roseBloom = new THREE.Mesh(new THREE.DodecahedronGeometry(0.19, 1), redMat);
  roseBloom.position.y = 0.88;
  roseBloom.castShadow = false;
  const glassDome = new THREE.Mesh(
    new THREE.CylinderGeometry(0.40, 0.44, 0.96, 22),
    new THREE.MeshLambertMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.42 })
  );
  glassDome.position.y = 0.92;
  glassDome.castShadow = false;
  const domeKnob = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 12), brassMat);
  domeKnob.position.y = 1.44;
  domeKnob.castShadow = false;
  roseGroup.add(pedestal, stem, roseBloom, glassDome, domeKnob);
  scene.add(roseGroup);

  // 6. The Little Sheep
  sheepGroup = new THREE.Group();
  const sy = getHillHeight(6.4, -8.5);
  sheepGroup.position.set(6.4, sy, -8.5);
  const darkFaceMat = new THREE.MeshLambertMaterial({ color: 0x334155 });

  const sheepWoolGeos = [];
  const gWoolMain = new THREE.SphereGeometry(0.48, 18, 16);
  gWoolMain.scale(1.15, 0.95, 1.35);
  gWoolMain.translate(0, 0.56, 0);
  sheepWoolGeos.push(gWoolMain);

  const gWoolTop = new THREE.SphereGeometry(0.36, 14, 14);
  gWoolTop.translate(0, 0.78, -0.05);
  sheepWoolGeos.push(gWoolTop);

  const sheepDarkGeos = [];
  const gSheepHead = new THREE.SphereGeometry(0.25, 14, 14);
  gSheepHead.translate(0, 0.68, 0.56);
  sheepDarkGeos.push(gSheepHead);

  [[-0.22, 0.3], [0.22, 0.3], [-0.22, -0.3], [0.22, -0.3]].forEach(([lx, lz]) => {
    const gLeg = new THREE.CylinderGeometry(0.06, 0.05, 0.42, 8);
    gLeg.translate(lx, 0.21, lz);
    sheepDarkGeos.push(gLeg);
  });

  const mSheepWool = safeMergeGeometries(sheepWoolGeos);
  const mSheepDark = safeMergeGeometries(sheepDarkGeos);
  const mSheepWoolMesh = new THREE.Mesh(mSheepWool, creamMat);
  const mSheepDarkMesh = new THREE.Mesh(mSheepDark, darkFaceMat);
  mSheepWoolMesh.castShadow = false;
  mSheepDarkMesh.castShadow = false;
  sheepGroup.add(mSheepWoolMesh, mSheepDarkMesh);
  scene.add(sheepGroup);

  // 7. Empty Box with Three Air Holes
  const boxGroup = new THREE.Group();
  const bxy = getHillHeight(9.5, -6.0);
  boxGroup.position.set(9.5, bxy + 0.26, -6.0);
  const crate = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.54, 0.62), woodMat);
  crate.castShadow = false;
  const holeGeos = [];
  for (let h = -1; h <= 1; h++) {
    const gHole = new THREE.CircleGeometry(0.065, 14);
    gHole.translate(h * 0.24, 0.04, 0.315);
    holeGeos.push(gHole);
  }
  const mHoles = safeMergeGeometries(holeGeos);
  const holesMesh = new THREE.Mesh(mHoles, new THREE.MeshBasicMaterial({ color: 0x0f172a }));
  holesMesh.castShadow = false;
  boxGroup.add(crate, holesMesh);
  scene.add(boxGroup);

  // 8. Dream-Eating Malayan Tapir
  tapirGroup = new THREE.Group();
  const ty = getHillHeight(-10.8, -8.8);
  tapirGroup.position.set(-10.8, ty, -8.8);
  const blackMat = new THREE.MeshLambertMaterial({ color: 0x1e293b });
  const tapirSaddle = new THREE.Mesh(new THREE.SphereGeometry(0.48, 18, 16), creamMat);
  tapirSaddle.scale.set(1.02, 0.90, 1.38);
  tapirSaddle.position.y = 0.58;
  tapirSaddle.castShadow = false;

  const tapirBlackGeos = [];
  const gTapirFront = new THREE.SphereGeometry(0.40, 16, 14);
  gTapirFront.translate(0, 0.64, 0.56);
  tapirBlackGeos.push(gTapirFront);

  const gTapirSnout = new THREE.CylinderGeometry(0.11, 0.17, 0.42, 12);
  gTapirSnout.rotateX(1.28);
  gTapirSnout.translate(0, 0.56, 0.92);
  tapirBlackGeos.push(gTapirSnout);

  [[-0.24, 0.35], [0.24, 0.35], [-0.24, -0.35], [0.24, -0.35]].forEach(([lx, lz]) => {
    const gLeg = new THREE.CylinderGeometry(0.08, 0.07, 0.45, 10);
    gLeg.translate(lx, 0.22, lz);
    tapirBlackGeos.push(gLeg);
  });
  const mTapirBlack = safeMergeGeometries(tapirBlackGeos);
  const mTapirBlackMesh = new THREE.Mesh(mTapirBlack, blackMat);
  mTapirBlackMesh.castShadow = false;
  tapirGroup.add(tapirSaddle, mTapirBlackMesh);
  scene.add(tapirGroup);

  // 9. Contemplative Shoebill
  shoebillGroup = new THREE.Group();
  const sby = getHillHeight(0.6, -13.5);
  shoebillGroup.position.set(0.6, sby, -13.5);
  const birdMat = new THREE.MeshLambertMaterial({ color: 0x64748b });

  const birdGeos = [];
  const gBirdBody = new THREE.SphereGeometry(0.36, 16, 14);
  gBirdBody.scale(0.88, 1.35, 1.05);
  gBirdBody.translate(0, 0.92, 0);
  birdGeos.push(gBirdBody);

  const gBirdHead = new THREE.SphereGeometry(0.25, 14, 14);
  gBirdHead.translate(0, 1.52, 0.12);
  birdGeos.push(gBirdHead);

  const mBird = safeMergeGeometries(birdGeos);
  const mBirdMesh = new THREE.Mesh(mBird, birdMat);
  mBirdMesh.castShadow = false;

  const bigBill = new THREE.Mesh(new THREE.ConeGeometry(0.19, 0.48, 10), brassMat);
  bigBill.rotation.x = 1.48;
  bigBill.position.set(0, 1.46, 0.46);
  bigBill.castShadow = false;

  const legGeos = [];
  [-0.12, 0.12].forEach((lx) => {
    const gLeg = new THREE.CylinderGeometry(0.035, 0.035, 0.65, 8);
    gLeg.translate(lx, 0.32, 0);
    legGeos.push(gLeg);
  });
  const mLegs = safeMergeGeometries(legGeos);
  const mLegsMesh = new THREE.Mesh(mLegs, darkFaceMat);
  mLegsMesh.castShadow = false;

  shoebillGroup.add(mBirdMesh, bigBill, mLegsMesh);
  scene.add(shoebillGroup);

  buildConnectedRegionsProps();

  SECRETS.forEach((sec) => {
    const syPos = (sec.id === 'dream_altar') ? 43.2 : getHillHeight(sec.x, sec.z) + 1.55;
    const gem = new THREE.Mesh(
      new THREE.OctahedronGeometry(sec.isCoreStar ? 0.25 : 0.20, 0),
      goldMat.clone()
    );
    gem.position.set(sec.x, syPos, sec.z);
    scene.add(gem);
    secretBeacons.push({ secret: sec, mesh: gem, baseY: syPos });
  });
}

export function buildConnectedRegionsProps() {
  const trunkMat = new THREE.MeshLambertMaterial({ color: 0x5c4033 });
  const canopyMat = new THREE.MeshLambertMaterial({ color: 0x10b981 });
  const lushCanopyMat = new THREE.MeshLambertMaterial({ color: 0x34d399 });
  const stoneMat = new THREE.MeshLambertMaterial({ color: 0x94a3b8 });
  const creamMat = new THREE.MeshLambertMaterial({ color: 0xfef3c7 });
  const amberRoofMat = new THREE.MeshLambertMaterial({ color: 0xb45309 });
  const clothMat = new THREE.MeshLambertMaterial({ color: 0xfffbeb });
  const timberMat = new THREE.MeshLambertMaterial({ color: 0x78350f });
  const darkTimberMat = new THREE.MeshLambertMaterial({ color: 0x451a03 });
  const slateMat = new THREE.MeshLambertMaterial({ color: 0x64748b });
  const darkFaceMat = new THREE.MeshLambertMaterial({ color: 0x334155 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.3, metalness: 0.7 });
  const vermilionMat = new THREE.MeshLambertMaterial({ color: 0xc2410c });
  const tileMat = new THREE.MeshLambertMaterial({ color: 0x44403c });
  const goldFinialMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.3, metalness: 0.7 });
  const cherryWoodMat = new THREE.MeshLambertMaterial({ color: 0x4a2810 });
  const cherryBlossomMat = new THREE.MeshLambertMaterial({ color: 0xfbcfe8 });
  const ironMat = new THREE.MeshLambertMaterial({ color: 0x1e3a1e });

  // A. Whispering Forest Multi-Tiered Ancient Trees (-38, 0)
  const treeCoords = [[-36, 4.0], [-42, 3.2], [-35, -5.0], [-43.0, -4.0], [-39, 7.2], [-33, -2.5]];
  const treeTrunkGeos = [];
  const treeCanopyGeos = [];
  const treeLushGeos = [];

  treeCoords.forEach(([tx, tz], i) => {
    const ty = getHillHeight(tx, tz);

    const gTrunk = new THREE.CylinderGeometry(0.36, 0.62, 3.8, 12);
    gTrunk.applyMatrix4(new THREE.Matrix4().setPosition(tx, ty + 1.9, tz));
    treeTrunkGeos.push(gTrunk);

    const gCrownMain = new THREE.IcosahedronGeometry(i === 0 ? 2.5 : 1.95, 2);
    gCrownMain.scale(1.2, 0.85, 1.2);
    gCrownMain.applyMatrix4(new THREE.Matrix4().setPosition(tx, ty + 4.1, tz));
    treeCanopyGeos.push(gCrownMain);

    const gCrownTop = new THREE.IcosahedronGeometry(1.35, 2);
    gCrownTop.applyMatrix4(new THREE.Matrix4().setPosition(tx + 0.3, ty + 5.2, tz - 0.2));
    treeLushGeos.push(gCrownTop);
  });

  const mTreeTrunks = safeMergeGeometries(treeTrunkGeos);
  if (mTreeTrunks) {
    const mesh = new THREE.Mesh(mTreeTrunks, trunkMat);
    mesh.castShadow = false;
    scene.add(mesh);
  }
  const mTreeCanopy = safeMergeGeometries(treeCanopyGeos);
  if (mTreeCanopy) {
    const mesh = new THREE.Mesh(mTreeCanopy, canopyMat);
    mesh.castShadow = false;
    scene.add(mesh);
  }
  const mTreeLush = safeMergeGeometries(treeLushGeos);
  if (mTreeLush) {
    const mesh = new THREE.Mesh(mTreeLush, lushCanopyMat);
    mesh.castShadow = false;
    scene.add(mesh);
  }

  // B. Three Detailed Timber-and-Stone Windmills in Windmill Valley
  const wmCoords = [[34.0, 5.5], [42.5, -2.0], [36.5, -9.0]];
  const wmStoneGeos = [];
  const wmTowerGeos = [];
  const wmRoofGeos = [];

  wmCoords.forEach(([wx, wz]) => {
    const wy = getHillHeight(wx, wz);

    const gStone = new THREE.CylinderGeometry(1.35, 1.58, 1.8, 14);
    gStone.applyMatrix4(new THREE.Matrix4().setPosition(wx, wy + 0.9, wz));
    wmStoneGeos.push(gStone);

    const gTower = new THREE.CylinderGeometry(0.88, 1.32, 4.4, 14);
    gTower.applyMatrix4(new THREE.Matrix4().setPosition(wx, wy + 3.8, wz));
    wmTowerGeos.push(gTower);

    const gRoof = new THREE.ConeGeometry(1.18, 1.55, 14);
    gRoof.applyMatrix4(new THREE.Matrix4().setPosition(wx, wy + 6.7, wz));
    wmRoofGeos.push(gRoof);

    // Dynamic Rotor Group
    const rotor = new THREE.Group();
    rotor.position.set(wx, wy + 5.1, wz + 1.05);

    const rotorSparGeos = [];
    const rotorClothGeos = [];
    for (let b = 0; b < 4; b++) {
      const angle = (b * Math.PI) / 2;
      const rotZ = new THREE.Matrix4().makeRotationZ(angle);

      const gSpar = new THREE.BoxGeometry(0.12, 3.1, 0.12);
      gSpar.applyMatrix4(new THREE.Matrix4().setPosition(0, 1.55, 0));
      gSpar.applyMatrix4(rotZ);
      rotorSparGeos.push(gSpar);

      const gCloth = new THREE.BoxGeometry(0.48, 2.3, 0.04);
      gCloth.applyMatrix4(new THREE.Matrix4().setPosition(0.18, 1.65, 0.04));
      gCloth.applyMatrix4(rotZ);
      rotorClothGeos.push(gCloth);
    }
    const mRotorSpar = safeMergeGeometries(rotorSparGeos);
    const mRotorCloth = safeMergeGeometries(rotorClothGeos);
    const sparMesh = new THREE.Mesh(mRotorSpar, trunkMat);
    sparMesh.castShadow = false;
    const clothMesh = new THREE.Mesh(mRotorCloth, clothMat);
    clothMesh.castShadow = false;
    rotor.add(sparMesh, clothMesh);

    windmillRotors.push(rotor);
    scene.add(rotor);
  });

  const mWmStone = safeMergeGeometries(wmStoneGeos);
  if (mWmStone) {
    const mesh = new THREE.Mesh(mWmStone, stoneMat);
    mesh.castShadow = false;
    scene.add(mesh);
  }
  const mWmTower = safeMergeGeometries(wmTowerGeos);
  if (mWmTower) {
    const mesh = new THREE.Mesh(mWmTower, creamMat);
    mesh.castShadow = false;
    scene.add(mesh);
  }
  const mWmRoof = safeMergeGeometries(wmRoofGeos);
  if (mWmRoof) {
    const mesh = new THREE.Mesh(mWmRoof, amberRoofMat);
    mesh.castShadow = false;
    scene.add(mesh);
  }

  // C. The Broken Observatory (-24, -32)
  const oy = getHillHeight(-24, -32);
  const obsGroup = new THREE.Group();
  obsGroup.position.set(-24, oy, -32);

  const gDomeBase = new THREE.CylinderGeometry(2.8, 3.1, 2.6, 24);
  gDomeBase.applyMatrix4(new THREE.Matrix4().setPosition(0, 1.3, 0));
  const gDomeCap = new THREE.SphereGeometry(2.75, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.5);
  gDomeCap.applyMatrix4(new THREE.Matrix4().setPosition(0, 2.55, 0));
  const mDome = safeMergeGeometries([gDomeBase, gDomeCap]);
  const domeMesh = new THREE.Mesh(mDome, new THREE.MeshLambertMaterial({ color: 0xdfe5eb }));
  domeMesh.castShadow = false;

  const scopeTube = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.48, 4.1, 16), brassMat);
  scopeTube.position.set(0, 3.3, 1.1);
  scopeTube.rotation.x = -0.58;
  scopeTube.castShadow = false;

  obsGroup.add(domeMesh, scopeTube);
  scene.add(obsGroup);

  // D. Cloud Village Pavilion & Undercloud Ruins Colonnade (+24, -31)
  const vy = getHillHeight(24, -31);
  const vilGroup = new THREE.Group();
  vilGroup.position.set(24, vy, -31);
  const deck = new THREE.Mesh(new THREE.CylinderGeometry(2.8, 3.0, 0.35, 18), new THREE.MeshLambertMaterial({ color: 0xfde68a }));
  deck.position.y = 0.18;
  deck.castShadow = false;
  const pavilionRoof = new THREE.Mesh(new THREE.ConeGeometry(2.9, 1.4, 8), new THREE.MeshLambertMaterial({ color: 0xdc2626 }));
  pavilionRoof.position.y = 3.2;
  pavilionRoof.castShadow = false;

  const vilPostGeos = [];
  for (let p = 0; p < 4; p++) {
    const a = (p * Math.PI) / 2 + 0.4;
    const gPost = new THREE.CylinderGeometry(0.12, 0.12, 2.6, 10);
    gPost.applyMatrix4(new THREE.Matrix4().setPosition(Math.cos(a) * 2.1, 1.45, Math.sin(a) * 2.1));
    vilPostGeos.push(gPost);
  }
  const mPosts = safeMergeGeometries(vilPostGeos);
  const postsMesh = new THREE.Mesh(mPosts, trunkMat);
  postsMesh.castShadow = false;

  vilGroup.add(deck, pavilionRoof, postsMesh);
  scene.add(vilGroup);

  // E. Guardian's Dream Sanctuary at Y = 42
  dreamWorldGroup.position.set(0, 42, 0);
  const dreamPlatform = new THREE.Mesh(new THREE.CylinderGeometry(18, 14, 1.4, 32), new THREE.MeshLambertMaterial({ color: 0xc4b5fd }));
  dreamPlatform.position.y = -0.5;
  dreamPlatform.castShadow = false;
  const clockRing = new THREE.Mesh(new THREE.TorusGeometry(6.8, 0.18, 14, 56), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
  clockRing.position.set(0, 4.5, -4);
  clockRing.castShadow = false;
  dreamWorldGroup.add(dreamPlatform, clockRing);
  scene.add(dreamWorldGroup);

  // F. The Starfall Lighthouse & Celestial Spire (-34, 40) (Hero Prop)
  const ly = getHillHeight(-34, 40);
  const lightGroup = new THREE.Group();
  lightGroup.position.set(-34, ly, 40);

  const gLBase = new THREE.CylinderGeometry(3.6, 4.2, 1.8, 18);
  gLBase.applyMatrix4(new THREE.Matrix4().setPosition(0, 0.9, 0));
  const gLGallery = new THREE.CylinderGeometry(3.2, 3.2, 0.45, 18);
  gLGallery.applyMatrix4(new THREE.Matrix4().setPosition(0, 13.4, 0));
  const mLStone = safeMergeGeometries([gLBase, gLGallery]);
  const lStoneMesh = new THREE.Mesh(mLStone, slateMat);
  lStoneMesh.castShadow = true;

  const lTower = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 3.4, 11.5, 18), creamMat);
  lTower.position.y = 7.45;
  lTower.castShadow = true;

  const lRailing = new THREE.Mesh(new THREE.TorusGeometry(3.05, 0.08, 8, 24), darkFaceMat);
  lRailing.rotation.x = Math.PI / 2;
  lRailing.position.y = 13.9;
  lRailing.castShadow = false;

  const lLanternGlass = new THREE.Mesh(
    new THREE.CylinderGeometry(2.1, 2.1, 2.2, 16),
    new THREE.MeshLambertMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.55 })
  );
  lLanternGlass.position.y = 14.7;

  const gDome = new THREE.ConeGeometry(2.5, 1.8, 16);
  gDome.applyMatrix4(new THREE.Matrix4().setPosition(0, 16.7, 0));
  const lDomeMesh = new THREE.Mesh(gDome, new THREE.MeshLambertMaterial({ color: 0x0f766e }));
  lDomeMesh.castShadow = true;

  const lSpire = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.1, 1.6, 8), brassMat);
  lSpire.position.y = 18.0;
  lSpire.castShadow = true;

  // Rotating Starlight Beam
  lighthouseBeam = new THREE.Group();
  lighthouseBeam.position.set(0, 14.7, 0);
  const beamCone = new THREE.Mesh(
    new THREE.ConeGeometry(2.4, 24.0, 16, 1, true),
    new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.32, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending })
  );
  beamCone.rotation.x = Math.PI / 2;
  beamCone.position.z = 12.0;
  lighthouseBeam.add(beamCone);

  lightGroup.add(lStoneMesh, lTower, lRailing, lLanternGlass, lDomeMesh, lSpire, lighthouseBeam);
  scene.add(lightGroup);

  // Astrolabe Pedestal (-36.5, 43.5)
  const ay = getHillHeight(-36.5, 43.5);
  const astroGroup = new THREE.Group();
  astroGroup.position.set(-36.5, ay, 43.5);
  const astroPillar = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.45, 1.2, 12), new THREE.MeshLambertMaterial({ color: 0xd6d3d1 }));
  astroPillar.position.y = 0.6;
  astroPillar.castShadow = false;

  const gAstro1 = new THREE.TorusGeometry(0.55, 0.04, 8, 20);
  gAstro1.applyMatrix4(new THREE.Matrix4().makeRotationX(0.45));
  gAstro1.applyMatrix4(new THREE.Matrix4().setPosition(0, 1.35, 0));
  const gAstro2 = new THREE.TorusGeometry(0.42, 0.035, 8, 20);
  gAstro2.applyMatrix4(new THREE.Matrix4().makeRotationY(0.85));
  gAstro2.applyMatrix4(new THREE.Matrix4().setPosition(0, 1.35, 0));
  const mAstroRings = safeMergeGeometries([gAstro1, gAstro2]);
  const astroRingsMesh = new THREE.Mesh(mAstroRings, brassMat);
  astroRingsMesh.castShadow = false;

  astroGroup.add(astroPillar, astroRingsMesh);
  scene.add(astroGroup);

  // G. The Glass Conservatory & Botanical Terraces (34, 40) (Hero Prop)
  const cy = getHillHeight(34, 40);
  const consGroup = new THREE.Group();
  consGroup.position.set(34, cy, 40);

  const cBase = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.85, 12.0), new THREE.MeshLambertMaterial({ color: 0x9a3412 }));
  cBase.position.y = 0.42;
  cBase.castShadow = true;

  // Vaulted Greenhouse Iron Ribs merged
  const ribGeos = [];
  for (let zOffset = -5.0; zOffset <= 5.0; zOffset += 2.5) {
    const gRib = new THREE.TorusGeometry(4.2, 0.09, 8, 20, Math.PI);
    gRib.applyMatrix4(new THREE.Matrix4().setPosition(0, 0.85, zOffset));
    ribGeos.push(gRib);
  }
  const mRibs = safeMergeGeometries(ribGeos);
  const ribsMesh = new THREE.Mesh(mRibs, ironMat);
  ribsMesh.castShadow = true;

  const glassCanopy = new THREE.Mesh(
    new THREE.CylinderGeometry(4.15, 4.15, 10.5, 16, 1, true, 0, Math.PI),
    new THREE.MeshLambertMaterial({ color: 0xdbeafe, transparent: true, opacity: 0.38, side: THREE.DoubleSide })
  );
  glassCanopy.rotation.z = Math.PI / 2;
  glassCanopy.position.set(0, 0.85, 0);

  // Central Fountain with Glowing Lotus
  const fBasin = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.4, 0.65, 18), new THREE.MeshLambertMaterial({ color: 0xe2e8f0 }));
  fBasin.position.y = 1.15;
  fBasin.castShadow = false;
  const fWater = new THREE.Mesh(new THREE.CylinderGeometry(1.95, 1.95, 0.05, 18), new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.1, metalness: 0.3 }));
  fWater.position.y = 1.48;
  fWater.castShadow = false;

  // Radiant Cloud Lotus (Petals merged)
  radiantLotusMesh = new THREE.Group();
  radiantLotusMesh.position.set(0, 1.55, 0);
  const lotusCenter = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
  lotusCenter.castShadow = false;
  radiantLotusMesh.add(lotusCenter);

  const petalGeos = [];
  for (let p = 0; p < 8; p++) {
    const gPetal = new THREE.ConeGeometry(0.12, 0.45, 6);
    const mPetal = new THREE.Matrix4()
      .makeRotationY((p * Math.PI) / 4)
      .multiply(new THREE.Matrix4().makeRotationZ(0.9))
      .multiply(new THREE.Matrix4().setPosition(0, 0.06, 0));
    gPetal.applyMatrix4(mPetal);
    petalGeos.push(gPetal);
  }
  const mPetals = safeMergeGeometries(petalGeos);
  const petalsMesh = new THREE.Mesh(mPetals, new THREE.MeshLambertMaterial({ color: 0x67e8f9 }));
  petalsMesh.castShadow = false;
  radiantLotusMesh.add(petalsMesh);

  // Botanist's Log Table (36.5, 37.5)
  const deskGroup = new THREE.Group();
  deskGroup.position.set(2.5, 0.85, -2.5);
  const tableTop = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.08, 0.85), timberMat);
  tableTop.position.y = 0.85;
  tableTop.castShadow = false;
  const tableBook = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.06, 0.32), new THREE.MeshLambertMaterial({ color: 0xfde047 }));
  tableBook.position.set(0.1, 0.92, 0);
  tableBook.castShadow = false;
  deskGroup.add(tableTop, tableBook);

  consGroup.add(cBase, ribsMesh, glassCanopy, fBasin, fWater, radiantLotusMesh, deskGroup);
  scene.add(consGroup);

  // H. The Sky-Barge Docks & Great Viaduct Pier (0, -58)
  const dy = getHillHeight(0, -58);
  const dockGroup = new THREE.Group();
  dockGroup.position.set(0, dy, -58);

  const pierDeck = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.45, 14.5), timberMat);
  pierDeck.position.y = 0.22;
  pierDeck.castShadow = false;

  // Timber Pilings merged
  const pileGeos = [];
  [[-3.1, -5.5], [3.1, -5.5], [-3.1, 0], [3.1, 0], [-3.1, 5.5], [3.1, 5.5]].forEach(([px, pz]) => {
    const gPile = new THREE.CylinderGeometry(0.24, 0.24, 8.5, 8);
    gPile.applyMatrix4(new THREE.Matrix4().setPosition(px, -3.8, pz));
    pileGeos.push(gPile);
  });
  const mPiles = safeMergeGeometries(pileGeos);
  const pilesMesh = new THREE.Mesh(mPiles, darkTimberMat);
  pilesMesh.castShadow = false;
  dockGroup.add(pilesMesh);

  // Dock Gazebo Waiting Pavilion
  const gazebo = new THREE.Group();
  gazebo.position.set(2.2, 0.45, 4.2);
  const gRoof = new THREE.Mesh(new THREE.ConeGeometry(1.8, 1.2, 6), new THREE.MeshLambertMaterial({ color: 0x0284c7 }));
  gRoof.position.y = 2.4;
  gRoof.castShadow = false;
  const gLamp = new THREE.Mesh(new THREE.SphereGeometry(0.15, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
  gLamp.position.y = 1.9;
  gLamp.castShadow = false;
  gazebo.add(gRoof, gLamp);
  dockGroup.add(gazebo);

  // Docked Celestial Skiff "Zephyr" (-2.5, -61.0 in world coords, relative = -2.5, -3.0)
  const skiffGroup = new THREE.Group();
  skiffGroup.position.set(-2.5, 0.1, -3.0);
  skiffGroup.rotation.y = 0.22;
  const skiffHull = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.75, 4.8), new THREE.MeshLambertMaterial({ color: 0x9a3412 }));
  skiffHull.position.y = 0.35;
  skiffHull.castShadow = false;
  const skiffBow = new THREE.Mesh(new THREE.ConeGeometry(0.9, 1.6, 8), new THREE.MeshLambertMaterial({ color: 0x7c2d12 }));
  skiffBow.rotation.x = -Math.PI / 2;
  skiffBow.position.set(0, 0.35, -2.8);
  skiffBow.castShadow = false;
  const skiffMast = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 4.2, 8), timberMat);
  skiffMast.position.set(0, 2.2, -0.4);
  skiffMast.castShadow = false;
  const skiffSail = new THREE.Mesh(new THREE.BoxGeometry(0.05, 2.8, 1.6), new THREE.MeshLambertMaterial({ color: 0xdc2626 }));
  skiffSail.position.set(0.1, 2.4, 0.4);
  skiffSail.castShadow = false;
  skiffGroup.add(skiffHull, skiffBow, skiffMast, skiffSail);
  dockGroup.add(skiffGroup);

  // Stationmaster's Horn Gramophone (3.5, -57.5 in world coords, relative = 3.5, 0.5)
  const gramoGroup = new THREE.Group();
  gramoGroup.position.set(3.2, 0.45, 0.5);
  const gramoCrate = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.9, 0.9), timberMat);
  gramoCrate.position.y = 0.45;
  gramoCrate.castShadow = false;
  gramoDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.04, 16), new THREE.MeshLambertMaterial({ color: 0x0f172a }));
  gramoDisc.position.y = 0.93;
  gramoDisc.castShadow = false;
  const gramoHorn = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.85, 14), brassMat);
  gramoHorn.rotation.x = -1.1;
  gramoHorn.position.set(0, 1.32, -0.2);
  gramoHorn.castShadow = false;
  gramoGroup.add(gramoCrate, gramoDisc, gramoHorn);
  dockGroup.add(gramoGroup);

  dockGroup.add(pierDeck);
  scene.add(dockGroup);

  // I. The Cloud Hermit's Pagoda & Weeping Cherry Grove (0, 62) (Hero Prop)
  const py = getHillHeight(0, 62);
  const pagGroup = new THREE.Group();
  pagGroup.position.set(0, py, 62);

  const pagPlinth = new THREE.Mesh(new THREE.CylinderGeometry(5.8, 6.4, 0.75, 8), new THREE.MeshLambertMaterial({ color: 0xd6d3d1 }));
  pagPlinth.position.y = 0.38;
  pagPlinth.castShadow = true;

  // 4 Columns merged
  const colGeos = [];
  for (let c = 0; c < 4; c++) {
    const ang = (c * Math.PI) / 2 + Math.PI / 4;
    const gCol = new THREE.CylinderGeometry(0.14, 0.14, 2.6, 8);
    gCol.applyMatrix4(new THREE.Matrix4().setPosition(Math.cos(ang) * 2.8, 1.7, Math.sin(ang) * 2.8));
    colGeos.push(gCol);
  }
  const mCols = safeMergeGeometries(colGeos);
  const colsMesh = new THREE.Mesh(mCols, vermilionMat);
  colsMesh.castShadow = true;

  // 3-Tier Roofs merged
  const roofGeos = [];
  const rotRoof = new THREE.Matrix4().makeRotationY(Math.PI / 4);

  const gT1 = new THREE.ConeGeometry(4.8, 1.4, 4);
  gT1.applyMatrix4(new THREE.Matrix4().setPosition(0, 3.2, 0));
  gT1.applyMatrix4(rotRoof);
  roofGeos.push(gT1);

  const gT2 = new THREE.ConeGeometry(3.6, 1.2, 4);
  gT2.applyMatrix4(new THREE.Matrix4().setPosition(0, 5.2, 0));
  gT2.applyMatrix4(rotRoof);
  roofGeos.push(gT2);

  const gT3 = new THREE.ConeGeometry(2.4, 1.0, 4);
  gT3.applyMatrix4(new THREE.Matrix4().setPosition(0, 6.9, 0));
  gT3.applyMatrix4(rotRoof);
  roofGeos.push(gT3);

  const mRoofs = safeMergeGeometries(roofGeos);
  const roofsMesh = new THREE.Mesh(mRoofs, tileMat);
  roofsMesh.castShadow = true;

  const finial = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.12, 1.8, 8), goldFinialMat);
  finial.position.y = 8.1;
  finial.castShadow = true;

  // Stone Lanterns (Tōrō) along pathway merged by material
  const toroPostGeos = [];
  const toroLightGeos = [];
  const toroCapGeos = [];
  [-2.8, 2.8].forEach((lx) => {
    const gPost = new THREE.CylinderGeometry(0.2, 0.25, 0.9, 6);
    gPost.applyMatrix4(new THREE.Matrix4().setPosition(lx, 0.75 + 0.45, -3.8));
    toroPostGeos.push(gPost);

    const gLight = new THREE.BoxGeometry(0.42, 0.4, 0.42);
    gLight.applyMatrix4(new THREE.Matrix4().setPosition(lx, 0.75 + 1.05, -3.8));
    toroLightGeos.push(gLight);

    const gCap = new THREE.ConeGeometry(0.55, 0.35, 6);
    gCap.applyMatrix4(new THREE.Matrix4().setPosition(lx, 0.75 + 1.4, -3.8));
    toroCapGeos.push(gCap);
  });
  const mToroPost = safeMergeGeometries(toroPostGeos);
  const mToroLight = safeMergeGeometries(toroLightGeos);
  const mToroCap = safeMergeGeometries(toroCapGeos);
  const toroPostMesh = new THREE.Mesh(mToroPost, stoneMat);
  toroPostMesh.castShadow = false;
  const toroLightMesh = new THREE.Mesh(mToroLight, new THREE.MeshBasicMaterial({ color: 0xfef08a }));
  toroLightMesh.castShadow = false;
  const toroCapMesh = new THREE.Mesh(mToroCap, slateMat);
  toroCapMesh.castShadow = false;
  pagGroup.add(toroPostMesh, toroLightMesh, toroCapMesh);

  // Weeping Cherry Blossom Trees merged by material
  const cherryWoodGeos = [];
  const cherryBlossomGeos = [];
  [[-4.5, 2.2], [4.5, 1.8]].forEach(([cx, cz]) => {
    const gTrunk = new THREE.CylinderGeometry(0.28, 0.42, 3.2, 8);
    gTrunk.applyMatrix4(new THREE.Matrix4().setPosition(cx, 0.75 + 1.6, cz));
    cherryWoodGeos.push(gTrunk);

    const gFoliage1 = new THREE.SphereGeometry(1.8, 12, 10);
    gFoliage1.scale(1.4, 0.9, 1.3);
    gFoliage1.applyMatrix4(new THREE.Matrix4().setPosition(cx, 0.75 + 3.6, cz));
    cherryBlossomGeos.push(gFoliage1);

    const gFoliage2 = new THREE.SphereGeometry(1.2, 10, 8);
    gFoliage2.applyMatrix4(new THREE.Matrix4().setPosition(cx + 0.6, 0.75 + 4.4, cz - 0.4));
    cherryBlossomGeos.push(gFoliage2);
  });
  const mCherryWood = safeMergeGeometries(cherryWoodGeos);
  const mCherryBlossom = safeMergeGeometries(cherryBlossomGeos);
  const cherryWoodMesh = new THREE.Mesh(mCherryWood, cherryWoodMat);
  cherryWoodMesh.castShadow = false;
  const cherryBlossomMesh = new THREE.Mesh(mCherryBlossom, cherryBlossomMat);
  cherryBlossomMesh.castShadow = false;
  pagGroup.add(cherryWoodMesh, cherryBlossomMesh);

  // Cedar Tea Table & Teapot (-2.5, 61.5 in world coords, relative = 2.5, -0.5)
  const teaTableGroup = new THREE.Group();
  teaTableGroup.position.set(2.5, 0.75, -0.5);
  const teaTable = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.9, 0.35, 12), timberMat);
  teaTable.position.y = 0.18;
  teaTable.castShadow = false;
  const teapot = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 10), new THREE.MeshLambertMaterial({ color: 0x065f46 }));
  teapot.position.y = 0.46;
  teapot.castShadow = false;

  const gCup1 = new THREE.CylinderGeometry(0.06, 0.05, 0.09, 8);
  gCup1.applyMatrix4(new THREE.Matrix4().setPosition(0.24, 0.42, 0.12));
  const gCup2 = new THREE.CylinderGeometry(0.06, 0.05, 0.09, 8);
  gCup2.applyMatrix4(new THREE.Matrix4().setPosition(-0.22, 0.42, -0.15));
  const mCups = safeMergeGeometries([gCup1, gCup2]);
  const cupsMesh = new THREE.Mesh(mCups, new THREE.MeshLambertMaterial({ color: 0xffffff }));
  cupsMesh.castShadow = false;
  teaTableGroup.add(teaTable, teapot, cupsMesh);
  pagGroup.add(teaTableGroup);

  // Resonant Bronze Singing Bowl (-3.5, 63.5 in world coords, relative = -3.5, 1.5)
  singingBowlGroup = new THREE.Group();
  singingBowlGroup.position.set(-3.5, 0.75, 1.5);
  const bowlCushion = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.42, 0.15, 12), new THREE.MeshLambertMaterial({ color: 0x9333ea }));
  bowlCushion.position.y = 0.08;
  bowlCushion.castShadow = false;
  const bowlMesh = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 12, 0, Math.PI * 2, Math.PI * 0.4, Math.PI * 0.6), new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.25, metalness: 0.85 }));
  bowlMesh.position.y = 0.32;
  bowlMesh.rotation.x = Math.PI;
  bowlMesh.castShadow = false;
  singingBowlGroup.add(bowlCushion, bowlMesh);
  pagGroup.add(singingBowlGroup);

  pagGroup.add(pagPlinth, colsMesh, roofsMesh, finial);
  scene.add(pagGroup);
}

export function updateSecretsAnimations(dt, elapsed, wStr, playerPos) {
  if (biplanePropeller) {
    biplanePropeller.rotation.z += dt * (2.5 + wStr * 5.5);
  }
  windmillRotors.forEach((r, idx) => {
    const mult = idx < STATE.windmillsRepaired ? 2.2 : 0.38;
    r.rotation.z += dt * wStr * mult;
  });

  if (STATE.foxFollowing && foxGroup && !STATE.inDreamWorld) {
    const distToPlayer = Math.hypot(playerPos.x - foxGroup.position.x, playerPos.z - foxGroup.position.z);
    if (distToPlayer > 3.2) {
      foxGroup.position.x = THREE.MathUtils.lerp(foxGroup.position.x, playerPos.x - 1.8, dt * 1.8);
      foxGroup.position.z = THREE.MathUtils.lerp(foxGroup.position.z, playerPos.z - 1.8, dt * 1.8);
      foxGroup.position.y = getHillHeight(foxGroup.position.x, foxGroup.position.z);
    }
  }
  if (sheepGroup) sheepGroup.rotation.y = Math.sin(elapsed * 0.7) * 0.12;
  if (tapirGroup) tapirGroup.rotation.y = Math.cos(elapsed * 0.5) * 0.08;

  if (lighthouseBeam) {
    lighthouseBeam.rotation.y += dt * 0.68;
  }
  if (gramoDisc) {
    gramoDisc.rotation.y += dt * 2.8;
  }
  if (radiantLotusMesh) {
    radiantLotusMesh.position.y = 1.55 + Math.sin(elapsed * 1.8) * 0.04;
    radiantLotusMesh.rotation.y += dt * 0.35;
  }
  if (singingBowlGroup) {
    singingBowlGroup.rotation.y = Math.sin(elapsed * 0.4) * 0.05;
  }

  secretBeacons.forEach((b) => {
    b.mesh.position.y = b.baseY + Math.sin(elapsed * 2.4 + b.secret.x) * 0.16;
    b.mesh.rotation.y += dt * 1.4;
    b.mesh.material.color.setHex(b.secret.found ? 0x34d399 : 0xfde047);
  });
}
