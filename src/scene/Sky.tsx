import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import { ConeGeometry, SphereGeometry, TorusGeometry, type BufferGeometry, type Group } from 'three'
import { BALL, bake, bakedMaterial, box, CONE, LEAF, MEDIUM_BALL, pick, PILL, place, range, seededRandom, SMALL_BALL, STICK, THIN_STICK, TRUNK, type Piece } from './bake'
import { Boat, Clouds, Fence, Floating, jetty, PANEL_LENGTH, Swaying } from './common'
import { isSmallDevice } from './device'
import { Drifting } from './Drifting'
import { directions } from './fur'
import { Lawn } from './Land'
import { onCircle, shoreRadius, WATER_LEVEL, type Point } from './layout'
import { leaf, limb, PETAL, TURN } from './plantParts'
import { alongShore, stonePath } from './scenery'
import { cloudlet, glassRose, RAINBOW } from './skyPlants'

/** The tenth island: a castle on a sea of clouds, under a great rainbow. */
export default function Sky() {
  return (
    <group>
      <Lawn colors={LAWN} count={isSmallDevice() ? 8000 : 16000} />
      <mesh geometry={castle} material={bakedMaterial} position={[0, 0, -3.65]} castShadow receiveShadow />
      <mesh geometry={rainbow} material={bakedMaterial} position={[0, WATER_LEVEL, -9.5]} />
      <Fence post={postShape} panel={panelShape} />
      <mesh geometry={stillLife} material={bakedMaterial} castShadow receiveShadow />
      <Swaying geometry={cloudTree} position={[-3.75, 0, -2.6]} />
      <Swaying geometry={rosyTree} position={[3.65, 0, -2.8]} />
      <Balloon at={[-9.5, 2.6, -4.5]} geometry={warmBalloon} />
      <Balloon at={[9.8, 3.2, -3]} geometry={coolBalloon} />
      <Boat />
      <Floating geometry={bigCloud} position={[4.9, WATER_LEVEL + 0.1, 8.1]} />
      <Floating geometry={bigCloud} position={[-7.9, WATER_LEVEL + 0.1, 5.4]} />
      <Floating geometry={bigCloud} position={[9.4, WATER_LEVEL + 0.1, 1.2]} />
      <Floating geometry={bigCloud} position={[-10.4, WATER_LEVEL + 0.1, -2.5]} />
      <Drifting count={isSmallDevice() ? 40 : 90} colors={[...RAINBOW, '#ffffff']} size={130} speed={0} sway={0.5} shape="light" area={[20, 7, 20]} floor={0.3} />
      <Clouds />
    </group>
  )
}

const LAWN = ['#8fdca6', '#a8e8b8', '#c0f0c8', '#a3e6cf']
const WHITE = '#fffaf6'
const STONE = '#f3e8f4'
const GOLD = '#ffd45e'

