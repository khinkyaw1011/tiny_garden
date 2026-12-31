import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import { CatmullRomCurve3, CylinderGeometry, SphereGeometry, TorusGeometry, TubeGeometry, Vector3, type Group } from 'three'
import { bake, BALL, bakedMaterial, box, CONE, LEAF, leafShape, leafyBall, LONG_LEAF, pick, PILL, place, pointing, range, seededRandom, SMALL_BALL, STICK, THIN_STICK, type Piece } from './bake'
import { Boat, Clouds, Fence, Floating, jetty, PANEL_LENGTH, rocks, Swaying } from './common'
import type { Placement } from './Copies'
import { isSmallDevice } from './device'
import { bumps, Grass } from './Land'
import { FENCE_RADIUS, isOpenGrass, onCircle, shoreRadius, WATER_LEVEL, type Point } from './layout'
import { palm } from './palm'

/** The second island: a straw hut, palms and everything for a day by the sea. */
export default function Beach() {
  return (
    <group>
      <DuneGrass />
      <mesh geometry={hut} material={bakedMaterial} position={[0, 0, -3.65]} castShadow receiveShadow />
      <Fence post={postShape} panel={ropeShape} />
      <mesh geometry={stillLife} material={bakedMaterial} castShadow receiveShadow />
      <Swaying geometry={tallPalm} position={[-3.75, 0, -2.6]} />
      <Swaying geometry={widePalm} position={[3.55, 0, -2.85]} />
      <Swaying geometry={smallPalm} position={[4.75, 0, -0.75]} />
      <Boat />
      <Floating geometry={swimRing} position={[4.7, WATER_LEVEL + 0.05, 7.7]} />
      <Floating geometry={buoy} position={[-7.6, WATER_LEVEL + 0.08, 5.4]} />
      <Gulls />
      <Clouds />
    </group>
  )
}

const STRAW = ['#e8c46d', '#dcb359', '#f3d78c', '#e3bc62']
const CANE = ['#e6cc92', '#d9bb7a', '#f0dcac']
const TURQUOISE = '#54bfc0'
const CORAL = '#ff8b7b'
const TURN = Math.PI * 2

const tube = (points: Point[], radius: number, color: string, sides = 6): Piece => ({
  shape: new TubeGeometry(new CatmullRomCurve3(points.map((p) => new Vector3(...p))), 16, radius, sides), color, shade: 0.2,
})

/** A small hibiscus flower for garlands and bushes. */
const PETAL = leafShape({ width: 0.95, droop: 0.4, fold: 0.05, steps: 4, point: 1.5 })
const blossom = (at: Point, size: number, color: string, turn: Point = [0.9, 0, 0]): Piece[] =>
  place([...range(5).map((i): Piece => ({ shape: PETAL, color, turn: [0, (i / 5) * TURN, 0.3], size: 1 })), { shape: SMALL_BALL, color: '#ffe08a', size: 0.22, at: [0, 0.12, 0] }], { at, size, turn })

