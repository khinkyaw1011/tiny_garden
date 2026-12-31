import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import { ConeGeometry, SphereGeometry, TorusGeometry, type Group } from 'three'
import { BALL, bake, bakedMaterial, box, CONE, leafShape, MEDIUM_BALL, pick, PILL, place, range, SMALL_BALL, STICK, THIN_STICK, type Piece } from './bake'
import { Boat, Clouds, Fence, Floating, jetty, PANEL_LENGTH, rocks, Swaying } from './common'
import { clam, coralBranches, seaFlower } from './coralPlants'
import { isSmallDevice } from './device'
import { Drifting } from './Drifting'
import { Lawn } from './Land'
import { onCircle, WATER_LEVEL, type Point } from './layout'
import { bend, leaf, limb, TURN } from './plantParts'
import { alongShore, shoreRocks, stonePath } from './scenery'

/** The ninth island: a shell house, a lighthouse and corals in every colour. */
export default function Coral() {
  return (
    <group>
      <Lawn colors={LAWN} count={isSmallDevice() ? 7000 : 15000} />
      <mesh geometry={house} material={bakedMaterial} position={[0, 0, -3.65]} castShadow receiveShadow />
      <Fence post={postShape} panel={panelShape} />
      <mesh geometry={stillLife} material={bakedMaterial} castShadow receiveShadow />
      <mesh geometry={lighthouse} material={bakedMaterial} position={[-3.85, 0, -2.7]} castShadow receiveShadow />
      <LightBeam />
      <Swaying geometry={kelp} position={[3.55, 0, -2.95]} />
      <Swaying geometry={smallKelp} position={[4.75, 0, -1.2]} />
      <Boat />
      <Floating geometry={pinkJelly} position={[4.7, WATER_LEVEL + 0.25, 7.7]} />
      <Floating geometry={lilacJelly} position={[-7.6, WATER_LEVEL + 0.25, 5.4]} />
      <Floating geometry={blueJelly} position={[-8.8, WATER_LEVEL + 0.25, 3.6]} />
      <Fish />
      <Drifting count={isSmallDevice() ? 40 : 90} colors={['#ffffff', '#d9fbff', '#ffeefa']} size={110} speed={0.45} sway={0.25} shape="light" area={[17, 6, 17]} floor={-0.3} />
      <Clouds />
    </group>
  )
}

const LAWN = ['#5fcab2', '#7bd8c2', '#98e5d2', '#6fcfc4']
const CORAL = '#ff8b7b'
const PEARL = '#fff5ee'
const DOME = new SphereGeometry(1, 36, 14, 0, TURN, 0, Math.PI / 2)

/** A round house made from a giant scallop, with a spiral shell for a roof. */
const house = bake([
  { shape: STICK, color: '#ffe9d6', size: [1.22, 0.12, 0.98], at: [0, 0.05, 0] },
  { shape: DOME, color: '#ffb9c9', size: [1.02, 1.35, 0.82], at: [0, 0.08, 0], shade: 0.3 },
  // Ribs that run from the ground to the top.
  ...range(16).flatMap((i) => bend(range(7).map((n): Point => { const up = (n / 6) * Math.PI * 0.46; const angle = (i / 16) * TURN; return [Math.sin(angle) * Math.cos(up) * 1.02, 0.08 + Math.sin(up) * 1.35, Math.cos(angle) * Math.cos(up) * 0.82] }), 0.06, i % 2 ? '#ffd3dc' : '#ff9fb4')),
  // The spiral on top gets smaller and smaller.
  ...range(46).map((i): Piece => {
    const t = i / 45
    const reach = 0.36 * (1 - t) ** 1.1
    return { shape: BALL, color: pick(['#fff0e4', '#ffdcc9', '#ffc9b4'], i / 3), size: 0.26 * (1 - t * 0.8), at: [Math.cos(t * 19) * reach, 1.42 + t * 0.95, Math.sin(t * 19) * reach], shade: 0.25 }
  }),
  { shape: BALL, color: '#ffd45e', size: 0.075, at: [0, 2.42, 0], glow: 1.15 },
  // Door with a pearl above it.
  box([0.58, 0.68, 0.12], PEARL, [0, 0.44, 0.8], undefined, 0.05), { shape: BALL, color: PEARL, size: [0.29, 0.27, 0.06], at: [0, 0.78, 0.8] },
  box([0.44, 0.62, 0.1], '#3fa9b8', [0, 0.41, 0.83], undefined, 0.03), { shape: BALL, color: '#3fa9b8', size: [0.22, 0.21, 0.05], at: [0, 0.74, 0.83] },
  { shape: new TorusGeometry(0.1, 0.02, 8, 20), color: '#ffd45e', at: [0, 0.7, 0.885] }, { shape: BALL, color: '#c9f6ff', size: [0.09, 0.09, 0.02], at: [0, 0.7, 0.88], glow: 1.1 }, { shape: BALL, color: '#ffd45e', size: 0.03, at: [0.15, 0.4, 0.895] },
  { shape: BALL, color: '#ffffff', size: 0.105, at: [0, 1.12, 0.79], glow: 1.12 },
  ...[-1, 1].flatMap((side): Piece[] => [
    { shape: BALL, color: '#ffe9a8', size: [0.15, 0.15, 0.05], at: [side * 0.62, 0.72, 0.655], turn: [0, side * 0.65, 0], glow: 1.1 },
    { shape: new TorusGeometry(0.16, 0.034, 8, 22), color: PEARL, at: [side * 0.625, 0.72, 0.67], turn: [0, side * 0.65, 0] },
    ...coralBranches([side * 0.92, 0, 0.72], 0.55, side > 0 ? '#ffb84d' : '#b58cff', PEARL, 2, side), ...seaFlower([side * 0.55, 0, 1.0], 0.19, '#ff9ec4', '#fff0a6', true),
  ]),
  ...range(9).map((i): Piece => ({ shape: SMALL_BALL, color: pick([PEARL, '#ffd0dc', '#cfeee8'], i), size: [0.075, 0.045, 0.06], at: [(i - 4) * 0.13, 0.05, 1.08 + (i % 2) * 0.07] })),
])