/** A round tower with a pointed roof and a flag. */
function tower(at: Point, radius: number, height: number, roof: string, flag: string): Piece[] {
  return place([
    { shape: STICK, color: WHITE, size: [radius, height, radius], at: [0, height / 2, 0], shade: 0.25 },
    { shape: STICK, color: STONE, size: [radius * 1.16, 0.08, radius * 1.16], at: [0, height, 0] }, { shape: STICK, color: STONE, size: [radius * 1.1, 0.1, radius * 1.1], at: [0, 0.05, 0] },
    ...range(8).map((i) => box([radius * 0.42, 0.1, radius * 0.3], WHITE, [Math.sin(i * 0.785) * radius * 1.02, height + 0.08, Math.cos(i * 0.785) * radius * 1.02], [0, i * 0.785, 0], 0.015)),
    // Rows of small tiles.
    { shape: CONE, color: roof, size: [radius * 1.12, radius * 3.1, radius * 1.12], at: [0, height + 0.08 + radius * 1.55, 0], shade: 0.35 },
    ...range(5).flatMap((row) => { const t = row / 5; const count = Math.round(14 * (1 - t)) + 2; return range(count).map((i): Piece => ({ shape: MEDIUM_BALL, color: roof, size: [radius * 0.27 * (1 - t * 0.45), radius * 0.34, 0.03], at: [Math.sin(((i + (row % 2) / 2) / count) * TURN) * radius * 1.12 * (1 - t), height + 0.16 + t * radius * 3.0, Math.cos(((i + (row % 2) / 2) / count) * TURN) * radius * 1.12 * (1 - t)], turn: [0, ((i + (row % 2) / 2) / count) * TURN, 0], shade: 0.45 })) }),
    { shape: THIN_STICK, color: GOLD, size: [0.014, 0.4, 0.014], at: [0, height + radius * 3.1 + 0.2, 0] }, { shape: BALL, color: GOLD, size: 0.035, at: [0, height + radius * 3.1 + 0.4, 0] },
    { shape: LEAF, color: flag, size: [0.3, 0.1, 0.36], at: [0, height + radius * 3.1 + 0.29, 0], turn: [Math.PI / 2, 0, 0] },
    // A lit window.
    { shape: BALL, color: '#ffe9a0', size: [radius * 0.26, radius * 0.42, 0.03], at: [0, height * 0.74, radius * 0.98], glow: 1.15 }, { shape: new TorusGeometry(1, 0.16, 6, 20), color: STONE, size: [radius * 0.29, radius * 0.45, 0.12], at: [0, height * 0.74, radius * 0.99] },
  ], { at })
}

const castle = bake([
  box([2.3, 0.12, 1.75], STONE, [0, 0.05, 0], undefined, 0.05),
  box([1.75, 1.02, 1.15], WHITE, [0, 0.6, 0], undefined, 0.05), ...range(8).map((i) => box([0.14, 0.13, 0.16], WHITE, [-0.77 + i * 0.22, 1.16, 0.5], undefined, 0.02)),
  ...tower([-0.93, 0, 0.42], 0.27, 1.35, '#ff9fb4', '#ffe27a'), ...tower([0.93, 0, 0.42], 0.27, 1.35, '#8fc4ff', '#ff9fb4'), ...tower([-0.55, 0, -0.35], 0.3, 1.75, '#b9a2ff', '#9fe39a'), ...tower([0.55, 0, -0.35], 0.3, 1.75, '#ffc078', '#8fd0ff'), ...tower([0, 0, -0.2], 0.36, 2.0, '#9fdcb8', '#ff8f9f'),
  // The gate under a small rainbow.
  box([0.5, 0.58, 0.08], '#c98a56', [0, 0.38, 0.58], undefined, 0.03), { shape: BALL, color: '#c98a56', size: [0.25, 0.25, 0.04], at: [0, 0.66, 0.58] }, ...range(4).map((i) => box([0.02, 0.74, 0.03], '#a96c40', [(i - 1.5) * 0.115, 0.45, 0.622], undefined, 0.006)),
  ...[-0.07, 0.07].map((x): Piece => ({ shape: BALL, color: GOLD, size: 0.03, at: [x, 0.45, 0.65] })),
  ...RAINBOW.map((color, i): Piece => ({ shape: new TorusGeometry(0.44 - i * 0.032, 0.02, 6, 24, Math.PI), color, at: [0, 0.66, 0.62], glow: 1.05 })),
  ...cloudlet([-0.42, 0.63, 0.66], 0.13), ...cloudlet([0.42, 0.63, 0.66], 0.13),
  // Bunting between the front towers.
  ...range(11).map((i): Piece => ({ shape: CONE, color: pick(RAINBOW, i), size: [0.045, 0.1, 0.012], at: [(i - 5) * 0.14, 1.28 - (1 - ((i - 5) / 5) ** 2) * 0.13 + 0.12, 0.7], turn: [Math.PI, 0, 0] })),
  ...[-1.26, -0.9, -0.54, 0.54, 0.9, 1.26].flatMap((x, i) => cloudlet([x, 0.03, i % 2 ? 0.98 : 0.9], 0.2)),
  ...range(3).map((i) => box([0.75 - i * 0.05, 0.06, 0.13], STONE, [0, 0.03 + i * 0.03, 1.08 - i * 0.1], undefined, 0.02)),
])

