import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import { TorusGeometry, Vector3, type Group } from 'three'
import { BALL, bake, bakedMaterial, box, CONE, LEAF, leafShape, leafyBall, LONG_LEAF, MEDIUM_BALL, pick, PILL, place, pointing, range, seededRandom, SMALL_BALL, STICK, THIN_STICK, TRUNK, type Piece } from './bake'
import { Boat, Clouds, Fence, Floating, jetty, PANEL_LENGTH, rocks, Swaying } from './common'
import { isSmallDevice } from './device'
import { Drifting } from './Drifting'
import { bananas, DEEP_GREENS } from './junglePlants'
import { Lawn } from './Land'
import { onCircle, WATER_LEVEL, type Point } from './layout'
import { palm } from './palm'
import { bend, BROAD_LEAF, leaf, limb, PETAL, TURN } from './plantParts'
import { alongShore, boardPath, shoreRocks } from './scenery'
import { bush } from './tree'

/** The seventh island: a hut on stilts, a waterfall and leaves as big as a boat. */
export default function Jungle() {
  return (
    <group>
      <Lawn colors={LAWN} count={isSmallDevice() ? 9000 : 19000} />
      <mesh geometry={hut} material={bakedMaterial} position={[0, 0, -3.65]} castShadow receiveShadow />
      <Fence post={postShape} panel={panelShape} />
      <mesh geometry={stillLife} material={bakedMaterial} castShadow receiveShadow />
      <Swaying geometry={giantTree} position={[-3.8, 0, -2.6]} />
      <Swaying geometry={tallPalm} position={[3.5, 0, -2.95]} />
      <Swaying geometry={bananaTree} position={[4.75, 0, -0.9]} />
      <Waterfall />
      <Boat />
      <Floating geometry={lilyPad} position={[4.7, WATER_LEVEL + 0.03, 7.7]} />
      <Floating geometry={lilyPad} position={[-7.6, WATER_LEVEL + 0.03, 5.4]} />
      <Floating geometry={lilyPad} position={[-8.7, WATER_LEVEL + 0.03, 4.2]} />
      <Drifting count={isSmallDevice() ? 24 : 50} colors={['#fff6b0', '#d8ff9e', '#ffe08a']} size={150} speed={0.12} sway={0.9} shape="light" area={[13, 4, 13]} floor={0.2} />
      <Clouds />
    </group>
  )
}

const LAWN = ['#4ea653', '#63b85c', '#7cc766', '#459a56']
const WOOD = ['#a9794f', '#94673f', '#b98a5e']
const FROND = leafShape({ width: 0.46, droop: 0.75, fold: 0.18, steps: 8, point: 0.85 })

