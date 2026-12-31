import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import { AdditiveBlending, CapsuleGeometry, Color, CylinderGeometry, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, Quaternion, ShaderMaterial, SphereGeometry, TorusGeometry, Vector3, type Group } from 'three'
import { bake, BALL, bakedMaterial, box, CONE, LEAF, LONG_LEAF, pick, place, range, seededRandom, SMALL_BALL, STICK, THIN_STICK, type Piece } from './bake'
import { Boat, Clouds, Fence, jetty, PANEL_LENGTH, rocks, Swaying } from './common'
import { Copies, type Placement } from './Copies'
import { isSmallDevice } from './device'
import { Drifting } from './Drifting'
import { toadstool } from './forestPlants'
import { directions } from './fur'
import { Lawn } from './Land'
import { FENCE_RADIUS, isOpenGrass, onCircle, shoreRadius, WATER_LEVEL, type Point } from './layout'
import { leaf, PETAL } from './plantParts'
import { CRYSTAL } from './snowPlants'
import { crescent, NIGHT_GREENS } from './starPlants'
import { bush, tree } from './tree'

/** The fifth island: a night garden with a star tower, shining crystals and fireflies. */
export default function Star() {
  return (
    <group>
      <Lawn colors={GRASS} count={isSmallDevice() ? 6000 : 13000} />
      <GlowFlowers />
      <group position={[0, 0, TOWER_Z]}>
        <mesh geometry={tower} material={bakedMaterial} castShadow receiveShadow />
        <mesh geometry={windows} material={warm} />
        <TowerMoon />
      </group>
      <Fence post={postShape} panel={panelShape} />
      <mesh geometry={stillLife} material={bakedMaterial} castShadow receiveShadow />
      <Swaying geometry={violetTree} position={[-3.7, 0, -2.65]} />
      <Swaying geometry={pinkTree} position={[3.65, 0, -2.8]} />
      <Swaying geometry={blueTree} position={[4.85, 0, -0.55]} />
      <LightPools />
      <Boat />
      {FLOATING.map(([position, size], i) => <WaterLily key={i} position={position} size={size} />)}
      <Clouds material={nightCloud} />
      <Moon />
      <Drifting count={isSmallDevice() ? 45 : 80} colors={['#fff2a0', '#ffe27a', '#d8ffb0']} size={210} speed={0.12} sway={0.8} shape="light" area={[13, 3.4, 13]} floor={0.1} />
      {/* Stars that twinkle on the water, and far away in the sky. */}
      <Drifting count={isSmallDevice() ? 170 : 340} colors={LIGHTS} size={150} speed={0} sway={0.02} shape="light" area={[48, 0.02, 48]} floor={WATER_LEVEL + 0.03} />
      <Drifting count={isSmallDevice() ? 60 : 130} colors={LIGHTS} size={650} speed={0} sway={0} shape="light" area={[130, 34, 3]} floor={-4} z={-48} />
    </group>
  )
}

const TURN = Math.PI * 2
const UP = new Vector3(0, 1, 0)
const LIGHTS = ['#ffffff', '#dfe6ff', '#fff3c4', '#e6d6ff']
const GRASS = ['#5fb0b8', '#74c3c4', '#5aa1b8', '#8ad2cb', '#7fa9d6']
const STONE = ['#ddd6f5', '#cfc6ee', '#e8e2fb', '#c4bbe8']
const GOLD = '#ffd76a'
const TOWER_Z = -3.8

const DOME = new SphereGeometry(1, 40, 16, 0, TURN, 0, Math.PI / 2)

/** A flat five-pointed star that faces +z. */
const starPieces = (at: Point, size: number, color = GOLD, glow = 1.5): Piece[] =>
  place([
    ...range(5).map((i): Piece => ({ shape: CONE, color, size: [0.38, 0.8, 0.2], at: [Math.sin((i / 5) * TURN) * 0.5, Math.cos((i / 5) * TURN) * 0.5, 0], turn: [0, 0, -(i / 5) * TURN], glow, shade: 0.1 })),
    { shape: BALL, color, size: [0.4, 0.4, 0.21], glow, shade: 0.1 },
  ], { at, size })