const hut = (() => {
  const random = seededRandom(17)
  const [halfWidth, halfDepth, floor, wallTop] = [1.05, 0.72, 0.2, 1.36]
  const pieces: Piece[] = []

  // Raised deck on short legs, with a step.
  range(10).forEach((i) => pieces.push(box([2.6, 0.07, 0.205], pick(['#d9ae80', '#cf9f70', '#e3bb90'], random() * 3), [(random() - 0.5) * 0.04, floor - 0.03, -0.98 + i * 0.215], undefined, 0.025)))
  for (const x of [-1.15, 0, 1.15]) for (const z of [-0.8, 0.85]) pieces.push({ shape: STICK, color: '#a87a54', size: [0.075, 0.3, 0.075], at: [x, 0.07, z] })
  pieces.push(box([0.85, 0.08, 0.26], '#d9ae80', [0, 0.07, 1.18], undefined, 0.03))

  // Walls of bamboo canes.
  const cane = (x: number, z: number, from = floor, to = wallTop) =>
    pieces.push({ shape: PILL, color: pick(CANE, random() * 3), size: [0.056, (to - from) / 4, 0.056], at: [x, (from + to) / 2, z] })
  range(20).forEach((i) => {
    const x = -halfWidth + (i / 19) * halfWidth * 2
    cane(x, -halfDepth)
    if (Math.abs(x) < 0.32) return
    if (Math.abs(Math.abs(x) - 0.68) < 0.2) {
      cane(x, halfDepth, floor, 0.64)
      cane(x, halfDepth, 1.1, wallTop)
    } else cane(x, halfDepth)
  })
  range(13).forEach((i) => [-1, 1].forEach((side) => cane(side * halfWidth, -halfDepth + (i / 12) * halfDepth * 2)))
  pieces.push(box([halfWidth * 2 - 0.05, wallTop - floor, halfDepth * 2 - 0.05], '#9a7048', [0, (floor + wallTop) / 2, 0], undefined, 0.02))
  for (const y of [0.5, 1.22]) {
    for (const side of [-1, 1]) {
      pieces.push(box([0.72, 0.05, 0.05], '#b98a55', [side * 0.69, y, halfDepth + 0.055], undefined, 0.015))
      pieces.push(box([0.05, 0.05, halfDepth * 2], '#b98a55', [side * (halfWidth + 0.055), y, 0], undefined, 0.015))
    }
  }

  // Doorway with a curtain of beads.
  pieces.push(box([0.6, 1.06, 0.06], '#6d4c36', [0, floor + 0.53, halfDepth - 0.02], undefined, 0.02))
  for (const x of [-0.32, 0.32]) pieces.push({ shape: PILL, color: '#c79d62', size: [0.05, 0.29, 0.05], at: [x, 0.76, halfDepth + 0.03] })
  pieces.push({ shape: PILL, color: '#c79d62', size: [0.045, 0.185, 0.045], at: [0, 1.29, halfDepth + 0.05], turn: [0, 0, Math.PI / 2] })
  range(8).forEach((i) => range(11 - Math.round(Math.abs(i - 3.5) * -1.3)).forEach((n) =>
    pieces.push({ shape: SMALL_BALL, color: pick([CORAL, '#ffd873', TURQUOISE, '#ffffff'], i + Math.floor(n / 2)), size: 0.026, at: [-0.245 + i * 0.07, 1.23 - n * 0.052, halfDepth + 0.055] })))

  // Open windows with shutters that tilt out.
  for (const x of [-0.69, 0.69]) {
    pieces.push(
      box([0.42, 0.42, 0.05], '#ffe6a0', [x, 0.87, halfDepth - 0.0], undefined, 0.02),
      box([0.5, 0.05, 0.12], '#c79d62', [x, 0.64, halfDepth + 0.06], undefined, 0.02),
      ...place([
        box([0.48, 0.34, 0.035], TURQUOISE, [0, -0.17, 0], undefined, 0.015),
        ...range(4).map((i) => box([0.4, 0.035, 0.03], '#7dd3d0', [0, -0.06 - i * 0.075, 0.02], undefined, 0.01)),
      ], { at: [x, 1.12, halfDepth + 0.06], turn: [-0.95, 0, 0] }),
      { shape: THIN_STICK, color: '#a87a54', size: [0.013, 0.3, 0.013], at: [x + 0.18, 0.84, halfDepth + 0.19], turn: [0.75, 0, 0] },
      ...blossom([x - 0.12, 0.72, halfDepth + 0.1], 0.07, '#ff8fa8'),
      ...blossom([x, 0.71, halfDepth + 0.11], 0.065, '#fff3f0'),
      ...blossom([x + 0.12, 0.72, halfDepth + 0.1], 0.07, '#ffb36b'),
    )
  }

  // Straw roof: rows of long straws that overlap from the eaves to the top.
  const rows = 8
  pieces.push({ shape: CONE, color: '#bd9145', size: [1.52, 1.22, 1.2], at: [0, 1.36 + 0.61, 0], shade: 0.5 })
  range(rows).forEach((row) => {
    const t = row / rows
    const count = Math.round(118 * (1 - t) + 14)
    range(count).forEach((i) => {
      const angle = ((i + random() * 0.6) / count) * TURN
      const out = new Vector3(Math.cos(angle), 0, Math.sin(angle))
      const reach = 1 - t * 0.98
      const heading = new Vector3(out.x * 1.35, -1.12 - random() * 0.2, out.z * 1.1)
      pieces.push({
        shape: LONG_LEAF, color: pick(STRAW, random() * 4), size: [0.5 + random() * 0.14, 0.2, 0.42], shade: 0.42,
        at: [out.x * 1.36 * reach, 1.5 + t * 1.13, out.z * 1.06 * reach], turn: pointing(heading, out.clone().setY(1)),
      })
    })
  })
  pieces.push(
    { shape: BALL, color: '#d3a850', size: [0.13, 0.1, 0.13], at: [0, 2.58, 0] },
    { shape: new TorusGeometry(0.11, 0.024, 6, 18), color: '#a87a54', at: [0, 2.53, 0], turn: [Math.PI / 2, 0, 0] },
    { shape: THIN_STICK, color: '#a87a54', size: [0.017, 0.5, 0.017], at: [0, 2.85, 0] },
    ...[0, 1, 2].map((i): Piece => box([0.1, 0.17 - i * 0.045, 0.014], pick([CORAL, '#fff6e6'], i), [0.065 + i * 0.095, 3.0 + Math.sin(i * 1.4) * 0.012, 0], [0, 0, 0.04 * i], 0.005)),
  )

  // Garland along the front.
  range(17).forEach((i) => {
    const x = -1.2 + i * 0.15
    const y = 1.3 - Math.abs(Math.sin((x + 1.2) * (Math.PI / 0.8))) * 0.12
    pieces.push(...(i % 2 ? blossom([x, y, 1.12], 0.075, pick(['#ff8fa8', '#ffb36b', '#ffffff', '#ffd873'], i / 2)) : [{ shape: LEAF, color: '#6cbb5c', at: [x - 0.05, y, 1.1], turn: [1.2, 0, i % 4 ? 0.3 : -0.3], size: 0.13 } satisfies Piece]))
  })

  // Two surfboards leaning on the wall.
  const board = (color: string, stripe: string): Piece[] => [
    { shape: BALL, color, size: [0.185, 0.74, 0.035], shade: 0.15 },
    { shape: BALL, color: stripe, size: [0.05, 0.725, 0.039], shade: 0.1 },
    ...[-0.32, 0.36].map((y): Piece => ({ shape: BALL, color: stripe, size: [0.165, 0.04, 0.038], at: [0, y, 0], shade: 0.1 })),
  ]
  pieces.push(
    ...place(board('#fff6e6', CORAL), { at: [1.33, 0.72, 0.62], turn: [-0.14, -0.5, 0.13] }),
    ...place(board(TURQUOISE, '#ffe9a3'), { at: [1.62, 0.7, 0.38], turn: [-0.12, -0.7, 0.2] }),
  )
  return bake(pieces)
})()

