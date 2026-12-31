import { TorusGeometry } from 'three'
import { bake, BALL, box, CONE, LEAF, LONG_LEAF, pick, PILL, place, range, SMALL_BALL, STICK, THIN_STICK, type Piece } from './bake'
import { jetty, PANEL_LENGTH, rocks } from './common'
import { wheat } from './farmPlants'
import { Alive, barrel, door, flowerRing, IslandScene, pane } from './islandKit'
import { onCircle, type Point } from './layout'
import { bend, leaf, limb, RAY } from './plantParts'
import { alongShore, stonePath } from './scenery'
import { bush, tree } from './tree'

/** Level 11: a farm with a red barn, a windmill, a tractor and fields of gold. */
export default function Farm() {
  return (
    <IslandScene lawn={['#8fce5c', '#a5da70', '#bfe58a', '#7fc054']} house={barn} still={still} post={post} panel={panel} trees={[[apples, [-3.8, 0, -2.55]], [pears, [4.75, 0, -0.75]]]} floating={[[raft, 4.9, 8.1], [pads, -7.9, 5.4], [pads, 9.3, 1.4]]}
      drift={{ count: 70, colors: ['#ffe9a0', '#fff6d6', '#ffffff'], size: 70, speed: 0.12, sway: 0.8, shape: 'light', area: [15, 4, 15], floor: 0.2 }}>
      <Alive geometry={sails} at={[2.85, 2.05, -2.98]} move={(group, time) => { group.rotation.z = -time * 0.55 }} />
      {/* The scarecrow swings its arms in the wind. */}
      <Alive geometry={scarecrow} at={[-4.2, 0, 1.05]} turn={[0, 0.5, 0]} move={(group, time) => { group.rotation.z = Math.sin(time * 1.3) * 0.05 }} />
    </IslandScene>
  )
}

const RED = '#d9544d'
const TRIM = '#fff6ea'
const STRAW = ['#f0c75a', '#ffdc7d', '#e3b54a']