/** A round hut under a thick roof of leaves. */
const hut = (() => {
  const random = seededRandom(51)
  const floor = 0.52
  const pieces: Piece[] = [
    ...range(9).map((i) => box([2.2, 0.08, 0.21], pick(WOOD, random() * 3), [0, floor, -0.86 + i * 0.215], undefined, 0.03)),
    ...[-0.95, 0.95].flatMap((x) => [-0.72, 0.72].map((z): Piece => ({ shape: TRUNK, color: WOOD[1]!, size: [0.1, 0.62, 0.1], at: [x, 0.24, z] }))),
    ...[-0.95, 0.95].map((x) => limb([x, 0.05, -0.7], [x, 0.48, 0.7], 0.035, WOOD[0]!)),
  ]
  // Walls of upright logs, with a door and two windows left open.
  range(26).forEach((i) => {
    const angle = (i / 26) * TURN
    const [x, z] = [Math.sin(angle) * 0.88, Math.cos(angle) * 0.68]
    const front = z > 0.3
    const color = pick(['#c99b6b', '#b98a5e', '#d8ad7c'], i)
    if (front && Math.abs(x) < 0.26) return
    if (front && Math.abs(x) < 0.66) pieces.push({ shape: PILL, color, size: [0.1, 0.09, 0.1], at: [x, floor + 0.17, z] }, { shape: PILL, color, size: [0.1, 0.05, 0.1], at: [x, floor + 0.86, z] })
    else pieces.push({ shape: PILL, color, size: [0.1, 0.23, 0.1], at: [x, floor + 0.46, z] })
  })
  pieces.push(
    { shape: STICK, color: '#5d4330', size: [0.8, 0.9, 0.6], at: [0, floor + 0.46, -0.03] },
    ...[-0.26, 0.26].map((x): Piece => ({ shape: PILL, color: '#f0d9a8', size: [0.045, 0.2, 0.045], at: [x, floor + 0.44, 0.69] })),
    ...[-0.5, 0.5].map((x): Piece => ({ shape: BALL, color: '#ffe08a', size: [0.13, 0.17, 0.03], at: [x, floor + 0.52, 0.52], glow: 1.1, turn: [0, x * 1.2, 0] })),
    // A painted mask over the door.
    { shape: BALL, color: '#ff9a4d', size: [0.2, 0.27, 0.07], at: [0, floor + 0.99, 0.78] },
    ...[-1, 1].flatMap((side): Piece[] => [
      { shape: BALL, color: '#fffaf0', size: [0.055, 0.065, 0.03], at: [side * 0.075, floor + 1.04, 0.84] }, { shape: SMALL_BALL, color: '#3b3038', size: 0.026, at: [side * 0.072, floor + 1.035, 0.868] },
      { shape: PILL, color: '#54bfc0', size: [0.014, 0.03, 0.014], at: [side * 0.125, floor + 0.95, 0.825], turn: [0, 0, side * 1.1] },
    ]),
    { shape: new TorusGeometry(0.075, 0.016, 6, 14, Math.PI), color: '#8c3d2c', at: [0, floor + 0.91, 0.838], turn: [0, 0, Math.PI] },
    ...range(5).map((i): Piece => ({ shape: LEAF, color: pick(['#ff5f6d', '#ffd84a', '#54bfc0'], i), size: 0.22, at: [(i - 2) * 0.055, floor + 1.21, 0.8], turn: [0, 0, Math.PI / 2 - (i - 2) * 0.35] })),
    // Steps up to the door.
    ...range(4).map((i) => box([0.55 - i * 0.02, 0.05, 0.14], WOOD[i % 3]!, [0, 0.07 + i * 0.12, 1.36 - i * 0.11], undefined, 0.02)),
    ...[-0.27, 0.27].map((x) => limb([x, 0, 1.44], [x, floor, 0.98], 0.028, WOOD[1]!)),
  )
  // The roof: rings of leaves from the edge to the top.
  pieces.push({ shape: CONE, color: '#2f7d4a', size: [1.25, 0.95, 1.05], at: [0, floor + 1.5, 0], shade: 0.5 })
  range(6).forEach((row) => {
    const t = row / 6
    const count = Math.round(28 * (1 - t) + 6)
    range(count).forEach((i) => {
      const angle = ((i + (row % 2) * 0.5) / count) * TURN
      const out = new Vector3(Math.cos(angle), 0, Math.sin(angle))
      pieces.push({
        shape: FROND, color: pick(DEEP_GREENS, random() * 4), size: 0.52 - t * 0.08, shade: 0.4,
        at: [out.x * (1 - t), floor + 1.16 + t * 0.8, out.z * 0.84 * (1 - t)], turn: pointing(new Vector3(out.x, -0.3 - random() * 0.12, out.z), out.clone().setY(1.1)),
      })
    })
  })
  pieces.push(
    ...range(7).map((i) => leaf(LONG_LEAF, pick(['#7ccf6b', '#a4de7c'], i), floor + 1.9, i * 0.9, 0.9, 0.42)),
    // Vines with flowers hang from the edge.
    ...range(9).flatMap((i): Piece[] => {
      const x = -1.05 + i * 0.262
      const drop = 0.16 + (i % 3) * 0.12
      const z = 0.95 - Math.abs(x) * 0.42
      return Math.abs(x) < 0.3 ? [] : [
        limb([x, floor + 1.14, z], [x, floor + 1.14 - drop, z], 0.012, '#4c9a52'),
        ...range(5).map((n): Piece => ({ ...leaf(PETAL, pick(['#ff8fb8', '#ffc24d', '#ff7a6b'], i), 0, (n / 5) * TURN, 0.3, 0.075), at: [x, floor + 1.14 - drop, z] })),
        { shape: SMALL_BALL, color: '#fff0a6', size: 0.022, at: [x, floor + 1.16 - drop, z + 0.02] },
      ]
    }),
  )
  return bake(pieces)
})()