const tallPalm = bake(palm({ height: 2.75, lean: 0.5, radius: 0.165, fronds: 12, length: 1.4, leaflets: 14, nuts: 5 }))
const widePalm = bake(palm({ height: 2.2, lean: -0.55, radius: 0.16, fronds: 11, length: 1.3, leaflets: 14, nuts: 4 }))
const smallPalm = bake(palm({ height: 1.15, lean: 0.12, radius: 0.12, fronds: 9, length: 0.9, leaflets: 11, nuts: 0 }))

function hibiscusBush(at: Point, size: number, colors: string[], seed: number): Piece[] {
  const random = seededRandom(seed)
  const green = ['#4fa556', '#64b862', '#7ac96f']
  return place([
    ...leafyBall([0, 0.27, 0], 0.4, green, 70, random, 0.21),
    ...leafyBall([0.36, 0.2, 0.1], 0.3, green, 48, random, 0.19),
    ...leafyBall([-0.34, 0.21, 0.08], 0.31, green, 48, random, 0.19),
    ...range(9).flatMap((i) => blossom([-0.5 + i * 0.12, 0.3 + (i % 3) * 0.13, 0.33 - Math.abs(i - 4) * 0.03], 0.1, pick(colors, i), [0.95, 0, (4 - i) * 0.1])),
  ], { at, size })
}