const barn = bake([
  box([1.95, 1.0, 1.25], RED, [0, 0.55, 0], undefined, 0.04), box([2.05, 0.12, 1.35], '#c9bdb4', [0, 0.05, 0], undefined, 0.03),
  ...range(17).map((i) => box([0.014, 0.98, 0.012], '#b8423f', [-0.92 + i * 0.115, 0.56, 0.628], undefined, 0.003)), ...[-1, 1].flatMap((side) => [0.63, -0.63].map((z) => box([0.09, 1.04, 0.09], TRIM, [side * 0.95, 0.57, z], undefined, 0.02))),
  // The gable is made of boards that get shorter.
  ...range(9).map((i) => box([1.86 * (1 - (i / 9) ** 1.35), 0.095, 1.2], RED, [0, 1.09 + i * 0.088, 0], undefined, 0.015)),
  ...[-1, 1].flatMap((side): Piece[] => [
    ...place([box([0.66, 0.07, 1.6], '#6f6a78', [0, 0, 0], undefined, 0.025), ...range(7).map((i) => box([0.67, 0.03, 0.05], '#85808e', [0, 0.045, -0.69 + i * 0.23], undefined, 0.012)), box([0.69, 0.1, 0.05], TRIM, [0, -0.01, 0.8], undefined, 0.02)], { at: [side * 0.82, 1.27, 0], turn: [0, 0, side * -0.95] }),
    ...place([box([0.72, 0.07, 1.6], '#6f6a78', [0, 0, 0], undefined, 0.025), ...range(7).map((i) => box([0.73, 0.03, 0.05], '#85808e', [0, 0.045, -0.69 + i * 0.23], undefined, 0.012)), box([0.74, 0.1, 0.05], TRIM, [0, -0.01, 0.8], undefined, 0.02)], { at: [side * 0.32, 1.72, 0], turn: [0, 0, side * -0.42] }),
  ]),
  // Big doors with white crosses.
  ...[-1, 1].flatMap((side) => place([box([0.42, 0.78, 0.05], '#c9463f', [0, 0.39, 0], undefined, 0.015), ...[0.03, 0.75].map((y) => box([0.42, 0.06, 0.03], TRIM, [0, y, 0.03], undefined, 0.01)), ...[-0.18, 0.18].map((x) => box([0.06, 0.76, 0.03], TRIM, [x, 0.39, 0.03], undefined, 0.01)), ...[-1, 1].map((d) => box([0.045, 0.78, 0.024], TRIM, [0, 0.39, 0.032], [0, 0, d * 0.44], 0.01))], { at: [side * 0.22, 0.1, 0.645] })),
  // Hay looks out of the loft.
  box([0.46, 0.4, 0.06], '#6f4636', [0, 1.36, 0.6], undefined, 0.02), box([0.56, 0.05, 0.07], TRIM, [0, 1.58, 0.61], undefined, 0.02), ...[-0.26, 0.26].map((x) => box([0.05, 0.44, 0.07], TRIM, [x, 1.36, 0.61], undefined, 0.02)), ...range(40).map((i): Piece => ({ ...leaf(LONG_LEAF, pick(STRAW, i), 0, i * 2.4, 0.1 + (i % 4) * 0.15, 0.17), at: [((i * 0.37) % 1 - 0.5) * 0.4, 1.19 + (i % 5) * 0.03, 0.64] })),
  ...pane([-0.68, 0.62, 0.64], [0.22, 0.26], TRIM), ...pane([0.68, 0.62, 0.64], [0.22, 0.26], TRIM),
  // The silo.
  { shape: STICK, color: '#d5dbe2', size: [0.36, 1.7, 0.36], at: [-1.28, 0.85, -0.3] }, ...range(6).map((i): Piece => ({ shape: new TorusGeometry(0.362, 0.018, 6, 30), color: '#b9c2cc', at: [-1.28, 0.2 + i * 0.28, -0.3], turn: [Math.PI / 2, 0, 0] })), { shape: BALL, color: RED, size: [0.4, 0.3, 0.4], at: [-1.28, 1.7, -0.3] }, { shape: BALL, color: TRIM, size: 0.05, at: [-1.28, 2.01, -0.3] },
  // A weather cock.
  { shape: THIN_STICK, color: '#5a5560', size: [0.013, 0.3, 0.013], at: [0, 2.02, 0.45] }, { shape: BALL, color: '#ffc94a', size: [0.03, 0.06, 0.1], at: [0, 2.2, 0.45], turn: [0, 0.8, 0] }, { shape: BALL, color: '#ffc94a', size: 0.035, at: [0.07, 2.27, 0.51] }, { shape: CONE, color: '#ffc94a', size: [0.012, 0.11, 0.05], at: [-0.07, 2.25, 0.39], turn: [0, 0.8, 0.0] },
])

const mill = ([x, y, z]: Point): Piece[] => place([
  { shape: STICK, color: '#cfc4ba', size: [0.5, 0.16, 0.5], at: [0, 0.07, 0] }, ...range(9).map((i): Piece => ({ shape: STICK, color: i % 2 ? '#fffaf0' : '#f7ecdd', size: [0.46 - i * 0.022, 0.2, 0.46 - i * 0.022], at: [0, 0.24 + i * 0.185, 0], shade: 0.35 })),
  { shape: CONE, color: '#4f8fc4', size: [0.38, 0.46, 0.38], at: [0, 2.1, 0] }, { shape: STICK, color: '#8a6248', size: [0.05, 0.3, 0.05], at: [0, 1.72, 0.32], turn: [Math.PI / 2, 0, 0] },
  ...door([0, 0.1, 0.455], [0.27, 0.42], '#4f8fc4', TRIM, true), ...pane([0, 1.05, 0.375], [0.17, 0.2], TRIM),
], { at: [x, y, z] })
const sails = bake([
  { shape: BALL, color: '#8a6248', size: [0.075, 0.075, 0.05] },
  ...range(4).flatMap((i) => place([box([0.035, 0.86, 0.03], '#a5795a', [0, 0.45, 0], undefined, 0.01), box([0.2, 0.62, 0.012], '#fffaf0', [0.11, 0.53, -0.005], undefined, 0.005), ...range(5).map((n) => box([0.22, 0.018, 0.02], '#c99a72', [0.105, 0.24 + n * 0.146, 0.005], undefined, 0.005))], { turn: [0, 0, i * 1.5708 + 0.4] })),
])