/** The great arch behind the island, ending in clouds. */
const rainbow = bake([
  ...RAINBOW.map((color, i): Piece => ({ shape: new TorusGeometry(9.4 - i * 0.44, 0.225, 8, 72, Math.PI), color, size: [1, 0.8, 0.5], glow: 1.15, shade: 0.04 })),
  ...[-1, 1].flatMap((side) => [...cloudlet([side * 8.3, 0.4, 0.3], 1.9), ...cloudlet([side * 6.6, 0.1, 0.7], 1.3), ...cloudlet([side * 10.2, 0.1, 0.4], 1.4)]),
])

const crownTree = (tints: string[], extras: string[]): Piece[] => [
  { shape: TRUNK, color: '#f7e6de', size: [0.2, 1.5, 0.2], at: [0, 0.72, 0], shade: 0.35 }, limb([0, 1.0, 0], [0.5, 1.5, 0.08], 0.075, '#efd9d0'), limb([0, 1.05, 0], [-0.5, 1.52, 0.08], 0.075, '#efd9d0'),
  ...range(6).map((i): Piece => ({ shape: PILL, color: '#efd9d0', size: [0.07, 0.09, 0.06], at: onCircle(i * 1.05, 0.2, 0.05), turn: [Math.cos(i * 1.05) * 1.1, 0, -Math.sin(i * 1.05) * 1.1] })),
  ...([[0, 2.05, 0, 0.98], [0.62, 1.68, 0.1, 0.72], [-0.62, 1.7, 0.06, 0.74], [0.03, 1.55, 0.42, 0.62]] as const).flatMap(([x, y, z, size], i) => cloudlet([x, y, z], size, pick(tints, i))),
  // Drops, stars and hearts of light that hang on threads.
  ...range(11).flatMap((i): Piece[] => {
    const [x, z] = [Math.cos(i * 2.4) * (0.35 + (i % 3) * 0.2), Math.sin(i * 2.4) * 0.45 + 0.12]
    const drop = 0.24 + (i % 4) * 0.11
    return [limb([x, 1.4, z], [x, 1.4 - drop, z], 0.007, '#ffffff'), { shape: MEDIUM_BALL, color: pick(extras, i), size: [0.052, 0.07, 0.052], at: [x, 1.37 - drop, z], glow: 1.25 }]
  }),
]
const cloudTree = bake(crownTree(['#dcebff', '#e9f3ff'], RAINBOW))
const rosyTree = bake(crownTree(['#ffd9ea', '#ffe8f2'], ['#fff0a6', '#ffb3d1', '#c9b2ff']))
const bigCloud = bake(cloudlet([0, 0, 0], 1.05, '#eaf2ff'))

const heart = (at: Point, size: number, color: string): Piece[] => place([-1, 1].flatMap((side): Piece[] => [{ shape: BALL, color, size: [0.36, 0.3, 0.2], at: [side * 0.22, 0.14, 0], turn: [0, 0, side * -0.6], glow: 1.05 }, { shape: BALL, color, size: [0.22, 0.42, 0.18], at: [side * 0.12, -0.08, 0], turn: [0, 0, side * -0.5], glow: 1.05 }]), { at, size })