const WINDOWS: { at: Point; turn: Point; size: number }[] = [-0.85, 0.85].map((angle) => ({ at: [Math.sin(angle) * 1.08, 0.82, Math.cos(angle) * 1.08] as Point, turn: [-0.05, angle, 0] as Point, size: 1 }))

const tower = (() => {
  const random = seededRandom(14)
  const pieces: Piece[] = [
    { shape: new CylinderGeometry(0.96, 1.04, 1.42, 36), color: '#bdb3e2', at: [0, 0.71, 0], shade: 0.3 },
    { shape: new CylinderGeometry(1.16, 1.02, 0.16, 36), color: '#efe9ff', at: [0, 1.46, 0], shade: 0.4 },
    { shape: new TorusGeometry(1.14, 0.035, 8, 44), color: GOLD, at: [0, 1.54, 0], turn: [Math.PI / 2, 0, 0], glow: 1.15 },
    // The round roof, with stars painted on it.
    { shape: DOME, color: '#4d55b8', size: [1.06, 1.0, 1.06], at: [0, 1.54, 0], shade: 0.35 },
    ...range(8).map((i): Piece => ({ shape: new TorusGeometry(1.02, 0.018, 5, 20, Math.PI / 2), color: '#7681e0', at: [0, 1.54, 0], turn: [0, (i / 8) * TURN + 0.39, 0], size: [1.045, 0.99, 1.045] })),
    { shape: BALL, color: GOLD, size: [0.13, 0.09, 0.13], at: [0, 2.56, 0], glow: 1.2 },
  ]
  // Rows of stones, with a gap for the door.
  range(7).forEach((row) => range(16).forEach((i) => {
    const angle = ((i + (row % 2) * 0.5) / 16) * TURN
    const fromDoor = Math.abs(((angle + Math.PI) % TURN) - Math.PI)
    if (row < 5 && fromDoor < 0.38) return
    pieces.push(...place([box([0.385, 0.185, 0.1], pick(STONE, random() * 4), [0, 0, 0], undefined, 0.035, 2)], { at: onCircle(angle, 1.025 - row * 0.009, 0.1 + row * 0.2), turn: [0, angle, 0] }))
  }))
  directions(44).filter((out) => out.y > 0.16 && out.y < 0.93).forEach((out, i) => {
    const heading = Math.atan2(out.x, out.z)
    // The telescope sticks out here.
    if (Math.hypot(heading - 0.42, (out.y - 0.62) * 1.6) < 0.34) return
    pieces.push(...place(starPieces([0, 0, 0], 0.065 + (i % 3) * 0.02, pick([GOLD, '#fff3c4', '#ffe08a'], i), 1.35), { at: [out.x * 1.075, 1.54 + out.y * 1.015, out.z * 1.075], turn: new Quaternion().setFromUnitVectors(new Vector3(0, 0, 1), out) }))
  })
  // Telescope through the roof.
  pieces.push(...place([
    { shape: STICK, color: '#f3eeff', size: [0.17, 0.75, 0.17], at: [0, 0.4, 0] },
    { shape: STICK, color: GOLD, size: [0.2, 0.09, 0.2], at: [0, 0.78, 0], glow: 1.1 },
    { shape: STICK, color: GOLD, size: [0.19, 0.06, 0.19], at: [0, 0.32, 0], glow: 1.1 },
    { shape: STICK, color: '#9fd4ff', size: [0.15, 0.02, 0.15], at: [0, 0.83, 0], glow: 1.6 },
    { shape: new TorusGeometry(0.25, 0.04, 8, 24), color: '#efe9ff', at: [0, 0.12, 0], turn: [Math.PI / 2, 0, 0] },
  ], { at: [0.33, 2.02, 0.72], turn: new Quaternion().setFromUnitVectors(UP, new Vector3(0.36, 0.72, 0.68).normalize()) }))
  // Door with a star.
  pieces.push(...place([
    box([0.54, 0.74, 0.08], '#5a62c4', [0, 0.37, 0], undefined, 0.02),
    { shape: STICK, color: '#5a62c4', size: [0.27, 0.08, 0.27], at: [0, 0.74, 0], turn: [Math.PI / 2, 0, 0] },
    ...[-0.14, 0, 0.14].map((x) => box([0.012, 0.88, 0.02], '#444ca6', [x, 0.45, 0.045], undefined, 0.004)),
    { shape: new TorusGeometry(0.3, 0.05, 8, 22, Math.PI), color: '#f3eeff', at: [0, 0.74, 0.03] },
    ...[-0.3, 0.3].map((x): Piece => ({ shape: STICK, color: '#f3eeff', size: [0.05, 0.76, 0.05], at: [x, 0.37, 0.03] })),
    ...starPieces([0, 0.72, 0.065], 0.12),
    { shape: BALL, color: GOLD, size: 0.032, at: [0.17, 0.42, 0.07], glow: 1.2 },
    box([0.8, 0.07, 0.32], '#cfc6ee', [0, 0.03, 0.18], undefined, 0.03), box([0.96, 0.045, 0.5], '#bdb3e2', [0, 0.0, 0.24], undefined, 0.02),
  ], { at: [0, 0, 1.02] }))
  for (const spot of WINDOWS) pieces.push(...place([
    { shape: new TorusGeometry(0.19, 0.042, 8, 24), color: '#f3eeff' },
    box([0.34, 0.03, 0.04], '#f3eeff', [0, 0, 0.012]), box([0.03, 0.34, 0.04], '#f3eeff', [0, 0, 0.012]),
  ], spot))
  return bake(pieces)
})()
const warm = new MeshStandardMaterial({ color: '#ffe9ac', emissive: '#ffcf5c', emissiveIntensity: 1.15 })
const windows = bake(WINDOWS.flatMap((spot) => place([{ shape: STICK, color: '#ffffff', size: [0.18, 0.03, 0.18], turn: [Math.PI / 2, 0, 0], shade: 0 }], spot)))

