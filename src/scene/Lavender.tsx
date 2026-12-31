import { TorusGeometry } from 'three'
import { bake, BALL, box, CONE, LEAF, leafyBall, MEDIUM_BALL, pick, place, range, seededRandom, STICK, type Piece } from './bake'
import { jetty, PANEL_LENGTH, rocks } from './common'
import { Alive, door, dusted, flowerRing, IslandScene, pane, steps, tiles } from './islandKit'
import { bell, lavenderSpike } from './lavenderPlants'
import type { Point } from './layout'
import { bend, leaf, limb } from './plantParts'
import { alongShore, stonePath } from './scenery'
import { bush, tree } from './tree'

/** Level 16: rows of lavender, a stone cottage, beehives and a hot-air balloon. */
export default function Lavender() {
  return (
    <IslandScene lawn={['#a5cf82', '#b9dc96', '#92bf74', '#cde6ac', '#bfb0e8']} house={cottage} still={still} post={post} panel={panel} trees={[[lilac, [-3.8, 0, -2.5]], [cypress(0), [3.35, 0, -3.35]], [cypress(1), [4.05, 0, -2.75]], [smallLilac, [4.85, 0, -0.45]]]} floating={[[flowers, 4.9, 8.1], [flowers, -7.9, 5.4], [flowers, 9.3, 1.4]]}
      drift={{ count: 90, colors: ['#c9b8fa', '#ffffff', '#ffe9a8'], size: 80, speed: 0.12, sway: 0.8, shape: 'light', area: [15, 4, 15], floor: 0.2 }}>
      <Alive geometry={balloon} at={[-8.3, 0.7, -3.4]} size={0.92} move={(group, time) => { group.position.set(Math.sin(time * 0.13) * 0.8, Math.sin(time * 0.5) * 0.22, 0); group.rotation.z = Math.sin(time * 0.6) * 0.03 }} />
    </IslandScene>
  )
}

const STONE = ['#f2e4d0', '#e6d4be', '#f8eedf', '#dcc9b4']
const TILE = ['#e08a66', '#d17856', '#eca07c', '#c96f52']
const VIOLET = '#9a7fe0'
const LILAC = ['#c3aaf2', '#b196ea', '#d9c6fa']