/** A mighty tree with roots like walls and hanging vines. */
const giantTree = (() => {
  const random = seededRandom(61)
  const crown: [Point, number][] = [[[0, 2.55, 0], 0.72], [[0.72, 2.25, 0.1], 0.52], [[-0.72, 2.3, 0.05], 0.54], [[0.1, 2.2, 0.55], 0.5], [[0, 2.25, -0.55], 0.5]]
  return bake([
    { shape: TRUNK, color: '#8f6a48', size: [0.3, 2.1, 0.3], at: [0, 1.0, 0] },
    ...range(7).flatMap((i) => bend([onCircle(i * 0.9, 0.14, 0.72), onCircle(i * 0.9, 0.3, 0.25), onCircle(i * 0.9, 0.52, 0)], 0.095, pick(['#8f6a48', '#a17a55'], i))),
    limb([0, 1.5, 0], [0.62, 2.15, 0.08], 0.11, '#8f6a48'), limb([0, 1.55, 0], [-0.62, 2.2, 0.05], 0.11, '#8f6a48'),
    ...crown.flatMap(([center, radius]) => leafyBall(center, radius, DEEP_GREENS, Math.round(radius * 210), random, 0.27)),
    ...range(12).flatMap((i): Piece[] => {
      const angle = i * 2.4
      const [x, , z] = onCircle(angle, 0.45 + (i % 3) * 0.2)
      const length = 0.55 + (i % 4) * 0.22
      return [limb([x, 2.0, z], [x + 0.03, 2.0 - length, z], 0.014, '#5da955'), ...range(4).map((n): Piece => ({ shape: LEAF, color: pick(['#6cc26a', '#8bd47c'], n), size: 0.13, at: [x, 1.9 - (n / 4) * length, z], turn: [0, n * 2.1, -0.5] }))]
    }),
    ...range(9).flatMap((i): Piece[] => {
      const at = onCircle(i * 0.7 + 0.2, 0.6 + (i % 2) * 0.32, 2.2 + (i % 3) * 0.28)
      return range(5).map((n) => ({ ...leaf(PETAL, pick(['#ff8fb8', '#ffb84d'], i), 0, (n / 5) * TURN, 0.4, 0.15), at }))
    }),
  ])
})()
const tallPalm = bake(palm({ height: 2.7, lean: 0.45, radius: 0.16, fronds: 12, length: 1.35, leaflets: 14, nuts: 4 }))
const bananaTree = bake([
  ...range(8).map((i) => limb([0, i * 0.17, 0], [0, (i + 1) * 0.17, 0], 0.14 - i * 0.007, pick(['#a9c46a', '#94b25a', '#b9d07c'], i))),
  ...range(10).map((i) => leaf(FROND, pick(DEEP_GREENS, i), 1.34, i * 2.4, i < 4 ? 1.0 : 0.5, 1.12, 0.03)),
  ...bananas([0.2, 0.98, 0.28], 0.75, true),
])

/** Big leaves in a bunch, like the ones people use as umbrellas. */
const elephantEars = (at: Point, size: number, seed: number): Piece[] =>
  place(range(7).flatMap((i): Piece[] => {
    const angle = i * 2.4 + seed
    const tip: Point = [Math.cos(angle) * 0.24, 0.5 + (i % 3) * 0.13, -Math.sin(angle) * 0.24]
    return [...bend([[0, 0, 0], [tip[0] * 0.4, tip[1] * 0.7, tip[2] * 0.4], tip], 0.022, '#6fbf6a'), { shape: BROAD_LEAF, color: pick([...DEEP_GREENS, '#7ccf6b'], i + seed), at: tip, turn: [0, angle, -0.25], size: 0.6 }]
  }), { at, size })

const POND: Point = [-4.05, 0, 1.75]