const towerMoon = bake([...crescent([0, 0, 0], 0.3), ...starPieces([0.12, 0.0, 0.02], 0.1, '#fff3c4', 1.7)])

/** Where light falls on the grass: x, z, size and colour. */
const POOLS: [number, number, number, string][] = [
  [-1.2, 5.3, 1.1, '#ffd98a'], [1.2, 5.3, 1.1, '#ffd98a'], [-1.9, -2.5, 1, '#ffd98a'], [2.2, -2.5, 1, '#ffd98a'], [0, -2.35, 1.2, '#ffd98a'],
  [-4.75, -1.25, 1.1, '#c4b0ff'], [4.6, 3.0, 1, '#ffb5e8'], [-3.05, 3.75, 0.8, '#9fe4ff'], [4.75, 1.85, 0.85, '#ff9fe8'], [-3, -2, 0.75, '#7fe6f5'], [3.0, 3.75, 0.7, '#7fe6f5'], [-3.95, 2.3, 1.5, '#ffe9a8'],
]
const poolMaterials = new Map([...new Set(POOLS.map(([, , , color]) => color))].map((color) => [color, new ShaderMaterial({
  transparent: true, depthWrite: false, blending: AdditiveBlending,
  uniforms: { tint: { value: new Color(color) } },
  vertexShader: 'varying vec2 spot; void main() { spot = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: 'uniform vec3 tint; varying vec2 spot; void main() { float near = max(0.0, 1.0 - length(spot)); gl_FragColor = vec4(tint, near * near * 0.6); }',
})]))
const POOL = new PlaneGeometry(2, 2).rotateX(-Math.PI / 2)

const LightPools = () => POOLS.map(([x, z, size, color], i) => <mesh key={i} geometry={POOL} material={poolMaterials.get(color)!} position={[x, 0.09 + i * 0.002, z]} scale={size} />)

/** A golden moon that floats above the tower. */
function TowerMoon() {
  const ref = useRef<Group>(null)
  useFrame(({ clock }) => {
    if (!ref.current) return
    ref.current.position.y = 3.02 + Math.sin(clock.elapsedTime * 1.1) * 0.05
    ref.current.rotation.y = Math.sin(clock.elapsedTime * 0.5) * 0.5
  })
  return <group ref={ref} position={[0, 3.02, 0]}><mesh geometry={towerMoon} material={bakedMaterial} castShadow /></group>
}

