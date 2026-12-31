import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import { BufferGeometry, CapsuleGeometry, CylinderGeometry, Float32BufferAttribute, MeshStandardMaterial, ShaderMaterial, TorusGeometry, Vector3, type Group } from 'three'
import { bake, BALL, bakedMaterial, box, CONE, pick, place, range, seededRandom, SMALL_BALL, STICK, THIN_STICK, type Piece } from './bake'
import { Boat, Clouds, Fence, jetty, PANEL_LENGTH, rocks, Swaying } from './common'
import type { Placement } from './Copies'
import { isSmallDevice, wantsLessMotion } from './device'
import { fir } from './fir'
import { Smoke } from './House'
import { Grass } from './Land'
import { FENCE_RADIUS, isOpenGrass, onCircle, shoreRadius, WATER_LEVEL, type Point } from './layout'
import { CRYSTAL } from './snowPlants'

/** The third island: an igloo, snowy firs and a snowman. */
export default function Snow() {
  return (
    <group>
      <FrozenGrass />
      <group position={[0, 0, IGLOO_Z]}>
        <mesh geometry={igloo} material={bakedMaterial} castShadow receiveShadow />
        <mesh geometry={glowShape} material={glow} />
        <Smoke position={[0.52, 1.62, -0.3]} />
      </group>
      <mesh geometry={lampGlow} material={glow} />
      <Fence post={postShape} panel={panelShape} />
      <mesh geometry={stillLife} material={bakedMaterial} castShadow receiveShadow />
      <Swaying geometry={bigFir} position={[-3.65, 0, -2.75]} />
      <Swaying geometry={midFir} position={[3.6, 0, -2.95]} />
      <Swaying geometry={smallFir} position={[-2.35, 0, -4.35]} />
      <Swaying geometry={tinyFir} position={[4.75, 0, -0.75]} />
      <Boat />
      {FLOES.map(([position, size], i) => <Floe key={i} position={position} size={size} />)}
      <Clouds />
      <Snowfall />
    </group>
  )
}

const TURN = Math.PI * 2
const WHITES = ['#ffffff', '#f3f8ff', '#e9f2fd']
const LOG = ['#b98f70', '#a97f62', '#c79d7d']
const SCARF = '#ff7f86'
const IGLOO_Z = -3.85

/** A soft heap of snow that is flat at the bottom. */
const heap = (at: Point, size: Point): Piece => ({ shape: BALL, color: '#f7fbff', at, size, shade: 0.22 })

