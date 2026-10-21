import * as THREE from 'three';
import { scene, sunDir } from '../core/renderer.js';
import { STATE } from '../config/state.js';

export function getRawIslandInfluence(x, z) {
  // 1. Center: The Sunlit Hilltop
  const rMain = Math.hypot(x, z);
  const mainHill = 12.2 * Math.exp(-(rMain * rMain) / 265) + 0.25 * Math.sin(x * 0.32) * Math.cos(z * 0.32);

  // 2. West: The Whispering Forest
  const rWest = Math.hypot(x + 38, z);
  const westIsland = 7.6 * Math.exp(-(rWest * rWest) / 160);

  let westBridge = -15;
  if (x >= -32 && x <= -13 && Math.abs(z) < 3.4) {
    const t = (x + 13) / -19;
    westBridge = 5.5 + Math.sin(t * Math.PI) * 0.85;
  }

  // 3. East: The Windmill Valley
  const rEast = Math.hypot(x - 38, z + 2);
  const eastIsland = 7.9 * Math.exp(-(rEast * rEast) / 180);

  let eastBridge = -15;
  if (x >= 13 && x <= 32 && Math.abs(z + 0.5) < 3.4) {
    const t = (x - 13) / 19;
    eastBridge = 5.5 + Math.sin(t * Math.PI) * 0.85;
  }

  // 4. North-West: The Broken Observatory
  const rObs = Math.hypot(x + 24, z + 32);
  const obsIsland = 8.5 * Math.exp(-(rObs * rObs) / 135);

  let obsBridge = -15;
  const projObs = ((x + 10) * -14 + (z + 10) * -22) / (14 * 14 + 22 * 22);
  if (projObs >= -0.08 && projObs <= 1.08) {
    const bx = -10 - 14 * projObs;
    const bz = -10 - 22 * projObs;
    if (Math.hypot(x - bx, z - bz) < 3.3) {
      obsBridge = 5.3 + Math.sin(Math.max(0, Math.min(1, projObs)) * Math.PI) * 1.1;
    }
  }

  // 5. North-East: The Cloud Village & Ruins
  const rVil = Math.hypot(x - 25, z + 33);
  const vilIsland = 8.1 * Math.exp(-(rVil * rVil) / 155);

  let vilBridge = -15;
  const projVil = ((x - 10) * 15 + (z + 10) * -23) / (15 * 15 + 23 * 23);
  if (projVil >= -0.08 && projVil <= 1.08) {
    const bx = 10 + 15 * projVil;
    const bz = -10 - 23 * projVil;
    if (Math.hypot(x - bx, z - bz) < 3.3) {
      vilBridge = 5.3 + Math.sin(Math.max(0, Math.min(1, projVil)) * Math.PI) * 1.1;
    }
  }

  // 6. South-West: The Starfall Lighthouse & Celestial Spire
  const rLight = Math.hypot(x + 34, z - 40);
  const lightIsland = 8.4 * Math.exp(-(rLight * rLight) / 165);

  let lightBridge = -15;
  const projLight = ((x + 8) * -26 + (z - 12) * 28) / (26 * 26 + 28 * 28);
  if (projLight >= -0.06 && projLight <= 1.06) {
    const bx = -8 - 26 * projLight;
    const bz = 12 + 28 * projLight;
    if (Math.hypot(x - bx, z - bz) < 3.3) {
      lightBridge = 5.4 + Math.sin(Math.max(0, Math.min(1, projLight)) * Math.PI) * 1.1;
    }
  }

  // 7. South-East: The Glass Conservatory & Botanical Terraces
  const rCons = Math.hypot(x - 34, z - 40);
  const consIsland = 8.5 * Math.exp(-(rCons * rCons) / 175);

  let consBridge = -15;
  const projCons = ((x - 8) * 26 + (z - 12) * 28) / (26 * 26 + 28 * 28);
  if (projCons >= -0.06 && projCons <= 1.06) {
    const bx = 8 + 26 * projCons;
    const bz = 12 + 28 * projCons;
    if (Math.hypot(x - bx, z - bz) < 3.3) {
      consBridge = 5.4 + Math.sin(Math.max(0, Math.min(1, projCons)) * Math.PI) * 1.1;
    }
  }

  // 8. North: The Sky-Barge Docks & Great Viaduct Pier
  const rDock = Math.hypot(x, z + 58);
  const dockIsland = 7.9 * Math.exp(-(rDock * rDock) / 195);

  let dockBridgeWest = -15;
  const projDw = ((x + 20) * 20 + (z + 32) * -26) / (20 * 20 + 26 * 26);
  if (projDw >= -0.06 && projDw <= 1.06) {
    const bx = -20 + 20 * projDw;
    const bz = -32 - 26 * projDw;
    if (Math.hypot(x - bx, z - bz) < 3.3) {
      dockBridgeWest = 5.4 + Math.sin(Math.max(0, Math.min(1, projDw)) * Math.PI) * 0.95;
    }
  }

  let dockBridgeEast = -15;
  const projDe = ((x - 20) * -20 + (z + 32) * -26) / (20 * 20 + 26 * 26);
  if (projDe >= -0.06 && projDe <= 1.06) {
    const bx = 20 - 20 * projDe;
    const bz = -32 - 26 * projDe;
    if (Math.hypot(x - bx, z - bz) < 3.3) {
      dockBridgeEast = 5.4 + Math.sin(Math.max(0, Math.min(1, projDe)) * Math.PI) * 0.95;
    }
  }

  // 9. Far South: The Cloud Hermit's Pagoda & Weeping Cherry Grove
  const rPag = Math.hypot(x, z - 62);
  const pagodaIsland = 8.2 * Math.exp(-(rPag * rPag) / 185);

  let pagBridgeWest = -15;
  const projPw = ((x + 30) * 30 + (z - 44) * 18) / (30 * 30 + 18 * 18);
  if (projPw >= -0.06 && projPw <= 1.06) {
    const bx = -30 + 30 * projPw;
    const bz = 44 + 18 * projPw;
    if (Math.hypot(x - bx, z - bz) < 3.3) {
      pagBridgeWest = 5.5 + Math.sin(Math.max(0, Math.min(1, projPw)) * Math.PI) * 1.15;
    }
  }

  let pagBridgeEast = -15;
  const projPe = ((x - 30) * -30 + (z - 44) * 18) / (30 * 30 + 18 * 18);
  if (projPe >= -0.06 && projPe <= 1.06) {
    const bx = 30 - 30 * projPe;
    const bz = 44 + 18 * projPe;
    if (Math.hypot(x - bx, z - bz) < 3.3) {
      pagBridgeEast = 5.5 + Math.sin(Math.max(0, Math.min(1, projPe)) * Math.PI) * 1.15;
    }
  }

  return Math.max(
    mainHill,
    westIsland, westBridge,
    eastIsland, eastBridge,
    obsIsland, obsBridge,
    vilIsland, vilBridge,
    lightIsland, lightBridge,
    consIsland, consBridge,
    dockIsland, dockBridgeWest, dockBridgeEast,
    pagodaIsland, pagBridgeWest, pagBridgeEast
  );
}