const PALE_BARK = ['#d4c9f0', '#b9acdf', '#e6def9']
const violetTree = bake(tree(['#9a80e8', '#b29aff', '#8570d6', '#c6b3ff'], '#fff0a8', 11, PALE_BARK, 1.8))
const pinkTree = bake(tree(['#e096dc', '#f2b2ea', '#cc7fd0', '#ffc9f3'], '#c9f0ff', 23, PALE_BARK, 1.8))
const blueTree = bake(place(tree(['#6fa4ee', '#8dbcff', '#5b8edb', '#a9d0ff'], '#fff0a8', 31, PALE_BARK, 1.8), { size: 0.62 }))
const NIGHT_BUSH = ['#5f8fc9', '#79a9e2', '#4f7ab8']
const GEMS = ['#9fe4ff', '#c4b0ff', '#ffb5e8', '#a8c6ff']

/** A cluster of tall shining crystals. */
const gems = (at: Point, size: number, tone: number): Piece[] =>
  place(range(7).map((i): Piece => {
    const angle = i * 1.05
    const height = i === 0 ? 0.72 : 0.3 + ((i * 5 + tone) % 4) * 0.075
    const out = i === 0 ? 0 : 0.19
    return { shape: CRYSTAL, color: pick(GEMS, tone + (i % 3)), size: [0.115, height, 0.115], at: [Math.cos(angle) * out, height * 0.6, Math.sin(angle) * out], turn: i === 0 ? [0, 0.4, 0.05] : [Math.sin(angle) * 0.42, angle, -Math.cos(angle) * 0.42], glow: 1.25, shade: 0.45 }
  }), { at, size })

/** Mushrooms with a shining cap. */
const glowShroom = (at: Point, size: number, cap: string): Piece[] =>
  place(toadstool(cap, '#ffffff', 7, 1.3, '#efe9ff').map((piece) => (piece.color === cap || piece.color === '#ffffff' ? { ...piece, glow: 1.4 } : piece)), { at, size, turn: [0, at[0], 0.06] })

