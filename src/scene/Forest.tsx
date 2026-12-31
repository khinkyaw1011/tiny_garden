import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import { CapsuleGeometry, CylinderGeometry, DoubleSide, MeshStandardMaterial, Quaternion, SphereGeometry, TorusGeometry, Vector3, type Group } from 'three'
import { bake, BALL, bakedMaterial, box, CONE, LEAF, LONG_LEAF, pick, PILL, place, range, seededRandom, SMALL_BALL, STICK, THIN_STICK, TRUNK, type Piece } from './bake'
import { Boat, Clouds, Fence, jetty, PANEL_LENGTH, rocks, Swaying } from './common'
import { Copies, type Placement } from './Copies'
import { isSmallDevice } from './device'
import { Drifting } from './Drifting'
import { AUTUMN, redApple, toadstool } from './forestPlants'
import { directions } from './fur'
import { Smoke } from './House'
import { Lawn } from './Land'
import { isOpenGrass, onCircle, shoreRadius, WATER_LEVEL, type Point } from './layout'
import { limb } from './plantParts'
import { bush, tree } from './tree'

/** The fourth island: a mushroom house between golden trees, a campfire and falling leaves. */
export default function Forest() {
  return (
    <group>
      <Lawn colors={GRASS} count={isSmallDevice() ? 5000 : 11000} />
      <FallenLeaves />
      <group position={[0, 0, HOUSE_Z]}>
        <mesh geometry={house} material={bakedMaterial} castShadow receiveShadow />
        <mesh geometry={windows} material={warm} />
        <Smoke position={[0.78, 2.62, -0.25]} />
      </group>
      <Fence post={postShape} panel={panelShape} />
      <mesh geometry={stillLife} material={bakedMaterial} castShadow receiveShadow />
      <Fire />
      <Swaying geometry={orangeTree} position={[-3.7, 0, -2.65]} />
      <Swaying geometry={redTree} position={[3.65, 0, -2.8]} />
      <Swaying geometry={smallTree} position={[4.85, 0, -0.55]} />
      <Boat />
      {FLOATING.map(([position, size], i) => <FloatingLeaf key={i} position={position} size={size} color={pick(AUTUMN, i)} />)}
      <Clouds />
      <Drifting count={isSmallDevice() ? 60 : 110} colors={AUTUMN} size={190} speed={-0.55} sway={0.7} shape="leaf" />
    </group>
  )
}

const TURN = Math.PI * 2
const UP = new Vector3(0, 1, 0)
const GRASS = ['#c9b85c', '#d8c468', '#b9b257', '#e2c873', '#c7a24f']
const PALE_WOOD = ['#d3a67f', '#c89870', '#ddb48e']
const HOUSE_Z = -3.75
const CAMP: Point = [-3.95, 0, 2.3]

const DOME = new SphereGeometry(1, 40, 16, 0, TURN, 0, Math.PI * 0.53)
const WALL = '#fff0d9'

const WINDOWS: { at: Point; turn: Point; size: number }[] = [-0.88, 0.88].map((angle) => ({ at: [Math.sin(angle) * 0.89, 0.86, Math.cos(angle) * 0.89] as Point, turn: [-0.1, angle, 0] as Point, size: 1 }))
WINDOWS.push({ at: [-1.18, 0.56, 0.645], turn: [-0.1, 0, 0], size: 0.62 })