const igloo = (() => {
  const random = seededRandom(3)
  const blocks = ['#eef6ff', '#dfecfb', '#f8fcff', '#e6f1fe']
  const radius = 1.2
  const squash = 1.12
  const pieces: Piece[] = [{ shape: BALL, color: '#b9d2ec', size: [radius * 0.955, radius * squash * 0.955, radius * 0.955], shade: 0.3 }]

  // Rings of snow blocks, getting smaller towards the top.
  const rows = 6
  range(rows).forEach((row) => {
    const up = ((row + 0.5) / (rows + 0.35)) * (Math.PI / 2)
    const count = Math.max(5, Math.round(17 * Math.cos(up)))
    range(count).forEach((i) => {
      const angle = ((i + (row % 2) * 0.5) / count) * TURN
      // Leave the doorway open.
      const fromDoor = Math.abs(((angle + Math.PI) % TURN) - Math.PI)
      if (row < 3 && fromDoor < 0.36 / Math.cos(up)) return
      const width = ((TURN * radius * Math.cos(up)) / count) * 0.95
      pieces.push(...place([box([width, ((radius * Math.PI) / 2 / (rows + 0.35)) * 0.95, 0.17], pick(blocks, random() * 4), [0, 0, 0], undefined, 0.045, 2)], {
        at: [Math.sin(angle) * Math.cos(up) * radius, Math.sin(up) * radius * squash, Math.cos(angle) * Math.cos(up) * radius],
        turn: [0, angle, 0],
      }))
    })
  })
  pieces.push({ shape: BALL, color: '#f8fcff', size: [0.33, 0.13, 0.33], at: [0, radius * squash * 0.985, 0] })

  // Tunnel with an arch of blocks.
  for (const [z, reach] of [[1.15, 0.5], [1.4, 0.53]] as const) {
    range(9).forEach((i) => {
      const angle = (i / 8) * Math.PI
      pieces.push(box([0.17, 0.2, 0.245], pick(blocks, i + z * 4), [Math.cos(angle) * reach, Math.sin(angle) * reach * 1.08 + 0.05, z], [0, 0, angle], 0.045, 2))
    })
  }
  pieces.push(
    { shape: STICK, color: '#7d9cc4', size: [0.44, 0.05, 0.47], at: [0, 0.03, 1.13], turn: [Math.PI / 2, 0, 0] },
    box([0.8, 0.03, 0.55], '#ff9d94', [0, 0.018, 1.62], undefined, 0.012),
    ...range(4).map((i) => box([0.8, 0.034, 0.055], i % 2 ? '#fff4e0' : '#7fc3b2', [0, 0.02, 1.43 + i * 0.125], undefined, 0.01)),
  )

  // Stove pipe, flag and heaps of snow around the foot.
  pieces.push(
    { shape: STICK, color: '#7c8796', size: [0.085, 0.75, 0.085], at: [0.52, 1.2, -0.3] },
    { shape: STICK, color: '#697484', size: [0.125, 0.05, 0.125], at: [0.52, 1.58, -0.3] },
    { shape: THIN_STICK, color: LOG[1]!, size: [0.02, 0.7, 0.02], at: [0, 1.72, 0] },
    ...[0, 1, 2, 3].map((i) => box([0.11, 0.26 - i * 0.045, 0.016], i % 2 ? '#fff4e0' : SCARF, [0.075 + i * 0.105, 1.92 + Math.sin(i * 1.3) * 0.014, 0], [0, 0, i * 0.03], 0.006)),
    ...range(15).filter((i) => i > 1 && i < 14).map((i) => heap(onCircle((i / 15) * TURN, 1.24, 0.0), [0.32 + random() * 0.12, 0.13 + random() * 0.09, 0.22])),
    heap([-0.74, 0, 1.25], [0.25, 0.17, 0.3]), heap([0.74, 0, 1.22], [0.25, 0.14, 0.3]),
  )
  // Window frames.
  for (const side of [-1, 1]) pieces.push(...place([{ shape: new TorusGeometry(0.17, 0.04, 8, 22), color: '#c79d7d' }, box([0.31, 0.03, 0.04], '#c79d7d', [0, 0, 0.01]), box([0.03, 0.31, 0.04], '#c79d7d', [0, 0, 0.01])], windowSpot(side)))
  // Skis leaning on the side.
  for (const i of [0, 1]) pieces.push(...place([
    box([0.09, 1.3, 0.025], i ? '#7fc3b2' : SCARF, [0, 0.65, 0], undefined, 0.012),
    box([0.09, 0.2, 0.025], i ? '#7fc3b2' : SCARF, [0, 1.37, 0.045], [0.5, 0, 0], 0.012),
    box([0.03, 1.1, 0.03], '#fff4e0', [0, 0.65, 0], undefined, 0.01),
  ], { at: [1.38 + i * 0.13, 0, 0.45], turn: [-0.16, 0.25, 0.14 + i * 0.05] }))
  return bake(pieces)
})()

function windowSpot(side: number) {
  const angle = side * 0.92
  return { at: [Math.sin(angle) * 1.24, 0.72, Math.cos(angle) * 1.24] as Point, turn: [-0.42, angle, 0] as Point }
}
const glow = new MeshStandardMaterial({ color: '#ffe3a1', emissive: '#ffc35c', emissiveIntensity: 0.95 })
const glowShape = bake([
  ...[-1, 1].flatMap((side) => place([{ shape: STICK, color: '#ffffff', size: [0.165, 0.03, 0.165], turn: [Math.PI / 2, 0, 0], shade: 0 }], windowSpot(side))),
  { shape: STICK, color: '#ffffff', size: [0.33, 0.05, 0.36], at: [0, 0.06, 1.15], turn: [Math.PI / 2, 0, 0], shade: 0 },
])

const bigFir = bake(fir({ height: 3.1, radius: 1.05, tiers: 8, snow: 0.72, seed: 5 }))
const midFir = bake(fir({ height: 2.5, radius: 0.92, tiers: 7, snow: 0.72, seed: 9 }))
const smallFir = bake(fir({ height: 1.7, radius: 0.66, tiers: 6, snow: 0.75, seed: 13 }))
const tinyFir = bake(fir({ height: 1.25, radius: 0.52, tiers: 5, snow: 0.75, seed: 15 }))

const LAMPS: Point[] = [[-0.95, 0, 4.55], [0.95, 0, 4.55], [-1.5, 0, -2.35], [1.5, 0, -2.35]]
const lampGlow = bake(LAMPS.map(([x, , z]): Piece => ({ shape: BALL, color: '#ffffff', size: [0.062, 0.08, 0.062], at: [x, 0.71, z], shade: 0 })))