const stillLife = (() => {
  const random = seededRandom(9)
  const NIGHT_ROCKS = ['#8f8bc9', '#a19ddb', '#7f7bb9']
  const pieces: Piece[] = [
    ...bush([-4.75, 0, 0.25], 1, '#fff0a8', 4, NIGHT_BUSH, 1.8),
    ...bush([2.35, 0, -4.7], 0.95, '#ffc4ee', 8, NIGHT_BUSH, 1.8),
    ...bush([-2.5, 0, -4.55], 0.85, '#c9f0ff', 6, NIGHT_BUSH, 1.8),
    ...gems([-4.75, 0, -1.25], 1.05, 1), ...gems([4.6, 0, 3.0], 0.9, 2), ...gems([-3.05, 0, 3.75], 0.62, 0), ...gems([3.0, 0, -1.9], 0.55, 3),
    ...jetty({ planks: ['#b3a4d8', '#a596cd', '#c1b4e2'], beam: '#8b7dba', post: '#9385c2', cap: '#fff0a8' }),
  ]
  for (const [x, z, size, cap] of [[-3.05, -1.95, 0.16, '#6fd6e8'], [-2.86, -2.15, 0.1, '#6fd6e8'], [4.75, 1.95, 0.17, '#e58be0'], [4.95, 1.7, 0.11, '#e58be0'], [4.55, 1.72, 0.085, '#e58be0'], [1.5, -2.2, 0.12, '#8f9bff'], [1.67, -2.05, 0.08, '#8f9bff'], [2.95, 3.8, 0.12, '#6fd6e8'], [3.12, 3.65, 0.08, '#6fd6e8']] as const)
    pieces.push(...glowShroom([x, 0, z], size, cap))

  // A crescent moon to sit in, with cushions and a blanket.
  pieces.push(...place([
    ...crescent([0, 0.86, 0], 0.84, 0.95),
    { shape: BALL, color: '#ff9fc8', size: [0.2, 0.17, 0.09], at: [0.33, 0.53, 0.17], turn: [-0.25, -0.2, 0.5] },
    { shape: BALL, color: '#9fd4ff', size: [0.18, 0.15, 0.09], at: [0.08, 0.42, 0.22], turn: [-0.2, 0, 0.1] },
    ...starPieces([0.35, 1.32, 0.02], 0.12), { shape: THIN_STICK, color: '#efe9ff', size: [0.006, 0.4, 0.006], at: [0.35, 1.6, 0.02] },
    ...starPieces([0.62, 1.12, 0.02], 0.085, '#fff3c4'), { shape: THIN_STICK, color: '#efe9ff', size: [0.006, 0.34, 0.006], at: [0.62, 1.34, 0.02] },
  ], { at: [-3.95, 0, 2.3], turn: [0, 0.55, 0] }))

  // A telescope on three legs, with a rug and a stack of books.
  pieces.push(...place([
    { shape: STICK, color: '#5a62c4', size: [0.85, 0.02, 0.85], at: [0, 0.01, 0] },
    { shape: STICK, color: '#efe9ff', size: [0.74, 0.024, 0.74], at: [0, 0.012, 0] },
    { shape: STICK, color: '#7681e0', size: [0.68, 0.028, 0.68], at: [0, 0.014, 0] },
    ...range(9).flatMap((i) => place(starPieces([0, 0, 0], 0.08, '#fff0a8', 1.2), { at: onCircle((i / 9) * TURN, 0.52, 0.02), turn: [-Math.PI / 2, 0, i] })),
    ...range(3).map((i): Piece => ({ shape: THIN_STICK, color: '#e2c39d', size: [0.028, 0.82, 0.028], at: onCircle(i * 2.09 + 0.5, 0.17, 0.4), turn: [-Math.cos(i * 2.09 + 0.5) * 0.4, 0, Math.sin(i * 2.09 + 0.5) * 0.4] })),
    ...place([
      { shape: STICK, color: '#6b74d6', size: [0.1, 0.72, 0.1], at: [0, 0.05, 0] },
      { shape: STICK, color: GOLD, size: [0.125, 0.07, 0.125], at: [0, 0.41, 0], glow: 1.1 }, { shape: STICK, color: GOLD, size: [0.112, 0.05, 0.112], at: [0, 0.05, 0], glow: 1.1 },
      { shape: STICK, color: '#bfe9ff', size: [0.095, 0.02, 0.095], at: [0, 0.45, 0], glow: 1.6 },
      { shape: STICK, color: '#efe9ff', size: [0.065, 0.2, 0.065], at: [0, -0.4, 0] }, { shape: STICK, color: GOLD, size: [0.075, 0.03, 0.075], at: [0, -0.5, 0] },
    ], { at: [0, 0.9, 0], turn: [0.25, 0, 0.85] }),
    ...range(4).map((i) => box([0.34 - i * 0.03, 0.065, 0.24 - i * 0.015], pick(['#ff9fc8', '#8fd8c4', GOLD, '#9fd4ff'], i), [0.52, 0.055 + i * 0.066, 0.32], [0, i * 0.35, 0], 0.015)),
  ], { at: [4.0, 0, 1.0], turn: [0, -0.35, 0] }))

  // Path of moon stones.
  range(8).forEach((i) => {
    const at: Point = [(i % 2 ? 0.13 : -0.13) + random() * 0.05, 0.005, 3.55 + i * 0.37]
    pieces.push({ shape: STICK, color: pick(['#e6e4ff', '#d5dcff', '#f3e6ff'], i), at, size: [0.21 + random() * 0.04, 0.06, 0.17 + random() * 0.03], turn: [0, random() * 3, 0], glow: 1.3, shade: 0.2 })
  })
  for (const x of [-0.95, 0.95]) pieces.push(...lamp([x, 0, 5.3]))
  for (const x of [-1.65, 1.95]) pieces.push(...lamp([x, 0, -2.5]))

  for (const [angle, size] of [[0.8, 1.2], [1.95, 1], [2.75, 1.45], [3.9, 1.1], [4.8, 1.3], [5.5, 0.9]] as const) {
    const at = onCircle(angle, shoreRadius(angle) + 0.12, WATER_LEVEL - 0.05)
    pieces.push(...rocks(at, size, Math.round(angle * 10), NIGHT_ROCKS))
    pieces.push(...gems(onCircle(angle + 0.07, shoreRadius(angle) + 0.05, WATER_LEVEL - 0.05), 0.5 * size, Math.round(angle)))
    range(8).forEach((i) => pieces.push({ shape: LONG_LEAF, color: pick(NIGHT_GREENS, i), at: onCircle(angle - 0.1 - random() * 0.06, shoreRadius(angle) - 0.05 + random() * 0.25, WATER_LEVEL - 0.05), turn: [0, random() * 6, 1.15 + random() * 0.3], size: 0.45 + random() * 0.3 }))
  }
  // Starfish that really are stars.
  range(11).forEach((i) => {
    const angle = 0.55 + i * 0.52
    pieces.push(...place(starPieces([0, 0, 0], 0.13, pick(['#fff0a8', '#ffc4ee', '#bfe9ff'], i), 1.4), { at: onCircle(angle, shoreRadius(angle) - 0.45, -0.24), turn: [-1.35, 0, i] }))
  })
  return bake(pieces)
})()