/** Climbing flowers. */
const climbing = (points: Point[], colors: string[], seed: number): Piece[] => { const random = seededRandom(seed); return points.flatMap((at) => [...leafyBall(at, 0.14, ['#7fb86a', '#93c97c'], 12, random, 0.1), ...range(7).map((): Piece => ({ shape: MEDIUM_BALL, color: pick(colors, random() * 3), size: 0.035 + random() * 0.02, at: [at[0] + (random() - 0.5) * 0.25, at[1] + (random() - 0.5) * 0.25, at[2] + 0.09 + random() * 0.05] }))]) }
const cottage = bake([
  box([1.95, 1.0, 1.25], STONE[0]!, [0, 0.55, 0], undefined, 0.04), box([2.05, 0.12, 1.35], '#c9b8a8', [0, 0.05, 0], undefined, 0.03), ...range(38).map((i) => box([0.17 + (i % 3) * 0.04, 0.09, 0.03], pick(STONE, i * 3 + 1), [-0.86 + ((i * 0.618) % 1) * 1.72, 0.16 + ((i * 0.383) % 1) * 0.82, 0.622], undefined, 0.02)),
  ...range(9).map((i) => box([0.09, 0.115 , 1.25 * (1 - i / 9.4)], STONE[1]!, [0.93, 1.09 + i * 0.075, 0], undefined, 0.01)), ...range(9).map((i) => box([0.09, 0.115, 1.25 * (1 - i / 9.4)], STONE[1]!, [-0.93, 1.09 + i * 0.075, 0], undefined, 0.01)),
  ...[1, -1].flatMap((s) => [...place([box([2.2, 0.07, 1.12], TILE[1]!, [0, 0, 0], undefined, 0.02)], { at: [0, 1.38, s * 0.4], turn: [s * 0.78, 0, 0] }), ...place(tiles([0, 0, 0], 2.2, 1.1, 0.78, TILE), { at: [0, 1.06, s * 0.79], turn: [0, s > 0 ? 0 : Math.PI, 0] })]), { shape: STICK, color: TILE[3]!, size: [0.055, 2.26, 0.055], at: [0, 1.79, 0], turn: [0, 0, Math.PI / 2] },
  ...door([0, 0.1, 0.635], [0.38, 0.52], VIOLET, '#fffaf2', true), ...[-0.62, 0.62].flatMap((x) => [...pane([x, 0.62, 0.635], [0.26, 0.34], '#fffaf2'), ...[-1, 1].flatMap((s) => [box([0.12, 0.38, 0.03], LILAC[0]!, [x + s * 0.23, 0.62, 0.655], undefined, 0.012), ...range(5).map((i) => box([0.09, 0.012, 0.01], VIOLET, [x + s * 0.23, 0.5 + i * 0.06, 0.674], undefined, 0.003))]), box([0.36, 0.1, 0.12], '#c98562', [x, 0.38, 0.71], undefined, 0.02), ...range(9).flatMap((i) => lavenderSpike([x - 0.14 + i * 0.035, 0.42, 0.71], [x - 0.16 + i * 0.04, 0.52 + (i % 2) * 0.03, 0.72], 0.055, true))]),
  box([0.24, 0.62, 0.24], STONE[1]!, [0.6, 1.8, -0.25], undefined, 0.02), box([0.3, 0.07, 0.3], '#c9b8a8', [0.6, 2.12, -0.25], undefined, 0.02), ...climbing([[-0.36, 0.3, 0.64], [-0.38, 0.6, 0.64], [-0.3, 0.88, 0.65], [-0.05, 1.0, 0.66], [0.24, 0.93, 0.65]], ['#b196ea', '#d9c6fa', '#ffffff'], 5), ...steps(0.94, 0.56, ['#dcc9b4', '#e6d4be']),
])
const lilac = bake(tree(['#b9a0ee', '#c9b4f6', '#a78be2', '#dccbfb'], '#ffffff', 31))
const smallLilac = bake(place(tree(['#d9b3ee', '#e6c9f6', '#c99fe4'], '#ffffff', 13), { size: 0.72 }))
const cypressShapes = [2.35, 1.85].map((tall, n) => { const random = seededRandom(n + 40); return bake([{ shape: STICK, color: '#94705a', size: [0.07, 0.3, 0.07], at: [0, 0.14, 0] }, ...range(9).flatMap((i) => { const t = i / 8; const r = 0.3 * Math.sin(Math.PI * (0.16 + t * 0.8)) + 0.05; return leafyBall([0, 0.3 + t * (tall - 0.45), 0], [r, 0.2, r], ['#5f9a72', '#72ad82', '#528a66'], 34, random, 0.13) })]) })
const cypress = (i: number) => cypressShapes[i]!