/** Slices of a ball in turn-by-turn colours, for beach balls and sunshades. */
const wedges = (colors: string[], count: number, down: number): Piece[] =>
  range(count).map((i) => ({ shape: new SphereGeometry(1, 5, 14, (i / count) * TURN, TURN / count, 0, down), color: pick(colors, i), shade: 0.15 }))

const stillLife = (() => {
  const random = seededRandom(29)
  const pieces: Piece[] = [
    ...hibiscusBush([-1.95, 0, -4.75], 0.85, ['#ff7f98', '#ffa1b4'], 6),
    ...hibiscusBush([2.2, 0, -4.8], 0.9, ['#ffb36b', '#ffd873'], 8),
    ...hibiscusBush([-4.75, 0, -0.95], 0.72, ['#ffffff', '#ffe3ea'], 4),
    ...rocks([-4.95, 0, 1.05], 0.75, 2, ['#d8c8b8', '#c9b8a8', '#e4d8c8']),
    ...rocks([3.1, 0, -4.55], 0.7, 5, ['#d8c8b8', '#c9b8a8', '#e4d8c8']),
    ...jetty({ planks: ['#e0c29a', '#d3b286', '#ebd0ac'], beam: '#b68a60', post: '#c79d62', cap: '#fff6e6' }),
  ]

  // Sunshade, towel and beach ball.
  pieces.push(...place([
    { shape: THIN_STICK, color: '#fff6e6', size: [0.028, 1.75, 0.028], at: [0, 0.87, 0] },
    ...place(wedges([CORAL, '#fff8ec'], 10, Math.PI * 0.42), { at: [0, 1.17, 0], size: [0.94, 0.62, 0.94] }),
    { shape: BALL, color: '#ffd873', size: 0.045, at: [0, 1.81, 0] },
  ], { at: [3.95, 0, 0.75], turn: [0.1, 0, -0.16] }))
  pieces.push(...place([
    ...range(7).map((i) => box([0.62, 0.022, 0.18], i % 2 ? '#fff8ec' : TURQUOISE, [0, 0.016, -0.54 + i * 0.18], undefined, 0.008)),
    ...range(9).flatMap((i) => [-0.68, 0.68].map((z): Piece => ({ shape: THIN_STICK, color: '#fff8ec', size: [0.011, 0.07, 0.011], at: [-0.28 + i * 0.07, 0.014, z], turn: [Math.PI / 2, 0, 0] }))),
    { shape: PILL, color: CORAL, size: [0.075, 0.115, 0.075], at: [0, 0.09, -0.48], turn: [0, 0, Math.PI / 2] },
  ], { at: [3.75, 0, 1.3], turn: [0, 0.25, 0] }))
  pieces.push(...place([...wedges([CORAL, '#fff8ec', '#ffd873', '#fff8ec', TURQUOISE, '#fff8ec'], 12, Math.PI), { shape: BALL, color: '#fff8ec', size: [0.24, 0.05, 0.24], at: [0, 0.965, 0] }], { at: [4.15, 0.235, 2.65], size: 0.24, turn: [0.5, 0.3, 0.5] }))

  // Sandcastle with bucket and spade.
  const sand = ['#efd096', '#e8c587']
  const tower = (x: number, z: number, radius: number, height: number): Piece[] => [
    { shape: new CylinderGeometry(0.88, 1, 1, 18), color: sand[0]!, size: [radius, height, radius], at: [x, height / 2, z], shade: 0.3 },
    ...range(7).map((i): Piece => box([radius * 0.42, radius * 0.4, radius * 0.3], sand[1]!, [x + Math.cos((i / 7) * TURN) * radius * 0.78, height + radius * 0.14, z + Math.sin((i / 7) * TURN) * radius * 0.78], [0, -(i / 7) * TURN + Math.PI / 2, 0], 0.012)),
  ]
  pieces.push(...place([
    { shape: BALL, color: '#e6c485', size: [0.72, 0.09, 0.6], at: [0, 0.01, 0] },
    ...tower(0, -0.05, 0.2, 0.62), ...tower(-0.36, 0.14, 0.15, 0.36), ...tower(0.36, 0.14, 0.15, 0.36), ...tower(-0.3, -0.28, 0.13, 0.4), ...tower(0.3, -0.28, 0.13, 0.4),
    box([0.62, 0.24, 0.1], sand[0]!, [0, 0.12, 0.19], undefined, 0.02),
    { shape: STICK, color: '#a97f4c', size: [0.075, 0.02, 0.1], at: [0, 0.1, 0.24], turn: [Math.PI / 2, 0, 0] },
    ...range(5).map((i): Piece => ({ shape: SMALL_BALL, color: pick(['#ffffff', '#ffd0d8'], i), size: [0.035, 0.022, 0.03], at: [-0.24 + i * 0.12, 0.25, 0.2] })),
    { shape: THIN_STICK, color: '#a87a54', size: [0.011, 0.4, 0.011], at: [0, 0.85, -0.05] },
    { shape: LEAF, color: CORAL, size: [0.24, 0.1, 0.3], at: [0, 0.97, -0.05], turn: [Math.PI / 2, 0, 0] },
  ], { at: [-3.95, 0, 2.35], turn: [0, 0.45, 0], size: 1.05 }))
  pieces.push(...place([
    { shape: new CylinderGeometry(1, 0.76, 1, 18), color: '#ffcf5a', size: [0.13, 0.22, 0.13], at: [0, 0.11, 0] },
    { shape: STICK, color: '#efd096', size: [0.115, 0.02, 0.115], at: [0, 0.217, 0] },
    { shape: new TorusGeometry(0.13, 0.013, 6, 18, Math.PI), color: '#fff8ec', at: [0, 0.21, 0], turn: [0.5, 0, 0] },
    { shape: THIN_STICK, color: CORAL, size: [0.018, 0.3, 0.018], at: [0.25, 0.2, 0.05], turn: [0.2, 0, -0.2] },
    { shape: BALL, color: CORAL, size: [0.055, 0.075, 0.014], at: [0.225, 0.05, 0.02], turn: [0.2, 0, -0.2] },
  ], { at: [-3.2, 0, 3.0], turn: [0, 0.4, 0] }))

  // Deck chair.
  pieces.push(...place([
    ...[-0.27, 0.27].flatMap((x) => [
      box([0.045, 0.05, 1.15], '#c08d5c', [x, 0.27, 0.05], [0.12, 0, 0], 0.015),
      box([0.045, 0.72, 0.05], '#c08d5c', [x, 0.53, -0.55], [-0.6, 0, 0], 0.015),
      box([0.045, 0.34, 0.05], '#c08d5c', [x, 0.14, 0.5], undefined, 0.015),
      box([0.045, 0.36, 0.05], '#c08d5c', [x, 0.15, -0.35], undefined, 0.015),
    ]),
    ...range(5).map((i) => box([0.105, 0.03, 0.96], i % 2 ? '#fff8ec' : '#ffb36b', [-0.21 + i * 0.105, 0.315, 0.08], [0.12, 0, 0], 0.01)),
    ...range(5).map((i) => box([0.105, 0.66, 0.03], i % 2 ? '#fff8ec' : '#ffb36b', [-0.21 + i * 0.105, 0.57, -0.545], [-0.6, 0, 0], 0.01)),
  ], { at: [-4.35, 0, 0.35], turn: [0, 0.7, 0], size: 0.95 }))

  // Boardwalk to the gate.
  range(12).forEach((i) => pieces.push(box([0.78, 0.04, 0.19], pick(['#e0c29a', '#d3b286', '#ebd0ac'], random() * 3), [(random() - 0.5) * 0.05, 0.012, 3.55 + i * 0.245], [0, (random() - 0.5) * 0.09, 0], 0.016)))

  // Shells and starfish, on the sand and between the plots.
  const shell = (at: Point, size: number, color: string, turn: number) =>
    pieces.push(...place([
      ...range(6).map((i): Piece => ({ shape: SMALL_BALL, color, size: [0.13, 0.13, 0.42], at: [Math.sin((i - 2.5) * 0.36) * 0.42, 0.1, Math.cos((i - 2.5) * 0.36) * 0.42], turn: [0, (i - 2.5) * 0.36, 0], shade: 0.4 })),
      { shape: SMALL_BALL, color, size: [0.22, 0.12, 0.14], at: [0, 0.08, -0.03] },
    ], { at, size, turn: [0, turn, 0] }))
  const starfish = (at: Point, size: number, color: string, turn: number) =>
    pieces.push(...range(5).map((arm): Piece => ({ shape: CONE, color, at: [at[0] + Math.sin(turn + (arm / 5) * TURN) * size * 0.42, at[1] + size * 0.1, at[2] + Math.cos(turn + (arm / 5) * TURN) * size * 0.42], size: [size * 0.27, size * 0.95, size * 0.16], turn: pointingUp(turn + (arm / 5) * TURN) })), { shape: BALL, color, size: [size * 0.26, size * 0.17, size * 0.26], at: [at[0], at[1] + size * 0.1, at[2]] })
  range(26).forEach((i) => {
    const angle = 0.35 + i * 0.235
    const at = onCircle(angle, shoreRadius(angle) - 0.35 - random() * 0.35, -0.25 + random() * 0.03)
    if (i % 4 === 0) starfish(at, 0.15, pick([CORAL, '#ffb36b'], i / 4), i)
    else shell(at, 0.13 + random() * 0.06, pick(['#ffd9de', '#fff6ea', '#e6dcf7', '#ffe3c2'], i), i)
  })
  for (const [x, z, n] of [[-2.75, -0.3, 1], [2.85, 1.6, 2], [-3.2, 1.3, 3], [2.9, -1.4, 4], [1.2, 4.4, 5], [-1.9, 4.2, 6], [4.3, 3.4, 7], [-3, -1.6, 8]] as const) {
    if (n % 3 === 0) starfish([x, 0, z], 0.13, '#ff9d86', n)
    else shell([x, 0, z], 0.15, pick(['#ffd9de', '#fff6ea', '#e6dcf7'], n), n)
  }
  for (const [angle, size] of [[0.8, 1.2], [1.9, 1], [2.75, 1.4], [3.9, 1.1], [4.75, 1.3]] as const) {
    pieces.push(...rocks(onCircle(angle, shoreRadius(angle) + 0.12, WATER_LEVEL - 0.05), size, Math.round(angle * 10), ['#c9bcb0', '#b8aaa2', '#d9cec2']))
  }
  // Driftwood.
  pieces.push(...place([
    { shape: PILL, color: '#cdb79c', size: [0.085, 0.3, 0.085], turn: [0, 0, Math.PI / 2], at: [0, 0.07, 0] },
    { shape: PILL, color: '#d8c4aa', size: [0.045, 0.1, 0.045], turn: [0.3, 0, -0.7], at: [0.25, 0.2, 0] },
    { shape: PILL, color: '#c2ab8f', size: [0.035, 0.08, 0.035], turn: [-0.4, 0, 0.8], at: [-0.22, 0.16, 0.03] },
  ], { at: onCircle(5.75, 6.7, -0.1), turn: [0, 0.8, 0], size: 1.2 }))
  return bake(pieces)
})()

