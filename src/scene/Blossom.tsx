import { BoxGeometry, TorusGeometry } from 'three'
import { bake, BALL, box, LEAF, pick, place, range, STICK, type Piece } from './bake'
import { cane, lotusFlower, puffFlower } from './blossomPlants'
import { jetty, PANEL_LENGTH, rocks } from './common'
import { Alive, flowerRing, IslandScene } from './islandKit'
import { WATER_LEVEL, type Point } from './layout'
import { bend, leaf, limb, PETAL } from './plantParts'
import { alongShore, stonePath } from './scenery'
import { bush, tree } from './tree'

/** Level 12: a tea house among cherry trees, with a pond, a red bridge and a gate in the sea. */
export default function Blossom() {
  return (
    <IslandScene lawn={['#9ed484', '#b2e096', '#c9ebae', '#8ec878']} bare={BARE} house={teaHouse} still={still} post={post} panel={panel} trees={[[cherry, [-3.8, 0, -2.5]], [paleCherry, [3.8, 0, -2.75]], [smallCherry, [4.85, 0, -0.45]]]} floating={[[lotusRaft, 4.9, 8.1], [lotusRaft, -7.9, 5.4], [paperBoat, 9.3, 1.4]]}
      drift={{ count: 150, colors: ['#ffb9d2', '#ffd3e3', '#fff0f6'], size: 120, speed: -0.45, sway: 0.7, shape: 'leaf' }}>
      {[-0.86, 0.86].map((x, i) => <Alive key={x} geometry={lamp} at={[x, 1.0, -2.72]} move={(group, time) => { group.rotation.z = Math.sin(time * 1.4 + i) * 0.09 }} />)}
      {range(3).map((i) => <Alive key={i} geometry={streamer(i)} at={[-4.72, 1.95 - i * 0.34, -0.55]} turn={[0, -0.5, 0]} move={(group, time) => { group.rotation.set(Math.sin(time * 2 + i) * 0.1, Math.sin(time * 1.5 + i) * 0.2, -0.2 + Math.sin(time * 2.4 + i) * 0.1) }} />)}
    </IslandScene>
  )
}

const BARE: [number, number, number][] = [[4.05, 1.25, 0.85]]
const RED = '#d9483f'
const WOOD = '#8a5a48'
const PAPER = '#fff8ea'
const SLATE = ['#5f7390', '#6b80a0', '#556883']

