import * as THREE from 'three';
import { scene, sunDir } from '../core/renderer.js';
import { getHillHeight } from './terrain.js';

export let grassMesh = null;
export let wildflowerInstancedMesh = null;

const MAX_TRAIL = 16;
export const trailUniformArray = [];
for (let i = 0; i < MAX_TRAIL; i++) {
  trailUniformArray.push(new THREE.Vector4(9999, 9999, 0, 0));
}
const trailHistory = [];

export const grassUniforms = {
  uTime: { value: 0 },
  uWindDir: { value: new THREE.Vector2(0.85, -0.52) },
  uWindStrength: { value: 0.65 },
  uSunDir: { value: sunDir.clone() },
  uPlayerTrail: { value: trailUniformArray }
};

export function updateGrassTrail(dt, playerPos) {
  for (let i = trailHistory.length - 1; i >= 0; i--) {
    trailHistory[i].strength -= dt * 0.48;
    if (trailHistory[i].strength <= 0) trailHistory.splice(i, 1);
  }
  if (
    trailHistory.length === 0 ||
    Math.hypot(playerPos.x - trailHistory[trailHistory.length - 1].x, playerPos.z - trailHistory[trailHistory.length - 1].z) > 0.42
  ) {
    trailHistory.push({ x: playerPos.x, z: playerPos.z, strength: 1.0 });
    if (trailHistory.length > MAX_TRAIL) trailHistory.shift();
  }
  for (let i = 0; i < MAX_TRAIL; i++) {
    if (i < trailHistory.length) {
      trailUniformArray[i].set(trailHistory[i].x, trailHistory[i].z, trailHistory[i].strength, 0);
    } else {
      trailUniformArray[i].set(9999, 9999, 0, 0);
    }
  }
}

// Builds a lush 2-blade V-angled grass tuft per instance with 3D cross-normals so blades never look paper-thin
export function createCurvedBladeGeometry() {
  const segments = 4;
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];

  const bladesInTuft = [
    { ox: 0.0, oz: 0.0, yaw: 0.0, w: 0.064, h: 0.84, arch: 0.16 },
    { ox: 0.035, oz: -0.025, yaw: 1.15, w: 0.056, h: 0.72, arch: 0.19 }
  ];

  let vertOffset = 0;
  bladesInTuft.forEach((b) => {
    const cosY = Math.cos(b.yaw);
    const sinY = Math.sin(b.yaw);

    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      // Smoothly taper blade width to a rounded painter's tip
      const w = b.w * (1.0 - Math.pow(t, 1.45) * 0.92);
      const y = t * b.h;
      const zCurve = t * t * b.arch;
      // Slight center spine camber for 3D volume
      const spineLift = (1.0 - t) * 0.012;

      const lxL = -w;
      const lzL = zCurve;
      const lxR = w;
      const lzR = zCurve + spineLift;

      positions.push(
        b.ox + lxL * cosY - lzL * sinY, y, b.oz + lxL * sinY + lzL * cosY,
        b.ox + lxR * cosY - lzR * sinY, y, b.oz + lxR * sinY + lzR * cosY
      );

      // Tilted left/right normals so each blade edge catches 3D directional sunlight
      const nxL = -0.45 * cosY - 0.88 * sinY;
      const nzL = -0.45 * sinY + 0.88 * cosY;
      const nxR = 0.45 * cosY - 0.88 * sinY;
      const nzR = 0.45 * sinY + 0.88 * cosY;
      normals.push(nxL, 0.25, nzL, nxR, 0.25, nzR);

      uvs.push(0, t, 1, t);

      if (i < segments) {
        const row = vertOffset + i * 2;
        indices.push(row, row + 1, row + 2);
        indices.push(row + 1, row + 3, row + 2);
      }
    }
    vertOffset += (segments + 1) * 2;
  });

  const geo = new THREE.InstancedBufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