const lighthouse = bake([
  ...rocks([0, 0, 0], 1.9, 3, ['#e6cfc6', '#d8bdb4', '#f2dfd6']),
  ...range(8).map((i): Piece => ({ shape: STICK, color: i % 2 ? CORAL : '#fffaf4', size: [0.42 - i * 0.022, 0.3, 0.42 - i * 0.022], at: [0, 0.3 + i * 0.295, 0], shade: 0.25 })),
  { shape: STICK, color: '#3f8fa4', size: [0.4, 0.07, 0.4], at: [0, 2.56, 0] },
  ...range(12).map((i): Piece => ({ shape: PILL, color: '#fffaf4', size: [0.016, 0.055, 0.016], at: [Math.cos(i * 0.5236) * 0.37, 2.67, Math.sin(i * 0.5236) * 0.37] })), { shape: new TorusGeometry(0.37, 0.016, 6, 28), color: '#fffaf4', at: [0, 2.77, 0], turn: [Math.PI / 2, 0, 0] },
  { shape: STICK, color: '#fff0a6', size: [0.2, 0.36, 0.2], at: [0, 2.77, 0], glow: 1.35 },
  ...range(6).map((i): Piece => ({ shape: PILL, color: '#3f8fa4', size: [0.017, 0.09, 0.017], at: [Math.cos(i * 1.047) * 0.21, 2.77, Math.sin(i * 1.047) * 0.21] })),
  { shape: CONE, color: '#3f8fa4', size: [0.33, 0.34, 0.33], at: [0, 3.12, 0] }, { shape: BALL, color: '#ffd45e', size: 0.065, at: [0, 3.32, 0] },
  box([0.24, 0.42, 0.08], '#3f8fa4', [0.0, 0.46, 0.4], undefined, 0.03), { shape: BALL, color: '#3f8fa4', size: [0.12, 0.1, 0.04], at: [0, 0.67, 0.4] },
  ...[1.18, 1.78].map((y): Piece => ({ shape: BALL, color: '#ffe9a8', size: [0.07, 0.1, 0.03], at: [0, y, 0.4 - (y - 1) * 0.07], glow: 1.15 })),
])

const beam = bake([-1, 1].map((side): Piece => ({ shape: new ConeGeometry(1, 1, 16, 1, true), color: '#fffbe0', size: [0.22, 1.5, 0.22], at: [side * 0.95, 0, 0], turn: [0, 0, side * (Math.PI / 2)], glow: 1.1, shade: 0 })))
/** The light of the lighthouse goes slowly round. */
function LightBeam() {
  const ref = useRef<Group>(null)
  useFrame(({ clock }) => { if (ref.current) ref.current.rotation.y = clock.elapsedTime * 0.5 })
  return (
    <group ref={ref} position={[-3.85, 2.78, -2.7]}>
      <mesh geometry={beam}><meshBasicMaterial color="#fff6c4" transparent opacity={0.28} depthWrite={false} /></mesh>
    </group>
  )
}