const ICE = new CylinderGeometry(0.92, 1, 1, 7)
const ICE_ROCKS = ['#c9d9ea', '#b7cade', '#dce8f4']

const stillLife = (() => {
  const random = seededRandom(41)
  const pieces: Piece[] = [
    ...rocks([-4.75, 0, 0.55], 0.95, 2, ICE_ROCKS), heap([-4.75, 0.17, 0.55], [0.26, 0.09, 0.22]),
    ...rocks([4.7, 0, 3.0], 0.75, 5, ICE_ROCKS), heap([4.7, 0.12, 3.0], [0.2, 0.075, 0.17]),
    ...jetty({ planks: ['#cba98c', '#bd9a7c', '#d8b99e'], beam: '#a5805f', post: '#9d7a5f', cap: '#ffffff' }),
    ...range(9).map((i) => heap([(random() - 0.5) * 0.7, -0.045, 6.9 + i * 0.26], [0.14 + random() * 0.2, 0.03, 0.1 + random() * 0.08])),
  ]

  // Snowman.
  pieces.push(...place([
    { shape: BALL, color: '#fbfdff', size: [0.43, 0.39, 0.43], at: [0, 0.34, 0], shade: 0.25 },
    { shape: BALL, color: '#ffffff', size: [0.315, 0.29, 0.315], at: [0, 0.86, 0], shade: 0.25 },
    { shape: BALL, color: '#ffffff', size: [0.235, 0.225, 0.235], at: [0, 1.27, 0], shade: 0.22 },
    { shape: CONE, color: '#ff9440', size: [0.043, 0.24, 0.043], at: [0, 1.26, 0.32], turn: [Math.PI / 2, 0, 0] },
    ...[-1, 1].flatMap((side): Piece[] => [
      { shape: BALL, color: '#3b3038', size: [0.029, 0.034, 0.02], at: [side * 0.085, 1.34, 0.213] },
      { shape: SMALL_BALL, color: '#ffffff', size: 0.009, at: [side * 0.085 + 0.01, 1.352, 0.231] },
      { shape: BALL, color: '#ffc2c6', size: [0.037, 0.024, 0.012], at: [side * 0.14, 1.245, 0.18] },
      // Twig arms with mittens.
      { shape: THIN_STICK, color: '#94705a', size: [0.021, 0.5, 0.021], at: [side * 0.47, 1.0, 0.02], turn: [0, 0, side * -1.0] },
      { shape: BALL, color: '#7fc3b2', size: [0.075, 0.09, 0.06], at: [side * 0.7, 1.15, 0.02], turn: [0, 0, side * -0.6] },
      { shape: BALL, color: '#7fc3b2', size: [0.03, 0.05, 0.03], at: [side * 0.655, 1.21, 0.04] },
    ]),
    ...range(5).map((i): Piece => ({ shape: SMALL_BALL, color: '#3b3038', size: 0.0125, at: [(i - 2) * 0.038, 1.175 + Math.abs(i - 2) * 0.012, 0.215] })),
    ...range(3).map((i): Piece => ({ shape: BALL, color: '#5b4b55', size: 0.027, at: [0, 0.99 - i * 0.115, 0.287 + (i === 1 ? 0.024 : i === 2 ? 0.012 : 0)] })),
    // Striped scarf.
    { shape: new TorusGeometry(0.2, 0.062, 10, 26), color: SCARF, at: [0, 1.085, 0], turn: [Math.PI / 2, 0, 0] },
    ...range(6).map((i) => box([0.12, 0.062, 0.04], i % 2 ? '#fff4e0' : SCARF, [0.12 + i * 0.008, 1.03 - i * 0.056, 0.27 + (i > 1 ? 0.035 : 0.01)], [0.12, 0, 0.12], 0.014)),
    // Bobble hat.
    { shape: BALL, color: '#6fa8dc', size: [0.232, 0.21, 0.232], at: [0, 1.41, -0.015] },
    { shape: new TorusGeometry(0.207, 0.045, 8, 26), color: '#fff4e0', at: [0, 1.42, -0.012], turn: [Math.PI / 2 - 0.05, 0, 0] },
    { shape: BALL, color: '#fff4e0', size: 0.075, at: [0, 1.655, -0.02] },
    ...range(6).map((i) => heap(onCircle(i * 1.05, 0.4, 0), [0.2, 0.08, 0.15])),
  ], { at: [-3.95, 0, 2.45], turn: [0, 0.6, 0] }))

  // Sledge with presents.
  const present = (at: Point, size: Point, color: string, ribbon: string): Piece[] => [
    box(size, color, at, undefined, 0.02),
    box([size[0] * 0.17, size[1] + 0.012, size[2] + 0.012], ribbon, at, undefined, 0.01),
    box([size[0] + 0.012, size[1] + 0.012, size[2] * 0.17], ribbon, at, undefined, 0.01),
    ...[-1, 1].map((side): Piece => ({ shape: new TorusGeometry(0.043, 0.015, 6, 14), color: ribbon, at: [at[0] + side * 0.04, at[1] + size[1] / 2 + 0.035, at[2]], turn: [0.2, side * 0.5, side * 0.5] })),
  ]
  pieces.push(...place([
    ...[-0.25, 0.25].flatMap((x): Piece[] => [
      { shape: new CapsuleGeometry(0.03, 1.1, 4, 8), color: '#ff7f86', at: [x, 0.06, 0], turn: [Math.PI / 2, 0, 0] },
      { shape: new TorusGeometry(0.14, 0.03, 6, 14, Math.PI * 0.95), color: '#ff7f86', at: [x, 0.2, 0.56], turn: [0, Math.PI / 2, 0], size: 1 },
      ...[-0.36, 0.05, 0.42].map((z) => box([0.04, 0.2, 0.05], '#a97f62', [x, 0.16, z])),
    ]),
    ...range(5).map((i) => box([0.105, 0.035, 1.1], pick(LOG, i), [-0.24 + i * 0.12, 0.27, 0], undefined, 0.012)),
    ...present([-0.06, 0.45, -0.28], [0.36, 0.32, 0.32], '#7fc3b2', '#fff4e0'),
    ...present([0.08, 0.4, 0.12], [0.28, 0.22, 0.28], '#ffd36b', SCARF),
    ...present([-0.05, 0.71, -0.26], [0.22, 0.2, 0.2], '#b79bf5', '#ffe9a3'),
  ], { at: [4.05, 0, 1.35], turn: [0, -0.55, 0], size: 1.05 }))

  // Snowballs, ready for a fight.
  range(10).forEach((i) => {
    const level = i < 6 ? 0 : i < 9 ? 1 : 2
    const [x, z] = level === 0 ? [(i % 3) * 0.21, Math.floor(i / 3) * 0.2] : level === 1 ? [0.1 + ((i - 6) % 2) * 0.2, (i - 6) * 0.07] : [0.19, 0.1]
    pieces.push({ shape: BALL, color: pick(WHITES, i), size: 0.11, at: [3.35 + x, 0.1 + level * 0.17, 3.15 + z], shade: 0.35 })
  })

  // Ice crystals.
  for (const [x, z, size] of [[-2.95, 3.55, 0.8], [4.75, 0.35, 1], [-4.65, -1.05, 1.1], [2.35, -4.75, 1]] as const) {
    range(6).forEach((i) => {
      const angle = i * 1.1
      const height = (i === 0 ? 0.62 : 0.26 + random() * 0.22) * size
      const out = i === 0 ? 0 : 0.17 * size
      pieces.push({ shape: CRYSTAL, color: pick(['#bfe2ff', '#a9d3fb', '#d7d4ff', '#d3f1ff'], i), size: [0.095 * size, height, 0.095 * size], at: [x + Math.cos(angle) * out, height * 0.55, z + Math.sin(angle) * out], turn: i === 0 ? [0, 0.4, 0.05] : [Math.sin(angle) * 0.45, angle, -Math.cos(angle) * 0.45], shade: 0.4 })
    })
  }

  // Lanterns.
  for (const [x, , z] of LAMPS) {
    pieces.push(
      { shape: STICK, color: '#8a6a55', size: [0.036, 0.6, 0.036], at: [x, 0.3, z] },
      { shape: STICK, color: '#5f6b7c', size: [0.105, 0.03, 0.105], at: [x, 0.615, z] },
      ...range(4).map((i): Piece => ({ shape: THIN_STICK, color: '#5f6b7c', size: [0.01, 0.2, 0.01], at: [x + Math.cos(i * 1.571 + 0.785) * 0.083, 0.71, z + Math.sin(i * 1.571 + 0.785) * 0.083] })),
      { shape: CONE, color: '#5f6b7c', size: [0.14, 0.09, 0.14], at: [x, 0.85, z] },
      heap([x, 0.875, z], [0.105, 0.05, 0.105]), heap([x, 0, z], [0.17, 0.08, 0.15]),
    )
  }

  // Swept stone path.
  range(8).forEach((i) => pieces.push({ shape: STICK, color: pick(['#c3d2e4', '#b4c6dc', '#d0dcea'], random() * 3), at: [(i % 2 ? 0.13 : -0.13) + random() * 0.05, 0.005, 3.55 + i * 0.37], size: [0.21 + random() * 0.05, 0.06, 0.17 + random() * 0.03], turn: [0, random() * 3, 0] }))

  // Soft drifts inside and outside the fence, and heaps along the plots.
  range(52).forEach((i) => {
    const angle = 0.32 + random() * (TURN - 0.64)
    const [x, , z] = onCircle(angle, i % 2 ? FENCE_RADIUS + 0.2 + random() * 0.4 : FENCE_RADIUS - 0.25 - random() * 0.35)
    const size = 0.3 + random() * 0.38
    pieces.push({ ...heap([x, -0.02, z], [size, 0.07 + random() * 0.13, size * 0.62]), turn: [0, angle, 0] })
  })
  for (const [x, z] of [[-2.75, 0.9], [2.85, -0.4], [2.8, 2.6], [-2.8, -1.2], [-1.2, 4.0], [1.75, 3.85]] as const) pieces.push(heap([x, -0.02, z], [0.36, 0.07, 0.24]))

  // Broken ice along the shore.
  range(34).forEach((i) => {
    const angle = 0.28 + (i / 34) * (TURN - 0.5)
    const [x, , z] = onCircle(angle, shoreRadius(angle) - 0.1 + random() * 0.35)
    pieces.push({ shape: ICE, color: pick(['#e3f2ff', '#cbe4f8', '#f6fbff'], random() * 3), at: [x, WATER_LEVEL + 0.03, z], size: [0.2 + random() * 0.25, 0.08 + random() * 0.12, 0.17 + random() * 0.16], turn: [(random() - 0.5) * 0.35, random() * 3, (random() - 0.5) * 0.35], shade: 0.4 })
  })
  for (const [angle, size] of [[0.8, 1.2], [2.75, 1.5], [3.9, 1.1], [4.75, 1.3]] as const) {
    const at = onCircle(angle, shoreRadius(angle) + 0.12, WATER_LEVEL - 0.05)
    pieces.push(...rocks(at, size, Math.round(angle * 10), ICE_ROCKS), heap([at[0], at[1] + 0.25 * size, at[2]], [0.24 * size, 0.08 * size, 0.2 * size]))
  }
  return bake(pieces)
})()