const straw = (at: Point, turn: Point, count: number, size = 0.13): Piece[] => range(count).map((i) => place([{ ...leaf(LONG_LEAF, pick(STRAW, i), 0, i * (6.283 / count), -0.1 + (i % 3) * 0.12, size) }], { at, turn })[0]!)
const scarecrow = bake([
  { shape: STICK, color: '#a5795a', size: [0.035, 1.1, 0.035], at: [0, 0.55, 0] }, { shape: STICK, color: '#a5795a', size: [0.028, 0.95, 0.028], at: [0, 0.82, 0], turn: [0, 0, Math.PI / 2] },
  { shape: BALL, color: '#5f94d4', size: [0.18, 0.25, 0.13], at: [0, 0.72, 0] }, ...[-1, 1].flatMap((side): Piece[] => [{ shape: PILL, color: '#5f94d4', size: [0.068, 0.09, 0.068], at: [side * 0.25, 0.82, 0], turn: [0, 0, Math.PI / 2] }, ...straw([side * 0.42, 0.82, 0], [0, 0, side * -1.57], 9)]), ...straw([0, 0.5, 0], [Math.PI, 0, 0], 12, 0.16),
  box([0.1, 0.1, 0.02], '#ffc94a', [0.05, 0.68, 0.125], [0, 0, 0.2], 0.01), box([0.09, 0.08, 0.02], '#ef7f6a', [-0.07, 0.6, 0.12], [0, 0, -0.2], 0.01), { shape: new TorusGeometry(0.1, 0.035, 8, 20), color: '#ef5f56', at: [0, 0.96, 0], turn: [Math.PI / 2, 0, 0] },
  { shape: BALL, color: '#f3d9a4', size: [0.165, 0.17, 0.155], at: [0, 1.12, 0] }, ...[-0.06, 0.06].map((x): Piece => ({ shape: SMALL_BALL, color: '#3b3038', size: [0.021, 0.026, 0.014], at: [x, 1.15, 0.145] })), { shape: CONE, color: '#ff8f3d', size: [0.02, 0.09, 0.02], at: [0, 1.11, 0.19], turn: [Math.PI / 2, 0, 0] }, ...bend([[-0.06, 1.055, 0.138], [0, 1.03, 0.142], [0.06, 1.055, 0.138]], 0.006, '#8a5f4a'), ...[-0.1, 0.1].map((x): Piece => ({ shape: SMALL_BALL, color: '#ff9f9a', size: [0.028, 0.018, 0.012], at: [x, 1.09, 0.125] })),
  ...straw([0, 1.23, 0], [0, 0, 0], 14, 0.2), { shape: STICK, color: '#e0ad4e', size: [0.3, 0.02, 0.28], at: [0, 1.24, 0] }, { shape: BALL, color: '#e0ad4e', size: [0.155, 0.17, 0.15], at: [0, 1.27, 0] }, { shape: STICK, color: '#ef5f56', size: [0.16, 0.04, 0.155], at: [0, 1.28, 0] },
])

const wheelAt = (at: Point, radius: number): Piece[] => place([{ shape: new TorusGeometry(radius * 0.74, radius * 0.27, 10, 26), color: '#4c4752', size: [1, 1, 1.25] }, { shape: STICK, color: '#ffc94a', size: [radius * 0.5, radius * 0.42, radius * 0.5], turn: [Math.PI / 2, 0, 0] }, ...range(12).map((i) => box([radius * 0.28, radius * 0.12, radius * 0.62], '#5d5763', [Math.cos(i * 0.5236) * radius * 0.98, Math.sin(i * 0.5236) * radius * 0.98, 0], [0, 0, i * 0.5236], 0.01))], { at, turn: [0, Math.PI / 2, 0] })
const tractor: Piece[] = place([
  box([0.36, 0.28, 0.62], '#4fa85a', [0, 0.46, 0.22], undefined, 0.07, 3), box([0.5, 0.2, 0.5], '#4fa85a', [0, 0.38, -0.28], undefined, 0.05, 2), ...[-1, 1].map((s): Piece => ({ shape: STICK, color: '#3f8f4c', size: [0.33, 0.13, 0.33], at: [s * 0.32, 0.38, -0.3], turn: [0, 0, Math.PI / 2] })),
  ...[-1, 1].flatMap((s) => [...wheelAt([s * 0.37, 0.31, -0.3], 0.31), ...wheelAt([s * 0.27, 0.19, 0.4], 0.19)]), ...range(5).map((i) => box([0.26, 0.02, 0.015], '#2f6f3d', [0, 0.37 + i * 0.045, 0.533], undefined, 0.005)), ...[-0.11, 0.11].map((x): Piece => ({ shape: BALL, color: '#fff2b8', size: [0.045, 0.045, 0.025], at: [x, 0.56, 0.53], glow: 1.15 })),
  { shape: STICK, color: '#5d5763', size: [0.025, 0.36, 0.025], at: [0.11, 0.74, 0.28] }, box([0.3, 0.07, 0.24], '#ffc94a', [0, 0.52, -0.3], undefined, 0.03), box([0.3, 0.24, 0.06], '#ffc94a', [0, 0.65, -0.42], undefined, 0.03), { shape: new TorusGeometry(0.1, 0.016, 6, 20), color: '#4c4752', at: [0, 0.72, -0.06], turn: [-0.9, 0, 0] }, limb([0, 0.6, 0.02], [0, 0.72, -0.06], 0.012, '#4c4752'),
], { at: [4.1, 0, 1.15], turn: [0, -0.65, 0], size: 0.95 })

