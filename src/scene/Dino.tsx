import { CylinderGeometry, TorusGeometry } from 'three'
import { bake, BALL, CONE, LEAF, MEDIUM_BALL, pick, PILL, place, range, seededRandom, SMALL_BALL, STICK, type Piece } from './bake'
import { jetty, PANEL_LENGTH, rocks } from './common'
import { fernLeaf, fireFlower } from './dinoPlants'
import { Drifting } from './Drifting'
import { flowerRing, IslandScene } from './islandKit'
import { onCircle, WATER_LEVEL, type Point } from './layout'
import { palm } from './palm'
import { leaf, limb } from './plantParts'
import { alongShore, stonePath } from './scenery'
import { bush } from './tree'

/** Level 14: a cave house in a skull, a sleepy volcano, giant ferns and eggs in a nest. */
export default function Dino() {
  return (
    <IslandScene lawn={['#7fbf5a', '#94cf68', '#6aae50', '#aedd80']} house={cave} still={still} post={post} panel={panel} trees={[[tallPalm, [-3.8, 0, -2.5]], [treeFern, [4.85, 0, -0.55]]]} floating={[[turtleRock, 4.9, 8.1], [turtleRock, -7.9, 5.4]]}
      drift={{ count: 60, colors: ['#e8ff9c', '#c9f58a', '#fff3b0'], size: 90, speed: 0.1, sway: 0.8, shape: 'light', area: [14, 4, 14], floor: 0.2 }}>
      {/* Sparks and smoke above the volcano. */}
      <group position={[2.95, 2.0, -3.5]}><Drifting count={26} colors={['#ffb03d', '#ff7a3d', '#ffe27a']} size={150} speed={0.55} sway={0.12} shape="light" area={[0.5, 1.7, 0.5]} floor={0} /></group>
      <group position={[2.95, 2.5, -3.5]}><Drifting count={16} colors={['#f4eef0', '#e2dade']} size={520} speed={0.35} sway={0.2} shape="light" area={[0.6, 2.4, 0.6]} floor={0} /></group>
    </IslandScene>
  )
}

const FERNS = ['#5fae58', '#74c066', '#8ad07a']
const BONE = '#fff6e2'
const ROCK = ['#a8958c', '#94827c', '#bdaaa0']

/** A house in the shape of a friendly dinosaur head. The mouth is the door. */
const cave = bake([
  { shape: BALL, color: BONE, size: [0.98, 0.78, 0.92], at: [0, 1.12, -0.1] }, { shape: BALL, color: BONE, size: [0.76, 0.42, 0.62], at: [0, 0.98, 0.5] }, ...[-1, 1].flatMap((s): Piece[] => [{ shape: BALL, color: BONE, size: [0.3, 0.52, 0.55], at: [s * 0.68, 0.5, 0.15] }, { shape: BALL, color: '#5a4650', size: [0.215, 0.235, 0.07], at: [s * 0.46, 1.38, 0.63], turn: [-0.35, s * 0.4, 0] }, { shape: BALL, color: '#ffd874', size: [0.12, 0.135, 0.05], at: [s * 0.465, 1.38, 0.685], turn: [-0.35, s * 0.4, 0], glow: 1.25 }, { shape: BALL, color: '#4c3a44', size: [0.06, 0.075, 0.03], at: [s * 0.45, 1.365, 0.73], turn: [-0.35, s * 0.4, 0] }, { shape: SMALL_BALL, color: '#ffffff', size: 0.024, at: [s * 0.45 + 0.03, 1.4, 0.755], glow: 1.3 }, { shape: BALL, color: '#ffb3a8', size: [0.12, 0.07, 0.03], at: [s * 0.56, 1.02, 0.92], turn: [0, s * 0.6, 0] }, { shape: BALL, color: '#5a4650', size: [0.05, 0.075, 0.03], at: [s * 0.15, 1.12, 1.07], turn: [-0.3, s * 0.2, 0] }]),
  { shape: BALL, color: '#4c3a44', size: [0.5, 0.6, 0.35], at: [0, 0.42, 0.42] }, ...[-0.36, -0.13, 0.13, 0.36].map((x): Piece => ({ shape: BALL, color: '#ffffff', size: [0.075, 0.1, 0.05], at: [x, 0.69, 0.93 - Math.abs(x) * 0.28] })), ...range(7).map((i): Piece => ({ shape: BALL, color: pick(['#efe2c8', '#f7ecd6'], i), size: [0.14, 0.09, 0.13], at: [(i - 3) * 0.2, 0.04, 1.02 - Math.abs(i - 3) * 0.05] })),
  { shape: BALL, color: '#ffb84d', size: [0.09, 0.12, 0.09], at: [0, 0.52, 0.68], glow: 1.35 }, limb([0, 0.6, 0.68], [0, 0.78, 0.68], 0.008, '#4c3a44'),
  // Moss and leaves on the head.
  ...range(26).map((i): Piece => ({ shape: MEDIUM_BALL, color: pick(FERNS, i), size: [0.17, 0.06, 0.15], at: [Math.cos(i * 2.4) * 0.12 * Math.sqrt(i), 1.9 - i * 0.0135, -0.15 + Math.sin(i * 2.4) * 0.11 * Math.sqrt(i)], shade: 0.35 })), ...[0.4, 1.5, 2.7, 3.9, 5.2].flatMap((angle) => fernLeaf(angle, 0.6, 0.5, FERNS, [0, 1.87, -0.15])), ...rocks([-1.12, 0, 0.25], 0.95, 3, ROCK), ...rocks([1.15, 0, 0.2], 0.9, 7, ROCK), ...rocks([0.6, 0, -0.85], 1.1, 9, ROCK),
])

