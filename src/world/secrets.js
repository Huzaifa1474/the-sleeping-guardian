import * as THREE from 'three';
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
export let gramophoneDisc = null;
export let radiantLotusMesh = null;
export let singingBowlGroup = null;
export let cherryPetalsGroup = null;

export function buildAllSecretsOnHill() {
  const woodMat = new THREE.MeshLambertMaterial({ color: 0x854d0e });
  const darkWoodMat = new THREE.MeshLambertMaterial({ color: 0x451a03 });
  const creamMat = new THREE.MeshLambertMaterial({ color: 0xfef3c7 });
  const redMat = new THREE.MeshLambertMaterial({ color: 0xdc2626 });
  const stoneMat = new THREE.MeshLambertMaterial({ color: 0x94a3b8 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.35, metalness: 0.65 });
  const goldMat = new THREE.MeshBasicMaterial({ color: 0xfde047 });

  // 1. Detailed Crashed Biplane
  const planeGroup = new THREE.Group();
  const py = getHillHeight(-7.5, 10.5);
  planeGroup.position.set(-7.5, py + 0.42, 10.5);
  planeGroup.rotation.set(0.46, 0.65, -0.16);

  const fuselage = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.22, 3.2, 16), creamMat);
  fuselage.rotation.x = Math.PI / 2;
  const cowling = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.42, 0.58, 16), redMat);
  cowling.rotation.x = Math.PI / 2;
  cowling.position.z = 1.62;
  const cockpitRim = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.06, 10, 18), darkWoodMat);
  cockpitRim.rotation.x = Math.PI / 2;
  cockpitRim.position.set(0, 0.36, -0.15);

  const topWing = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.09, 0.78), redMat);
  topWing.position.set(0, 0.68, 0.35);
  const botWing = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.09, 0.74), creamMat);
  botWing.position.set(0, -0.18, 0.35);

  [-1.35, 1.35].forEach((wx) => {
    const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.86, 8), darkWoodMat);
    strut.position.set(wx, 0.25, 0.35);
    planeGroup.add(strut);
  });
  [-0.55, 0.55].forEach((lx) => {
    const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.07, 10, 16), darkWoodMat);
    wheel.rotation.y = Math.PI / 2;
    wheel.position.set(lx, -0.58, 0.85);
    planeGroup.add(wheel);
  });

  const tailFin = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.68, 0.55), redMat);
  tailFin.position.set(0, 0.34, -1.45);
  const tailPlane = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.07, 0.45), creamMat);
  tailPlane.position.set(0, 0.12, -1.45);

  biplanePropeller = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.15, 0.06), darkWoodMat);
  biplanePropeller.position.set(0, 0, 1.96);
  planeGroup.add(fuselage, cowling, cockpitRim, topWing, botWing, tailFin, tailPlane, biplanePropeller);
  scene.add(planeGroup);

  // 2. Hat-shaped Stone ("a boa constrictor digesting an elephant")
  const hatGroup = new THREE.Group();
  const hy = getHillHeight(8.2, 9.2);
  hatGroup.position.set(8.2, hy, 9.2);
  const brim = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.65, 0.24, 24), stoneMat);
  const elephantBack = new THREE.Mesh(new THREE.SphereGeometry(0.74, 22, 18), stoneMat);
  elephantBack.scale.set(1.32, 0.95, 0.88);
  elephantBack.position.set(-0.18, 0.48, 0);
  const elephantHeadBump = new THREE.Mesh(new THREE.SphereGeometry(0.44, 18, 14), stoneMat);
  elephantHeadBump.position.set(0.65, 0.34, 0);
  hatGroup.add(brim, elephantBack, elephantHeadBump);
  scene.add(hatGroup);

  // 3. Baobab Sprout
  baobabMeshGroup = new THREE.Group();
  const by = getHillHeight(-11.2, 1.8);
  baobabMeshGroup.position.set(-11.2, by, 1.8);
  const bTrunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.32, 1.15, 12), woodMat);
  bTrunk.position.y = 0.55;
  const bCrown1 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.58, 1), new THREE.MeshLambertMaterial({ color: 0x4d7c0f }));
  bCrown1.position.set(0, 1.25, 0);
  const bCrown2 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.42, 1), new THREE.MeshLambertMaterial({ color: 0x65a30d }));
  bCrown2.position.set(0.32, 1.12, 0.18);
  baobabMeshGroup.add(bTrunk, bCrown1, bCrown2);
  scene.add(baobabMeshGroup);

  // 4. The Quiet Fox
  foxGroup = new THREE.Group();
  const fy = getHillHeight(11.8, 1.2);
  foxGroup.position.set(11.8, fy, 1.2);
  const foxMat = new THREE.MeshLambertMaterial({ color: 0xea580c });
  const foxBody = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.30, 0.68, 14), foxMat);
  foxBody.position.y = 0.36;
  const foxChest = new THREE.Mesh(new THREE.SphereGeometry(0.21, 12, 12), creamMat);
  foxChest.position.set(0, 0.45, 0.16);
  const foxHead = new THREE.Mesh(new THREE.SphereGeometry(0.25, 16, 14), foxMat);
  foxHead.position.set(0, 0.74, 0.16);
  const foxSnout = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.28, 10), creamMat);
  foxSnout.rotation.x = Math.PI / 2;
  foxSnout.position.set(0, 0.72, 0.42);
  [-0.14, 0.14].forEach((ex) => {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.24, 8), foxMat);
    ear.position.set(ex, 0.98, 0.14);
    foxGroup.add(ear);
  });
  const foxTail = new THREE.Mesh(new THREE.ConeGeometry(0.19, 0.65, 12), foxMat);
  foxTail.position.set(0, 0.34, -0.38);
  foxTail.rotation.x = -0.88;
  const foxTailTip = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 10), creamMat);
  foxTailTip.position.set(0, 0.52, -0.62);
  foxGroup.add(foxBody, foxChest, foxHead, foxSnout, foxTail, foxTailTip);
  scene.add(foxGroup);

  // 5. Rose Under a Glass Dome
  const roseGroup = new THREE.Group();
  const ry = getHillHeight(-5.2, -7.8);
  roseGroup.position.set(-5.2, ry, -7.8);
  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.62, 0.48, 22), stoneMat);
  pedestal.position.y = 0.24;
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.42, 8), new THREE.MeshLambertMaterial({ color: 0x15803d }));
  stem.position.y = 0.65;
  const roseBloom = new THREE.Mesh(new THREE.DodecahedronGeometry(0.19, 1), redMat);
  roseBloom.position.y = 0.88;
  const glassDome = new THREE.Mesh(
    new THREE.CylinderGeometry(0.40, 0.44, 0.96, 22),
    new THREE.MeshLambertMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.42 })
  );
  glassDome.position.y = 0.92;
  const domeKnob = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 12), brassMat);
  domeKnob.position.y = 1.44;
  roseGroup.add(pedestal, stem, roseBloom, glassDome, domeKnob);
  scene.add(roseGroup);

  // 6. The Little Sheep
  sheepGroup = new THREE.Group();
  const sy = getHillHeight(6.4, -8.5);
  sheepGroup.position.set(6.4, sy, -8.5);
  const darkFaceMat = new THREE.MeshLambertMaterial({ color: 0x334155 });
  const woolMain = new THREE.Mesh(new THREE.SphereGeometry(0.48, 18, 16), creamMat);
  woolMain.scale.set(1.15, 0.95, 1.35);
  woolMain.position.y = 0.56;
  const woolTop = new THREE.Mesh(new THREE.SphereGeometry(0.36, 14, 14), creamMat);
  woolTop.position.set(0, 0.78, -0.05);
  const sheepHead = new THREE.Mesh(new THREE.SphereGeometry(0.25, 14, 14), darkFaceMat);
  sheepHead.position.set(0, 0.68, 0.56);
  [[-0.22, 0.3], [0.22, 0.3], [-0.22, -0.3], [0.22, -0.3]].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.05, 0.42, 8), darkFaceMat);
    leg.position.set(lx, 0.21, lz);
    sheepGroup.add(leg);
  });
  sheepGroup.add(woolMain, woolTop, sheepHead);
  scene.add(sheepGroup);

  // 7. Empty Box with Three Air Holes
  const boxGroup = new THREE.Group();
  const bxy = getHillHeight(9.5, -6.0);
  boxGroup.position.set(9.5, bxy + 0.26, -6.0);
  const crate = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.54, 0.62), woodMat);
  for (let h = -1; h <= 1; h++) {
    const hole = new THREE.Mesh(new THREE.CircleGeometry(0.065, 14), new THREE.MeshBasicMaterial({ color: 0x0f172a }));
    hole.position.set(h * 0.24, 0.04, 0.315);
    boxGroup.add(hole);
  }
  boxGroup.add(crate);
  scene.add(boxGroup);

  // 8. Dream-Eating Malayan Tapir
  tapirGroup = new THREE.Group();
  const ty = getHillHeight(-10.8, -8.8);
  tapirGroup.position.set(-10.8, ty, -8.8);
  const blackMat = new THREE.MeshLambertMaterial({ color: 0x1e293b });
  const tapirSaddle = new THREE.Mesh(new THREE.SphereGeometry(0.48, 18, 16), creamMat);
  tapirSaddle.scale.set(1.02, 0.90, 1.38);
  tapirSaddle.position.y = 0.58;
  const tapirFront = new THREE.Mesh(new THREE.SphereGeometry(0.40, 16, 14), blackMat);
  tapirFront.position.set(0, 0.64, 0.56);
  const tapirSnout = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.17, 0.42, 12), blackMat);
  tapirSnout.rotation.x = 1.28;
  tapirSnout.position.set(0, 0.56, 0.92);
  [[-0.24, 0.35], [0.24, 0.35], [-0.24, -0.35], [0.24, -0.35]].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.07, 0.45, 10), blackMat);
    leg.position.set(lx, 0.22, lz);
    tapirGroup.add(leg);
  });
  tapirGroup.add(tapirSaddle, tapirFront, tapirSnout);
  scene.add(tapirGroup);

  // 9. Contemplative Shoebill
  shoebillGroup = new THREE.Group();
  const sby = getHillHeight(0.6, -13.5);
  shoebillGroup.position.set(0.6, sby, -13.5);
  const birdMat = new THREE.MeshLambertMaterial({ color: 0x64748b });
  const birdBody = new THREE.Mesh(new THREE.SphereGeometry(0.36, 16, 14), birdMat);
  birdBody.scale.set(0.88, 1.35, 1.05);
  birdBody.position.y = 0.92;
  const birdHead = new THREE.Mesh(new THREE.SphereGeometry(0.25, 14, 14), birdMat);
  birdHead.position.set(0, 1.52, 0.12);
  const bigBill = new THREE.Mesh(new THREE.ConeGeometry(0.19, 0.48, 10), brassMat);
  bigBill.rotation.x = 1.48;
  bigBill.position.set(0, 1.46, 0.46);
  [-0.12, 0.12].forEach((lx) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.65, 8), darkFaceMat);
    leg.position.set(lx, 0.32, 0);
    shoebillGroup.add(leg);
  });
  shoebillGroup.add(birdBody, birdHead, bigBill);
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

  // A. Whispering Forest Multi-Tiered Ancient Trees (-38, 0)
  const treeCoords = [[-36, 4.0], [-42, 3.2], [-35, -5.0], [-43.0, -4.0], [-39, 7.2], [-33, -2.5]];
  treeCoords.forEach(([tx, tz], i) => {
    const ty = getHillHeight(tx, tz);
    const tGroup = new THREE.Group();
    tGroup.position.set(tx, ty, tz);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.62, 3.8, 12), trunkMat);
    trunk.position.y = 1.9;
    trunk.castShadow = true;
    const crownMain = new THREE.Mesh(new THREE.IcosahedronGeometry(i === 0 ? 2.5 : 1.95, 2), canopyMat);
    crownMain.scale.set(1.2, 0.85, 1.2);
    crownMain.position.y = 4.1;
    const crownTop = new THREE.Mesh(new THREE.IcosahedronGeometry(1.35, 2), lushCanopyMat);
    crownTop.position.set(0.3, 5.2, -0.2);
    tGroup.add(trunk, crownMain, crownTop);
    scene.add(tGroup);
  });

  // B. Three Detailed Timber-and-Stone Windmills in Windmill Valley
  const wmCoords = [[34.0, 5.5], [42.5, -2.0], [36.5, -9.0]];
  wmCoords.forEach(([wx, wz]) => {
    const wy = getHillHeight(wx, wz);
    const wmGroup = new THREE.Group();
    wmGroup.position.set(wx, wy, wz);

    const stoneBase = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.58, 1.8, 14), new THREE.MeshLambertMaterial({ color: 0x94a3b8 }));
    stoneBase.position.y = 0.9;
    const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.88, 1.32, 4.4, 14), new THREE.MeshLambertMaterial({ color: 0xfef3c7 }));
    tower.position.y = 3.8;
    tower.castShadow = true;
    const roof = new THREE.Mesh(new THREE.ConeGeometry(1.18, 1.55, 14), new THREE.MeshLambertMaterial({ color: 0xb45309 }));
    roof.position.y = 6.7;

    const rotor = new THREE.Group();
    rotor.position.set(0, 5.1, 1.05);
    for (let b = 0; b < 4; b++) {
      const sailGroup = new THREE.Group();
      sailGroup.rotation.z = (b * Math.PI) / 2;
      const spar = new THREE.Mesh(new THREE.BoxGeometry(0.12, 3.1, 0.12), trunkMat);
      spar.position.y = 1.55;
      const cloth = new THREE.Mesh(new THREE.BoxGeometry(0.48, 2.3, 0.04), new THREE.MeshLambertMaterial({ color: 0xfffbeb }));
      cloth.position.set(0.18, 1.65, 0.04);
      sailGroup.add(spar, cloth);
      rotor.add(sailGroup);
    }
    windmillRotors.push(rotor);
    wmGroup.add(stoneBase, tower, roof, rotor);
    scene.add(wmGroup);
  });

  // C. The Broken Observatory (-24, -32)
  const oy = getHillHeight(-24, -32);
  const obsGroup = new THREE.Group();
  obsGroup.position.set(-24, oy, -32);
  const domeBase = new THREE.Mesh(new THREE.CylinderGeometry(2.8, 3.1, 2.6, 24), new THREE.MeshLambertMaterial({ color: 0xe2e8f0 }));
  domeBase.position.y = 1.3;
  const domeCap = new THREE.Mesh(new THREE.SphereGeometry(2.75, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.5), new THREE.MeshLambertMaterial({ color: 0xcbd5e1 }));
  domeCap.position.y = 2.55;
  const scopeTube = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.48, 4.1, 16), new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.3, metalness: 0.7 }));
  scopeTube.position.set(0, 3.3, 1.1);
  scopeTube.rotation.x = -0.58;
  obsGroup.add(domeBase, domeCap, scopeTube);
  scene.add(obsGroup);

  // D. Cloud Village Pavilion & Undercloud Ruins Colonnade (+24, -31)
  const vy = getHillHeight(24, -31);
  const vilGroup = new THREE.Group();
  vilGroup.position.set(24, vy, -31);
  const deck = new THREE.Mesh(new THREE.CylinderGeometry(2.8, 3.0, 0.35, 18), new THREE.MeshLambertMaterial({ color: 0xfde68a }));
  deck.position.y = 0.18;
  const pavilionRoof = new THREE.Mesh(new THREE.ConeGeometry(2.9, 1.4, 8), new THREE.MeshLambertMaterial({ color: 0xdc2626 }));
  pavilionRoof.position.y = 3.2;
  for (let p = 0; p < 4; p++) {
    const a = (p * Math.PI) / 2 + 0.4;
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 2.6, 10), trunkMat);
    post.position.set(Math.cos(a) * 2.1, 1.45, Math.sin(a) * 2.1);
    vilGroup.add(post);
  }
  vilGroup.add(deck, pavilionRoof);
  scene.add(vilGroup);

  // E. Guardian's Dream Sanctuary at Y = 42
  dreamWorldGroup.position.set(0, 42, 0);
  const dreamPlatform = new THREE.Mesh(new THREE.CylinderGeometry(18, 14, 1.4, 32), new THREE.MeshLambertMaterial({ color: 0xc4b5fd }));
  dreamPlatform.position.y = -0.5;
  const clockRing = new THREE.Mesh(new THREE.TorusGeometry(6.8, 0.18, 14, 56), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
  clockRing.position.set(0, 4.5, -4);
  dreamWorldGroup.add(dreamPlatform, clockRing);
  scene.add(dreamWorldGroup);

  // F. The Starfall Lighthouse & Celestial Spire (-34, 40)
  const ly = getHillHeight(-34, 40);
  const lightGroup = new THREE.Group();
  lightGroup.position.set(-34, ly, 40);

  const lBase = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 4.2, 1.8, 18), new THREE.MeshLambertMaterial({ color: 0x94a3b8 }));
  lBase.position.y = 0.9;
  const lTower = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 3.4, 11.5, 18), new THREE.MeshLambertMaterial({ color: 0xfef3c7 }));
  lTower.position.y = 7.45;
  lTower.castShadow = true;

  const lGallery = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.2, 0.45, 18), new THREE.MeshLambertMaterial({ color: 0x64748b }));
  lGallery.position.y = 13.4;
  const lRailing = new THREE.Mesh(new THREE.TorusGeometry(3.05, 0.08, 8, 24), new THREE.MeshLambertMaterial({ color: 0x334155 }));
  lRailing.rotation.x = Math.PI / 2;
  lRailing.position.y = 13.9;

  const lLanternGlass = new THREE.Mesh(
    new THREE.CylinderGeometry(2.1, 2.1, 2.2, 16),
    new THREE.MeshLambertMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.55 })
  );
  lLanternGlass.position.y = 14.7;

  const lDome = new THREE.Mesh(new THREE.ConeGeometry(2.5, 1.8, 16), new THREE.MeshLambertMaterial({ color: 0x0f766e }));
  lDome.position.y = 16.7;
  const lSpire = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.1, 1.6, 8), new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.3, metalness: 0.7 }));
  lSpire.position.y = 18.0;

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

  lightGroup.add(lBase, lTower, lGallery, lRailing, lLanternGlass, lDome, lSpire, lighthouseBeam);
  scene.add(lightGroup);

  // Astrolabe Pedestal (-36.5, 43.5)
  const ay = getHillHeight(-36.5, 43.5);
  const astroGroup = new THREE.Group();
  astroGroup.position.set(-36.5, ay, 43.5);
  const astroPillar = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.45, 1.2, 12), new THREE.MeshLambertMaterial({ color: 0xd6d3d1 }));
  astroPillar.position.y = 0.6;
  const astroRing1 = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.04, 8, 20), new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.3, metalness: 0.7 }));
  astroRing1.position.y = 1.35;
  astroRing1.rotation.x = 0.45;
  const astroRing2 = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.035, 8, 20), new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.3, metalness: 0.7 }));
  astroRing2.position.y = 1.35;
  astroRing2.rotation.y = 0.85;
  astroGroup.add(astroPillar, astroRing1, astroRing2);
  scene.add(astroGroup);

  // G. The Glass Conservatory & Botanical Terraces (34, 40)
  const cy = getHillHeight(34, 40);
  const consGroup = new THREE.Group();
  consGroup.position.set(34, cy, 40);

  const cBase = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.85, 12.0), new THREE.MeshLambertMaterial({ color: 0x9a3412 }));
  cBase.position.y = 0.42;

  // Vaulted Greenhouse Iron Ribs & Glass
  const ironMat = new THREE.MeshLambertMaterial({ color: 0x1e3a1e });
  for (let zOffset = -5.0; zOffset <= 5.0; zOffset += 2.5) {
    const archRib = new THREE.Mesh(new THREE.TorusGeometry(4.2, 0.09, 8, 20, Math.PI), ironMat);
    archRib.position.set(0, 0.85, zOffset);
    consGroup.add(archRib);
  }
  const glassCanopy = new THREE.Mesh(
    new THREE.CylinderGeometry(4.15, 4.15, 10.5, 16, 1, true, 0, Math.PI),
    new THREE.MeshLambertMaterial({ color: 0xdbeafe, transparent: true, opacity: 0.38, side: THREE.DoubleSide })
  );
  glassCanopy.rotation.z = Math.PI / 2;
  glassCanopy.position.set(0, 0.85, 0);

  // Central Fountain with Glowing Lotus
  const fBasin = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.4, 0.65, 18), new THREE.MeshLambertMaterial({ color: 0xe2e8f0 }));
  fBasin.position.y = 1.15;
  const fWater = new THREE.Mesh(new THREE.CylinderGeometry(1.95, 1.95, 0.05, 18), new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.1, metalness: 0.3 }));
  fWater.position.y = 1.48;

  // Radiant Cloud Lotus
  radiantLotusMesh = new THREE.Group();
  radiantLotusMesh.position.set(0, 1.55, 0);
  const lotusCenter = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
  radiantLotusMesh.add(lotusCenter);
  for (let p = 0; p < 8; p++) {
    const petal = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.45, 6), new THREE.MeshLambertMaterial({ color: 0x67e8f9 }));
    petal.rotation.z = 0.9;
    petal.rotation.y = (p * Math.PI) / 4;
    petal.position.y = 0.06;
    radiantLotusMesh.add(petal);
  }

  // Botanist's Log Table (36.5, 37.5)
  const deskGroup = new THREE.Group();
  deskGroup.position.set(2.5, 0.85, -2.5);
  const tableTop = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.08, 0.85), new THREE.MeshLambertMaterial({ color: 0x78350f }));
  tableTop.position.y = 0.85;
  const tableBook = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.06, 0.32), new THREE.MeshLambertMaterial({ color: 0xfde047 }));
  tableBook.position.set(0.1, 0.92, 0);
  deskGroup.add(tableTop, tableBook);

  consGroup.add(cBase, glassCanopy, fBasin, fWater, radiantLotusMesh, deskGroup);
  scene.add(consGroup);

  // H. The Sky-Barge Docks & Great Viaduct Pier (0, -58)
  const dy = getHillHeight(0, -58);
  const dockGroup = new THREE.Group();
  dockGroup.position.set(0, dy, -58);

  const timberMat = new THREE.MeshLambertMaterial({ color: 0x78350f });
  const pierDeck = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.45, 14.5), timberMat);
  pierDeck.position.y = 0.22;

  // Timber Pilings
  [[-3.1, -5.5], [3.1, -5.5], [-3.1, 0], [3.1, 0], [-3.1, 5.5], [3.1, 5.5]].forEach(([px, pz]) => {
    const pile = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 8.5, 8), new THREE.MeshLambertMaterial({ color: 0x451a03 }));
    pile.position.set(px, -3.8, pz);
    dockGroup.add(pile);
  });

  // Dock Gazebo Waiting Pavilion
  const gazebo = new THREE.Group();
  gazebo.position.set(2.2, 0.45, 4.2);
  const gRoof = new THREE.Mesh(new THREE.ConeGeometry(1.8, 1.2, 6), new THREE.MeshLambertMaterial({ color: 0x0284c7 }));
  gRoof.position.y = 2.4;
  const gLamp = new THREE.Mesh(new THREE.SphereGeometry(0.15, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
  gLamp.position.y = 1.9;
  gazebo.add(gRoof, gLamp);
  dockGroup.add(gazebo);

  // Docked Celestial Skiff "Zephyr" (-2.5, -61.0 in world coords, relative = -2.5, -3.0)
  const skiffGroup = new THREE.Group();
  skiffGroup.position.set(-2.5, 0.1, -3.0);
  skiffGroup.rotation.y = 0.22;
  const skiffHull = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.75, 4.8), new THREE.MeshLambertMaterial({ color: 0x9a3412 }));
  skiffHull.position.y = 0.35;
  const skiffBow = new THREE.Mesh(new THREE.ConeGeometry(0.9, 1.6, 8), new THREE.MeshLambertMaterial({ color: 0x7c2d12 }));
  skiffBow.rotation.x = -Math.PI / 2;
  skiffBow.position.set(0, 0.35, -2.8);
  const skiffMast = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 4.2, 8), timberMat);
  skiffMast.position.set(0, 2.2, -0.4);
  const skiffSail = new THREE.Mesh(new THREE.BoxGeometry(0.05, 2.8, 1.6), new THREE.MeshLambertMaterial({ color: 0xdc2626 }));
  skiffSail.position.set(0.1, 2.4, 0.4);
  skiffGroup.add(skiffHull, skiffBow, skiffMast, skiffSail);
  dockGroup.add(skiffGroup);

  // Stationmaster's Horn Gramophone (3.5, -57.5 in world coords, relative = 3.5, 0.5)
  const gramoGroup = new THREE.Group();
  gramoGroup.position.set(3.2, 0.45, 0.5);
  const gramoCrate = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.9, 0.9), timberMat);
  gramoCrate.position.y = 0.45;
  gramoDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.04, 16), new THREE.MeshLambertMaterial({ color: 0x0f172a }));
  gramoDisc.position.y = 0.93;
  const gramoHorn = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.85, 14), new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.3, metalness: 0.7 }));
  gramoHorn.rotation.x = -1.1;
  gramoHorn.position.set(0, 1.32, -0.2);
  gramoGroup.add(gramoCrate, gramoDisc, gramoHorn);
  dockGroup.add(gramoGroup);

  dockGroup.add(pierDeck);
  scene.add(dockGroup);

  // I. The Cloud Hermit's Pagoda & Weeping Cherry Grove (0, 62)
  const py = getHillHeight(0, 62);
  const pagGroup = new THREE.Group();
  pagGroup.position.set(0, py, 62);

  const pagPlinth = new THREE.Mesh(new THREE.CylinderGeometry(5.8, 6.4, 0.75, 8), new THREE.MeshLambertMaterial({ color: 0xd6d3d1 }));
  pagPlinth.position.y = 0.38;

  // 3-Tier Traditional Flared Roofs
  const vermilionMat = new THREE.MeshLambertMaterial({ color: 0xc2410c });
  const tileMat = new THREE.MeshLambertMaterial({ color: 0x44403c });
  const goldFinialMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.3, metalness: 0.7 });

  // Tier 1
  const t1Roof = new THREE.Mesh(new THREE.ConeGeometry(4.8, 1.4, 4), tileMat);
  t1Roof.position.y = 3.2;
  t1Roof.rotation.y = Math.PI / 4;
  for (let c = 0; c < 4; c++) {
    const ang = (c * Math.PI) / 2 + Math.PI / 4;
    const colMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 2.6, 8), vermilionMat);
    colMesh.position.set(Math.cos(ang) * 2.8, 1.7, Math.sin(ang) * 2.8);
    pagGroup.add(colMesh);
  }

  // Tier 2
  const t2Roof = new THREE.Mesh(new THREE.ConeGeometry(3.6, 1.2, 4), tileMat);
  t2Roof.position.y = 5.2;
  t2Roof.rotation.y = Math.PI / 4;

  // Tier 3 + Finial Spire
  const t3Roof = new THREE.Mesh(new THREE.ConeGeometry(2.4, 1.0, 4), tileMat);
  t3Roof.position.y = 6.9;
  t3Roof.rotation.y = Math.PI / 4;
  const finial = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.12, 1.8, 8), goldFinialMat);
  finial.position.y = 8.1;

  // Stone Lanterns (Tōrō) along the pathway
  [-2.8, 2.8].forEach((lx) => {
    const toro = new THREE.Group();
    toro.position.set(lx, 0.75, -3.8);
    const tPost = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.25, 0.9, 6), new THREE.MeshLambertMaterial({ color: 0x94a3b8 }));
    tPost.position.y = 0.45;
    const tLight = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.4, 0.42), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
    tLight.position.y = 1.05;
    const tCap = new THREE.Mesh(new THREE.ConeGeometry(0.55, 0.35, 6), new THREE.MeshLambertMaterial({ color: 0x64748b }));
    tCap.position.y = 1.4;
    toro.add(tPost, tLight, tCap);
    pagGroup.add(toro);
  });

  // Weeping Cherry Blossom Trees
  const cherryWoodMat = new THREE.MeshLambertMaterial({ color: 0x4a2810 });
  const cherryBlossomMat = new THREE.MeshLambertMaterial({ color: 0xfbcfe8 });
  [[-4.5, 2.2], [4.5, 1.8]].forEach(([cx, cz]) => {
    const cherryTree = new THREE.Group();
    cherryTree.position.set(cx, 0.75, cz);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.42, 3.2, 8), cherryWoodMat);
    trunk.position.y = 1.6;
    const foliage1 = new THREE.Mesh(new THREE.SphereGeometry(1.8, 12, 10), cherryBlossomMat);
    foliage1.scale.set(1.4, 0.9, 1.3);
    foliage1.position.y = 3.6;
    const foliage2 = new THREE.Mesh(new THREE.SphereGeometry(1.2, 10, 8), cherryBlossomMat);
    foliage2.position.set(0.6, 4.4, -0.4);
    cherryTree.add(trunk, foliage1, foliage2);
    pagGroup.add(cherryTree);
  });

  // Cedar Tea Table & Teapot (-2.5, 61.5 in world coords, relative = -2.5, -0.5)
  const teaTableGroup = new THREE.Group();
  teaTableGroup.position.set(2.5, 0.75, -0.5);
  const teaTable = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.9, 0.35, 12), timberMat);
  teaTable.position.y = 0.18;
  const teapot = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 10), new THREE.MeshLambertMaterial({ color: 0x065f46 }));
  teapot.position.y = 0.46;
  const cup1 = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.05, 0.09, 8), new THREE.MeshLambertMaterial({ color: 0xffffff }));
  cup1.position.set(0.24, 0.42, 0.12);
  const cup2 = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.05, 0.09, 8), new THREE.MeshLambertMaterial({ color: 0xffffff }));
  cup2.position.set(-0.22, 0.42, -0.15);
  teaTableGroup.add(teaTable, teapot, cup1, cup2);
  pagGroup.add(teaTableGroup);

  // Resonant Bronze Singing Bowl (-3.5, 63.5 in world coords, relative = -3.5, 1.5)
  singingBowlGroup = new THREE.Group();
  singingBowlGroup.position.set(-3.5, 0.75, 1.5);
  const bowlCushion = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.42, 0.15, 12), new THREE.MeshLambertMaterial({ color: 0x9333ea }));
  bowlCushion.position.y = 0.08;
  const bowlMesh = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 12, 0, Math.PI * 2, Math.PI * 0.4, Math.PI * 0.6), new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.25, metalness: 0.85 }));
  bowlMesh.position.y = 0.32;
  bowlMesh.rotation.x = Math.PI;
  singingBowlGroup.add(bowlCushion, bowlMesh);
  pagGroup.add(singingBowlGroup);

  pagGroup.add(pagPlinth, t1Roof, t2Roof, t3Roof, finial);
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