/** A bent post with a shining star on a string. */
function lamp(at: Point): Piece[] {
  return place([
    { shape: STICK, color: '#c4bbe8', size: [0.034, 0.95, 0.034], at: [0, 0.47, 0] },
    { shape: STICK, color: '#a99cd9', size: [0.075, 0.06, 0.075], at: [0, 0.03, 0] },
    { shape: new TorusGeometry(0.13, 0.024, 6, 16, Math.PI), color: '#c4bbe8', at: [0.13, 0.94, 0] },
    { shape: THIN_STICK, color: '#efe9ff', size: [0.006, 0.12, 0.006], at: [0.26, 0.89, 0] },
    ...starPieces([0.26, 0.74, 0], 0.105, '#ffe48c', 1.9),
  ], { at, turn: [0, at[0] > 0 ? 0 : Math.PI, 0] })
}

const postShape = bake([
  { shape: STICK, color: '#e6defb', size: [0.07, 0.6, 0.07], at: [0, 0.3, 0], shade: 0.25 },
  { shape: STICK, color: '#cfc6ee', size: [0.095, 0.05, 0.095], at: [0, 0.6, 0] },
  ...starPieces([0, 0.74, 0], 0.115, '#ffe48c', 1.5),
])
const RAIL = new CapsuleGeometry(0.034, PANEL_LENGTH, 4, 8)
const panelShape = bake([
  { shape: RAIL, color: '#d8cff5', at: [0, 0.18, 0], turn: [0, 0, Math.PI / 2] },
  // A string of little lights that hangs between the posts.
  ...range(9).map((i): Piece => {
    const t = i / 8 - 0.5
    return { shape: SMALL_BALL, color: i % 2 ? '#c4bbe8' : pick(['#fff0a8', '#ffc4ee', '#bfe9ff'], i / 2), size: i % 2 ? 0.02 : 0.036, at: [t * PANEL_LENGTH * 0.92, 0.36 + t * t * 0.72, 0], glow: i % 2 ? 1 : 1.9 }
  }),
])

const glowFlower = bake([
  ...range(5).map((i): Piece => ({ ...leaf(PETAL, '#ffffff', 0.19, (i / 5) * TURN, 0.3, 0.1), glow: 1.3, shade: 0.1 })),
  { shape: SMALL_BALL, color: '#fff7d0', size: [0.03, 0.024, 0.03], at: [0, 0.205, 0], glow: 1.8 },
])
const glowStem = bake([
  { shape: THIN_STICK, color: '#5fae9f', size: [0.01, 0.2, 0.01], at: [0, 0.1, 0] },
  { shape: LEAF, color: '#74c4b0', size: 0.11, turn: [0, 0.4, 0.6], at: [0, 0.04, 0] },
  { shape: LEAF, color: '#74c4b0', size: 0.11, turn: [0, 3.4, 0.6], at: [0, 0.06, 0] },
])