const volcano: Piece[] = place([
  ...range(9).map((i): Piece => ({ shape: new CylinderGeometry(1 - (i + 1) * 0.079, 1.02 - i * 0.079, 0.235, 18), color: pick(['#8f6f6a', '#9c7a72', '#85655f'], i), at: [0, 0.11 + i * 0.225, 0], turn: [0, i * 0.5, 0], shade: 0.35 })), { shape: STICK, color: '#ffb03d', size: [0.27, 0.04, 0.27], at: [0, 2.04, 0], glow: 1.45 }, { shape: new TorusGeometry(0.29, 0.07, 8, 20), color: '#85655f', at: [0, 2.03, 0], turn: [Math.PI / 2, 0, 0] },
  ...[0.35, 1.25, -0.6, 2.6, 4.2].flatMap((angle, n) => range(7 - (n % 3)).map((i): Piece => { const y = 2.02 - i * 0.2; const r = 0.31 + i * 0.071; const turned = angle + Math.sin(i * 1.3 + n) * 0.09; return { shape: MEDIUM_BALL, color: i % 2 ? '#ff6a2e' : '#ff8f3d', size: [0.085 - i * 0.004, 0.14, 0.05], at: [Math.sin(turned) * r, y, Math.cos(turned) * r], turn: [-0.33, turned, 0], glow: 1.35 } })),
  ...range(11).flatMap((i) => bush([Math.cos(i * 0.571) * 1.02, 0, Math.sin(i * 0.571) * 1.02], 0.3 + (i % 3) * 0.06, '#ff8f4a', i + 2, FERNS)),
], { at: [2.95, 0, -3.5], size: 0.98 })
const egg = (at: Point, size: number, color: string, dots: string, turn: Point): Piece[] => place([{ shape: BALL, color, size: [0.15, 0.2, 0.15] }, ...range(9).map((i): Piece => { const y = 0.75 - i * 0.18; const r = Math.sqrt(1 - y * y); return { shape: SMALL_BALL, color: dots, size: 0.032, at: [Math.cos(i * 2.4) * r * 0.137, y * 0.185, Math.sin(i * 2.4) * r * 0.137] } })], { at, size, turn })
const nest: Piece[] = place([
  ...range(46).map((i): Piece => { const angle = i * 2.4; const y = 0.05 + (i % 4) * 0.055; const r = 0.42 + (i % 4) * 0.025; return { shape: PILL, color: pick(['#b98a5a', '#a5784c', '#cfa06e'], i), size: [0.024, 0.09, 0.024], at: [Math.cos(angle) * r, y, Math.sin(angle) * r], turn: [Math.PI / 2, angle + 0.35, 0.15 * ((i % 3) - 1)] } }), { shape: STICK, color: '#8f6640', size: [0.4, 0.08, 0.4], at: [0, 0.05, 0] },
  ...egg([-0.15, 0.22, 0.05], 1, '#ffe9b8', '#ffb03d', [0.2, 0, 0.25]), ...egg([0.16, 0.22, 0.08], 1, '#c9f0dc', '#5fc0a0', [0.15, 1, -0.3]), ...egg([0.0, 0.24, -0.16], 1.08, '#ffd3dc', '#ff8fa8', [-0.2, 2, 0]),
  // One egg is hatching.
  { shape: BALL, color: '#8ad07a', size: [0.075, 0.075, 0.07], at: [0.03, 0.44, 0.21] }, ...[-1, 1].map((s): Piece => ({ shape: SMALL_BALL, color: '#3b3038', size: [0.014, 0.018, 0.01], at: [0.03 + s * 0.032, 0.455, 0.277] })), { shape: BALL, color: '#d8e6ff', size: [0.125, 0.16, 0.125], at: [0.03, 0.27, 0.21] }, ...range(8).map((i): Piece => ({ shape: CONE, color: '#d8e6ff', size: [0.042, 0.08, 0.02], at: [0.03 + Math.cos(i * 0.785) * 0.1, 0.38, 0.21 + Math.sin(i * 0.785) * 0.1], turn: [0, -i * 0.785, 0] })),
], { at: [4.05, 0, 1.2], size: 1.1 })
/** Ribs and a tail of an old giant that stick out of the grass. */
const bones: Piece[] = place([
  ...range(9).map((i): Piece => ({ shape: BALL, color: BONE, size: [0.075 - Math.abs(i - 3) * 0.007, 0.07, 0.085], at: [0, 0.5 - Math.abs(i - 3) * 0.045 - (i > 5 ? (i - 5) * 0.06 : 0), (i - 4) * 0.17] })), ...range(5).flatMap((i) => [-1, 1].map((s): Piece => ({ shape: new TorusGeometry(0.3 - Math.abs(i - 2) * 0.035, 0.026, 6, 14, 1.9), color: BONE, at: [0, 0.19, (i - 2.8) * 0.17], turn: [0, s > 0 ? 0 : Math.PI, -0.35] }))),
], { at: [-4.15, 0, 1.05], turn: [0, 0.55, 0], size: 1.15 })
const steps3 = (at: Point, turn: number): Piece[] => place([{ shape: BALL, color: '#a88f6a', size: [0.13, 0.012, 0.14] }, ...[-0.5, 0, 0.5].map((a): Piece => ({ shape: BALL, color: '#a88f6a', size: [0.04, 0.012, 0.09], at: [Math.sin(a) * 0.19, 0, -Math.cos(a) * 0.19], turn: [0, -a, 0] }))], { at, turn: [0, turn, 0] })
const fernBush = (at: Point, size: number, count = 9): Piece[] => range(count).flatMap((i) => fernLeaf(i * 2.4, size * (0.75 + (i % 3) * 0.13), 0.65 + (i % 3) * 0.2, FERNS, at))