const stillLife = bake([
  ...jetty({ planks: ['#fff4ec', '#f3e3ee', '#e8eefc'], beam: '#d9c4e4', post: '#ffffff', cap: GOLD }),
  // Each stone of the path has its own colour of the rainbow.
  ...stonePath(RAINBOW),
  // A slide made of a rainbow.
  ...place([
    ...RAINBOW.map((color, i) => range(12).map((n): Piece => { const t = n / 11; const spot = (s: number): Point => [(i - 2.5) * 0.095, 1.12 - Math.sin(s * Math.PI / 2) * 1.05, -0.4 + s * 1.35]; return { ...limb(spot(t), spot(Math.min(1.05, t + 0.1)), 0.056, color), glow: 1.05 } })).flat(),
    ...cloudlet([0, 1.1, -0.62], 0.52), ...cloudlet([0.05, 0.5, -0.7], 0.6), ...cloudlet([0, 0.1, -0.62], 0.66), ...cloudlet([0, 0.02, 1.05], 0.3),
  ], { at: [4.1, 0, 1.1], turn: [0, -0.75, 0] }),
  // A wishing well with a star.
  ...place([
    { shape: STICK, color: WHITE, size: [0.42, 0.4, 0.42], at: [0, 0.2, 0] }, { shape: new TorusGeometry(0.4, 0.06, 8, 28), color: '#e4d6f2', at: [0, 0.41, 0], turn: [Math.PI / 2, 0, 0] }, { shape: STICK, color: '#8fd8ff', size: [0.35, 0.02, 0.35], at: [0, 0.405, 0], glow: 1.15 },
    ...range(14).map((i) => box([0.13, 0.1, 0.03], pick(['#ffe3ef', '#e3efff', '#fff3d0'], i), [Math.sin(i * 0.449) * 0.42, 0.13 + (i % 2) * 0.13, Math.cos(i * 0.449) * 0.42], [0, i * 0.449, 0], 0.012)),
    ...[-0.4, 0.4].map((x): Piece => ({ shape: PILL, color: '#ffffff', size: [0.036, 0.22, 0.036], at: [x, 0.78, 0] })), { shape: new ConeGeometry(1, 1, 4), color: '#b9a2ff', size: [0.66, 0.42, 0.5], at: [0, 1.32, 0], turn: [0, Math.PI / 4, 0] }, { shape: BALL, color: GOLD, size: 0.07, at: [0, 1.57, 0], glow: 1.2 },
    limb([0, 1.1, 0], [0, 0.7, 0], 0.01, '#d9c4e4'), { shape: STICK, color: GOLD, size: [0.08, 0.12, 0.08], at: [0, 0.66, 0] },
  ], { at: [-4.15, 0, 1.0] }),
  // Roses of glass and heaps of cloud.
  ...([[-3.6, 2.45, 0.42, 0], [-3.15, 3.0, 0.3, 1], [-4.2, 2.7, 0.3, 2], [3.45, 2.95, 0.32, 1]] as const).flatMap(([x, z, size, tone]): Piece[] => [
    limb([x, 0, z], [x, size, z], 0.026, '#79c9b4'), ...range(5).map((i) => ({ ...leaf(LEAF, '#8fe0cc', 0, i * 1.256, 0.4, size * 0.8), at: [x, 0.04, z] as Point })),
    ...glassRose([x, size, z], size, [['#a8d8ff', '#c9e8ff', '#d9c6ff'], ['#ffb8dc', '#ffd3ea', '#ffe6f4'], ['#ffe08f', '#ffecb8', '#ffd9a0']][tone]!, [0.45, 0, 0]),
  ]),
  ...cloudlet([-1.95, 0.1, -4.75], 0.55), ...cloudlet([-2.55, 0.05, -4.45], 0.4, '#ffeef6'), ...cloudlet([2.15, 0.1, -4.8], 0.58, '#ffeef6'), ...cloudlet([2.8, 0.05, -4.4], 0.42), ...cloudlet([-4.85, 0.06, -0.85], 0.45), ...cloudlet([4.85, 0.06, -0.85], 0.45, '#ffeef6'),
  ...(() => {
    const random = seededRandom(71)
    return range(46).flatMap((i): Piece[] => {
      const at = onCircle(0.4 + i * 0.126, 4.85 + random() * 0.6)
      return [limb(at, [at[0], 0.15, at[2]], 0.01, '#79c9a0'), ...range(5).map((n) => ({ ...leaf(PETAL, pick(RAINBOW, i), 0, n * 1.256, 0.3, 0.085), at: [at[0], 0.155, at[2]] as Point })), { shape: SMALL_BALL, color: '#fff6cf', size: 0.024, at: [at[0], 0.17, at[2]] }]
    })
  })(),
  // Clouds instead of a beach, with hearts here and there.
  ...range(34).flatMap((i): Piece[] => {
    const angle = 0.3 + (i / 34) * (TURN - 0.6)
    return cloudlet(onCircle(angle, shoreRadius(angle) - 0.05 - (i % 3) * 0.16, -0.34), 0.4 + (i % 4) * 0.07, i % 3 ? '#eaf2ff' : '#ffeef6')
  }),
  ...alongShore(9, (at, i) => heart([at[0], at[1] + 0.42, at[2]], 0.24, pick(RAINBOW, i)), 0.55),
])