const SNOWY_CAP: Piece = heap([0, 0.62, 0], [0.12, 0.075, 0.12])
const postShape = bake([
  { shape: new CylinderGeometry(1, 1.08, 1, 12), color: '#b98f70', size: [0.088, 0.62, 0.088], at: [0, 0.31, 0], shade: 0.25 },
  SNOWY_CAP,
])
const LOG_RAIL = new CapsuleGeometry(0.047, PANEL_LENGTH, 4, 9)
const panelShape = bake([0.2, 0.45].flatMap((y, i): Piece[] => [
  { shape: LOG_RAIL, color: LOG[i]!, at: [0, y, 0], turn: [0, 0, Math.PI / 2] },
  ...range(3).map((n): Piece => ({ shape: BALL, color: pick(WHITES, n), size: [PANEL_LENGTH * (0.2 + ((n + i) % 2) * 0.05), 0.036, 0.055], at: [(n - 1) * PANEL_LENGTH * 0.31, y + 0.043, 0], shade: 0.12 })),
]))

/** A few stiff blades that poke through the snow. */
function FrozenGrass() {
  const blades = useMemo(() => {
    const random = seededRandom(7)
    const items: Placement[] = []
    range(isSmallDevice() ? 45 : 80).forEach(() => {
      const [cx, , cz] = onCircle(random() * TURN, 2.5 + random() * 3.9)
      if (!isOpenGrass(cx, cz, 0.25)) return
      range(7 + Math.floor(random() * 7)).forEach(() => {
        items.push({ position: [cx + (random() - 0.5) * 0.2, -0.005, cz + (random() - 0.5) * 0.2], rotationY: random() * TURN, scale: [0.022, 0.1 + random() * 0.12, 0.04], color: pick(['#a9cfc4', '#c3ddd6', '#8fbcae', '#dcebea'], random() * 4) })
      })
    })
    return items
  }, [])
  return <Grass blades={blades} />
}

