import { useFrame } from '@react-three/fiber'
import { useLayoutEffect } from 'react'
import { Color, PlaneGeometry, ShaderMaterial } from 'three'
import { SHORE_GLSL, WATER_LEVEL } from './layout'
import type { Theme } from './themes'

const seaShape = new PlaneGeometry(130, 130).rotateX(-Math.PI / 2)

const seaMaterial = new ShaderMaterial({
  transparent: true,
  depthWrite: false,
  uniforms: {
    time: { value: 0 },
    shallow: { value: new Color() },
    deep: { value: new Color() },
    horizon: { value: new Color() },
  },
  vertexShader: /* glsl */ `
    varying vec2 spot;
    void main() {
      spot = position.xz;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform float time;
    uniform vec3 shallow, deep, horizon;
    varying vec2 spot;
    ${SHORE_GLSL}

    vec2 hash(vec2 p) {
      p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
      return fract(sin(p) * 43758.5453);
    }
    // Distance to the border between moving cells. Gives the bright net seen on clear water.
    float cells(vec2 p) {
      vec2 id = floor(p), f = fract(p);
      float near = 8.0, next = 8.0;
      for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
        vec2 n = vec2(x, y);
        vec2 point = n + 0.5 + 0.4 * sin(time * 0.7 + 6.2831 * hash(id + n)) - f;
        float d = dot(point, point);
        if (d < near) { next = near; near = d; } else if (d < next) next = d;
      }
      return sqrt(next) - sqrt(near);
    }

    void main() {
      float r = length(spot);
      float away = r - shoreRadius(atan(spot.x, spot.y));
      float wobble = sin(spot.x * 2.3 + time * 0.6) * 0.5 + sin(spot.y * 2.9 - time * 0.5) * 0.5;

      vec3 color = mix(shallow, deep, smoothstep(0.0, 6.0, away));

      float calm = smoothstep(20.0, 8.0, r);
      float net = 1.0 - smoothstep(0.0, 0.2, cells(spot * 1.25 + wobble * 0.1));
      color += net * net * 0.06 * calm;

      // Waves that roll in and fade, then a line of foam on the sand.
      float swell = sin(away * 3.6 + time * 0.9 + wobble * 0.9);
      float waves = smoothstep(0.9, 0.98, swell) * smoothstep(3.2, 0.5, away) * 0.55;
      float foam = smoothstep(0.24, 0.12, away + wobble * 0.05 + sin(time * 0.9) * 0.07);
      color = mix(color, vec3(1.0), clamp(waves + foam * 0.9, 0.0, 0.92));

      color = mix(color, horizon, smoothstep(16.0, 44.0, r));
      float seeThrough = mix(0.62, 1.0, smoothstep(0.1, 2.4, away));
      gl_FragColor = vec4(color, max(seeThrough, foam) * smoothstep(62.0, 46.0, r));
      #include <colorspace_fragment>
    }
  `,
})

export function Sea({ colors }: { colors: Theme['sea'] }) {
  useLayoutEffect(() => {
    for (const name of ['shallow', 'deep', 'horizon'] as const) seaMaterial.uniforms[name]!.value.set(colors[name])
  }, [colors])
  useFrame((_, delta) => {
    seaMaterial.uniforms.time!.value += Math.min(delta, 0.1)
  })
  return <mesh geometry={seaShape} material={seaMaterial} position={[0, WATER_LEVEL, 0]} />
}
