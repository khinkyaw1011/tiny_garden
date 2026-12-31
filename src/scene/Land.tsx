import { useFrame } from '@react-three/fiber'
import { useMemo } from 'react'
import { BufferGeometry, Color, Float32BufferAttribute, MathUtils, MeshStandardMaterial } from 'three'
import { pick, range, seededRandom } from './bake'
import { Copies, type Placement } from './Copies'
import { wantsLessMotion } from './device'
import { isOpenGrass, onCircle, shoreRadius } from './layout'
import type { Theme } from './themes'

const { smoothstep, lerp } = MathUtils

/** Cheap, smooth bumps between -1 and 1. */
export const bumps = (x: number, z: number) =>
  (Math.sin(x * 1.7 + z * 0.6) + Math.sin(z * 2.1 - x * 0.8 + 1.3) + Math.sin((x + z) * 3.3 + 0.4) * 0.5) / 2.5

export const GRASS_EDGE = 6.75
type Ground = Theme['ground']

const shapes = new Map<Ground, BufferGeometry>()

/** The same land for every island, painted in its own colours. */
function landShape(ground: Ground): BufferGeometry {
  const ready = shapes.get(ground)
  if (ready) return ready
  const rings = 56
  const slices = 168
  const outer = 9.8
  const positions: number[] = []
  const colors: number[] = []
  const index: number[] = []
  const grass = new Color(ground.main)
  const freshGrass = new Color(ground.patches)
  const sand = new Color(ground.shore)
  const wetSand = new Color(ground.wet)
  const color = new Color()

  for (let ring = 0; ring <= rings; ring++) {
    // Most of the detail goes where the grass turns into beach.
    const t = ring / rings
    const flat = t < 0.35 ? (t / 0.35) * 6 : 6 + ((t - 0.35) / 0.65) * (outer - 6)
    for (let slice = 0; slice <= slices; slice++) {
      const angle = (slice / slices) * Math.PI * 2
      // Follow the wobbly shore outside the fence, but stay flat inside it.
      const stretch = lerp(1, shoreRadius(angle) / 7.5, smoothstep(flat, 5.8, 6.8))
      const [x, , z] = onCircle(angle, flat * stretch)
      const bump = bumps(x, z)
      const y =
        -0.13 * smoothstep(flat, GRASS_EDGE - 0.15, GRASS_EDGE + 0.12) -
        0.29 * smoothstep(flat, GRASS_EDGE + 0.05, 7.5) -
        0.95 * smoothstep(flat, 7.4, outer) +
        bump * 0.015 * smoothstep(flat, 6.6, 7)
      positions.push(x, y, z)

      color.copy(grass).lerp(freshGrass, bump * 0.5 + 0.5)
      const beach = smoothstep(flat + bump * 0.09, GRASS_EDGE - 0.03, GRASS_EDGE + 0.06)
      color.lerp(sand, beach).lerp(wetSand, smoothstep(flat, 7.15, 7.6))
      colors.push(color.r, color.g, color.b)

      if (ring > 0 && slice > 0) {
        const c = ring * (slices + 1) + slice
        const a = c - slices - 1
        index.push(a - 1, c - 1, a, a, c - 1, c)
      }
    }
  }
  const shape = new BufferGeometry()
  shape.setAttribute('position', new Float32BufferAttribute(positions, 3))
  shape.setAttribute('color', new Float32BufferAttribute(colors, 3))
  shape.setIndex(index)
  shape.computeVertexNormals()
  shapes.set(ground, shape)
  return shape
}

const landMaterial = new MeshStandardMaterial({ vertexColors: true, roughness: 0.95 })

export const Land = ({ ground }: { ground: Ground }) => (
  <mesh geometry={landShape(ground)} material={landMaterial} receiveShadow />
)

const windTime = { value: 0 }

/** One tapered blade, 1 unit tall. Both sides are drawn with normals facing up, so it blends with the ground. */
const bladeShape = (() => {
  const shape = new BufferGeometry()
  shape.setAttribute(
    'position',
    new Float32BufferAttribute([-0.5, 0, 0, 0.5, 0, 0, -0.36, 0.5, 0.35, 0.36, 0.5, 0.35, 0, 1, 1.3], 3),
  )
  shape.setAttribute('normal', new Float32BufferAttribute(range(5).flatMap(() => [0, 1, 0]), 3))
  shape.setAttribute('color', new Float32BufferAttribute([0.72, 0.72, 0.9, 0.9, 1.16].flatMap((c) => [c, c, c]), 3))
  const front = [0, 1, 3, 0, 3, 2, 2, 3, 4]
  shape.setIndex([...front, ...[...front].reverse()])
  return shape
})()

const grassMaterial = new MeshStandardMaterial({ vertexColors: true, roughness: 0.9 })
grassMaterial.onBeforeCompile = (shader) => {
  shader.uniforms.windTime = windTime
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', '#include <common>\nuniform float windTime;')
    .replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
      vec3 root = instanceMatrix[3].xyz;
      float gust = sin(windTime * 1.5 + root.x * 0.8 + root.z * 0.6) + 0.4 * sin(windTime * 3.1 + root.x * 2.3);
      transformed.z += gust * 0.75 * position.y * position.y;`,
    )
}

/** Blades that bend in the wind. */
export function Grass({ blades }: { blades: Placement[] }) {
  const calm = useMemo(wantsLessMotion, [])
  useFrame((_, delta) => {
    if (!calm) windTime.value += Math.min(delta, 0.1)
  })
  return <Copies geometry={bladeShape} material={grassMaterial} items={blades} />
}

const NOWHERE: [number, number, number][] = []
/** Grass all over the island. Nothing grows on the `bare` spots, such as ponds: x, z and radius. */
export function Lawn({ colors, count, bare = NOWHERE }: { colors: string[]; count: number; bare?: [number, number, number][] }) {
  const blades = useMemo(() => {
    const random = seededRandom(7)
    const items: Placement[] = []
    while (items.length < count) {
      const angle = random() * Math.PI * 2
      const edge = (GRASS_EDGE - 0.08) * (shoreRadius(angle) / 7.5)
      const [x, , z] = onCircle(angle, Math.sqrt(random()) * edge)
      if (!isOpenGrass(x, z) || bare.some(([bx, bz, r]) => Math.hypot(x - bx, z - bz) < r)) continue
      // Patches of long and short grass, and always short between the plots.
      const nearPlots = Math.abs(x) < 2.6 && z > -1.9 && z < 3.4
      const height = (nearPlots ? 0.07 : 0.12) + 0.05 * bumps(x * 1.3, z * 1.3) + random() * 0.06
      items.push({
        position: [x, -0.005, z],
        rotationY: random() * Math.PI * 2,
        scale: [0.034 + random() * 0.016, Math.max(0.05, height), 0.045],
        color: pick(colors, random() * colors.length),
      })
    }
    return items
  }, [colors, count, bare])

  return <Grass blades={blades} />
}
