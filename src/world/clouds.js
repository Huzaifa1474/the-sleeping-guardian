import * as THREE from 'three';
import { scene, sunDir } from '../core/renderer.js';

export let cloudInstancedMesh = null;

export const cloudCustomUniforms = {
  uTime: { value: 0 },
  uSunDir: { value: sunDir.clone() },
  uCrownColor: { value: new THREE.Color(0xfffef5) },
  uSunHighlight: { value: new THREE.Color(0xfff5d6) },
  uMidLavender: { value: new THREE.Color(0x9ec5f8) },
  uShadowBlue: { value: new THREE.Color(0x588fd1) },
  uDeepShadow: { value: new THREE.Color(0x2f598f) }
};

export function createVolumetricCumulusMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: cloudCustomUniforms,
    vertexShader: `
      uniform float uTime;
      varying vec3 vWorldNormal;
      varying vec3 vWorldPos;
      varying vec3 vLocalPos;
      varying float vBillowHeight;

      // 3D Procedural Value Noise & FBM for crisp cauliflower cumulus florets
      float hash31(vec3 p) {
        p = fract(p * vec3(103.1, 103.0, 97.3));
        p += dot(p, p.yxz + 33.33);
        return fract((p.x + p.y) * p.z);
      }

      float noise3D(vec3 p) {
        vec3 i = floor(p);
        vec3 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float n000 = hash31(i + vec3(0,0,0));
        float n100 = hash31(i + vec3(1,0,0));
        float n010 = hash31(i + vec3(0,1,0));
        float n110 = hash31(i + vec3(1,1,0));
        float n001 = hash31(i + vec3(0,0,1));
        float n101 = hash31(i + vec3(1,0,1));
        float n011 = hash31(i + vec3(0,1,1));
        float n111 = hash31(i + vec3(1,1,1));
        float nx00 = mix(n000, n100, f.x);
        float nx10 = mix(n010, n110, f.x);
        float nx01 = mix(n001, n101, f.x);
        float nx11 = mix(n011, n111, f.x);
        float nxy0 = mix(nx00, nx10, f.y);
        float nxy1 = mix(nx01, nx11, f.y);
        return mix(nxy0, nxy1, f.z);
      }

      float fbmCloud(vec3 p) {
        float v = 0.0;
        v += 0.55 * noise3D(p * 1.8 + vec3(uTime * 0.08, 0.0, -uTime * 0.05));
        v += 0.30 * noise3D(p * 3.7 - vec3(0.0, uTime * 0.06, uTime * 0.07));
        v += 0.15 * noise3D(p * 7.4);
        return v;
      }

      void main() {
        vLocalPos = position;
        // Cauliflower billowing on the upper hemisphere, flatter condensation base below
        float upperMask = smoothstep(-0.55, 0.35, position.y);
        float billow = fbmCloud(position * 1.45) * 0.42 * upperMask;
        vBillowHeight = billow + position.y * 0.5;

        vec3 displaced = position + normal * billow;
        // Flatten bottom slightly so cloud bases sit cleanly on the inversion layer
        if (displaced.y < -0.62) {
          displaced.y = mix(displaced.y, -0.62, 0.65);
        }

        vec4 wp = instanceMatrix * vec4(displaced, 1.0);
        // Slow majestic drift wave across the cloud sea
        wp.y += sin(wp.x * 0.025 + wp.z * 0.02 + uTime * 0.28) * 0.55;

        vWorldPos = wp.xyz;
        vWorldNormal = normalize(mat3(instanceMatrix) * normalize(normal + displaced * 0.42));
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uCrownColor;
      uniform vec3 uSunHighlight;
      uniform vec3 uMidLavender;
      uniform vec3 uShadowBlue;
      uniform vec3 uDeepShadow;
      varying vec3 vWorldNormal;
      varying vec3 vWorldPos;
      varying vec3 vLocalPos;
      varying float vBillowHeight;

      float hash31(vec3 p) {
        p = fract(p * vec3(103.1, 103.0, 97.3));
        p += dot(p, p.yxz + 33.33);
        return fract((p.x + p.y) * p.z);
      }

      float noise3D(vec3 p) {
        vec3 i = floor(p);
        vec3 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float n000 = hash31(i + vec3(0,0,0));
        float n100 = hash31(i + vec3(1,0,0));
        float n010 = hash31(i + vec3(0,1,0));
        float n110 = hash31(i + vec3(1,1,0));
        float n001 = hash31(i + vec3(0,0,1));
        float n101 = hash31(i + vec3(1,0,1));
        float n011 = hash31(i + vec3(0,1,1));
        float n111 = hash31(i + vec3(1,1,1));
        return mix(
          mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y),
          mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y),
          f.z
        );
      }

      void main() {
        // Perturb fragment normal with high-frequency cauliflower floret cavities
        vec3 sampleP = vLocalPos * 3.8 + vWorldPos * 0.04;
        float nCenter = noise3D(sampleP);
        float nx = noise3D(sampleP + vec3(0.18, 0.0, 0.0)) - nCenter;
        float ny = noise3D(sampleP + vec3(0.0, 0.18, 0.0)) - nCenter;
        float nz = noise3D(sampleP + vec3(0.0, 0.0, 0.18)) - nCenter;
        vec3 N = normalize(vWorldNormal + vec3(nx, ny, nz) * 0.72);

        vec3 L = normalize(uSunDir);
        vec3 V = normalize(cameraPosition - vWorldPos);

        // Half-lambert + vertical altitude bias + floret cavity occlusion
        float ndl = dot(N, L) * 0.5 + 0.5;
        float heightGrad = clamp((vWorldPos.y + 5.5) * 0.045, -0.25, 0.45);
        float lightEnergy = ndl + vBillowHeight * 0.34 + heightGrad + (nCenter - 0.5) * 0.22;

        // 5-band hand-painted Ghibli cel/soft ramp for unmistakable cauliflower definition
        vec3 col = uDeepShadow;
        col = mix(col, uShadowBlue, smoothstep(0.18, 0.42, lightEnergy));
        col = mix(col, uMidLavender, smoothstep(0.40, 0.58, lightEnergy));
        col = mix(col, uSunHighlight, smoothstep(0.54, 0.74, lightEnergy));
        col = mix(col, uCrownColor, smoothstep(0.72, 0.92, lightEnergy));

        // Henyey-Greenstein style silver-gold forward scattering & rim glow
        float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.4);
        float forwardScatter = pow(max(dot(-V, L), 0.0), 4.0);
        col += vec3(1.0, 0.97, 0.86) * (fresnel * 0.28 + fresnel * forwardScatter * 0.65);

        // Soft sky bounce on the lower crevices
        float skyBounce = clamp(-N.y, 0.0, 1.0) * 0.14;
        col += vec3(0.38, 0.62, 0.92) * skyBounce;

        // Long-distance atmospheric perspective blend into the horizon
        float dist = length(vWorldPos.xz);
        float horizonMist = smoothstep(220.0, 880.0, dist);
        col = mix(col, vec3(0.84, 0.93, 1.0), horizonMist * 0.72);

        gl_FragColor = vec4(col, 1.0);
      }
    `
  });
}