/** A disc with an uneven edge. */
const FLOE = (() => {
  const shape = new CylinderGeometry(0.94, 1, 1, 30, 1)
  const position = shape.getAttribute('position')
  for (let i = 0; i < position.count; i++) {
    const [x, z] = [position.getX(i), position.getZ(i)]
    const angle = Math.atan2(x, z)
    const reach = 0.88 + 0.1 * Math.sin(angle * 3 + 1) + 0.06 * Math.sin(angle * 5) + 0.04 * Math.sin(angle * 8 + 2)
    position.setX(i, x * reach)
    position.setZ(i, z * reach)
  }
  shape.computeVertexNormals()
  return shape
})()
const floeShape = bake([
  { shape: FLOE, color: '#c4e2f6', size: [1, 0.24, 0.8], at: [0, -0.06, 0], shade: 0.5 },
  { shape: FLOE, color: '#f8fcff', size: [0.95, 0.07, 0.76], at: [0, 0.075, 0], shade: 0.1 },
  heap([0.25, 0.09, -0.1], [0.42, 0.13, 0.32]),
])
const FLOES: [Point, number][] = [[[-5.4, 0, 8.4], 0.95], [[5.6, 0, 8.6], 0.75], [[9.6, 0, 1.8], 1.25], [[-10, 0, 0.6], 1.4], [[-7.6, 0, -7.2], 1.5], [[8.4, 0, -6.6], 1.3], [[-8.2, 0, 11.5], 0.7], [[3.9, 0, 11.4], 0.6]]