const house = (() => {
  const random = seededRandom(8)
  const cap = (at: Point, reach: number, tall: number, dots: number): Piece[] => [
    { shape: DOME, color: '#ea5a43', at, size: [reach, tall, reach], shade: 0.4 },
    { shape: STICK, color: '#f3d2ac', at: [at[0], at[1] - 0.02, at[2]], size: [reach * 0.96, 0.05, reach * 0.96], shade: 0.5 },
    ...range(Math.round(reach * 36)).map((i): Piece => {
      const angle = (i / Math.round(reach * 36)) * TURN
      return { shape: PILL, color: i % 2 ? '#e2b98f' : '#fbe6cb', size: [0.018, reach * 0.12, 0.024], at: [at[0] + Math.cos(angle) * reach * 0.76, at[1] - 0.05, at[2] + Math.sin(angle) * reach * 0.76], turn: [0, -angle, Math.PI / 2] }
    }),
    ...directions(dots * 2).filter((out) => out.y > 0.14).map((out, i): Piece => {
      const size = reach * (0.075 + (i % 4) * 0.022)
      return { shape: BALL, color: '#fffaf0', size: [size, size * 0.42, size], at: [at[0] + out.x * reach * 0.985, at[1] + out.y * tall * 0.985, at[2] + out.z * reach * 0.985], turn: new Quaternion().setFromUnitVectors(UP, out.clone().multiply(new Vector3(1, reach / tall, 1)).normalize()), shade: 0.12 }
    }),
  ]
  const pieces: Piece[] = [
    // A thick stem with a soft foot, and a small tower beside it.
    { shape: new CylinderGeometry(0.8, 0.98, 1.4, 32), color: WALL, at: [0, 0.7, 0], shade: 0.35 },
    { shape: BALL, color: WALL, size: [1.04, 0.24, 1.04], at: [0, 0.08, 0], shade: 0.35 },
    ...cap([0, 1.34, 0], 1.46, 1.16, 23),
    { shape: new CylinderGeometry(0.34, 0.44, 0.85, 24), color: WALL, at: [-1.16, 0.42, 0.25], shade: 0.35 },
    ...cap([-1.16, 0.82, 0.25], 0.64, 0.52, 10),
  ]
  // Round stones along the foot.
  range(20).forEach((i) => {
    const angle = (i / 20) * TURN
    if (Math.abs(Math.sin(angle / 2)) < 0.22) return
    pieces.push({ shape: BALL, color: pick(['#cfc0ae', '#bfae9e', '#ddd0bd'], random() * 3), size: [0.15 + random() * 0.05, 0.11 + random() * 0.05, 0.1], at: onCircle(angle, 1.02, 0.07), turn: [0, angle, 0], shade: 0.4 })
  })
  // Door with a round top, and a frame of wood.
  pieces.push(...place([
    box([0.52, 0.72, 0.08], '#9b6a48', [0, 0.36, 0], undefined, 0.02),
    { shape: STICK, color: '#9b6a48', size: [0.26, 0.08, 0.26], at: [0, 0.72, 0], turn: [Math.PI / 2, 0, 0] },
    ...[-0.13, 0, 0.13].map((x) => box([0.012, 0.86, 0.02], '#7d5237', [x, 0.44, 0.045], undefined, 0.004)),
    { shape: new TorusGeometry(0.29, 0.048, 8, 22, Math.PI), color: '#c99566', at: [0, 0.72, 0.03] },
    ...[-0.29, 0.29].map((x): Piece => ({ shape: STICK, color: '#c99566', size: [0.048, 0.74, 0.048], at: [x, 0.36, 0.03] })),
    { shape: BALL, color: '#ffd34d', size: 0.032, at: [0.16, 0.42, 0.07] },
    box([0.76, 0.07, 0.3], '#cbb8a3', [0, 0.02, 0.17], undefined, 0.03),
    box([0.56, 0.02, 0.24], '#d9704a', [0, 0.065, 0.19], undefined, 0.01),
  ], { at: [0, 0, 0.93], turn: [-0.1, 0, 0] }))
  for (const spot of WINDOWS) pieces.push(...place([
    { shape: new TorusGeometry(0.18, 0.042, 8, 24), color: '#c99566' },
    box([0.32, 0.03, 0.04], '#c99566', [0, 0, 0.012]), box([0.03, 0.32, 0.04], '#c99566', [0, 0, 0.012]),
    box([0.42, 0.06, 0.11], '#b98a63', [0, -0.24, 0.05], undefined, 0.02),
    ...range(5).flatMap((i): Piece[] => [
      { shape: SMALL_BALL, color: pick(['#ffb347', '#ff8f7d', '#ffe08a'], i), size: 0.042, at: [-0.15 + i * 0.075, -0.175 + (i % 2) * 0.022, 0.07] },
      { shape: LEAF, color: '#9cab4f', size: 0.09, at: [-0.15 + i * 0.075, -0.2, 0.07], turn: [0, i * 1.9, 0.3] },
    ]),
  ], spot))
  // Bent stove pipe with a small hat.
  pieces.push(
    { shape: STICK, color: '#8a7a78', size: [0.085, 0.62, 0.085], at: [0.78, 2.2, -0.25] },
    { shape: STICK, color: '#75676a', size: [0.105, 0.045, 0.105], at: [0.78, 2.0, -0.25] },
    { shape: STICK, color: '#75676a', size: [0.12, 0.045, 0.12], at: [0.78, 2.5, -0.25] },
  )
  // Firewood against the wall, with a little roof.
  range(14).forEach((i) => {
    const row = i < 5 ? 0 : i < 9 ? 1 : i < 12 ? 2 : 3
    const inRow = i - [0, 5, 9, 12][row]!
    const at: Point = [1.24 + inRow * 0.17 + row * 0.085, 0.1 + row * 0.15, 0.32]
    pieces.push({ shape: STICK, color: pick(['#a5785a', '#94694d', '#b48562'], i), size: [0.085, 0.5, 0.085], at, turn: [Math.PI / 2, 0, 0] }, { shape: STICK, color: '#efd2aa', size: [0.066, 0.51, 0.066], at, turn: [Math.PI / 2, 0, 0] })
  })
  // Leaves that landed on the roof.
  directions(60).filter((out) => out.y > 0.2).forEach((out, i) => {
    if (i % 2) pieces.push({ shape: LEAF, color: pick(AUTUMN, i), size: 0.15, at: [out.x * 1.5, 1.35 + out.y * 1.18, out.z * 1.5], turn: [0, i * 2, -0.4 + out.y * 0.4], shade: 0.1 })
  })
  return bake(pieces)
})()