/** A roof with corners that point up. */
const roof = (y: number, w: number, d: number, tall: number): Piece[] => [
  ...range(7).map((i): Piece => { const t = i / 7; const k = (1 - t) ** 1.45; return { shape: new BoxGeometry(1, 1, 1), color: pick(SLATE, i), size: [w * (0.14 + k * 0.86), tall / 6.4, d * (0.12 + k * 0.88)], at: [0, y + (t * tall), 0], shade: 0.4 } }),
  ...[-1, 1].flatMap((sx) => [-1, 1].flatMap((sz) => bend([[sx * w * 0.1, y + tall * 0.95, sz * d * 0.08], [sx * w * 0.33, y + tall * 0.36, sz * d * 0.33], [sx * w * 0.5, y + 0.02, sz * d * 0.5], [sx * w * 0.57, y + 0.13, sz * d * 0.57]], 0.04, '#8197b8'))),
  ...[-1, 1].flatMap((side) => range(Math.round(w / 0.16)).map((i): Piece => ({ shape: BALL, color: '#8197b8', size: [0.055, 0.045, 0.035], at: [(i - (Math.round(w / 0.16) - 1) / 2) * 0.16, y - 0.03, side * d * 0.505] }))),
]
const screen = (x: number, w: number, z: number): Piece[] => [box([w, 0.66, 0.03], PAPER, [x, 0.58, z], undefined, 0.006), ...range(4).map((i) => box([w, 0.02, 0.045], WOOD, [x, 0.26 + i * 0.213, z], undefined, 0.005)), ...range(4).map((i) => box([0.02, 0.66, 0.045], WOOD, [x + (i / 3 - 0.5) * w, 0.58, z], undefined, 0.005))]
const teaHouse = bake([
  box([2.35, 0.16, 1.75], '#b98a6a', [0, 0.14, 0.06], undefined, 0.03), ...range(13).map((i) => box([0.17, 0.03, 1.72], pick(['#cfa283', '#c39575'], i), [-1.08 + i * 0.18, 0.22, 0.06], undefined, 0.01)), ...[-1, 1].flatMap((x) => [-0.7, 0.85].map((z): Piece => ({ shape: STICK, color: '#c9c2bd', size: [0.1, 0.14, 0.1], at: [x * 1.05, 0.05, z] }))),
  box([1.75, 0.78, 1.05], '#f4e6d2', [0, 0.6, -0.08], undefined, 0.02), ...[-1, 1].flatMap((x) => [0.76, -0.55].map((z): Piece => ({ shape: STICK, color: RED, size: [0.045, 0.82, 0.045], at: [x * 1.02, 0.62, z] }))), box([2.14, 0.07, 0.07], RED, [0, 0.99, 0.76], undefined, 0.02),
  ...screen(-0.58, 0.48, 0.455), ...screen(0.58, 0.48, 0.455), box([0.6, 0.68, 0.03], '#5f4038', [0, 0.57, 0.448], undefined, 0.01),
  // A short curtain in front of the door.
  ...range(3).map((i) => box([0.185, 0.28, 0.02], '#4f74b8', [(i - 1) * 0.195, 0.77, 0.475], [0.05, 0, 0], 0.01)), ...range(3).flatMap((i) => range(5).map((n) => place([leaf(PETAL, '#ffffff', 0, n * 1.256, 0, 0.055)], { at: [(i - 1) * 0.195, 0.77, 0.49], turn: [Math.PI / 2, 0, 0] })[0]!)),
  ...roof(1.03, 2.62, 1.95, 0.52), box([0.98, 0.3, 0.62], '#f4e6d2', [0, 1.55, -0.02], undefined, 0.02), ...range(4).map((i) => box([0.16, 0.2, 0.02], PAPER, [(i - 1.5) * 0.21, 1.56, 0.3], undefined, 0.005)), ...roof(1.7, 1.5, 1.12, 0.42), { shape: BALL, color: '#ffcf5a', size: [0.06, 0.09, 0.06], at: [0, 2.17, 0] },
  ...range(2).map((i) => box([0.6 - i * 0.05, 0.08, 0.16], '#cfc7c2', [0, 0.03 + i * 0.07, 1.14 - i * 0.13], undefined, 0.03)),
])
const lamp = bake([limb([0, 0, 0], [0, -0.1, 0], 0.008, '#5f4038'), { shape: BALL, color: '#ff6f5a', size: [0.105, 0.125, 0.105], at: [0, -0.22, 0], glow: 1.3 }, ...range(4).map((i): Piece => ({ shape: new TorusGeometry(0.105 * Math.cos((i - 1.5) * 0.38), 0.005, 4, 20), color: '#c93f36', at: [0, -0.22 + (i - 1.5) * 0.047, 0], turn: [Math.PI / 2, 0, 0] })), ...[-0.1, -0.34].map((y): Piece => ({ shape: STICK, color: '#5f4038', size: [0.05, 0.02, 0.05], at: [0, y, 0] })), limb([0, -0.35, 0], [0, -0.45, 0], 0.012, '#ffcf5a')])
/** A flag in the shape of a fish. */
const FISH = [['#e8544a', '#ff8f7a'], ['#4f86d4', '#8fb8f4'], ['#6fbf6a', '#a9e09a']]
const fishFlags = FISH.map(([dark, light]) => bake([...range(8).map((i): Piece => ({ shape: STICK, color: i % 2 ? dark! : light!, size: [0.1 - i * 0.004, 0.1, 0.1 - i * 0.004], at: [0.08 + i * 0.09, 0, 0], turn: [0, 0, Math.PI / 2] })), ...[-1, 1].map((s): Piece => ({ shape: LEAF, color: dark!, size: [0.28, 0.1, 0.22], at: [0.72, 0, 0], turn: [Math.PI / 2, 0, s * 0.45] })), ...[-1, 1].flatMap((s): Piece[] => [{ shape: BALL, color: '#ffffff', size: [0.04, 0.04, 0.02], at: [0.12, 0.03, s * 0.095] }, { shape: BALL, color: '#3b3038', size: [0.02, 0.02, 0.012], at: [0.11, 0.03, s * 0.112] }])]))
const streamer = (i: number) => fishFlags[i]!