const BLADE = leafShape({ width: 0.34, droop: 0.12, fold: 0.12, steps: 4, point: 0.9 })
/** A bunch of kelp as tall as a tree. */
const kelpBunch = (height: number, stems: number): Piece[] => range(stems).flatMap((i): Piece[] => {
  const angle = i * 2.4
  const tall = height * (1 - (i % 4) * 0.13)
  const spot = (t: number): Point => [Math.cos(angle) * (0.12 + t * 0.32) + Math.sin(t * 5 + i) * 0.13 * t, tall * t, Math.sin(angle) * (0.12 + t * 0.32)]
  const greens = pick([['#2fae8a', '#58cba4'], ['#5fbf5a', '#8dda74'], ['#1f9a8d', '#4cc2b0']], i)
  const leaves = Math.round(tall * 9)
  return [
    ...bend(range(10).map((n) => spot(n / 9)), 0.04, greens[0]!),
    ...range(leaves).flatMap((n): Piece[] => { const t = 0.08 + (n / leaves) * 0.92; return [{ shape: BLADE, color: greens[n % 2]!, at: spot(t), turn: [0, angle + n * 2.2, 0.6], size: 0.52 * (1.15 - t * 0.5) }, ...(n % 4 === 1 ? [{ shape: MEDIUM_BALL, color: '#ffd45e', size: 0.055, at: spot(t) } satisfies Piece] : [])] }),
  ]
})
const kelp = bake([...kelpBunch(2.9, 8), ...rocks([0, 0, 0], 1.1, 4, ['#e6cfc6', '#d8bdb4', '#f2dfd6'])])
const smallKelp = bake([...kelpBunch(1.6, 6), ...coralBranches([0.5, 0, 0.45], 1.0, '#ff7a6b', PEARL, 3, 1)])

const starfish = (at: Point, size: number, color: string, turn: number): Piece[] => [
  ...range(5).flatMap((arm): Piece[] => { const angle = turn + (arm / 5) * TURN; return bend([at, [at[0] + Math.sin(angle) * size, at[1], at[2] + Math.cos(angle) * size]], size * 0.27, color).concat({ shape: SMALL_BALL, color, size: size * 0.24, at: [at[0] + Math.sin(angle) * size, at[1], at[2] + Math.cos(angle) * size] }) }),
  { shape: BALL, color, size: [size * 0.4, size * 0.26, size * 0.4], at }, ...range(5).map((arm): Piece => ({ shape: SMALL_BALL, color: '#fff3d6', size: size * 0.08, at: [at[0] + Math.sin(turn + (arm / 5) * TURN) * size * 0.45, at[1] + size * 0.23, at[2] + Math.cos(turn + (arm / 5) * TURN) * size * 0.45] })),
]