const warm = new MeshStandardMaterial({ color: '#ffe3a1', emissive: '#ffb94f', emissiveIntensity: 0.95 })
const windows = bake(WINDOWS.flatMap((spot) => place([{ shape: STICK, color: '#ffffff', size: [0.17, 0.03, 0.17], turn: [Math.PI / 2, 0, 0], shade: 0 }], spot)))

const BIRCH = ['#f1e6da', '#8a7468', '#fff6ec']
const orangeTree = bake(tree(['#f2923c', '#f7ae45', '#e97a2f', '#fbc65c'], '#fff0b8', 11))
const redTree = bake(tree(['#e2583a', '#ee7546', '#d2482f', '#f59a55'], '#ffd36b', 23, BIRCH))
const smallTree = bake(place(tree(['#f4c64d', '#fbd871', '#e9b53f', '#ffe48c'], '#ee6a4a', 31, BIRCH), { size: 0.62 }))
const AUTUMN_BUSH = ['#d9843c', '#e9a24a', '#c9662f']

const shroom = (at: Point, size: number, cap: string, turn = 0): Piece[] => place(toadstool(cap, '#fffaf0', 7, 1.2, '#fff1dd'), { at, size, turn: [0, turn, 0.06] })

const pumpkin = (at: Point, size: number, color: string): Piece[] =>
  place([
    ...range(9).map((i): Piece => ({ shape: BALL, color, size: [0.13, 0.22, 0.13], at: onCircle((i / 9) * TURN, 0.14, 0.2), shade: 0.45 })),
    { shape: TRUNK, color: '#8ba052', size: [0.045, 0.18, 0.045], at: [0.01, 0.46, 0], turn: [0.15, 0, -0.25] },
    { shape: LEAF, color: '#a6b356', size: 0.24, at: [0.03, 0.4, 0.02], turn: [0, 0.5, 0.1] },
  ], { at, size, turn: [0, at[0] * 3, 0] })