const stoneLamp = (at: Point, size: number): Piece[] => place([
  { shape: STICK, color: '#c4bdb9', size: [0.22, 0.1, 0.22], at: [0, 0.05, 0] }, { shape: STICK, color: '#d5cec9', size: [0.085, 0.42, 0.085], at: [0, 0.3, 0] }, { shape: STICK, color: '#c4bdb9', size: [0.18, 0.08, 0.18], at: [0, 0.54, 0] }, box([0.22, 0.2, 0.22], '#ffe9a8', [0, 0.67, 0], undefined, 0.02), ...[-1, 1].flatMap((x) => [-1, 1].map((z) => box([0.05, 0.22, 0.05], '#d5cec9', [x * 0.1, 0.67, z * 0.1], undefined, 0.01))), ...range(4).map((i) => box([0.44 - i * 0.1, 0.055, 0.44 - i * 0.1], '#c4bdb9', [0, 0.8 + i * 0.05, 0], undefined, 0.02)), { shape: BALL, color: '#d5cec9', size: [0.05, 0.07, 0.05], at: [0, 1.0, 0] },
], { at, size })
const pond: Piece[] = place([
  { shape: STICK, color: '#5fc0cf', size: [0.78, 0.03, 0.62], at: [0, 0.015, 0], glow: 1.05 }, { shape: STICK, color: '#8fdfe0', size: [0.55, 0.036, 0.42], at: [0, 0.015, 0], glow: 1.05 }, ...range(22).map((i): Piece => ({ shape: BALL, color: pick(['#d5cdc6', '#beb5b2', '#e6ded6'], i), size: [0.09, 0.07, 0.08], at: [Math.cos(i * 0.2856) * 0.8, 0.03, Math.sin(i * 0.2856) * 0.64] })),
  ...lotusFlower([0.42, 0.04, 0.3], 0.28), { shape: STICK, color: '#7cc983', size: [0.13, 0.012, 0.13], at: [0.24, 0.04, 0.4] }, { shape: STICK, color: '#7cc983', size: [0.1, 0.012, 0.1], at: [-0.45, 0.04, 0.32] },
  // The red bridge.
  ...range(11).map((i) => { const t = i / 5 - 1; return box([0.19, 0.045, 0.42], pick(['#e0604f', '#d9544a'], i), [t * 0.92, 0.38 - t * t * 0.32, 0], [0, 0, -t * 0.58], 0.012) }),
  ...[-0.22, 0.22].flatMap((z) => [...range(5).map((i): Piece => { const t = i / 2 - 1; return { shape: STICK, color: RED, size: [0.03, 0.3, 0.03], at: [t * 0.88, 0.52 - t * t * 0.32, z] } }), ...bend(range(7).map((i): Point => { const t = i / 3 - 1; return [t * 0.92, 0.68 - t * t * 0.32, z] }), 0.024, RED), ...[-1, 1].map((s): Piece => ({ shape: BALL, color: '#ffcf5a', size: 0.045, at: [s * 0.88, 0.38, z] }))]),
], { at: [4.05, 0, 1.25], turn: [0, -0.9, 0] })
/** The big gate that stands in the sea. */
const gate: Piece[] = place([
  ...[-1, 1].flatMap((s): Piece[] => [limb([s * 1.35, -0.6, 0], [s * 1.2, 2.75, 0], 0.17, RED), { shape: STICK, color: '#4c4350', size: [0.25, 0.5, 0.25], at: [s * 1.35, 0, 0] }]), box([3.0, 0.2, 0.2], RED, [0, 2.1, 0], undefined, 0.04), box([0.34, 0.5, 0.16], '#ffcf5a', [0, 2.42, 0], undefined, 0.04),
  ...range(9).map((i) => { const t = i / 4 - 1; return box([0.47, 0.24, 0.32], RED, [t * 1.72, 2.8 + t * t * 0.2, 0], [0, 0, t * 0.23], 0.03) }), ...range(9).map((i) => { const t = i / 4 - 1; return box([0.5, 0.11, 0.42], '#4c4350', [t * 1.78, 2.97 + t * t * 0.22, 0], [0, 0, t * 0.24], 0.03) }),
], { at: [-8.3, WATER_LEVEL, -4.6], turn: [0, 0.75, 0], size: 1.05 })