const hive = (at: Point, color: string): Piece[] => place([...[-1, 1].flatMap((x) => [-1, 1].map((z) => box([0.05, 0.16, 0.05], '#a5795a', [x * 0.17, 0.08, z * 0.15], undefined, 0.01))), box([0.46, 0.2, 0.42], color, [0, 0.26, 0], undefined, 0.02), box([0.46, 0.18, 0.42], '#fffaf2', [0, 0.46, 0], undefined, 0.02), box([0.54, 0.07, 0.5], '#b9a48c', [0, 0.59, 0], undefined, 0.02), box([0.2, 0.03, 0.03], '#5a4650', [0, 0.2, 0.21], undefined, 0.01), ...range(3).map((i): Piece => ({ shape: MEDIUM_BALL, color: '#ffc93d', size: [0.028, 0.022, 0.022], at: [-0.13 + i * 0.16, 0.36 + (i % 2) * 0.2, 0.26 + i * 0.03] }))], { at, turn: [0, 0.35, 0] })
/** A bicycle with a basket full of flowers. */
const bike: Piece[] = place([
  ...[-0.36, 0.36].flatMap((x): Piece[] => [{ shape: new TorusGeometry(0.22, 0.022, 8, 30), color: '#5a4f66', at: [x, 0.24, 0] }, ...range(8).map((i) => limb([x, 0.24, 0], [x + Math.cos(i * 0.785) * 0.21, 0.24 + Math.sin(i * 0.785) * 0.21, 0], 0.004, '#dfe4ea'))]),
  ...([[[-0.36, 0.24, 0], [-0.12, 0.56, 0]], [[-0.36, 0.24, 0], [0, 0.24, 0]], [[0, 0.24, 0], [-0.12, 0.56, 0]], [[0, 0.24, 0], [0.26, 0.55, 0]], [[-0.12, 0.54, 0], [0.26, 0.55, 0]], [[0.36, 0.24, 0], [0.24, 0.68, 0]]] as [Point, Point][]).map(([a, b]) => limb(a, b, 0.018, VIOLET)), { shape: BALL, color: '#a5795a', size: [0.1, 0.03, 0.06], at: [-0.14, 0.62, 0] }, limb([-0.12, 0.56, 0], [-0.13, 0.61, 0], 0.014, '#dfe4ea'), ...bend([[0.16, 0.72, 0.15], [0.24, 0.7, 0.04], [0.24, 0.7, -0.04], [0.16, 0.72, -0.15]], 0.014, '#dfe4ea'), limb([0, 0.24, 0.03], [0.05, 0.15, 0.08], 0.012, '#5a4f66'),
  box([0.2, 0.16, 0.26], '#d9ac74', [0.39, 0.6, 0], undefined, 0.03), ...range(13).flatMap((i) => lavenderSpike([0.33 + (i % 4) * 0.04, 0.66, -0.09 + (i % 5) * 0.045], [0.32 + (i % 4) * 0.045, 0.78 + (i % 3) * 0.04, -0.11 + (i % 5) * 0.055], 0.075, true)),
], { at: [4.05, 0, 1.2], turn: [0, -0.5, 0.04], size: 1.15 })
const table: Piece[] = place([
  { shape: STICK, color: '#fffaf2', size: [0.36, 0.03, 0.36], at: [0, 0.46, 0] }, limb([0, 0, 0], [0, 0.46, 0], 0.03, '#e6dcf0'), { shape: STICK, color: '#e6dcf0', size: [0.17, 0.03, 0.17], at: [0, 0.02, 0] }, { shape: BALL, color: LILAC[2]!, size: [0.1, 0.09, 0.1], at: [-0.08, 0.55, 0] }, ...bend([[0.01, 0.53, 0], [0.07, 0.56, 0], [0.09, 0.62, 0]], 0.016, LILAC[2]!), { shape: new TorusGeometry(0.045, 0.012, 6, 14), color: LILAC[2]!, at: [-0.19, 0.55, 0] }, { shape: MEDIUM_BALL, color: VIOLET, size: 0.02, at: [-0.08, 0.65, 0] }, ...[[0.14, 0.17], [0.2, -0.1]].map(([x, z]): Piece => ({ shape: STICK, color: '#ffffff', size: [0.04, 0.05, 0.04], at: [x!, 0.5, z!] })),
  ...[-1, 1].flatMap((s): Piece[] => place([{ shape: STICK, color: LILAC[0]!, size: [0.17, 0.04, 0.17], at: [0, 0.29, 0] }, ...range(4).map((i) => limb([Math.cos(i * 1.57 + 0.78) * 0.13, 0.28, Math.sin(i * 1.57 + 0.78) * 0.13], [Math.cos(i * 1.57 + 0.78) * 0.15, 0, Math.sin(i * 1.57 + 0.78) * 0.15], 0.012, '#fffaf2')), { shape: new TorusGeometry(0.14, 0.014, 6, 16, Math.PI), color: '#fffaf2', at: [0, 0.32, -0.14], size: [1, 1.7, 1] }], { at: [s * 0.56, 0, 0], turn: [0, -s * 1.4, 0] })),
], { at: [-4.15, 0, 1.1], turn: [0, 0.4, 0] })
/** Long rows on both sides behind the house. */
const row = (x: number, z: number, count: number, turn: number): Piece[] => place(range(count).flatMap((i) => [{ shape: MEDIUM_BALL, color: '#8fb88a', size: [0.16, 0.13, 0.15], at: [i * 0.27, 0.08, 0] } satisfies Piece, ...range(9).flatMap((n) => { const a = n * 2.4; const r = 0.035 * n ** 0.5 * 1.6; return lavenderSpike([i * 0.27 + Math.cos(a) * r * 0.5, 0.12, Math.sin(a) * r * 0.5], [i * 0.27 + Math.cos(a) * r * 1.5, 0.34 - r * 0.4, Math.sin(a) * r * 1.5], 0.085, true) })]), { at: [x, 0, z], turn: [0, turn, 0] })