/** Turns something that stands along +y so it lies flat and points to `angle`. */
function pointingUp(angle: number) {
  return pointing(new Vector3(Math.sin(angle), 0, Math.cos(angle)), new Vector3(0, 1, 0)).multiply(pointing(new Vector3(0, -1, 0), new Vector3(1, 0, 0)))
}

const postShape = bake([
  { shape: PILL, color: '#dcbd7c', size: [0.066, 0.18, 0.066], at: [0, 0.34, 0], shade: 0.2 },
  ...[0.16, 0.38].map((y): Piece => ({ shape: STICK, color: '#c19c5a', size: [0.073, 0.022, 0.073], at: [0, y, 0] })),
  { shape: new TorusGeometry(0.072, 0.022, 6, 14), color: '#fff6e6', at: [0, 0.56, 0], turn: [Math.PI / 2, 0, 0] },
])
const ropeShape = bake([0.56, 0.3].map((y) => tube(range(7).map((i): Point => {
  const t = i / 6 - 0.5
  return [t * PANEL_LENGTH, y - 0.13 * (1 - 4 * t * t), 0]
}), 0.024, '#f3e3c3')))

function DuneGrass() {
  const blades = useMemo(() => {
    const random = seededRandom(7)
    const items: Placement[] = []
    // Tufts along the fence and at the feet of the palms.
    range(isSmallDevice() ? 60 : 110).forEach((tuft) => {
      const [cx, , cz] = onCircle(0.35 + random() * (TURN - 0.7), tuft % 3 ? FENCE_RADIUS + (random() - 0.35) * 0.75 : 3.6 + random() * 1.9)
      if (!isOpenGrass(cx, cz, 0.3)) return
      range(16 + Math.floor(random() * 14)).forEach(() => {
        const x = cx + (random() - 0.5) * 0.3
        const z = cz + (random() - 0.5) * 0.3
        items.push({ position: [x, -0.005, z], rotationY: random() * TURN, scale: [0.026, 0.17 + random() * 0.17 + 0.04 * bumps(x, z), 0.09], color: pick(['#a9c26a', '#bccf7c', '#93b45c', '#d2d68c'], random() * 4) })
      })
    })
    return items
  }, [])
  return <Grass blades={blades} />
}