const random = seededRandom(8)
const still = bake([
  ...jetty({ planks: ['#b9906c', '#a8805f', '#c99f7a'], beam: '#8a6248', post: '#94827c', cap: BONE }), ...stonePath(['#bdaaa0', '#a8958c', '#cfbeb4']), ...volcano, ...nest, ...bones,
  ...fernBush([-2.35, 0, -4.4], 0.95, 11), ...fernBush([-4.9, 0, -0.7], 0.75), ...fernBush([-3.5, 0, 2.65], 0.62), ...fernBush([3.55, 0, 2.8], 0.58), ...fernBush([1.55, 0, -2.55], 0.4, 7), ...fernBush([-1.65, 0, -2.6], 0.45, 7),
  limb([-3.95, 0, 2.3], [-3.95, 0.38, 2.3], 0.022, '#7fae5a'), ...fireFlower([-3.95, 0.38, 2.3], 0.4, [0.5, 0.3, 0]), limb([4.65, 0, 2.15], [4.65, 0.4, 2.15], 0.022, '#7fae5a'), ...fireFlower([4.65, 0.4, 2.15], 0.4, [0.5, -0.4, 0]), limb([-1.95, 0, -2.75], [-1.95, 0.4, -2.75], 0.02, '#7fae5a'), ...fireFlower([-1.95, 0.4, -2.75], 0.34, [0.6, 0, 0]),
  ...range(5).flatMap((i) => steps3([1.15 + i * 0.42, 0.02, 4.35 - i * 0.18 + (i % 2) * 0.2], -1.2)), ...range(20).flatMap((i) => fernLeaf(random() * 6.28, 0.3, 0.8, FERNS, onCircle(0.5 + i * 0.28, 4.85 + random() * 0.5))), ...flowerRing(['#ff9a5a', '#ffe27a', '#ff7a9c'], '#5fa04a', { count: 30, seed: 19 }),
  ...alongShore(12, (at, i) => (i % 2 ? rocks(at, 1.05, i + 1, ROCK) : fernBush(at, 0.5, 6))), ...rocks([-8.6, WATER_LEVEL - 0.05, -4.2], 3.1, 5, ROCK), ...rocks([8.9, WATER_LEVEL - 0.05, -3.6], 2.4, 2, ROCK),
])
const tallPalm = bake(palm({ height: 2.15, lean: 0.25, radius: 0.12, fronds: 11, length: 1.15, leaflets: 11, nuts: 3 }))
const treeFern = bake([...range(9).map((i): Piece => ({ shape: STICK, color: pick(['#8a6248', '#7a543e'], i), size: [0.115 - i * 0.004, 0.13, 0.115 - i * 0.004], at: [i * 0.012, 0.06 + i * 0.12, 0] })), ...range(13).flatMap((i) => fernLeaf(i * 2.4, 0.95 + (i % 3) * 0.1, 0.35 + (i % 4) * 0.24, FERNS, [0.1, 1.12, 0])), ...range(4).map((i): Piece => ({ shape: new TorusGeometry(0.075, 0.03, 6, 14, 4.6), color: '#a9dd8a', at: [0.1 + Math.cos(i * 1.57) * 0.1, 1.3, Math.sin(i * 1.57) * 0.1], turn: [0, -i * 1.57, 0] }))])
const post = bake([{ shape: PILL, color: BONE, size: [0.05, 0.17, 0.05], at: [0, 0.3, 0] }, ...[-1, 1].map((s): Piece => ({ shape: BALL, color: BONE, size: 0.07, at: [s * 0.05, 0.64, 0] })), { shape: BALL, color: '#94827c', size: [0.13, 0.07, 0.12], at: [0, 0.02, 0] }])
const panel = bake([...[0.18, 0.46].map((y) => limb([-PANEL_LENGTH / 2, y, 0], [PANEL_LENGTH / 2, y, 0], 0.032, '#a5784c')), ...range(5).map((i) => limb([(i - 2) * (PANEL_LENGTH / 5.4), 0, 0.03], [(i - 2) * (PANEL_LENGTH / 5.4) + 0.02, 0.56, 0.03], 0.027, pick(['#b98a5a', '#a5784c'], i))), ...range(5).map((i): Piece => ({ shape: CONE, color: '#cfa06e', size: [0.027, 0.08, 0.027], at: [(i - 2) * (PANEL_LENGTH / 5.4) + 0.02, 0.6, 0.03] })), leaf(LEAF, '#8ad07a', 0.46, 0.4, 0.3, 0.2, 0.02)])
const turtleRock = bake([{ shape: BALL, color: '#8aa36a', size: [0.42, 0.2, 0.36] }, ...range(9).map((i): Piece => ({ shape: MEDIUM_BALL, color: pick(FERNS, i), size: [0.12, 0.05, 0.1], at: [Math.cos(i * 2.4) * 0.09 * Math.sqrt(i), 0.18 - i * 0.008, Math.sin(i * 2.4) * 0.08 * Math.sqrt(i)] })), ...range(5).flatMap((i) => fernLeaf(i * 1.256, 0.32, 0.7, FERNS, [0, 0.18, 0]))])
