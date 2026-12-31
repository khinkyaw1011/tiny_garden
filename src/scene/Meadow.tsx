import { useMemo } from 'react'
import { CapsuleGeometry, SphereGeometry, TorusGeometry } from 'three'
import { bake, BALL, bakedMaterial, box, CONE, LEAF, leafShape, LONG_LEAF, pick, PILL, place, range, seededRandom, SMALL_BALL, STICK, THIN_STICK, type Piece } from './bake'
import { Boat, Clouds, Fence, jetty, PANEL_LENGTH, PLANKS, rocks, Swaying } from './common'
import { Copies, type Placement } from './Copies'
import { isSmallDevice } from './device'
import { House } from './House'
import { Lawn } from './Land'
import { FENCE_RADIUS, isOpenGrass, onCircle, shoreRadius, WATER_LEVEL, type Point } from './layout'
import { bush, tree } from './tree'

/** The first island: a cottage, two trees and a lot of flowers. */
export default function Meadow() {
  return (
    <group>
      <Lawn colors={GREENS} count={isSmallDevice() ? 9000 : 20000} />
      <Flowers />
      <House />
      <Fence post={postShape} panel={panelShape} />
      <mesh geometry={stillLife} material={bakedMaterial} castShadow receiveShadow />
      <Swaying geometry={greenTree} position={[-3.75, 0, -2.55]} />
      <Swaying geometry={blossomTree} position={[3.65, 0, -2.75]} />
      <Boat />
      <Clouds />
    </group>
  )
}

const greenTree = bake(tree(['#6fb866', '#86ca73', '#9bd883', '#7bc26c'], '#ff8f7d', 11))
const blossomTree = bake(tree(['#ffa9c6', '#ffbdd3', '#ffd6e3', '#ffb3cc'], '#fff3f6', 23))

const CAP = new SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.55)
const mushroom = (at: Point, size: number, cap: string): Piece[] =>
  place(
    [
      { shape: PILL, color: '#fff6e8', size: [0.05, 0.05, 0.05], at: [0, 0.09, 0] },
      { shape: CAP, color: cap, size: [0.14, 0.12, 0.14], at: [0, 0.16, 0] },
      ...range(6).map((i): Piece => ({ shape: SMALL_BALL, color: '#ffffff', size: 0.02, at: onCircle(i * 1.05, i % 2 ? 0.1 : 0.06, i % 2 ? 0.243 : 0.267) })),
    ],
    { at, size },
  )