const swimRing = bake(place(range(12).map((i): Piece => ({ shape: new TorusGeometry(0.34, 0.13, 10, 5, TURN / 12), color: i % 2 ? '#fff8ec' : CORAL, turn: [0, 0, (i / 12) * TURN], shade: 0.15 })), { turn: [Math.PI / 2, 0, 0] }))
const buoy = bake([
  { shape: BALL, color: CORAL, size: [0.32, 0.24, 0.32], at: [0, 0.02, 0] },
  { shape: new CylinderGeometry(0.45, 1, 1, 16), color: '#fff8ec', size: [0.24, 0.42, 0.24], at: [0, 0.35, 0] },
  { shape: new CylinderGeometry(0.72, 1, 1, 16), color: CORAL, size: [0.17, 0.16, 0.17], at: [0, 0.42, 0] },
  { shape: BALL, color: '#ffd873', size: 0.1, at: [0, 0.63, 0] },
])

const GULL_WING = leafShape({ width: 0.3, droop: 0.3, fold: 0.05, steps: 5, point: 0.7 })
const gullBody = bake([
  { shape: BALL, color: '#ffffff', size: [0.075, 0.07, 0.21] },
  { shape: BALL, color: '#ffffff', size: 0.062, at: [0, 0.03, 0.2] },
  { shape: CONE, color: '#ffb347', size: [0.022, 0.09, 0.022], at: [0, 0.022, 0.29], turn: [Math.PI / 2, 0, 0] },
  { shape: LEAF, color: '#e9eef3', size: 0.2, at: [0, 0.01, -0.14], turn: [0, Math.PI / 2, 0] },
])
const gullWings = [-1, 1].map((side) => bake([
  { shape: GULL_WING, color: '#f4f7fa', size: [0.55, 0.4, 0.6], turn: [0, side > 0 ? 0.18 : Math.PI - 0.18, 0] },
  { shape: GULL_WING, color: '#8f9cab', size: [0.16, 0.2, 0.3], at: [side * 0.43, 0.012, -0.08], turn: [0, side > 0 ? 0.3 : Math.PI - 0.3, 0] },
]))

/** Three gulls that glide in wide circles. */
function Gulls() {
  const ref = useRef<Group>(null)
  useFrame(({ clock }) => {
    ref.current?.children.forEach((gull, i) => {
      const time = clock.elapsedTime * 0.22 + i * 2.2
      const radius = 7.5 + i * 1.4
      gull.position.set(Math.sin(time) * radius, 4.2 + i * 0.55 + Math.sin(time * 3) * 0.3, Math.cos(time) * radius - 3)
      gull.rotation.set(0, time + Math.PI / 2, -0.22)
      // A few flaps, then a glide.
      const flap = Math.max(0, Math.sin(time * 4)) * Math.sin(clock.elapsedTime * 9 + i)
      gull.children.slice(1).forEach((wing, side) => { wing.rotation.z = (side ? 1 : -1) * (0.12 + flap * 0.5) })
    })
  })
  return (
    <group ref={ref}>
      {range(3).map((i) => (
        <group key={i}>
          <mesh geometry={gullBody} material={bakedMaterial} />
          {gullWings.map((shape, side) => <mesh key={side} geometry={shape} material={bakedMaterial} />)}
        </group>
      ))}
    </group>
  )
}