const still = bake([
  ...jetty({ planks: ['#d9c4b4', '#cdb6a6', '#e6d4c6'], beam: '#a58a7a', post: '#c3aaf2', cap: '#fffaf2' }), ...stonePath(['#eee4f4', '#dfd2ea', '#f8f0fb']), ...bike, ...table, ...hive([-1.65, 0, -2.7], LILAC[0]!), ...hive([1.62, 0, -2.75], '#ffd98a'),
  ...row(-2.75, -4.05, 5, 0.05), ...row(-2.35, -4.5, 5, 0.05), ...row(1.35, -4.45, 6, -0.05), ...row(1.35, -4.05, 4, -0.05), ...row(-5.05, -0.2, 3, -1.25), ...row(-4.1, 2.75, 5, -0.55), ...row(2.85, 3.15, 5, 0.6), ...bush([4.5, 0, 2.45], 0.5, '#ffffff', 5, ['#8fb88a', '#a3c99c', '#b9dab0']),
  ...range(5).flatMap((i): Piece[] => { const at: Point = [-4.75 + i * 0.09, 0, -1.35 + i * 0.16]; return [limb(at, [at[0], 0.4 + (i % 2) * 0.1, at[2]], 0.012, '#8fb88a'), ...bell([at[0] + 0.04, 0.4 + (i % 2) * 0.1, at[2] + 0.03], 0.15, '#8fa9ff', [0.3, 0, 0.3])] }),
  ...flowerRing(['#c9b8fa', '#ffffff', '#ffb8d9', '#a98fe8'], '#8fb88a', { count: 48 }), ...alongShore(12, (at, i) => (i % 2 ? rocks(at, 0.8, i + 3, ['#e0d6ea', '#cdc0dc', '#efe8f5']) : row(at[0], at[2], 1, 0))),
])
/** The balloon in the sky. */
const balloon = bake([
  ...range(4).map((i): Piece => ({ shape: BALL, color: pick(['#b196ea', '#ffb8d0'], i), size: [0.26, 0.97, 0.86], at: [0, 1.57, 0], turn: [0, i * 0.7854, 0] })), { shape: BALL, color: '#fff6fb', size: [0.8, 0.94, 0.8], at: [0, 1.57, 0] }, { shape: CONE, color: '#d9c6fa', size: [0.5, 0.62, 0.5], at: [0, 0.68, 0], turn: [Math.PI, 0, 0] },
  ...range(4).map((i) => limb([Math.cos(i * 1.57 + 0.785) * 0.4, 0.86, Math.sin(i * 1.57 + 0.785) * 0.4], [Math.cos(i * 1.57 + 0.785) * 0.17, 0.12, Math.sin(i * 1.57 + 0.785) * 0.17], 0.01, '#a5795a')), box([0.34, 0.26, 0.34], '#d9ac74', [0, 0, 0], undefined, 0.05), box([0.38, 0.05, 0.38], '#b98a5a', [0, 0.13, 0], undefined, 0.02), { shape: BALL, color: '#ffb84d', size: [0.05, 0.09, 0.05], at: [0, 0.34, 0], glow: 1.4 }, ...dusted([0, 1.57, 0], [0.84, 0.99, 0.84], ['#ffe9a8'], 26, 0.03),
])
const post = bake([box([0.1, 0.66, 0.1], '#fffaf2', [0, 0.33, 0], undefined, 0.025), { shape: BALL, color: '#c3aaf2', size: 0.075, at: [0, 0.71, 0] }])
const panel = bake([...[0.16, 0.44].map((y) => box([PANEL_LENGTH, 0.05, 0.035], '#fffaf2', [0, y, 0], undefined, 0.012)), ...range(6).flatMap((i): Piece[] => { const x = (i - 2.5) * (PANEL_LENGTH / 6.3); const h = 0.44 + Math.abs(i - 2.5) * 0.045; return [box([0.09, h, 0.028], i % 2 ? '#e8ddfa' : '#fffaf2', [x, h / 2 + 0.04, 0.03], undefined, 0.025)] })])
const flowers = bake(range(12).map((i): Piece => ({ ...leaf(LEAF, pick(LILAC, i), 0, i * 1.047, i < 6 ? 0.4 : 0.9, i < 6 ? 0.34 : 0.22), at: [0, i < 6 ? 0 : 0.02, 0] })).concat({ shape: MEDIUM_BALL, color: '#ffe27a', size: [0.07, 0.05, 0.07], at: [0, 0.07, 0] }))