const stillLife = bake([
  ...jetty({ planks: ['#b98a5e', '#a9794f', '#c99b6b'], beam: '#86603d', post: '#94673f', cap: '#8bd47c' }),
  ...boardPath(['#b98a5e', '#a9794f', '#c99b6b']),
  ...elephantEars([-1.95, 0, -4.75], 0.95, 1), ...elephantEars([2.15, 0, -4.8], 1, 3), ...elephantEars([-4.85, 0, -0.9], 0.85, 5), ...elephantEars([4.25, 0, 0.55], 0.75, 2),
  ...bush([2.8, 0, -4.35], 0.7, '#ff8fb8', 6, DEEP_GREENS), ...bush([-2.75, 0, -4.4], 0.7, '#ffc24d', 9, DEEP_GREENS),
  // The cliff with its pool.
  ...place([
    ...rocks([0, 0, -0.55], 2.5, 3, ['#8f9a86', '#7d8a78', '#a3ad97']), ...rocks([-0.1, 0.42, -0.62], 1.9, 5, ['#8f9a86', '#7d8a78', '#a3ad97']), ...rocks([0.05, 0.82, -0.66], 1.3, 8, ['#8f9a86', '#a3ad97', '#7d8a78']),
    { shape: STICK, color: '#5fcfd0', size: [0.62, 0.035, 0.5], at: [0, 0.012, 0.28], glow: 1.05 }, { shape: STICK, color: '#8fe6e0', size: [0.44, 0.04, 0.34], at: [0, 0.014, 0.28], glow: 1.08 },
    ...range(15).flatMap((i) => rocks([Math.cos(i * 0.42 - 0.2) * 0.66, 0, 0.28 + Math.sin(i * 0.42 - 0.2) * 0.54], 0.3, i, ['#b3bba6', '#9aa68e', '#c3cab7'])),
    ...range(8).map((i) => ({ ...leaf(LEAF, pick(DEEP_GREENS, i), 0, i * 0.8, 0.5, 0.32), at: [(i % 2 ? 0.42 : -0.42), 0.4 + (i % 4) * 0.22, -0.42] as Point })),
  ], { at: POND, turn: [0, 0.75, 0] }),
  // A swing of rope, a drum and a heap of fruit.
  ...place([
    ...[-0.5, 0.5].flatMap((x) => [limb([x - 0.16, 0, 0.18], [x, 1.25, 0], 0.045, WOOD[0]!), limb([x + 0.02, 0, -0.2], [x, 1.25, 0], 0.045, WOOD[1]!)]),
    limb([-0.6, 1.22, 0], [0.6, 1.22, 0], 0.05, WOOD[2]!),
    ...[-0.2, 0.2].map((x) => limb([x, 1.2, 0], [x, 0.42, 0.04], 0.015, '#e6d3a0')), box([0.52, 0.045, 0.2], '#d8ad7c', [0, 0.41, 0.04], undefined, 0.02),
  ], { at: [4.05, 0, 1.75], turn: [0, -0.7, 0] }),
  ...place([
    { shape: STICK, color: '#c0563c', size: [0.24, 0.42, 0.24], at: [0, 0.21, 0] }, { shape: STICK, color: '#fbeccb', size: [0.23, 0.04, 0.23], at: [0, 0.43, 0] },
    ...range(8).map((i): Piece => ({ shape: PILL, color: '#ffd84a', size: [0.014, 0.1, 0.014], at: [Math.cos(i * 0.785) * 0.245, 0.21, Math.sin(i * 0.785) * 0.245], turn: [0, 0, i % 2 ? 0.3 : -0.3] })),
  ], { at: [3.4, 0, 2.75] }),
  ...place([
    ...bananas([0, 0.3, 0], 0.5, true),
    ...[['#ff9a3d', 0.32, 0.05], ['#ff6b5c', -0.3, 0.12], ['#ffc24d', 0.1, 0.36], ['#8bcf5a', -0.16, 0.32]].map(([color, x, z]): Piece => ({ shape: MEDIUM_BALL, color: color as string, size: 0.12, at: [x as number, 0.11, z as number] })),
  ], { at: [-3.2, 0, 3.15] }),
  ...range(20).flatMap((i): Piece[] => {
    // Bright flowers and ferns on the grass by the fence.
    const at = onCircle(0.42 + i * 0.28, 5.05 + (i % 3) * 0.22)
    return i % 2
      ? [limb(at, [at[0], 0.17, at[2]], 0.012, '#4c9a52'), ...range(5).map((n) => ({ ...leaf(PETAL, pick(['#ff8fb8', '#ffc24d', '#ff7a6b', '#c79bff'], i / 2), 0, (n / 5) * TURN, 0.35, 0.1), at: [at[0], 0.18, at[2]] as Point })), { shape: SMALL_BALL, color: '#fff0a6', size: 0.026, at: [at[0], 0.2, at[2]] }]
      : range(7).map((n) => ({ ...leaf(LONG_LEAF, pick(DEEP_GREENS, n), 0, n * 0.9, 0.85, 0.32), at }))
  }),
  ...alongShore(20, (at, i) => i % 2 ? rocks(at, 0.4, i, ['#a3ad97', '#b9c1ab', '#8f9a86']) : range(6).map((n) => ({ ...leaf(LONG_LEAF, pick(DEEP_GREENS, n + i), 0, n * 1.05, 0.95, 0.4), at }))),
  ...shoreRocks(['#94a08b', '#83907c', '#a8b29d']),
])