const bale = (at: Point, size: number, turn: number): Piece[] => place([
  { shape: STICK, color: STRAW[0]!, size: [0.3, 0.42, 0.3], at: [0, 0.3, 0], turn: [Math.PI / 2, 0, 0] }, ...[-0.12, 0.12].map((z): Piece => ({ shape: new TorusGeometry(0.302, 0.012, 6, 28), color: '#c9704a', at: [0, 0.3, z] })), ...[-1, 1].flatMap((s) => range(3).map((i): Piece => ({ shape: new TorusGeometry(0.075 + i * 0.08, 0.017, 6, 24), color: STRAW[2]!, at: [0, 0.3, s * 0.211] }))),
  ...range(34).map((i): Piece => ({ ...leaf(LONG_LEAF, pick(STRAW, i), 0, i * 2.4, 0.1, 0.13), at: [Math.cos(i * 2.4) * 0.3, 0.3 + Math.sin(i * 2.4) * 0.3, ((i * 0.31) % 1 - 0.5) * 0.4] })),
], { at, size, turn: [0, turn, 0] })
const pumpkin = (at: Point, size: number): Piece[] => place([...range(8).map((i): Piece => ({ shape: BALL, color: pick(['#ff9f43', '#f78f35'], i), size: [0.17, 0.21, 0.17], at: [Math.cos(i * 0.785) * 0.13, 0.2, Math.sin(i * 0.785) * 0.13] })), limb([0, 0.36, 0], [0.04, 0.47, 0], 0.03, '#7a9a4a'), ...range(3).map((i) => leaf(LEAF, '#7fc05a', 0.38, i * 2.1, 0.2, 0.2))], { at, size })
const sunflower = (at: Point, tall: number, i: number): Piece[] => {
  const head: Point = [at[0], tall, at[2]]
  return [limb(at, head, 0.02, '#6fae4f'), ...range(3).map((n) => ({ ...leaf(LEAF, '#7fc05a', 0, n * 2.1 + i, 0.25, 0.23), at: [at[0], tall * (0.35 + n * 0.17), at[2]] as Point })), ...place([...range(13).map((n) => leaf(RAY, pick(['#ffc93d', '#ffd966'], n), 0, n * 0.483, 0.1, 0.2, 0.06)), { shape: BALL, color: '#7a5038', size: [0.085, 0.04, 0.085], at: [0, 0.02, 0] }, ...range(12).map((n): Piece => ({ shape: SMALL_BALL, color: '#a8744a', size: 0.013, at: [Math.cos(n * 2.4) * 0.018 * Math.sqrt(n), 0.055, Math.sin(n * 2.4) * 0.018 * Math.sqrt(n)] }))], { at: head, turn: [1.0, i * 0.4 - 0.4, 0] })]
}