/** Things that never move, baked into a single shape. */
const stillLife = (() => {
  const random = seededRandom(9)
  const pieces: Piece[] = [
    ...bush([4.55, 0, 1.5], 1, '#ff8fa3', 3),
    ...bush([-4.65, 0, 0.5], 1.05, '#a98be8', 4),
    ...bush([-1.95, 0, -4.7], 0.85, '#ffd36b', 6),
    ...bush([2.05, 0, -4.75], 0.95, '#ff8fa3', 8),
    ...bush([4.75, 0, -0.6], 0.75, '#ffd36b', 12),
    ...rocks([-4.1, 0, 2.7], 0.8, 2),
    ...rocks([4.1, 0, 3.1], 0.7, 5),
    ...mushroom([-3.1, 0, -2.05], 1, '#f28b82'),
    ...mushroom([-2.92, 0, -2.25], 0.7, '#f28b82'),
    ...mushroom([4.45, 0, 2.15], 0.85, '#f6b26b'),
    ...mushroom([4.65, 0, 2.05], 0.6, '#f6b26b'),
  ]

  // Rocks and reeds along the shore.
  for (const [angle, size] of [[0.75, 1.3], [1.9, 1], [2.75, 1.5], [3.9, 1.1], [4.75, 1.35], [5.5, 0.9]] as const) {
    pieces.push(...rocks(onCircle(angle, shoreRadius(angle) + 0.12, WATER_LEVEL - 0.05), size, Math.round(angle * 10)))
    pieces.push(...range(9).map((i): Piece => ({
      shape: LONG_LEAF, color: pick(['#7fbf72', '#93cd80', '#6db066'], i),
      at: onCircle(angle + 0.09 + random() * 0.06, shoreRadius(angle) - 0.05 + random() * 0.25, WATER_LEVEL - 0.05), turn: [0, random() * 6, 1.15 + random() * 0.3], size: 0.5 + random() * 0.35,
    })))
  }
  // Shells and starfish on the sand.
  range(12).forEach((i) => {
    const angle = 0.5 + i * 0.5
    const at = onCircle(angle, shoreRadius(angle) - 0.42, -0.27)
    if (i % 3 === 0) pieces.push(...range(5).map((arm): Piece => ({ shape: LEAF, color: '#ffa98f', at, size: 0.12, turn: [0, (arm / 5) * Math.PI * 2, -0.1] })))
    else pieces.push({ shape: SMALL_BALL, color: pick(['#ffe3ea', '#fff7ec', '#e9ddf7'], i), at, size: [0.06, 0.035, 0.05], turn: [0, i, 0] })
  })

  // Stepping stones to the gate.
  range(8).forEach((i) => {
    const z = 3.55 + i * 0.37
    pieces.push({ shape: STICK, color: pick(['#e9dccb', '#ddcfc0', '#f0e5d6'], random() * 3), at: [(i % 2 ? 0.13 : -0.13) + random() * 0.05, 0.005, z], size: [0.2 + random() * 0.05, 0.06, 0.16 + random() * 0.03], turn: [0, random() * 3, 0] })
  })

  pieces.push(...jetty())

  // Barrel and crate beside the house.
  pieces.push(...place([
    ...range(10).map((i): Piece => ({ shape: PILL, color: pick(PLANKS, i), at: onCircle((i / 10) * Math.PI * 2, 0.2, 0.28), size: [0.07, 0.13, 0.07] })),
    ...[0.13, 0.42].map((y): Piece => ({ shape: new TorusGeometry(0.262, 0.017, 6, 24), color: '#93a4ad', at: [0, y, 0], turn: [Math.PI / 2, 0, 0] })),
    { shape: STICK, color: '#8fd0e8', at: [0, 0.5, 0], size: [0.2, 0.04, 0.2] },
  ], { at: [1.62, 0, -3.15] }))
  pieces.push(...place([
    ...range(3).flatMap((i) => [0, 1, 2, 3].map((side) => place([box([0.46, 0.1, 0.04], pick(PLANKS, i + side), [0, 0.07 + i * 0.12, 0.21])], { turn: [0, (side * Math.PI) / 2, 0] })[0]!)),
    ...range(8).map((i): Piece => ({ shape: SMALL_BALL, color: pick(['#ff8f7d', '#ffb36b', '#ffd36b'], i), at: [-0.12 + (i % 3) * 0.12, 0.36 + (i % 2) * 0.03, -0.1 + Math.floor(i / 3) * 0.1], size: 0.08 })),
  ], { at: [-1.75, 0, -3.0], turn: [0, 0.35, 0] }))

  // Watering can near the front plots.
  pieces.push(...place([
    { shape: STICK, color: '#7cc0dc', at: [0, 0.16, 0], size: [0.16, 0.28, 0.14] },
    { shape: new TorusGeometry(0.16, 0.018, 8, 20), color: '#5fa9c8', at: [0, 0.3, 0], turn: [Math.PI / 2, 0, 0] },
    { shape: THIN_STICK, color: '#7cc0dc', at: [0.25, 0.22, 0], turn: [0, 0, -0.9], size: [0.038, 0.32, 0.038] },
    { shape: CONE, color: '#5fa9c8', at: [0.385, 0.335, 0], turn: [0, 0, 2.2], size: [0.075, 0.08, 0.075] },
    { shape: new TorusGeometry(0.13, 0.018, 8, 20, Math.PI), color: '#5fa9c8', at: [-0.04, 0.3, 0] },
  ], { at: [-2.95, 0, 2.5], turn: [0, 0.7, 0], size: 1.05 }))

  // Letterbox by the gate.
  pieces.push(...place([
    { shape: STICK, color: '#a67856', at: [0, 0.3, 0], size: [0.04, 0.62, 0.04] },
    box([0.24, 0.2, 0.36], '#ff9d94', [0, 0.68, 0], undefined, 0.09, 3),
    box([0.16, 0.025, 0.02], '#fff4e0', [0, 0.7, 0.18], undefined, 0.01),
    box([0.02, 0.15, 0.05], '#ffd36b', [0.13, 0.76, 0.02], undefined, 0.01),
  ], { at: [1.65, 0, 5], turn: [0, -0.2, 0] }))
  return bake(pieces)
})()