const lilyPad = bake([
  { shape: STICK, color: '#4aa865', size: [0.55, 0.03, 0.55] }, { shape: STICK, color: '#6cc47f', size: [0.49, 0.036, 0.49] },
  ...range(8).map((i) => limb([0, 0.025, 0], onCircle(i * 0.785, 0.46, 0.025), 0.01, '#8bd49a')),
  ...range(9).map((i) => ({ ...leaf(PETAL, i % 2 ? '#ffc4dc' : '#ff9cc4', 0.03, i * 0.7, 0.55, 0.3), at: [0.14, 0.03, 0.05] as Point })),
  { shape: BALL, color: '#ffe27a', size: 0.06, at: [0.14, 0.12, 0.05] },
])

/** Drops that fall down the cliff again and again. */
const drop = bake([{ shape: PILL, color: '#dffbff', size: [0.05, 0.1, 0.03], glow: 1.15, shade: 0.05 }])
const sheet = bake(range(5).map((i): Piece => ({ shape: PILL, color: pick(['#a5ecf0', '#c9f6f8'], i), size: [0.062, 0.27, 0.03], at: [(i - 2) * 0.085, 0.52, 0], glow: 1.05, shade: 0.05 })))
function Waterfall() {
  const drops = useRef<Group>(null)
  useFrame(({ clock }) => {
    drops.current?.children.forEach((one, i) => {
      const t = (clock.elapsedTime * 0.75 + i * 0.137) % 1
      one.position.set(((i * 5) % 9 - 4) * 0.05, 1.06 - t * t * 1.02, 0.03 + t * 0.12)
      one.scale.setScalar(0.6 + t * 0.6)
    })
  })
  return (
    <group position={POND} rotation-y={0.75}>
      <group position={[0, 0, -0.17]}>
        <mesh geometry={sheet} material={bakedMaterial} />
        <group ref={drops}>{range(14).map((i) => <mesh key={i} geometry={drop} material={bakedMaterial} />)}</group>
      </group>
    </group>
  )
}

const postShape = bake([
  { shape: TRUNK, color: '#94673f', size: [0.085, 0.68, 0.085], at: [0, 0.33, 0] },
  ...[0.2, 0.46].map((y): Piece => ({ shape: new TorusGeometry(0.075, 0.02, 6, 14), color: '#e6d3a0', at: [0, y, 0], turn: [Math.PI / 2, 0, 0] })),
  ...range(4).map((i) => leaf(LEAF, pick(DEEP_GREENS, i), 0.66, i * 1.57, 0.5, 0.17)),
])
const panelShape = bake([
  ...[0.2, 0.46].map((y): Piece => ({ shape: PILL, color: '#c99b6b', size: [0.036, PANEL_LENGTH / 4 + 0.02, 0.036], at: [0, y, 0], turn: [0, 0, Math.PI / 2] })),
  ...range(5).map((i) => ({ ...limb([(i - 2) * 0.26, 0.05, 0.02], [(i - 2) * 0.26 + (i % 2 ? 0.05 : -0.05), 0.56, 0.02], 0.028, pick(WOOD, i)) })),
  ...range(6).map((i): Piece => ({ shape: LEAF, color: pick(['#57c27a', '#8bd47c'], i), size: 0.12, at: [(i - 2.5) * 0.22, 0.5, 0.045], turn: [1.2, i, 0.2] })),
  { shape: THIN_STICK, color: '#4c9a52', size: [0.012, PANEL_LENGTH, 0.012], at: [0, 0.5, 0.045], turn: [0, 0, Math.PI / 2] },
])