export function buildGrassAndFlowers(bladeCount = 48000, flowerCount = 2200) {
  if (grassMesh) {
    scene.remove(grassMesh);
    grassMesh.geometry.dispose();
  }
  if (wildflowerInstancedMesh) {
    scene.remove(wildflowerInstancedMesh);
    wildflowerInstancedMesh.geometry.dispose();
  }

  const instGeo = createCurvedBladeGeometry();
  const offsets = new Float32Array(bladeCount * 4); // x, y, z, hScale
  const orientations = new Float32Array(bladeCount * 4); // yaw, phase, hueShift, islandType

  const flowerPositions = [];

  for (let i = 0; i < bladeCount; i++) {
    let gx, gz, islandType = 0;
    const p = i / bladeCount;
    if (p < 0.38) {
      // Main Sunlit Hilltop
      const r = 1.50 + Math.sqrt(Math.random()) * 19.4;
      const theta = Math.random() * Math.PI * 2;
      gx = Math.cos(theta) * r;
      gz = Math.sin(theta) * r;
    } else if (p < 0.48) {
      // Whispering Forest
      const r = Math.sqrt(Math.random()) * 11.4;
      const theta = Math.random() * Math.PI * 2;
      gx = -38 + Math.cos(theta) * r;
      gz = Math.sin(theta) * r;
      islandType = 1;
    } else if (p < 0.58) {
      // Windmill Valley
      const r = Math.sqrt(Math.random()) * 12.0;
      const theta = Math.random() * Math.PI * 2;
      gx = 38 + Math.cos(theta) * r;
      gz = -2 + Math.sin(theta) * r;
    } else if (p < 0.66) {
      // Observatory
      const r = Math.sqrt(Math.random()) * 9.6;
      const theta = Math.random() * Math.PI * 2;
      gx = -24 + Math.cos(theta) * r;
      gz = -32 + Math.sin(theta) * r;
    } else if (p < 0.74) {
      // Cloud Village
      const r = Math.sqrt(Math.random()) * 9.6;
      const theta = Math.random() * Math.PI * 2;
      gx = 25 + Math.cos(theta) * r;
      gz = -33 + Math.sin(theta) * r;
    } else if (p < 0.82) {
      // Starfall Lighthouse Spire
      const r = Math.sqrt(Math.random()) * 10.5;
      const theta = Math.random() * Math.PI * 2;
      gx = -34 + Math.cos(theta) * r;
      gz = 40 + Math.sin(theta) * r;
    } else if (p < 0.90) {
      // Glass Conservatory Grounds
      const r = Math.sqrt(Math.random()) * 11.0;
      const theta = Math.random() * Math.PI * 2;
      gx = 34 + Math.cos(theta) * r;
      gz = 40 + Math.sin(theta) * r;
    } else if (p < 0.95) {
      // Sky-Barge Docks Pierhead
      const r = Math.sqrt(Math.random()) * 9.5;
      const theta = Math.random() * Math.PI * 2;
      gx = 0 + Math.cos(theta) * r;
      gz = -58 + Math.sin(theta) * r;
    } else {
      // Cloud Hermit's Pagoda & Weeping Cherry Grove
      const r = Math.sqrt(Math.random()) * 10.8;
      const theta = Math.random() * Math.PI * 2;
      gx = 0 + Math.cos(theta) * r;
      gz = 62 + Math.sin(theta) * r;
      islandType = 2;
    }

    const gy = getHillHeight(gx, gz);
    // Natural clumping variation so meadow has lush tall drifts and softer clover pockets
    const patchClump = 0.82 + 0.32 * Math.sin(gx * 0.45) * Math.cos(gz * 0.45);
    const hScale = (0.68 + Math.random() * 0.68) * patchClump;

    offsets[i * 4 + 0] = gx;
    offsets[i * 4 + 1] = gy;
    offsets[i * 4 + 2] = gz;
    offsets[i * 4 + 3] = hScale;

    orientations[i * 4 + 0] = Math.random() * Math.PI * 2;
    orientations[i * 4 + 1] = Math.random() * Math.PI * 2;
    orientations[i * 4 + 2] = (Math.random() - 0.5) * 0.16;
    orientations[i * 4 + 3] = islandType;

    if (flowerPositions.length < flowerCount && i % Math.max(1, Math.floor(bladeCount / flowerCount)) === 0) {
      flowerPositions.push({ x: gx, y: gy, z: gz, hScale });
    }
  }

  instGeo.setAttribute('aOffset', new THREE.InstancedBufferAttribute(offsets, 4));
  instGeo.setAttribute('aOrient', new THREE.InstancedBufferAttribute(orientations, 4));

  const grassShaderMat = new THREE.ShaderMaterial({
    uniforms: grassUniforms,
    side: THREE.DoubleSide,
    vertexShader: `
      attribute vec4 aOffset;
      attribute vec4 aOrient;
      uniform float uTime;
      uniform vec2 uWindDir;
      uniform float uWindStrength;
      uniform vec4 uPlayerTrail[16];

      varying float vHeightRatio;
      varying float vWindWave;
      varying float vHueShift;
      varying float vIslandType;
      varying vec3 vWorldPos;
      varying vec3 vBladeNormal;
      varying float vEdgeCoord;

      // 2D procedural wind-gust field for organic rolling Ghibli meadow waves
      float windField(vec2 p) {
        return sin(p.x * 0.24 + p.y * 0.18 - uTime * 2.8) * 0.55
             + cos(p.x * 0.48 - p.y * 0.36 - uTime * 4.1) * 0.28
             + sin((p.x + p.y) * 0.12 - uTime * 1.6) * 0.17;
      }

      void main() {
        vHeightRatio = uv.y;
        vEdgeCoord = uv.x;
        vHueShift = aOrient.z;
        vIslandType = aOrient.w;

        float yaw = aOrient.x;
        float phase = aOrient.y;
        float hScale = aOffset.w;

        float c = cos(yaw);
        float s = sin(yaw);
        vec3 localPos = position;
        localPos.y *= hScale;

        vec3 rotated = vec3(
          localPos.x * c - localPos.z * s,
          localPos.y,
          localPos.x * s + localPos.z * c
        );

        vec3 rotNormal = vec3(
          normal.x * c - normal.z * s,
          normal.y,
          normal.x * s + normal.z * c
        );

        // Macro wind waves + individual blade rhythm flutter
        float bendFactor = pow(vHeightRatio, 1.6);
        vec2 windSamplePos = vec2(aOffset.x * uWindDir.x, aOffset.z * uWindDir.y);
        float gustWave = windField(aOffset.xz + vec2(phase * 0.4)) * 0.5 + 0.5;
        float microFlutter = sin(uTime * 5.2 + phase * 3.1) * 0.075;
        vWindWave = gustWave;

        float totalWindBend = (0.12 + gustWave * 0.44 * uWindStrength + microFlutter) * bendFactor;
        rotated.x += uWindDir.x * totalWindBend;
        rotated.z += uWindDir.y * totalWindBend;
        // Arc-length preservation: blade dips slightly as it bends in strong gusts
        rotated.y *= (1.0 - totalWindBend * 0.24);

        // Tilt normal toward the sky as the blade bends so gusts flash with golden sky-sheen
        rotNormal = normalize(rotNormal + vec3(uWindDir.x, 0.65 * gustWave, uWindDir.y) * totalWindBend);

        // GPU Footstep Trail Flattening (springs back smoothly as trail decays)
        for (int t = 0; t < 16; t++) {
          vec2 d = aOffset.xz - uPlayerTrail[t].xy;
          float distSq = dot(d, d);
          if (distSq < 1.65 && uPlayerTrail[t].z > 0.01) {
            float press = (1.0 - distSq / 1.65) * uPlayerTrail[t].z * bendFactor;
            vec2 pushDir = normalize(d + vec2(0.001));
            rotated.xz += pushDir * press * 0.58;
            rotated.y *= (1.0 - press * 0.70);
          }
        }

        vec3 worldPos = aOffset.xyz + rotated;
        vWorldPos = worldPos;
        vBladeNormal = rotNormal;
        gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
      }
    `,
    fragmentShader: `
      varying float vHeightRatio;
      varying float vWindWave;
      varying float vHueShift;
      varying float vIslandType;
      varying vec3 vWorldPos;
      varying vec3 vBladeNormal;
      varying float vEdgeCoord;
      uniform vec3 uSunDir;
      uniform float uTime;

      void main() {
        // Rich 3-stop hand-painted meadow palette with island biome adaptability
        vec3 rootColor = (vIslandType > 1.5)
          ? vec3(0.18, 0.12, 0.16)
          : (vIslandType > 0.5 ? vec3(0.05, 0.26, 0.19) : vec3(0.11, 0.30, 0.08));
        vec3 midColor = (vIslandType > 1.5)
          ? vec3(0.48, 0.32, 0.40)
          : (vIslandType > 0.5 ? vec3(0.16, 0.58, 0.40) : vec3(0.32, 0.64, 0.15));
        vec3 tipColor = (vIslandType > 1.5)
          ? vec3(0.96, 0.72, 0.82)
          : (vIslandType > 0.5 ? vec3(0.42, 0.88, 0.64) : vec3(0.68, 0.89, 0.26));

        // Subtle meadow patch hue warmth
        float patchWarmth = sin(vWorldPos.x * 0.22) * cos(vWorldPos.z * 0.22) * 0.06;
        tipColor.r += vHueShift * 0.42 + patchWarmth;
        tipColor.g += vHueShift * 0.24 + patchWarmth * 0.5;

        vec3 col = mix(rootColor, midColor, smoothstep(0.0, 0.48, vHeightRatio));
        col = mix(col, tipColor, smoothstep(0.42, 0.96, vHeightRatio));

        // 3D Rounded Spine Shading across the blade width + root ambient occlusion
        float spineHighlight = 1.0 - abs(vEdgeCoord - 0.5) * 0.32;
        float rootAO = smoothstep(0.0, 0.28, vHeightRatio) * 0.38 + 0.62;
        col *= spineHighlight * rootAO;

        // Directional sun lighting & anisotropic golden wind-ripple sheen
        vec3 N = normalize(vBladeNormal);
        vec3 L = normalize(uSunDir);
        vec3 V = normalize(cameraPosition - vWorldPos);
        float ndl = max(dot(N, L), 0.0) * 0.5 + 0.5;
        col *= (0.78 + 0.34 * ndl);

        // Travelling silver-gold gust highlight across the hilltop waves
        float gustSheen = pow(vWindWave, 2.3) * pow(vHeightRatio, 1.4);
        col += vec3(0.28, 0.30, 0.10) * gustSheen;

        // Warm translucent sun backlighting when looking toward the sun
        float sunBacklight = pow(max(dot(-V, L), 0.0), 2.8);
        col += vec3(0.36, 0.30, 0.07) * sunBacklight * vHeightRatio;

        // Drifting cloud shadows matching the terrain below
        float cloudShad = sin(vWorldPos.x * 0.065 - uTime * 0.28) * cos(vWorldPos.z * 0.065 + uTime * 0.18);
        float shadowMask = smoothstep(-0.2, 0.55, cloudShad);
        col *= mix(0.76, 1.05, shadowMask);

        gl_FragColor = vec4(col, 1.0);
      }
    `
  });

  grassMesh = new THREE.Mesh(instGeo, grassShaderMat);
  grassMesh.frustumCulled = false;
  scene.add(grassMesh);

  // Multi-petalled wildflower blossoms nestled in the grass (detail 1 icosahedron provides soft petal lobes)
  const blossomGeo = new THREE.IcosahedronGeometry(0.12, 1);
  blossomGeo.scale(1.38, 0.56, 1.38);
  const blossomMat = new THREE.MeshLambertMaterial({ color: 0xffffff });
  wildflowerInstancedMesh = new THREE.InstancedMesh(blossomGeo, blossomMat, flowerPositions.length);

  const dummy = new THREE.Object3D();
  const color = new THREE.Color();
  const palette = [0xfef08a, 0xfbcfe8, 0x93c5fd, 0xffffff, 0xfde047, 0xfda4af];
  for (let f = 0; f < flowerPositions.length; f++) {
    const fp = flowerPositions[f];
    dummy.position.set(fp.x, fp.y + 0.52 * fp.hScale, fp.z);
    dummy.scale.setScalar(0.88 + Math.random() * 0.68);
    dummy.rotation.set((Math.random() - 0.5) * 0.3, Math.random() * Math.PI, (Math.random() - 0.5) * 0.3);
    dummy.updateMatrix();
    wildflowerInstancedMesh.setMatrixAt(f, dummy.matrix);
    color.setHex(palette[f % palette.length]);
    wildflowerInstancedMesh.setColorAt(f, color);
  }
  wildflowerInstancedMesh.instanceMatrix.needsUpdate = true;
  if (wildflowerInstancedMesh.instanceColor) wildflowerInstancedMesh.instanceColor.needsUpdate = true;
  scene.add(wildflowerInstancedMesh);
}