const balloon = (colors: string[]) => bake([
    ...range(12).map((i): Piece => ({ shape: new SphereGeometry(1, 5, 16, (i / 12) * TURN, TURN / 12), color: pick(colors, i), size: [0.9, 1.02, 0.9], at: [0, 1.7, 0], shade: 0.2 })),
    { shape: CONE, color: GOLD, size: [0.42, 0.5, 0.42], at: [0, 0.75, 0], turn: [Math.PI, 0, 0] }, ...range(4).map((i) => limb(onCircle(i * 1.57 + 0.785, 0.2, 0.05), onCircle(i * 1.57 + 0.785, 0.36, 0.86), 0.012, '#a9744a')),
    box([0.42, 0.3, 0.42], '#c98a56', [0, -0.08, 0], undefined, 0.06), box([0.47, 0.06, 0.47], '#e3b07c', [0, 0.08, 0], undefined, 0.03),
    ...directions(30).filter((out) => Math.abs(out.y) < 0.2).map((out, i): Piece => ({ shape: SMALL_BALL, color: pick(['#ffffff', GOLD], i), size: 0.05, at: [out.x * 0.9, 1.7 + out.y * 0.5, out.z * 0.9] })),
])
const warmBalloon = balloon(['#ff8f9f', '#fff6ee', '#ffb878', '#fff6ee'])
const coolBalloon = balloon(['#8fd0ff', '#fff6ee', '#bda2ff', '#fff6ee'])

/** A hot-air balloon that floats up and down in the distance. */
function Balloon({ at, geometry }: { at: Point; geometry: BufferGeometry }) {
  const ref = useRef<Group>(null)
  useFrame(({ clock }) => {
    if (!ref.current) return
    const time = clock.elapsedTime * 0.35 + at[0]
    ref.current.position.set(at[0] + Math.sin(time * 0.6) * 0.8, at[1] + Math.sin(time) * 0.4, at[2])
    ref.current.rotation.set(0, time * 0.3, Math.sin(time * 1.3) * 0.04)
  })
  return <group ref={ref} position={at}><mesh geometry={geometry} material={bakedMaterial} /></group>
}

const postShape = bake([
  { shape: STICK, color: WHITE, size: [0.06, 0.56, 0.06], at: [0, 0.28, 0] }, { shape: STICK, color: GOLD, size: [0.07, 0.035, 0.07], at: [0, 0.5, 0] }, ...cloudlet([0, 0.64, 0], 0.155),
])
/** Every panel is a small rainbow. */
const panelShape = bake([
  ...RAINBOW.map((color, i): Piece => ({ shape: new TorusGeometry(PANEL_LENGTH * 0.42 - i * 0.045, 0.024, 6, 26, Math.PI), color, size: [1, 0.8, 1], at: [0, 0.05, 0], glow: 1.05, shade: 0.1 })),
])