function GlowFlowers() {
  const items = useMemo(() => {
    const random = seededRandom(31)
    const flowers: Placement[] = []
    for (let patch = 0; patch < 24; ) {
      const [cx, , cz] = onCircle(random() * TURN, 2.4 + random() * (FENCE_RADIUS - 2.6))
      if (!isOpenGrass(cx, cz, 0.22)) continue
      patch++
      range(3 + Math.floor(random() * 4)).forEach(() => {
        const [x, z] = [cx + (random() - 0.5) * 0.75, cz + (random() - 0.5) * 0.75]
        if (!isOpenGrass(x, z, 0.12) || Math.hypot(x, z) > FENCE_RADIUS - 0.2) return
        flowers.push({ position: [x, 0, z], rotationY: random() * 6, scale: 0.85 + random() * 0.5, color: pick(['#ffd6f3', '#c9f0ff', '#fff0a8', '#dccfff'], patch) })
      })
    }
    return flowers
  }, [])
  const stems = useMemo(() => items.map(({ color: _, ...item }) => item), [items])
  return (
    <group>
      <Copies geometry={glowFlower} material={bakedMaterial} items={items} />
      <Copies geometry={glowStem} material={bakedMaterial} items={stems} />
    </group>
  )
}

const lily = bake([
  { shape: STICK, color: '#5a9fb0', size: [0.8, 0.04, 0.7], shade: 0.3 },
  { shape: STICK, color: '#6fb8c4', size: [0.72, 0.05, 0.62] },
  ...[[8, 0.22, 0.34, '#ff9fd8'], [7, 0.55, 0.3, '#ffbfe6'], [5, 0.95, 0.24, '#ffdff3']].flatMap(([count, tilt, size, color], ring) =>
    range(count as number).map((i): Piece => ({ ...leaf(PETAL, color as string, 0.05, (i / (count as number)) * TURN + ring * 0.5, tilt as number, size as number, 0.05), glow: 1.25, shade: 0.2 }))),
  { shape: BALL, color: '#fff0a8', size: [0.08, 0.1, 0.08], at: [0, 0.12, 0], glow: 2 },
])
const FLOATING: [Point, number][] = [[[-5.6, 0, 8.3], 0.85], [[5.4, 0, 8.7], 0.7], [[9.4, 0, 2.2], 1.05], [[-9.8, 0, 0.8], 1.15], [[-7.8, 0, -6.6], 1.1], [[8.6, 0, -5.8], 1], [[-9.0, 0, 3.0], 0.65], [[4.0, 0, 11.2], 0.55]]

function WaterLily({ position: [x, , z], size }: { position: Point; size: number }) {
  const ref = useRef<Group>(null)
  useFrame(({ clock }) => {
    if (!ref.current) return
    const time = clock.elapsedTime * 0.8 + x
    ref.current.position.y = WATER_LEVEL + 0.04 + Math.sin(time) * 0.02
    ref.current.rotation.set(Math.sin(time * 0.8) * 0.03, x + time * 0.03, Math.cos(time * 0.7) * 0.03)
  })
  return <group ref={ref} position={[x, WATER_LEVEL, z]} scale={size}><mesh geometry={lily} material={bakedMaterial} castShadow receiveShadow /></group>
}

const nightCloud = new MeshStandardMaterial({ color: '#8f8ad8', emissive: '#6d68bd', emissiveIntensity: 0.45, roughness: 1, envMapIntensity: 0.3 })
const moonLight = new MeshBasicMaterial({ color: '#fff4cf', toneMapped: false })
const craters = new MeshBasicMaterial({ color: '#f0dfae', toneMapped: false })

/** The full moon, far behind the island. */
const Moon = () => (
  <group position={[-15, 11, -44]}>
    <mesh geometry={BALL} material={moonLight} scale={3.6} />
    {([[-1, 1, 0.75], [1.1, 0.2, 0.5], [-0.3, -1.3, 0.6], [0.7, 1.7, 0.35]] as const).map(([x, y, size]) => (
      <mesh key={x} geometry={BALL} material={craters} position={[x, y, 3.2]} scale={[size, size, 0.35]} />
    ))}
  </group>
)