const stillLife = bake([
  ...jetty({ planks: ['#f0dcc8', '#e3cbb4', '#fae9d8'], beam: '#c9a78f', post: '#dcb9a2', cap: CORAL }),
  ...stonePath(['#ffd9cc', '#ffe6da', '#f7c9bd'], '#fff6ee'),
  // Corals by the house and along the fence.
  ...coralBranches([-1.95, 0, -4.7], 1.05, '#ffb84d', PEARL, 3, 2), ...coralBranches([2.15, 0, -4.75], 1.1, '#ff8fc0', PEARL, 3, 4), ...coralBranches([-4.8, 0, -1.0], 0.95, '#b58cff', PEARL, 3, 1), ...coralBranches([2.75, 0, -4.3], 0.65, '#7bd0ff', PEARL, 2, 3),
  // A treasure chest full of gold.
  ...place([
    box([0.92, 0.42, 0.58], '#a9683f', [0, 0.22, 0], undefined, 0.04), ...[-0.34, 0.34].map((x) => box([0.09, 0.45, 0.62], '#ffcf5a', [x, 0.22, 0], undefined, 0.02)),
    ...place([box([0.92, 0.16, 0.58], '#b97548', [0, 0.06, 0.28], undefined, 0.06), ...[-0.34, 0.34].map((x) => box([0.09, 0.19, 0.62], '#ffcf5a', [x, 0.06, 0.28], undefined, 0.02))], { at: [0, 0.43, -0.28], turn: [-0.95, 0, 0] }),
    ...range(30).map((i): Piece => ({ shape: STICK, color: pick(['#ffd45e', '#ffe28a', '#ffc53d'], i), size: [0.075, 0.018, 0.075], at: [Math.cos(i * 2.4) * (0.05 + (i % 7) * 0.05), 0.44 + (1 - (i % 7) / 7) * 0.12, Math.sin(i * 2.4) * (0.03 + (i % 5) * 0.035)], turn: [i * 0.5, 0, i * 0.3], glow: 1.05 })),
    ...[['#ff6b8a', -0.18, 0.12], ['#6fd3ff', 0.16, 0.06], ['#b58cff', 0.02, 0.18]].map(([color, x, z]): Piece => ({ shape: MEDIUM_BALL, color: color as string, size: 0.06, at: [x as number, 0.56, z as number], glow: 1.15 })),
    box([0.13, 0.15, 0.05], '#ffcf5a', [0, 0.36, 0.3], undefined, 0.02),
  ], { at: [4.1, 0, 0.75], turn: [0, -0.8, 0] }),
  ...range(7).map((i): Piece => ({ shape: STICK, color: '#ffd45e', size: [0.07, 0.018, 0.07], at: [3.55 + Math.cos(i * 2.4) * (0.1 + i * 0.05), 0.02, 1.35 + Math.sin(i * 2.4) * (0.1 + i * 0.04)], turn: [0.1, i, 0] })),
  // A giant clam, an anchor and sea flowers.
  ...clam([-4.15, 0, 0.75], 0.62, 0.85, '#b9a2ff', true),
  ...place([
    limb([0, 0, 0], [0, 1.0, 0], 0.055, '#7f9bb0'), { shape: new TorusGeometry(0.12, 0.035, 8, 20), color: '#7f9bb0', at: [0, 1.1, 0] }, limb([-0.26, 0.82, 0], [0.26, 0.82, 0], 0.04, '#7f9bb0'),
    { shape: new TorusGeometry(0.42, 0.055, 8, 24, Math.PI), color: '#7f9bb0', at: [0, 0.42, 0], turn: [0, 0, Math.PI] }, ...[-1, 1].map((side): Piece => ({ shape: CONE, color: '#7f9bb0', size: [0.12, 0.2, 0.06], at: [side * 0.42, 0.5, 0] })),
    ...range(16).map((i): Piece => ({ shape: SMALL_BALL, color: '#f3e3c3', size: 0.034, at: [0.05 + Math.sin(i * 0.5) * 0.09, 1.0 - i * 0.06, 0.07] })),
  ], { at: [3.8, 0.02, 2.7], turn: [-0.12, -0.5, 0.22] }),
  ...seaFlower([-3.85, 0, 2.35], 0.55, '#ff9ec4', '#fff0a6', true), ...seaFlower([-3.3, 0, 3.0], 0.36, '#ffb37a', '#fff3d6', true), ...seaFlower([-4.35, 0, 2.95], 0.3, '#8fd8ff', '#ffffff', true),
  ...range(18).flatMap((i): Piece[] => {
    const at = onCircle(0.42 + i * 0.315, 5.0 + (i % 3) * 0.25)
    return i % 3 === 0 ? coralBranches(at, 0.42, pick([CORAL, '#ffb84d', '#b58cff', '#ff8fc0'], i / 3), PEARL, 2, i) : i % 3 === 1 ? starfish([at[0], 0.03, at[2]], 0.13, pick(['#ffa45c', '#ff8fa8'], i), i) : range(6).map((n) => ({ ...leaf(BLADE, pick(['#2fae8a', '#58cba4'], n), 0, n * 1.05, 1.1, 0.34), at }))
  }),
  ...alongShore(24, (at, i) => i % 3 === 0 ? starfish(at, 0.15, pick(['#ff8fa8', '#ffa45c', '#c9a4ff'], i / 3), i) : i % 3 === 1 ? clam([at[0], at[1] - 0.02, at[2]], 0.13, 0.3, pick(['#ffc4d8', '#ffe0b8', '#c9dcff'], i), false) : [{ shape: BALL, color: pick([PEARL, '#ffd9e4'], i), size: 0.07, at: [at[0], at[1] + 0.05, at[2]] }]),
  ...shoreRocks(['#e0c4bb', '#d2b0a8', '#eed8cf']),
])