const postShape = bake([
  { shape: STICK, color: '#fffaf0', size: [0.078, 0.7, 0.078], at: [0, 0.35, 0], shade: 0.2 },
  { shape: BALL, color: '#ffffff', size: 0.105, at: [0, 0.74, 0] },
])
const PICKET = new CapsuleGeometry(0.082, 0.44, 5, 10)
const RAIL = new CapsuleGeometry(0.034, PANEL_LENGTH, 4, 8)
const panelShape = bake([
  ...range(4).map((i): Piece => ({ shape: PICKET, color: '#fffaf0', size: [1, 1, 0.38], at: [((i + 1) / 5 - 0.5) * PANEL_LENGTH, 0.29, 0], shade: 0.2 })),
  ...[0.2, 0.42].map((y): Piece => ({ shape: RAIL, color: '#f6ebda', at: [0, y, -0.045], turn: [0, 0, Math.PI / 2] })),
])

const GREENS = ['#8ccc6b', '#97d475', '#a4dc7f', '#83c566', '#b3e08a']

const PETAL = leafShape({ width: 0.8, droop: 0.4, steps: 3, point: 1.5 })
const blossomShape = bake(
  range(6).map((i) => ({ shape: PETAL, color: '#ffffff', turn: [0, (i / 6) * Math.PI * 2, 0.25], size: 0.095, at: [0, 0.2, 0], shade: 0.15 })),
)
const stemShape = bake([
  { shape: THIN_STICK, color: '#6db35c', size: [0.01, 0.2, 0.01], at: [0, 0.1, 0] },
  { shape: PETAL, color: '#7cc268', size: 0.1, turn: [0, 0.4, 0.6], at: [0, 0.04, 0] },
  { shape: PETAL, color: '#7cc268', size: 0.1, turn: [0, 3.4, 0.6], at: [0, 0.06, 0] },
  { shape: SMALL_BALL, color: '#ffc94d', size: [0.034, 0.026, 0.034], at: [0, 0.215, 0] },
])
const PETAL_COLORS = ['#ff9fbd', '#fff1a6', '#c5a8f5', '#ffffff', '#ffb88a', '#8ec9f7']

/** Flowers grow in little groups of one colour. */
function Flowers() {
  const items = useMemo(() => {
    const random = seededRandom(31)
    const flowers: Placement[] = []
    for (let patch = 0; patch < 26; ) {
      const [cx, , cz] = onCircle(random() * Math.PI * 2, 2.4 + random() * (FENCE_RADIUS - 2.6))
      if (!isOpenGrass(cx, cz, 0.22)) continue
      patch++
      range(3 + Math.floor(random() * 4)).forEach(() => {
        const x = cx + (random() - 0.5) * 0.75
        const z = cz + (random() - 0.5) * 0.75
        if (!isOpenGrass(x, z, 0.12) || Math.hypot(x, z) > FENCE_RADIUS - 0.2) return
        flowers.push({
          position: [x, 0, z],
          rotationY: random() * 6,
          scale: 0.8 + random() * 0.5,
          color: pick(PETAL_COLORS, patch),
        })
      })
    }
    return flowers
  }, [])
  const stems = useMemo(() => items.map(({ color: _, ...item }) => item), [items])
  return (
    <group>
      <Copies geometry={blossomShape} material={bakedMaterial} items={items} castShadow />
      <Copies geometry={stemShape} material={bakedMaterial} items={stems} />
    </group>
  )
}
