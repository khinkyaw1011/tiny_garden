import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import { IcosahedronGeometry, SphereGeometry, TorusGeometry, type BufferGeometry, type Group, type Material } from 'three'
import { bake, BALL, bakedMaterial, box, cloudMaterial, pick, place, range, seededRandom, STICK, THIN_STICK, type Piece } from './bake'
import { Copies, type Placement } from './Copies'
import { FENCE_RADIUS, GATE_HALF_ANGLE, onCircle, WATER_LEVEL, type Point } from './layout'

/** Things that more than one island has. */

const ROCK = new IcosahedronGeometry(1, 2)
const GREY_ROCKS = ['#cfc8c6', '#bfb7b8', '#ddd7d0']
export function rocks(at: Point, size: number, seed: number, colors = GREY_ROCKS): Piece[] {
  const random = seededRandom(seed)
  return place(
    ([[0, 0.12, 0, 0.3], [0.32, 0.06, 0.1, 0.19], [-0.27, 0.05, 0.16, 0.16]] as const).map(([x, y, z, r]): Piece => ({
      shape: ROCK, color: pick(colors, random() * 3), at: [x, y, z], size: [r, r * 0.6, r * 0.85], turn: [random() * 0.25, random() * 3, 0], shade: 0.45,
    })),
    { at, size, turn: [0, seed, 0] },
  )
}

export const PLANKS = ['#d3a67f', '#c89870', '#ddb48e', '#c99f7a']

/** The landing stage in front of the gate. */
export function jetty({ planks = PLANKS, beam = '#b07f5a', post = '#a67856', cap = '#f7ede0' } = {}): Piece[] {
  const random = seededRandom(19)
  return [
    ...range(11).map((i) => box([1.02, 0.07, 0.2], pick(planks, random() * 4), [(random() - 0.5) * 0.04, -0.08, 6.72 + i * 0.225], [0, (random() - 0.5) * 0.04, 0], 0.025)),
    ...[-0.42, 0.42].flatMap((x): Piece[] => [
      box([0.08, 0.08, 2.45], beam, [x, -0.15, 7.84]),
      ...[7.3, 8.1, 8.9].flatMap((z): Piece[] => [
        { shape: STICK, color: post, at: [x * 1.24, -0.25, z], size: [0.07, 0.95, 0.07] },
        { shape: BALL, color: cap, at: [x * 1.24, 0.23, z], size: [0.078, 0.045, 0.078] },
      ]),
    ]),
  ]
}

const FENCE_LENGTH = Math.PI * 2 - GATE_HALF_ANGLE * 2
const POSTS = 25
const POST_STEP = FENCE_LENGTH / (POSTS - 1)
/** Panels are straight, so they run between two posts and not along the circle. */
export const PANEL_LENGTH = 2 * FENCE_RADIUS * Math.sin(POST_STEP / 2)
const posts = range(POSTS).map((i): Placement => {
  const angle = GATE_HALF_ANGLE + i * POST_STEP
  return { position: onCircle(angle, FENCE_RADIUS), rotationY: angle }
})
const panels = range(POSTS - 1).map((i): Placement => {
  const middle = GATE_HALF_ANGLE + (i + 0.5) * POST_STEP
  return { position: onCircle(middle, FENCE_RADIUS * Math.cos(POST_STEP / 2)), rotationY: middle }
})

/** One post and one panel, repeated around the garden. A panel runs along x and faces out along +z. */
export function Fence({ post, panel }: { post: BufferGeometry; panel: BufferGeometry }) {
  return (
    <group>
      <Copies geometry={post} material={bakedMaterial} items={posts} castShadow />
      <Copies geometry={panel} material={bakedMaterial} items={panels} castShadow />
    </group>
  )
}