const still = bake([
  ...jetty({ planks: ['#d9a58a', '#cf9a7e', '#e3b49a'], beam: '#a9614c', post: RED, cap: '#ffcf5a' }), ...stonePath(['#e3dcd6', '#d2cac6', '#eee8e2']), ...pond, ...gate,
  ...stoneLamp([-4.15, 0, 1.15], 1.05), ...stoneLamp([1.55, 0, -2.6], 0.68), ...stoneLamp([-1.55, 0, -2.6], 0.68),
  { shape: STICK, color: '#e9dccb', size: [0.035, 2.3, 0.035], at: [-4.75, 1.1, -0.55] }, { shape: BALL, color: '#ffcf5a', size: 0.075, at: [-4.75, 2.28, -0.55] },
  ...range(9).flatMap((i) => cane([-2.5 + (i % 5) * 0.21, 0, -4.62 + (i % 3) * 0.23], 1.55 + (i % 4) * 0.22, 0.045, i)), ...range(7).flatMap((i) => cane([2.05 + (i % 4) * 0.22, 0, -4.6 + (i % 3) * 0.2], 1.4 + (i % 4) * 0.22, 0.043, i + 4)),
  ...puffFlower([-3.5, 0.12, 2.6], 0.32, ['#ff8fb3', '#ffadc8', '#ffc9dc']), ...puffFlower([-3.95, 0.1, 2.25], 0.25, ['#ffffff', '#fff0f5', '#ffe0eb']), ...puffFlower([3.4, 0.1, 2.95], 0.28, ['#f0709c', '#ff93b6', '#ffb0ca']), ...bush([-3.75, 0, 2.55], 0.55, '#ffffff', 3, ['#6fb368', '#86c67c', '#9cd691']), ...bush([3.55, 0, 2.75], 0.5, '#ffffff', 5, ['#6fb368', '#86c67c', '#9cd691']),
  ...rocks([-4.55, 0, 0.55], 0.62, 4), ...rocks([4.8, 0, 0.35], 0.55, 8), ...flowerRing(['#ffb3cd', '#ffffff', '#ff8fb4', '#ffe3a8'], '#6fae5f'),
  ...alongShore(12, (at, i) => (i % 3 ? rocks(at, 0.8, i + 3, ['#d5cdc6', '#beb5b2', '#e6ded6']) : lotusFlower([at[0] * 1.09, WATER_LEVEL + 0.04, at[2] * 1.09], 0.42))),
])
const cherry = bake(tree(['#ffb3cd', '#ffc6da', '#ffd9e7', '#ffa3c2'], '#fff6fa', 31, ['#8a5f56', '#7a5049', '#9c7066']))
const paleCherry = bake(tree(['#ffd3e2', '#ffe3ed', '#fff0f5', '#ffc4d8'], '#ff8fb3', 47, ['#8a5f56', '#7a5049', '#9c7066']))
const smallCherry = bake(place(tree(['#ff9fc0', '#ffb5cf', '#ffcbde'], '#fff6fa', 13, ['#8a5f56', '#7a5049', '#9c7066']), { size: 0.72 }))
const post = bake([{ shape: STICK, color: '#b9cf7a', size: [0.06, 0.62, 0.06], at: [0, 0.31, 0] }, ...[0.14, 0.38, 0.6].map((y): Piece => ({ shape: STICK, color: '#dcebaa', size: [0.069, 0.026, 0.069], at: [0, y, 0] }))])
const panel = bake([...[0.17, 0.46].map((y): Piece => ({ shape: STICK, color: '#c6da8c', size: [0.032, PANEL_LENGTH, 0.032], at: [0, y, 0], turn: [0, 0, Math.PI / 2] })), ...range(5).flatMap((i): Piece[] => { const x = (i - 2) * (PANEL_LENGTH / 5.4); return [{ shape: STICK, color: pick(['#b9cf7a', '#c6da8c'], i), size: [0.026, 0.5, 0.026], at: [x, 0.3, 0.035] }, box([0.045, 0.045, 0.085], '#6b4a40', [x, 0.46, 0.02], undefined, 0.01)] })])
const lotusRaft = bake([...range(4).map((i): Piece => ({ shape: STICK, color: pick(['#6fc07a', '#86cf8a'], i), size: [0.26 - i * 0.03, 0.018, 0.26 - i * 0.03], at: [Math.cos(i * 1.7) * 0.36, 0, Math.sin(i * 1.7) * 0.34] })), ...lotusFlower([0, 0.02, 0], 0.55), ...lotusFlower([0.42, 0.01, 0.2], 0.3, ['#ffffff', '#fff3f8', '#ffe6f0'])])
const paperBoat = bake([...[-1, 1].map((s) => box([0.72, 0.24, 0.02], '#fffdf8', [0, 0.08, s * 0.11], [s * 0.42, 0, 0], 0.005)), { shape: BALL, color: '#ffe9a8', size: [0.09, 0.12, 0.09], at: [0, 0.22, 0], glow: 1.3 }, ...[-1, 1].map((s) => box([0.24, 0.3, 0.02], '#fff0f2', [s * 0.3, 0.14, 0], [0, 0, s * -0.7], 0.005))])
