import * as THREE from 'three';
import { scene, sunDir } from '../core/renderer.js';

export const skyDomeUniforms = {
  uTopColor: { value: new THREE.Color(0x0c347a) },
  uMidColor: { value: new THREE.Color(0x3278cf) },
  uHorizonColor: { value: new THREE.Color(0xdcf0ff) },
  uSunColor: { value: new THREE.Color(0xfff8d6) },
  uSunDir: { value: sunDir.clone() },
  uTime: { value: 0 }
};

export const skyDomeMat = new THREE.ShaderMaterial({
  uniforms: skyDomeUniforms,
  side: THREE.BackSide,
  depthWrite: false,
  vertexShader: `
    varying vec3 vWorldPos;
    void main() {
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vWorldPos = wp.xyz;
      gl_Position = projectionMatrix * viewMatrix * wp;
    }
  `,
  fragmentShader: `
    varying vec3 vWorldPos;
    uniform vec3 uTopColor;
    uniform vec3 uMidColor;
    uniform vec3 uHorizonColor;
    uniform vec3 uSunColor;
    uniform vec3 uSunDir;
    uniform float uTime;

    float hash21(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    float valueNoise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      float a = hash21(i);
      float b = hash21(i + vec2(1.0, 0.0));
      float c = hash21(i + vec2(0.0, 1.0));
      float d = hash21(i + vec2(1.0, 1.0));
      return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
    }

    void main() {
      vec3 dir = normalize(vWorldPos);
      float h = clamp(dir.y, 0.0, 1.0);
      vec3 col = mix(uHorizonColor, uMidColor, pow(h, 0.42));
      col = mix(col, uTopColor, pow(h, 1.28));

      // Delicate painted high-altitude cirrus wisps
      if (dir.y > 0.06) {
        vec2 skyUV = dir.xz / (dir.y + 0.18) * 2.2 + vec2(uTime * 0.008, -uTime * 0.004);
        float wisp = valueNoise(skyUV * vec2(2.4, 0.7)) * 0.6 + valueNoise(skyUV * vec2(5.2, 1.6)) * 0.4;
        float cirrusMask = smoothstep(0.62, 0.88, wisp) * smoothstep(0.06, 0.25, dir.y) * (1.0 - smoothstep(0.45, 0.85, dir.y));
        col = mix(col, mix(uHorizonColor, vec3(1.0), 0.65), cirrusMask * 0.35);
      }

      float sunAmt = max(dot(dir, normalize(uSunDir)), 0.0);
      col += uSunColor * pow(sunAmt, 10.0) * 0.48;
      col = mix(col, uSunColor, smoothstep(0.9955, 0.9992, sunAmt));
      gl_FragColor = vec4(col, 1.0);
    }
  `
});

export const skyDomeMesh = new THREE.Mesh(new THREE.SphereGeometry(1350, 40, 28), skyDomeMat);
scene.add(skyDomeMesh);