const still = bake([
  ...jetty(), ...stonePath(['#e3d5c4', '#d2c2b2', '#efe4d6']), ...mill([2.85, 0, -3.35]), ...tractor,
  ...bale([-3.35, 0, 2.75], 1, 0.6), ...bale([-3.9, 0, 2.3], 0.85, 1.4), ...bale([3.55, 0, 2.75], 0.9, -0.5), ...pumpkin([-1.62, 0, -2.85], 0.75), ...pumpkin([-1.95, 0, -2.55], 0.55), ...pumpkin([1.65, 0, -2.75], 0.68),
  ...barrel([1.35, 0, -2.85], 0.75, ['#b9845c', '#a87450'], '#7d8894'), ...range(4).map((i): Piece => ({ shape: BALL, color: '#e8483f', size: 0.075, at: [1.35 + Math.cos(i * 1.57) * 0.08, 0.42, -2.85 + Math.sin(i * 1.57) * 0.08] })),
  // A little field of wheat behind the barn.
  ...range(7).flatMap((i) => place(wheat(true), { at: [-2.55 + (i % 4) * 0.36 - (i > 3 ? 0.15 : 0), 0, -4.35 - Math.floor(i / 4) * 0.34], size: 0.82, turn: [0, i, 0] })),
  ...range(9).flatMap((i) => sunflower(onCircle(3.55 + i * 0.11, 5.25 - (i % 2) * 0.22), 0.72 + (i % 3) * 0.13, i)), ...range(6).flatMap((i) => sunflower(onCircle(1.75 + i * 0.1, 5.3 - (i % 2) * 0.2), 0.7 + (i % 3) * 0.12, i + 3)),
  ...bush([-4.85, 0, -0.75], 0.8, '#ff8f9f', 3), ...rocks([4.4, 0, 2.55], 0.6, 5), ...flowerRing(['#ff7f8a', '#ffffff', '#ffd45e', '#7fb0f0'], '#6fae4f', { count: 40 }),
  ...alongShore(12, (at, i) => (i % 2 ? rocks(at, 0.75, i + 2) : range(6).flatMap((n) => { const x = at[0] + Math.cos(n * 2.4) * 0.12; const z = at[2] + Math.sin(n * 2.4) * 0.12; return [limb([x, at[1], z], [x * 1.01, at[1] + 0.5 + (n % 3) * 0.1, z], 0.011, '#8fb85a'), ...(n % 2 ? [{ shape: PILL, color: '#a8744a', size: [0.026, 0.045, 0.026], at: [x * 1.01, at[1] + 0.55 + (n % 3) * 0.1, z] } satisfies Piece] : [])] }))),
])

const apples = bake(tree(['#6fb956', '#84c966', '#9cd97c'], '#ef5048', 31))
const pears = bake(tree(['#8fc95a', '#a5d86e', '#bde58a'], '#ffd35e', 47))
const post = bake([box([0.11, 0.72, 0.11], '#ffffff', [0, 0.36, 0], undefined, 0.025), { shape: CONE, color: '#ffffff', size: [0.085, 0.12, 0.085], at: [0, 0.77, 0], turn: [0, Math.PI / 4, 0] }])
const panel = bake([...[0.2, 0.5].map((y) => box([PANEL_LENGTH, 0.07, 0.04], '#fffaf2', [0, y, 0], undefined, 0.015)), ...range(5).map((i) => box([0.1, 0.52, 0.03], '#ffffff', [(i - 2) * (PANEL_LENGTH / 5.3), 0.34, 0.032], undefined, 0.02))])
const pads = bake(range(4).flatMap((i): Piece[] => { const at: Point = [Math.cos(i * 1.8) * 0.4, 0, Math.sin(i * 1.8) * 0.36]; return [{ shape: STICK, color: pick(['#6fbf62', '#86d078'], i), size: [0.24 - i * 0.02, 0.018, 0.24 - i * 0.02], at }, ...(i % 2 ? [] : range(8).map((n) => ({ ...leaf(LEAF, pick(['#ffffff', '#ffe3ee'], n), 0, n * 0.785, 0.6, 0.17), at: [at[0], 0.02, at[2]] as Point })))] }))
const raft = bake([...range(5).map((i): Piece => ({ shape: STICK, color: pick(['#b9845c', '#c9956c'], i), size: [0.085, 1.0, 0.085], at: [(i - 2) * 0.165, 0, 0], turn: [Math.PI / 2, 0, 0] })), ...[-0.32, 0.32].map((z) => box([0.86, 0.04, 0.07], '#e3c9a4', [0, 0.09, z], undefined, 0.015)), ...barrel([0.12, 0.08, 0.05], 0.7, ['#e8eef2', '#d5dee5'], '#9fb0bd'), ...pumpkin([-0.24, 0.07, -0.05], 0.6)])