/** A tree that leans a little with the wind. */
export function Swaying({ geometry, position }: { geometry: BufferGeometry; position: Point }) {
  const ref = useRef<Group>(null)
  useFrame(({ clock }) => {
    if (!ref.current) return
    ref.current.rotation.z = Math.sin(clock.elapsedTime * 0.9 + position[0]) * 0.012
    ref.current.rotation.x = Math.sin(clock.elapsedTime * 0.7 + position[2]) * 0.008
  })
  return (
    <group ref={ref} position={position}>
      <mesh geometry={geometry} material={bakedMaterial} castShadow receiveShadow />
    </group>
  )
}

const boatShape = bake([
  { shape: new SphereGeometry(1, 24, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), color: '#ff9d94', size: [0.4, 0.3, 0.78] },
  { shape: new TorusGeometry(1, 0.05, 6, 32), color: '#fffaf0', turn: [Math.PI / 2, 0, 0], size: [0.4, 0.78, 0.8] },
  { shape: STICK, color: '#e3bd97', size: [0.375, 0.02, 0.735], at: [0, -0.09, 0] },
  box([0.72, 0.04, 0.15], '#c89870', [0, -0.03, 0.18], undefined, 0.015),
  box([0.66, 0.04, 0.15], '#c89870', [0, -0.03, -0.28], undefined, 0.015),
  { shape: THIN_STICK, color: '#d3a67f', size: [0.022, 1.1, 0.022], at: [0.12, 0.05, 0], turn: [Math.PI / 2 - 0.1, 0, 0.12] },
])

export function Boat() {
  const ref = useRef<Group>(null)
  useFrame(({ clock }) => {
    if (!ref.current) return
    ref.current.position.y = WATER_LEVEL + 0.2 + Math.sin(clock.elapsedTime * 1.2) * 0.025
    ref.current.rotation.z = Math.sin(clock.elapsedTime * 0.9) * 0.04
  })
  return (
    <group ref={ref} position={[1.35, WATER_LEVEL, 8.55]} rotation={[0, 0.25, 0]}>
      <mesh geometry={boatShape} material={bakedMaterial} castShadow receiveShadow />
    </group>
  )
}

const CLOUDS: [Point, number][] = [[[-9, 5.2, -10], 1.15], [[9.5, 6.4, -11], 1.35], [[1, 8.4, -16], 1.1], [[-15, 7, -2], 1.2], [[15, 6, 2], 1.1]]
const PUFFS: [number, number, number, number][] = [[0, 0, 0, 0.9], [0.95, -0.14, 0.1, 0.64], [-0.95, -0.16, 0, 0.68], [0.4, 0.42, -0.1, 0.62], [-0.42, 0.3, 0.15, 0.58], [1.6, -0.3, 0, 0.36], [-1.6, -0.3, 0.05, 0.4]]

export function Clouds({ material = cloudMaterial }: { material?: Material }) {
  const ref = useRef<Group>(null)
  useFrame(({ clock }) => {
    ref.current?.children.forEach((cloud, i) => {
      cloud.position.x = CLOUDS[i]![0][0] + Math.sin(clock.elapsedTime * 0.06 + i * 2) * 1.2
    })
  })
  return (
    <group ref={ref}>
      {CLOUDS.map(([position, scale]) => (
        <group key={position.join()} position={position} scale={scale}>
          {PUFFS.map(([x, y, z, size]) => (
            <mesh key={x} geometry={BALL} material={material} scale={[size, size * 0.74, size * 0.85]} position={[x, y, z]} />
          ))}
        </group>
      ))}
    </group>
  )
}

/** Something that bobs on the water. */
export function Floating({ geometry, position }: { geometry: BufferGeometry; position: Point }) {
  const ref = useRef<Group>(null)
  useFrame(({ clock }) => {
    if (!ref.current) return
    const time = clock.elapsedTime + position[0]
    ref.current.position.y = position[1] + Math.sin(time * 1.3) * 0.04
    ref.current.rotation.set(Math.sin(time * 1.1) * 0.09, time * 0.06, Math.cos(time * 0.9) * 0.09)
  })
  return <group ref={ref} position={position}><mesh geometry={geometry} material={bakedMaterial} castShadow receiveShadow /></group>
}