const stillLife = (() => {
  const random = seededRandom(9)
  const pieces: Piece[] = [
    ...bush([-4.75, 0, 0.35], 1, '#c93f4a', 4, AUTUMN_BUSH),
    ...bush([2.35, 0, -4.7], 0.95, '#7a4bb0', 8, ['#c9a23f', '#dcb950', '#b58f38']),
    ...bush([-2.5, 0, -4.55], 0.85, '#c93f4a', 6, AUTUMN_BUSH),
    ...rocks([4.35, 0, 3.05], 0.75, 5), ...rocks([-4.9, 0, -0.9], 0.8, 2),
    ...jetty({ planks: PALE_WOOD, cap: '#f4b04b' }),
  ]
  // Groups of mushrooms.
  for (const [x, z, size, cap] of [[-3.0, -2.0, 0.17, '#e8604a'], [-2.8, -2.2, 0.11, '#e8604a'], [4.75, 1.9, 0.17, '#d98a4a'], [4.95, 1.65, 0.11, '#d98a4a'], [4.6, 1.65, 0.09, '#d98a4a'], [2.95, -1.95, 0.13, '#f0b05a'], [3.12, -1.8, 0.09, '#f0b05a'], [-2.95, 3.75, 0.12, '#e8604a']] as const)
    pieces.push(...shroom([x, 0, z], size, cap, x))

  // Campfire: a ring of stones, crossed logs and seats.
  pieces.push(...place([
    ...range(11).map((i): Piece => ({ shape: BALL, color: pick(['#b9aca4', '#a89b95', '#cbbfb4'], random() * 3), size: [0.11, 0.09, 0.09], at: onCircle((i / 11) * TURN, 0.38, 0.05), turn: [0, i, 0], shade: 0.45 })),
    { shape: BALL, color: '#6b5650', size: [0.33, 0.05, 0.33], at: [0, 0, 0] },
    ...range(5).map((i) => limb(onCircle(i * 1.256, 0.27, 0.05), [Math.sin(i * 1.256 + 2.8) * 0.05, 0.36, Math.cos(i * 1.256 + 2.8) * 0.05], 0.045, pick(['#94694d', '#7d5640'], i))),
    ...[2.1, 3.5, 4.9].flatMap((angle): Piece[] => place([
      { shape: STICK, color: '#a5785a', size: [0.15, 0.72, 0.15], at: [0, 0.14, 0], turn: [0, 0, Math.PI / 2] },
      { shape: STICK, color: '#efd2aa', size: [0.12, 0.73, 0.12], at: [0, 0.14, 0], turn: [0, 0, Math.PI / 2] },
      { shape: STICK, color: '#d9b083', size: [0.065, 0.735, 0.065], at: [0, 0.14, 0], turn: [0, 0, Math.PI / 2] },
    ], { at: onCircle(angle, 0.86), turn: [0, angle, 0] })),
    // Marshmallows on sticks.
    ...[0.5, -0.6].flatMap((angle): Piece[] => {
      const from = onCircle(angle, 0.68, 0)
      const tip = onCircle(angle, 0.24, 0.52)
      return [limb(from, tip, 0.014, '#b98a63'), { shape: PILL, color: '#fffaf0', size: [0.04, 0.026, 0.04], at: tip, turn: [0.6, angle, 0] }]
    }),
  ], { at: CAMP }))

  // A scarecrow that nobody is afraid of, with pumpkins around it.
  pieces.push(...place([
    { shape: STICK, color: '#a67856', size: [0.045, 1.2, 0.045], at: [0, 0.6, 0] },
    { shape: STICK, color: '#a67856', size: [0.035, 1.24, 0.035], at: [0, 1.0, 0], turn: [0, 0, Math.PI / 2] },
    { shape: new CylinderGeometry(0.19, 0.27, 0.56, 14), color: '#5f93c4', at: [0, 0.8, 0] },
    ...[-1, 1].flatMap((side): Piece[] => [
      { shape: STICK, color: '#5f93c4', size: [0.095, 0.38, 0.095], at: [side * 0.33, 1.0, 0], turn: [0, 0, Math.PI / 2] },
      box([0.07, 0.46, 0.03], '#3f6d9c', [side * 0.11, 0.85, 0.235], [-0.12, 0, 0], 0.01),
      ...range(6).map((i) => limb([side * 0.5, 1.0, 0], [side * 0.68, 1.0 + (i - 2.5) * 0.045, (i % 3 - 1) * 0.05], 0.011, '#f0c763')),
      { shape: BALL, color: '#3b3038', size: [0.026, 0.032, 0.014], at: [side * 0.075, 1.35, 0.178] },
      { shape: BALL, color: '#ffb3a0', size: [0.035, 0.024, 0.012], at: [side * 0.12, 1.285, 0.158] },
    ]),
    box([0.13, 0.13, 0.02], '#f28c3a', [0.02, 0.68, 0.262], [-0.12, 0, 0.12], 0.01),
    ...range(12).map((i) => limb(onCircle(i * 0.524, 0.22, 0.54), onCircle(i * 0.524, 0.29, 0.4 + (i % 2) * 0.03), 0.012, '#f0c763')),
    { shape: BALL, color: '#f6ddb2', size: [0.2, 0.19, 0.185], at: [0, 1.32, 0] },
    { shape: CONE, color: '#ff9440', size: [0.028, 0.1, 0.028], at: [0, 1.31, 0.22], turn: [Math.PI / 2, 0, 0] },
    ...range(5).map((i): Piece => ({ shape: SMALL_BALL, color: '#8a5f4a', size: 0.0115, at: [(i - 2) * 0.034, 1.245 + Math.abs(i - 2) * 0.011, 0.178] })),
    { shape: new TorusGeometry(0.14, 0.045, 8, 20), color: '#e2583a', at: [0, 1.13, 0.01], turn: [Math.PI / 2, 0, 0] },
    // Straw hat.
    { shape: STICK, color: '#e9bd62', size: [0.33, 0.028, 0.33], at: [0, 1.45, -0.01], turn: [-0.08, 0, 0.06] },
    { shape: CONE, color: '#f0c76e', size: [0.2, 0.34, 0.2], at: [0.01, 1.61, -0.02], turn: [-0.08, 0, 0.06] },
    { shape: new TorusGeometry(0.178, 0.022, 6, 22), color: '#e2583a', at: [0, 1.485, -0.012], turn: [Math.PI / 2 - 0.08, 0.06, 0] },
    ...range(8).map((i) => limb([Math.sin(i * 0.45 - 1.6) * 0.15, 1.42, Math.cos(i * 0.45 - 1.6) * 0.13], [Math.sin(i * 0.45 - 1.6) * 0.23, 1.28, Math.cos(i * 0.45 - 1.6) * 0.17], 0.0125, '#f0c763')).filter((_, i) => i < 2 || i > 5),
  ], { at: [4.0, 0, 1.0], turn: [0, -0.5, 0], size: 1.12 }))
  pieces.push(...pumpkin([3.5, 0, 1.55], 0.95, '#f58a34'), ...pumpkin([4.15, 0, 1.95], 0.72, '#ffa64a'), ...pumpkin([3.75, 0, 2.15], 0.5, '#f6d9a2'), ...pumpkin([1.55, 0, -2.25], 0.6, '#f58a34'), ...pumpkin([-1.0, 0, -2.35], 0.5, '#ffa64a'))

  // Basket of apples near the gate.
  pieces.push(...place([
    { shape: new CylinderGeometry(0.27, 0.2, 0.26, 18), color: '#c08d5c', at: [0, 0.13, 0], shade: 0.4 },
    ...[0.06, 0.13, 0.2].map((y): Piece => ({ shape: new TorusGeometry(0.215 + y * 0.24, 0.018, 6, 24), color: '#dcb07c', at: [0, y, 0], turn: [Math.PI / 2, 0, 0] })),
    { shape: new TorusGeometry(0.265, 0.028, 6, 26), color: '#a87648', at: [0, 0.26, 0], turn: [Math.PI / 2, 0, 0] },
    { shape: new TorusGeometry(0.25, 0.02, 6, 22, Math.PI), color: '#a87648', at: [0, 0.27, 0], turn: [0, 0.3, 0] },
    ...range(8).flatMap((i) => redApple([Math.cos(i * 2.4) * 0.05 * (i % 4), 0.26 + (i < 2 ? 0.07 : 0), Math.sin(i * 2.4) * 0.05 * (i % 4)], 0.082, pick(['#ee4b4b', '#f2694d', '#dba63a'], i))),
  ], { at: [1.75, 0, 4.75], size: 1.05 }))

  // Path made of slices of wood.
  range(8).forEach((i) => {
    const at: Point = [(i % 2 ? 0.13 : -0.13) + random() * 0.05, 0.005, 3.55 + i * 0.37]
    const size = 0.19 + random() * 0.045
    pieces.push({ shape: STICK, color: '#a5785a', at, size: [size, 0.06, size] }, { shape: STICK, color: '#eccfa6', at, size: [size * 0.86, 0.066, size * 0.86] }, { shape: STICK, color: '#dcb688', at, size: [size * 0.52, 0.07, size * 0.52] }, { shape: STICK, color: '#eccfa6', at, size: [size * 0.36, 0.074, size * 0.36] })
  })

  // Heaps of leaves.
  for (const [x, z, size] of [[-3.3, -1.15, 0.5], [3.1, 3.55, 0.42], [-4.7, -2.0, 0.45], [4.7, -2.0, 0.42]] as const) {
    pieces.push({ shape: BALL, color: '#d97b34', size: [size, size * 0.42, size * 0.85], at: [x, 0, z], shade: 0.4 })
    directions(110).filter((out) => out.y > 0).forEach((out, i) => pieces.push({ shape: LEAF, color: pick(AUTUMN, i * 1.7), size: 0.15 + (i % 3) * 0.02, at: [x + out.x * size, out.y * size * 0.42, z + out.z * size * 0.85], turn: [random() - 0.5, random() * 6, random() * 0.7 - 0.2], shade: 0.25 }))
  }

  // Rocks and bulrushes along the shore.
  for (const [angle, size] of [[0.8, 1.2], [1.95, 1], [2.75, 1.45], [3.9, 1.1], [4.8, 1.3], [5.5, 0.9]] as const) {
    pieces.push(...rocks(onCircle(angle, shoreRadius(angle) + 0.12, WATER_LEVEL - 0.05), size, Math.round(angle * 10)))
    range(8).forEach((i) => {
      const at = onCircle(angle + 0.09 + random() * 0.07, shoreRadius(angle) - 0.05 + random() * 0.3, WATER_LEVEL - 0.05)
      pieces.push({ shape: LONG_LEAF, color: pick(['#b3a74f', '#c9b85c', '#9d9a4a'], i), at, turn: [0, random() * 6, 1.15 + random() * 0.3], size: 0.5 + random() * 0.35 })
      if (i % 2) return
      const tall = 0.55 + random() * 0.25
      pieces.push({ shape: THIN_STICK, color: '#b3a74f', at: [at[0], at[1] + tall / 2, at[2]], size: [0.012, tall, 0.012] }, { shape: PILL, color: '#8a5a3c', at: [at[0], at[1] + tall, at[2]], size: [0.034, 0.055, 0.034] })
    })
  }
  return bake(pieces)
})()

