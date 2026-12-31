import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo } from 'react'
import { BufferGeometry, Color, Float32BufferAttribute, ShaderMaterial, Sphere, Vector3 } from 'three'
import { pick, range, seededRandom } from './bake'
import { wantsLessMotion } from './device'
import type { Point } from './layout'

interface Look {
  count: number
  colors: string[]
  /** Size on screen, seen from close by. */
  size: number
  /** Units per second. Above 0 rises, below 0 sinks. */
  speed: number
  /** How far they wander to the sides. */
  sway: number
  shape: 'leaf' | 'light'
  /** The box they fill, around the middle of the island. */
  area?: Point
  /** Height of the bottom of that box. */
  floor?: number
  /** Moves the whole box away from the camera (below 0) or closer. */
  z?: number
}

/** Falling leaves, fireflies and twinkling stars. All movement runs on the graphics card. */
export function Drifting({ count, colors, size, speed, sway, shape, area: [width, height, depth] = [22, 9, 22], floor = -0.3, z = 0 }: Look) {
  const calm = useMemo(wantsLessMotion, [])
  const geometry = useMemo(() => {
    const random = seededRandom(count + 7)
    const tint = new Color()
    const made = new BufferGeometry()
    made.setAttribute('position', new Float32BufferAttribute(range(count).flatMap(() => [(random() - 0.5) * width, random() * height, (random() - 0.5) * depth]), 3))
    made.setAttribute('luck', new Float32BufferAttribute(range(count).map(random), 1))
    made.setAttribute('color', new Float32BufferAttribute(range(count).flatMap(() => tint.set(pick(colors, random() * colors.length)).toArray()), 3))
    made.boundingSphere = new Sphere(new Vector3(0, height / 2, 0), Math.hypot(width, height, depth) / 2 + 1)
    return made
  }, [count, colors, width, height, depth])
  const material = useMemo(() => new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    vertexColors: true,
    defines: shape === 'leaf' ? { LEAF: '' } : {},
    uniforms: { time: { value: 0 }, sharpness: { value: 1 }, size: { value: size }, speed: { value: speed }, sway: { value: sway }, height: { value: height }, bottom: { value: floor } },
    vertexShader: /* glsl */ `
      attribute float luck;
      uniform float time, sharpness, size, speed, sway, height, bottom;
      varying float fade, spin;
      varying vec3 tint;
      void main() {
        vec3 spot = position;
        spot.y = mod(position.y + time * speed * (0.6 + luck * 0.8), height);
        fade = smoothstep(0.0, 0.5, spot.y) * smoothstep(height, height * 0.8, spot.y);
        spot.y += bottom;
        spot.x += sin(time * (0.5 + luck) + luck * 40.0) * sway;
        spot.z += cos(time * (0.4 + luck) + luck * 70.0) * sway;
        spin = time * (0.5 + luck * 1.3) + luck * 50.0;
        #ifndef LEAF
          // Lights slowly go on and off, each in its own time.
          if (speed == 0.0) fade = 1.0;
          fade *= 0.35 + 0.65 * pow(0.5 + 0.5 * sin(time * (0.7 + luck * 1.6) + luck * 90.0), 2.0);
        #endif
        tint = color;
        vec4 seen = modelViewMatrix * vec4(spot, 1.0);
        gl_Position = projectionMatrix * seen;
        gl_PointSize = sharpness * size * (0.7 + luck * 0.6) / -seen.z;
      }
    `,
    fragmentShader: /* glsl */ `
      varying float fade, spin;
      varying vec3 tint;
      void main() {
        vec2 p = gl_PointCoord - 0.5;
        #ifdef LEAF
          p = mat2(cos(spin), sin(spin), -sin(spin), cos(spin)) * p;
          // Tumbling makes the leaf look narrow now and then.
          p.y /= 0.35 + 0.65 * abs(cos(spin * 1.7));
          float inside = 0.2 * (1.0 - pow(abs(p.x) * 2.1, 2.0)) - abs(p.y);
          if (inside < 0.0) discard;
          vec3 color = tint * (abs(p.y) < 0.025 ? 0.8 : 1.0);
          gl_FragColor = vec4(color, fade);
        #else
          float away = length(p) * 2.0;
          float glow = pow(max(0.0, 1.0 - away), 2.2) * 0.65 + smoothstep(0.3, 0.12, away);
          gl_FragColor = vec4(mix(tint, vec3(1.0), smoothstep(0.3, 0.05, away) * 0.7), min(1.0, glow) * fade);
        #endif
        #include <colorspace_fragment>
      }
    `,
  }), [shape, size, speed, sway, height, floor])
  useEffect(() => () => { geometry.dispose(); material.dispose() }, [geometry, material])
  useFrame(({ gl }, delta) => {
    material.uniforms.sharpness!.value = gl.getPixelRatio()
    if (!calm) material.uniforms.time!.value += Math.min(delta, 0.1)
  })
  return <points geometry={geometry} material={material} position-z={z} />
}