/** A jellyfish that drifts at the surface. */
const jellyfish = (color: string) => bake([
    { shape: DOME, color, size: [0.42, 0.36, 0.42], glow: 1.1, shade: 0.2 }, { shape: new TorusGeometry(0.4, 0.05, 8, 26), color: '#ffffff', at: [0, 0.01, 0], turn: [Math.PI / 2, 0, 0] },
    ...range(9).flatMap((i) => bend([onCircle(i * 0.7, 0.3), onCircle(i * 0.7 + 0.2, 0.34, -0.18), onCircle(i * 0.7, 0.28, -0.4)], 0.026, '#ffffff')),
    ...[-1, 1].map((side): Piece => ({ shape: SMALL_BALL, color: '#3b3038', size: 0.034, at: [side * 0.12, 0.13, 0.385] })), { shape: new TorusGeometry(0.05, 0.012, 6, 12, Math.PI), color: '#3b3038', at: [0, 0.09, 0.4], turn: [0, 0, Math.PI] },
])
const [pinkJelly, lilacJelly, blueJelly] = [jellyfish('#ffb3d6'), jellyfish('#b9b0ff'), jellyfish('#9fe6f0')]

const FIN = leafShape({ width: 0.8, droop: 0, fold: 0, steps: 4, point: 0.8 })
const fishShapes = [['#ff9a4d', '#ffffff'], ['#5fc4ff', '#ffe27a'], ['#ff7fa8', '#fff0d2']].map(([main, stripe]) => bake([
  { shape: BALL, color: main!, size: [0.075, 0.12, 0.2], shade: 0.15 }, ...[-0.05, 0.075].map((z): Piece => ({ shape: BALL, color: stripe!, size: [0.078, 0.118 - Math.abs(z) * 0.25, 0.02], at: [0, 0, z] })),
  ...[0.5, -0.5].map((tilt): Piece => ({ shape: FIN, color: main!, size: 0.2, at: [0, 0, -0.17], turn: [Math.PI / 2, Math.PI / 2 + tilt, 0] })),
  ...[-1, 1].map((side): Piece => ({ shape: SMALL_BALL, color: '#3b3038', size: 0.02, at: [side * 0.06, 0.03, 0.13] })), { shape: THIN_STICK, color: stripe!, size: [0.01, 0.1, 0.05], at: [0, 0.12, -0.01] },
]))
/** Little fish that jump out of the water around the island. */
function Fish() {
  const ref = useRef<Group>(null)
  useFrame(({ clock }) => ref.current?.children.forEach((fish, i) => {
    const time = clock.elapsedTime * 0.42 + i * 0.37
    const t = time % 1
    const angle = Math.floor(time) * 1.9 + i * 1.3 + t * 0.16
    const radius = 9.2 + (i % 3) * 0.5
    const up = Math.sin(t * Math.PI * 2)
    fish.visible = t < 0.5
    fish.position.set(Math.sin(angle) * radius, WATER_LEVEL - 0.1 + up * 0.95, Math.cos(angle) * radius)
    fish.rotation.set(-Math.cos(t * Math.PI * 2) * 0.9, angle + Math.PI / 2, 0, 'YXZ')
  }))
  return <group ref={ref}>{range(6).map((i) => <mesh key={i} geometry={fishShapes[i % 3]} material={bakedMaterial} scale={1.5} castShadow />)}</group>
}

const postShape = bake([
  ...coralBranches([0, 0, 0], 0.62, '#ff9f8f', PEARL, 1, 0.4), { shape: STICK, color: '#ff9f8f', size: [0.062, 0.6, 0.062], at: [0, 0.29, 0] }, { shape: BALL, color: PEARL, size: 0.085, at: [0, 0.65, 0], glow: 1.05 },
])
const panelShape = bake([0.56, 0.3].flatMap((y) => {
  const spot = (t: number): Point => [(t - 0.5) * PANEL_LENGTH, y - 0.13 * (1 - 4 * (t - 0.5) ** 2), 0]
  return [...bend(range(7).map((i) => spot(i / 6)), 0.018, '#f3e3c3'), ...range(9).map((i): Piece => ({ shape: MEDIUM_BALL, color: pick([PEARL, '#ffd3e2', '#d3f3ee'], i), size: 0.042, at: spot((i + 0.5) / 9) }))]
}))