const postShape = bake([
  { shape: STICK, color: '#a5785a', size: [0.08, 0.66, 0.08], at: [0, 0.33, 0], shade: 0.3 },
  { shape: STICK, color: '#efd2aa', size: [0.066, 0.03, 0.066], at: [0, 0.665, 0] },
  { shape: STICK, color: '#d9b083', size: [0.032, 0.034, 0.032], at: [0, 0.667, 0] },
])
const LOG_RAIL = new CapsuleGeometry(0.04, PANEL_LENGTH, 4, 9)
const panelShape = bake([
  { shape: LOG_RAIL, color: '#c08d64', at: [0, 0.5, 0], turn: [0, 0, Math.PI / 2] },
  { shape: LOG_RAIL, color: '#b48562', at: [0, 0.14, 0], turn: [0, 0, Math.PI / 2] },
  ...[-1, 1].map((side): Piece => ({ shape: new CapsuleGeometry(0.031, PANEL_LENGTH * 0.98, 4, 8), color: side > 0 ? '#c99870' : '#b98a63', at: [0, 0.32, side * 0.018], turn: [0, 0, Math.PI / 2 + side * 0.25] })),
  ...range(2).map((i): Piece => ({ shape: LEAF, color: pick(AUTUMN, i * 2), size: 0.13, at: [i * 0.5 - 0.3, 0.545, 0], turn: [0, i * 2 + 0.5, 0.1], shade: 0.1 })),
])