function Floe({ position: [x, , z], size }: { position: Point; size: number }) {
  const ref = useRef<Group>(null)
  useFrame(({ clock }) => {
    if (!ref.current) return
    const time = clock.elapsedTime * 0.8 + x
    ref.current.position.y = WATER_LEVEL + 0.05 + Math.sin(time) * 0.03
    ref.current.rotation.set(Math.sin(time * 0.8) * 0.035, x + time * 0.012, Math.cos(time * 0.7) * 0.035)
  })
  return <group ref={ref} position={[x, WATER_LEVEL, z]} scale={size}><mesh geometry={floeShape} material={bakedMaterial} castShadow receiveShadow /></group>
}

/** Soft flakes that sink and sway. The movement runs on the graphics card. */
const flakes = (() => {
  const random = seededRandom(77)
  const shape = new BufferGeometry()
  shape.setAttribute('position', new Float32BufferAttribute(range(520).flatMap(() => [(random() - 0.5) * 24, random() * 10, (random() - 0.5) * 24]), 3))
  shape.setAttribute('luck', new Float32BufferAttribute(range(520).map(random), 1))
  shape.computeBoundingSphere()
  shape.boundingSphere!.center.copy(new Vector3(0, 5, 0))
  return shape
})()
const flakeMaterial = new ShaderMaterial({
  transparent: true,
  depthWrite: false,
  uniforms: { time: { value: 0 }, sharpness: { value: 1 } },
  vertexShader: /* glsl */ `
    attribute float luck;
    uniform float time, sharpness;
    varying float fade;
    void main() {
      vec3 spot = position;
      spot.y = mod(position.y - time * (0.45 + luck * 0.5), 10.0) - 0.4;
      spot.x += sin(time * (0.4 + luck) + luck * 40.0) * 0.45;
      spot.z += cos(time * (0.3 + luck) + luck * 70.0) * 0.45;
      fade = smoothstep(-0.4, 0.5, spot.y) * smoothstep(9.6, 8.0, spot.y);
      vec4 seen = modelViewMatrix * vec4(spot, 1.0);
      gl_Position = projectionMatrix * seen;
      gl_PointSize = sharpness * (38.0 + luck * 46.0) / -seen.z;
    }
  `,
  fragmentShader: /* glsl */ `
    varying float fade;
    void main() {
      float soft = smoothstep(0.5, 0.15, length(gl_PointCoord - 0.5));
      gl_FragColor = vec4(vec3(1.0), soft * fade * 0.9);
    }
  `,
})

function Snowfall() {
  const calm = useMemo(wantsLessMotion, [])
  useFrame(({ gl }, delta) => {
    flakeMaterial.uniforms.sharpness!.value = gl.getPixelRatio()
    if (!calm) flakeMaterial.uniforms.time!.value += Math.min(delta, 0.1)
  })
  return <points geometry={flakes} material={flakeMaterial} />
}