export function getHillHeight(x, z) {
  if (STATE.inDreamWorld) {
    const rDream = Math.hypot(x, z);
    return 42.0 + Math.max(0, 1.2 - rDream * 0.05);
  }
  const raw = getRawIslandInfluence(x, z);
  return Math.max(1.2, raw);
}

// Custom Terrain Uniforms so moving cloud shadows dappling the grass also dapple the hill soil & stone bridges
export const terrainCustomUniforms = {
  uTime: { value: 0 },
  uSunDir: { value: sunDir.clone() }
};

export function buildSculptedIslandsAndBridges() {
  const terrainGeo = new THREE.PlaneGeometry(210, 210, 210, 210);
  terrainGeo.rotateX(-Math.PI / 2);
  const posAttr = terrainGeo.attributes.position;
  const colors = [];

  for (let i = 0; i < posAttr.count; i++) {
    const vx = posAttr.getX(i);
    const vz = posAttr.getZ(i);
    const rawH = getRawIslandInfluence(vx, vz);

    let finalY;
    if (rawH < 1.85) {
      const cliffDrop = (1.85 - rawH) * 14.5;
      finalY = Math.max(-16.5, rawH - cliffDrop);
    } else {
      finalY = rawH;
    }
    posAttr.setY(i, finalY);

    const c = new THREE.Color();
    const strataNoise = 0.045 * Math.sin(vx * 0.65 + finalY * 1.4) * Math.cos(vz * 0.65);
    if (finalY < 2.15) {
      // Warm limestone cliff strata with blue-slate shadows
      c.setHSL(0.58, 0.20, 0.38 + strataNoise);
    } else if (
      (vx >= -31 && vx <= -14 && Math.abs(vz) < 3.2) ||
      (vx >= 14 && vx <= 31 && Math.abs(vz + 0.5) < 3.2)
    ) {
      // Hand-laid flagstone masonry bridge path
      c.setHSL(0.10, 0.34, 0.64 + strataNoise);
    } else if (vx < -22 && vz > -16 && vz < 20) {
      // Whispering Forest deep moss turf
      c.setHSL(0.36, 0.54, 0.24 + (finalY / 12) * 0.12 + strataNoise);
    } else if (vz > 52) {
      // Cloud Hermit's Pagoda & Cherry Blossom garden
      c.setHSL(0.95, 0.40, 0.42 + strataNoise);
    } else if (vx > 20 && vz > 26) {
      // Glass Conservatory terraced garden loam
      c.setHSL(0.28, 0.62, 0.30 + strataNoise);
    } else if (vz < -48) {
      // Sky-Barge Docks weathered timber flagstones
      c.setHSL(0.08, 0.28, 0.45 + strataNoise);
    } else {
      // Rich painterly meadow base soil/moss under the dense shader grass
      c.setHSL(0.26 - (finalY / 14) * 0.04, 0.60, 0.28 + (finalY / 14) * 0.16 + strataNoise);
    }
    colors.push(c.r, c.g, c.b);
  }

  terrainGeo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  terrainGeo.computeVertexNormals();

  const terrainMat = new THREE.MeshLambertMaterial({ vertexColors: true });
  terrainMat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = terrainCustomUniforms.uTime;
    shader.vertexShader = 'varying vec3 vTerrainWorldPos;\n' + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace(
      '#include <worldpos_vertex>',
      '#include <worldpos_vertex>\nvTerrainWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;'
    );
    shader.fragmentShader = 'uniform float uTime;\nvarying vec3 vTerrainWorldPos;\n' + shader.fragmentShader;
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <dithering_fragment>',
      `
      // Drifting cloud shadows across the island terrain and bridges
      float cloudShad = sin(vTerrainWorldPos.x * 0.065 - uTime * 0.28) * cos(vTerrainWorldPos.z * 0.065 + uTime * 0.18);
      float shadowMask = smoothstep(-0.2, 0.55, cloudShad);
      gl_FragColor.rgb *= mix(0.78, 1.06, shadowMask);
      #include <dithering_fragment>
      `
    );
  };

  const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
  terrainMesh.receiveShadow = true;
  terrainMesh.castShadow = true;
  scene.add(terrainMesh);

  // Sculpted rocky underside stalactite cones beneath each floating island
  const cliffRockMat = new THREE.MeshLambertMaterial({ color: 0x566980 });
  const islands = [
    { x: 0, z: 0, r: 21, d: 19 },
    { x: -38, z: 0, r: 13.5, d: 15 },
    { x: 38, z: -2, r: 14.5, d: 16 },
    { x: -24, z: -32, r: 12.5, d: 14 },
    { x: 25, z: -33, r: 13.5, d: 15 },
    { x: -34, z: 40, r: 13.5, d: 15 },
    { x: 34, z: 40, r: 14.0, d: 15 },
    { x: 0, z: -58, r: 15.0, d: 17 },
    { x: 0, z: 62, r: 14.5, d: 16 }
  ];
  islands.forEach((isl) => {
    const underCone = new THREE.Mesh(new THREE.ConeGeometry(isl.r, isl.d, 20), cliffRockMat);
    underCone.rotation.x = Math.PI;
    underCone.position.set(isl.x, 1.5 - isl.d * 0.5, isl.z);
    scene.add(underCone);
  });

  // Stone bridge parapet pillars & low walls along the bridges
  const stonePillarMat = new THREE.MeshLambertMaterial({ color: 0xd6d3d1 });
  const timberPillarMat = new THREE.MeshLambertMaterial({ color: 0x78350f });
  const lanternGlowMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });

  // West & East main bridges
  for (let bx = -29; bx <= -15; bx += 3.5) {
    [-2.4, 2.4].forEach((bz) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.46, 1.35, 0.46), stonePillarMat);
      post.position.set(bx, getHillHeight(bx, bz) + 0.55, bz);
      post.castShadow = true;
      scene.add(post);
      if (Math.abs(bx) % 7 === 0) {
        const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 10), lanternGlowMat);
        lantern.position.set(bx, getHillHeight(bx, bz) + 1.32, bz);
        scene.add(lantern);
      }
    });
  }
  for (let bx = 15; bx <= 29; bx += 3.5) {
    [-2.9, 1.9].forEach((bz) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.46, 1.35, 0.46), stonePillarMat);
      post.position.set(bx, getHillHeight(bx, bz) + 0.55, bz);
      post.castShadow = true;
      scene.add(post);
      if (Math.abs(bx - 1) % 7 === 0) {
        const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 10), lanternGlowMat);
        lantern.position.set(bx, getHillHeight(bx, bz) + 1.32, bz);
        scene.add(lantern);
      }
    });
  }

  // South-West (Lighthouse) and South-East (Conservatory) bridge lanterns
  for (let t = 0.15; t <= 0.85; t += 0.18) {
    // SW
    const sx = -8 - 26 * t;
    const sz = 12 + 28 * t;
    const sy = getHillHeight(sx, sz);
    const swPost = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.3, 0.42), stonePillarMat);
    swPost.position.set(sx - 1.8, sy + 0.5, sz);
    const swL = new THREE.Mesh(new THREE.SphereGeometry(0.15, 8, 8), lanternGlowMat);
    swL.position.set(sx - 1.8, sy + 1.25, sz);
    scene.add(swPost, swL);

    // SE
    const ex = 8 + 26 * t;
    const ez = 12 + 28 * t;
    const ey = getHillHeight(ex, ez);
    const sePost = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.3, 0.42), stonePillarMat);
    sePost.position.set(ex + 1.8, ey + 0.5, ez);
    const seL = new THREE.Mesh(new THREE.SphereGeometry(0.15, 8, 8), lanternGlowMat);
    seL.position.set(ex + 1.8, ey + 1.25, ez);
    scene.add(sePost, seL);
  }

  // Pagoda timber moon-bridge railings
  for (let t = 0.2; t <= 0.8; t += 0.25) {
    const pxW = -30 + 30 * t;
    const pzW = 44 + 18 * t;
    const pyW = getHillHeight(pxW, pzW);
    const tPostW = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 1.2, 8), timberPillarMat);
    tPostW.position.set(pxW, pyW + 0.5, pzW);
    scene.add(tPostW);

    const pxE = 30 - 30 * t;
    const pzE = 44 + 18 * t;
    const pyE = getHillHeight(pxE, pzE);
    const tPostE = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 1.2, 8), timberPillarMat);
    tPostE.position.set(pxE, pyE + 0.5, pzE);
    scene.add(tPostE);
  }
}