const leafOnGround = bake([{ shape: LEAF, color: '#ffffff', size: 0.17, at: [-0.08, 0.035, 0], turn: [0.1, 0, 0.05], shade: 0.15 }])

function FallenLeaves() {
  const items = useMemo(() => {
    const random = seededRandom(51)
    const leaves: Placement[] = []
    const count = isSmallDevice() ? 300 : 620
    while (leaves.length < count) {
      // Most of them lie near the trees and the fence.
      const [x, , z] = onCircle(random() * TURN, 1.6 + random() ** 0.6 * 4.9)
      if (!isOpenGrass(x, z)) continue
      leaves.push({ position: [x, 0.02 + random() * 0.05, z], rotationY: random() * 6, scale: 0.75 + random() * 0.6, color: pick(AUTUMN, random() * 5) })
    }
    return leaves
  }, [])
  return <Copies geometry={leafOnGround} material={bakedMaterial} items={items} />
}

const flameMaterial = new MeshStandardMaterial({ vertexColors: true, emissive: '#ff8a2a', emissiveIntensity: 0.75, roughness: 1 })
const FLAME = bake([
  { shape: BALL, color: '#ff8f35', size: [0.13, 0.13, 0.13], at: [0, 0.12, 0], shade: 0 },
  { shape: CONE, color: '#ff8f35', size: [0.12, 0.34, 0.12], at: [0, 0.33, 0], shade: 0 },
])
const HEART = bake([
  { shape: BALL, color: '#ffe07a', size: [0.078, 0.085, 0.078], at: [0, 0.1, 0.06], shade: 0 },
  { shape: CONE, color: '#ffe07a', size: [0.07, 0.2, 0.07], at: [0, 0.23, 0.06], shade: 0 },
])