export let cloudChunks = [];

export function buildVolumetricCloudSea(clusterCount = 560) {
  if (cloudChunks.length > 0) {
    cloudChunks.forEach((mesh) => {
      scene.remove(mesh);
      mesh.geometry.dispose();
    });
    cloudChunks = [];
    cloudInstancedMesh = null;
  } else if (cloudInstancedMesh) {
    scene.remove(cloudInstancedMesh);
    cloudInstancedMesh.geometry.dispose();
    cloudInstancedMesh = null;
  }

  // Detail 3 icosahedron (320 tris in Three r160, 1,280 without indexing) preserves cauliflower domes
  const puffGeo = new THREE.IcosahedronGeometry(1, 3);
  const puffMat = createVolumetricCumulusMaterial();

  // Structured 7-lobe cumulus anatomy per cluster: wide flat base + mid billows + towering crown florets
  const lobeTemplate = [
    { ox: 0.0, oy: 0.52, oz: 0.0, sx: 1.08, sy: 1.05, sz: 1.08 },   // High central crown turret
    { ox: -0.58, oy: 0.24, oz: 0.28, sx: 0.92, sy: 0.88, sz: 0.92 }, // Left sun-facing billow
    { ox: 0.56, oy: 0.20, oz: -0.24, sx: 0.90, sy: 0.84, sz: 0.90 }, // Right billow
    { ox: 0.15, oy: 0.28, oz: 0.58, sx: 0.86, sy: 0.85, sz: 0.88 },  // Front billow
    { ox: -0.20, oy: 0.18, oz: -0.56, sx: 0.88, sy: 0.80, sz: 0.86 },// Back billow
    { ox: -0.88, oy: -0.10, oz: -0.25, sx: 1.15, sy: 0.65, sz: 1.10 },// Wide flat base flank L
    { ox: 0.85, oy: -0.12, oz: 0.30, sx: 1.15, sy: 0.65, sz: 1.10 }  // Wide flat base flank R
  ];

  const lobesPerCluster = lobeTemplate.length;
  const NUM_CHUNKS = 8;
  const chunkMatrices = Array.from({ length: NUM_CHUNKS }, () => []);
  const chunkBounds = Array.from({ length: NUM_CHUNKS }, () => []);

  const dummy = new THREE.Object3D();

  for (let c = 0; c < clusterCount; c++) {
    const ringBand = c / clusterCount;
    const angle = c * 2.399963 + (Math.random() - 0.5) * 0.18;
    let radius, baseY, scaleMult;

    if (ringBand < 0.28) {
      // Inner cloud sea around the islands and stone bridges
      radius = 24 + Math.random() * 52;
      const testX = Math.cos(angle) * radius;
      const testZ = Math.sin(angle) * radius;
      if (Math.hypot(testX + 38, testZ) < 13.5) radius += 15;
      if (Math.hypot(testX - 38, testZ + 2) < 14.5) radius += 15;
      if (Math.hypot(testX + 24, testZ + 32) < 13.0) radius += 14;
      if (Math.hypot(testX - 25, testZ + 33) < 13.5) radius += 14;
      if (Math.hypot(testX + 34, testZ - 40) < 14.0) radius += 14;
      if (Math.hypot(testX - 34, testZ - 40) < 14.5) radius += 14;
      if (Math.hypot(testX, testZ + 58) < 15.0) radius += 16;
      if (Math.hypot(testX, testZ - 62) < 15.0) radius += 16;
      baseY = -4.2 + Math.random() * 2.2;
      scaleMult = 4.6 + Math.random() * 1.8;
    } else if (ringBand < 0.64) {
      // Mid-distance rolling sea of clouds
      radius = 58 + Math.random() * 115;
      baseY = -3.8 + Math.random() * 4.5;
      scaleMult = 6.8 + Math.random() * 3.2;
    } else if (ringBand < 0.88) {
      // Far-distance majestic cloud banks (170..420 units)
      radius = 170 + Math.random() * 250;
      baseY = -2.5 + Math.random() * 14.0;
      scaleMult = 13.5 + Math.random() * 6.5;
    } else {
      // Colossal Ghibli Horizon Cumulonimbus Cloud-Castles (400..680 units out, towering into the sky)
      radius = 400 + Math.random() * 260;
      baseY = 6.0 + Math.random() * 42.0;
      scaleMult = 28.0 + Math.random() * 16.0;
    }

    const cx = Math.cos(angle) * radius;
    const cz = Math.sin(angle) * radius;
    const clusterYaw = Math.random() * Math.PI * 2;
    const cosY = Math.cos(clusterYaw);
    const sinY = Math.sin(clusterYaw);

    // 8 Spatial Chunks: 2 Inner (r < 110: South / North) + 6 Outer Angular Sectors (r >= 110)
    let chunkIdx = 0;
    if (radius < 110) {
      chunkIdx = cz > 0 ? 0 : 1;
    } else {
      const normA = (Math.atan2(cz, cx) + 2 * Math.PI) % (2 * Math.PI);
      const sector = Math.floor((normA / (2 * Math.PI)) * 6) % 6;
      chunkIdx = 2 + sector;
    }

    for (let l = 0; l < lobesPerCluster; l++) {
      const lt = lobeTemplate[l];
      const jx = lt.ox + (Math.random() - 0.5) * 0.16;
      const jy = lt.oy + (Math.random() - 0.5) * 0.12;
      const jz = lt.oz + (Math.random() - 0.5) * 0.16;

      const rx = (jx * cosY - jz * sinY) * scaleMult;
      const rz = (jx * sinY + jz * cosY) * scaleMult;
      const ry = jy * scaleMult;

      dummy.position.set(cx + rx, baseY + ry, cz + rz);
      const sx = lt.sx * scaleMult * (0.92 + Math.random() * 0.16);
      const sy = lt.sy * scaleMult * (0.92 + Math.random() * 0.16);
      const sz = lt.sz * scaleMult * (0.92 + Math.random() * 0.16);
      dummy.scale.set(sx, sy, sz);
      dummy.rotation.set(
        (Math.random() - 0.5) * 0.35,
        clusterYaw + l * 0.6,
        (Math.random() - 0.5) * 0.35
      );
      dummy.updateMatrix();

      chunkMatrices[chunkIdx].push(dummy.matrix.clone());
      const maxR = Math.max(sx, sy, sz) * 1.5 + 2.0;
      chunkBounds[chunkIdx].push({ pos: dummy.position.clone(), maxR });
    }
  }

  // Build each spatial chunk with its own cloned geometry & separate accurate bounding sphere
  for (let k = 0; k < NUM_CHUNKS; k++) {
    const puffCount = chunkMatrices[k].length;
    if (puffCount === 0) continue;

    const chunkGeo = puffGeo.clone();
    const chunkMesh = new THREE.InstancedMesh(chunkGeo, puffMat, puffCount);

    for (let i = 0; i < puffCount; i++) {
      chunkMesh.setMatrixAt(i, chunkMatrices[k][i]);
    }
    chunkMesh.instanceMatrix.needsUpdate = true;

    // Compute tight enclosing bounding sphere so frustum culling actually removes off-screen chunks
    const box = new THREE.Box3();
    chunkBounds[k].forEach((b) => {
      box.expandByPoint(new THREE.Vector3(b.pos.x - b.maxR, b.pos.y - b.maxR, b.pos.z - b.maxR));
      box.expandByPoint(new THREE.Vector3(b.pos.x + b.maxR, b.pos.y + b.maxR, b.pos.z + b.maxR));
    });
    const sphereCenter = new THREE.Vector3();
    box.getCenter(sphereCenter);

    for (let iter = 0; iter < 4; iter++) {
      let maxDist = 0;
      let furthest = chunkBounds[k][0];
      chunkBounds[k].forEach((b) => {
        const d = sphereCenter.distanceTo(b.pos) + b.maxR;
        if (d > maxDist) {
          maxDist = d;
          furthest = b;
        }
      });
      const dir = new THREE.Vector3().subVectors(furthest.pos, sphereCenter);
      if (dir.length() > 0.01) {
        sphereCenter.addScaledVector(dir, 0.15);
      }
    }

    let finalRadius = 0;
    chunkBounds[k].forEach((b) => {
      const d = sphereCenter.distanceTo(b.pos) + b.maxR;
      if (d > finalRadius) finalRadius = d;
    });

    chunkMesh.geometry.boundingSphere = new THREE.Sphere(sphereCenter, finalRadius + 1.0);
    chunkMesh.frustumCulled = true;
    scene.add(chunkMesh);
    cloudChunks.push(chunkMesh);
  }

  puffGeo.dispose();
  cloudInstancedMesh = cloudChunks[0] || null;
}