function Fire() {
  const ref = useRef<Group>(null)
  useFrame(({ clock }) => {
    ref.current?.children.forEach((flame, i) => {
      const time = clock.elapsedTime * 7 + i * 2.1
      flame.scale.set(1, 1 + Math.sin(time) * 0.14 + Math.sin(time * 1.7) * 0.09, 1)
      flame.rotation.z = Math.sin(time * 0.6) * 0.09
    })
  })
  return (
    <group position={[CAMP[0], 0.08, CAMP[2]]}>
      <group ref={ref}>
        {([[0, 0, 1.25], [-0.12, 0.03, 0.8], [0.12, 0.05, 0.85]] as const).map(([x, z, size], i) => (
          <group key={i} position={[x, 0, z]}>
            <group scale={size}>
              <mesh geometry={FLAME} material={flameMaterial} />
              <mesh geometry={HEART} material={flameMaterial} scale={[1, 1, 1.45]} />
            </group>
          </group>
        ))}
      </group>
      <Smoke position={[0, 0.75, 0]} />
    </group>
  )
}

const bigLeaf = bake([
  ...[0, 0.75, -0.75, 1.75, -1.75].map((angle, i): Piece => ({ shape: LEAF, color: '#ffffff', size: [0.62 - i * 0.05, 0.3, 0.75], turn: [0, angle, 0.06], shade: 0.15 })),
  { shape: THIN_STICK, color: '#e2c08d', size: [0.02, 0.42, 0.02], at: [-0.2, 0.02, 0], turn: [0, 0, Math.PI / 2] },
])
const FLOATING: [Point, number][] = [[[-5.6, 0, 8.3], 1.3], [[5.4, 0, 8.7], 1.1], [[9.4, 0, 2.2], 1.6], [[-9.8, 0, 0.8], 1.7], [[-7.8, 0, -6.6], 1.5], [[8.6, 0, -5.8], 1.4], [[-8.8, 0, 4.9], 1.0], [[8.0, 0, 6.0], 0.9]]
const leafMaterials = AUTUMN.map((color) => new MeshStandardMaterial({ vertexColors: true, color, roughness: 0.8, side: DoubleSide }))

function FloatingLeaf({ position: [x, , z], size, color }: { position: Point; size: number; color: string }) {
  const ref = useRef<Group>(null)
  useFrame(({ clock }) => {
    if (!ref.current) return
    const time = clock.elapsedTime * 0.8 + x
    ref.current.position.y = WATER_LEVEL + 0.06 + Math.sin(time) * 0.025
    ref.current.rotation.set(Math.sin(time * 0.8) * 0.05, x + time * 0.05, Math.cos(time * 0.7) * 0.05)
  })
  return <group ref={ref} position={[x, WATER_LEVEL, z]} scale={size}><mesh geometry={bigLeaf} material={leafMaterials[AUTUMN.indexOf(color)]!} castShadow /></group>
}
