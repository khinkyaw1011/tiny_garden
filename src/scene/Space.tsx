import { SphereGeometry, TorusGeometry } from 'three'
import { bake, BALL, box, CONE, MEDIUM_BALL, pick, PILL, place, range, SMALL_BALL, STICK, type Piece } from './bake'
import { jetty, PANEL_LENGTH, rocks } from './common'
import { GEM } from './crystalPlants'
import { directions } from './fur'
import { Alive, duskCloud, IslandScene, LightPools, porthole, Stars } from './islandKit'
import { onCircle, WATER_LEVEL, type Point } from './layout'
import { bend, limb } from './plantParts'
import { alongShore, stonePath } from './scenery'
import { planet, rocket, star } from './spacePlants'

/** Level 20, the last island: a planet far away with a space station, a rocket and other worlds in the sky. */
export default function Space() {
  return (
    <IslandScene lawn={['#7fa4ea', '#8fc4ea', '#a99af0', '#6fd0d4', '#d0b4f8']} bare={BARE} blades={13500} house={station} still={still} post={post} panel={panel} clouds={CLOUD} trees={[[puffTree(0), [-3.75, 0, -2.5]], [puffTree(1), [4.8, 0, -0.55]]]} floating={[[asteroid, 4.9, 8.1], [asteroid, -7.9, 5.4], [asteroid, 9.3, 1.4]]}
      drift={{ count: 100, colors: ['#ffe9a0', '#ffffff', '#ffc4f0', '#a9f0ff'], size: 190, speed: 0.12, sway: 0.6, shape: 'light', area: [15, 5, 15], floor: 0.1 }}>
      <LightPools spots={LIGHTS} />
      <Alive geometry={saucer} at={[-3.2, 3.3, -3.9]} size={0.85} move={(group, time) => { group.position.set(Math.sin(time * 0.5) * 0.9, Math.sin(time * 1.3) * 0.12, Math.cos(time * 0.5) * 0.35); group.rotation.y = time * 0.9 }} />
      <Alive geometry={dish} at={[-1.72, 0.52, -2.72]} move={(group, time) => { group.rotation.y = Math.sin(time * 0.4) * 0.8 }} />
      {WORLDS.map(([geometry, at, size], i) => <Alive key={i} geometry={geometry} at={at} size={size} move={(group, time) => { group.position.y = Math.sin(time * 0.35 + i * 2) * 0.12; group.rotation.y = time * 0.08 }} />)}
      <Stars colors={['#ffffff', '#ffe9a0', '#c4d8ff', '#ffc4f0']} />
    </IslandScene>
  )
}

const CLOUD = duskCloud('#a48fe0', '#7a50c0')
const BARE: [number, number, number][] = [[-4.15, 1.1, 0.62], [3.55, -3.0, 0.75], [3.4, 2.95, 0.36], [-3.5, 2.75, 0.36]]
const LIGHTS: [number, number, number, string][] = [[0, -2.2, 1.4, '#7fdcff'], [3.55, -2.9, 1.5, '#ffb84a'], [-4.15, 1.1, 1.2, '#ff9ff0'], [4.05, 1.2, 1.2, '#7fdcff'], [-1.7, -2.6, 0.8, '#ff9ff0'], [1.1, 5.3, 1, '#7fdcff'], [-1.1, 5.3, 1, '#7fdcff'], [3.4, 2.9, 0.8, '#9ff0c4'], [-3.5, 2.75, 0.8, '#ffe08f']]
const WHITE = '#f6f4ff'
const GREY = '#c4c0dc'
const DUST = ['#a48fd8', '#8f7ac8', '#b9a6e6']
const HALF = new SphereGeometry(1, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2)

const station = bake([
  { shape: STICK, color: GREY, size: [1.02, 0.14, 0.9], at: [0, 0.07, 0] }, { shape: HALF, color: WHITE, size: [0.94, 1.12, 0.84], at: [0, 0.14, 0], shade: 0.2 }, ...range(8).map((i): Piece => ({ shape: new TorusGeometry(1.004, 0.012, 6, 30, Math.PI), color: GREY, size: [0.94, 1.12, 1], at: [0, 0.14, 0], turn: [0, i * 0.3927, 0] })).filter((_, i) => i === 2 || i === 6), { shape: new TorusGeometry(0.885, 0.045, 8, 40), color: '#ff8f6f', size: [0.985, 0.88, 1], at: [0, 0.52, 0], turn: [Math.PI / 2, 0, 0] },
  // A lock in front, with a round door.
  { shape: STICK, color: WHITE, size: [0.42, 0.55, 0.42], at: [0, 0.45, 0.75], turn: [Math.PI / 2, 0, 0] }, { shape: new TorusGeometry(0.42, 0.055, 8, 32), color: '#ff8f6f', at: [0, 0.45, 1.02] }, { shape: STICK, color: '#8f9fe0', size: [0.36, 0.03, 0.36], at: [0, 0.45, 1.025], turn: [Math.PI / 2, 0, 0] }, box([0.02, 0.68, 0.02], '#5f6fb8', [0, 0.45, 1.04], undefined, 0.005), ...porthole([-0.15, 0.52, 1.045], 0.075, WHITE, '#a9f4ff', 1.4), ...porthole([0.15, 0.52, 1.045], 0.075, WHITE, '#a9f4ff', 1.4), box([0.6, 0.06, 0.34], GREY, [0, 0.03, 1.18], [0.12, 0, 0], 0.02),
  ...[-0.62, 0.62].flatMap((x) => porthole([x, 0.8, 0.57], 0.15, '#ff8f6f', '#a9f4ff', 1.4, [-0.5, x * 1.15, 0])), { shape: BALL, color: '#a9f4ff', size: [0.3, 0.2, 0.3], at: [0, 1.24, 0], glow: 1.25 }, { shape: new TorusGeometry(0.3, 0.04, 8, 28), color: '#ff8f6f', at: [0, 1.21, 0], turn: [Math.PI / 2, 0, 0] }, limb([0.42, 1.05, -0.2], [0.42, 1.75, -0.2], 0.018, GREY), { shape: SMALL_BALL, color: '#ff6f8f', size: 0.055, at: [0.42, 1.78, -0.2], glow: 1.6 },
  // Two smaller domes with tunnels.
  ...[-1, 1].flatMap((s): Piece[] => [{ shape: STICK, color: GREY, size: [0.17, 0.6, 0.17], at: [s * 0.95, 0.24, -0.05], turn: [0, 0, Math.PI / 2] }, { shape: HALF, color: s < 0 ? '#c9b4ff' : '#a9ecdf', size: [0.42, 0.5, 0.42], at: [s * 1.24, 0.05, -0.05], shade: 0.2 }, { shape: new TorusGeometry(0.42, 0.04, 8, 30), color: WHITE, at: [s * 1.24, 0.07, -0.05], turn: [Math.PI / 2, 0, 0] }, ...porthole([s * 1.24, 0.3, 0.325], 0.11, WHITE, '#fff0a8', 1.4, [-0.4, 0, 0])]),
])
const dish = bake([limb([0, 0, 0], [0, 0.18, 0], 0.03, GREY), ...place([{ shape: new SphereGeometry(1, 22, 8, 0, Math.PI * 2, 0, 1.0), color: WHITE, size: [0.36, 0.3, 0.36], at: [0, -0.3, 0] }, { shape: STICK, color: '#ff8f6f', size: [0.05, 0.03, 0.05], at: [0, 0.03, 0] }], { at: [0, 0.3, 0.02], turn: [-2.2, 0, 0] }), limb([0, 0.22, 0.02], [0, 0.46, 0.27], 0.012, '#ff8f6f'), { shape: SMALL_BALL, color: '#7fdcff', size: 0.045, at: [0, 0.47, 0.28], glow: 1.6 }])
/** A friendly flying saucer with a small green pilot. */
const saucer = bake([{ shape: BALL, color: '#c9c4ee', size: [0.62, 0.13, 0.62] }, { shape: new TorusGeometry(0.56, 0.05, 8, 40), color: '#ff8fd0', turn: [Math.PI / 2, 0, 0] }, { shape: BALL, color: '#8fe08a', size: [0.13, 0.14, 0.12], at: [0, 0.2, 0] }, ...[-0.05, 0.05].map((x): Piece => ({ shape: SMALL_BALL, color: '#3b3048', size: [0.026, 0.034, 0.016], at: [x, 0.22, 0.11] })), ...[-1, 1].map((s): Piece => ({ shape: SMALL_BALL, color: '#ff8fd0', size: 0.026, at: [s * 0.08, 0.38, 0] })), ...[-1, 1].map((s) => limb([s * 0.04, 0.3, 0], [s * 0.08, 0.37, 0], 0.008, '#8fe08a')), { shape: new TorusGeometry(0.27, 0.03, 8, 28), color: WHITE, at: [0, 0.1, 0], turn: [Math.PI / 2, 0, 0] }, ...range(10).map((i): Piece => ({ shape: SMALL_BALL, color: pick(['#ffe27a', '#7fdcff', '#ff9ff0'], i), size: 0.045, at: [Math.cos(i * 0.6283) * 0.5, -0.06, Math.sin(i * 0.6283) * 0.5], glow: 1.6 }))])
const WORLDS: [ReturnType<typeof bake>, Point, number][] = [
  [bake(planet([0, 0, 0], 1, ['#ffb27a', '#ffd0a0', '#ff9a6f', '#ffe0b8'], '#ffe9b8')), [-9.2, 1.0, -5.2], 2.5], [bake(planet([0, 0, 0], 1, ['#7fd8e8', '#a9ecf4', '#5fc0dc'], null)), [2.6, 1.3, -10.5], 1.9], [bake(planet([0, 0, 0], 1, ['#ff9fd0', '#ffc4e4', '#f07fc0'], '#ffffff')), [10.6, 0.5, -0.4], 1.25],
]
/** A tree of soft round clouds that shine. */
const puffTrees = [['#ff9fe0', '#ffc4ee', '#e88fe0', '#c9a0ff'], ['#7fe0e8', '#a9f0f0', '#6fc4f0', '#b7a4ff']].map((colors, n) => bake(place([
  ...bend([[0, 0, 0], [0.12, 0.6, 0], [-0.05, 1.15, 0], [0.06, 1.55, 0]], 0.11, '#7f6fc0'), ...bend([[0, 0.9, 0], [0.35, 1.1, 0.05], [0.62, 1.4, 0.1]], 0.06, '#7f6fc0'), ...bend([[0, 0.75, 0], [-0.35, 0.95, 0.05], [-0.6, 1.28, 0.1]], 0.06, '#7f6fc0'),
  ...([[[0.05, 1.85, 0], 0.52], [[0.64, 1.52, 0.1], 0.34], [[-0.62, 1.4, 0.1], 0.36], [[0.05, 1.5, 0.4], 0.28]] as [Point, number][]).flatMap(([at, r]): Piece[] => [{ shape: BALL, color: colors[0]!, size: r * 0.9, at, glow: 1.08, shade: 0.35 }, ...directions(Math.round(r * 90)).map((out, i): Piece => ({ shape: MEDIUM_BALL, color: pick(colors, i), size: r * 0.32, at: [at[0] + out.x * r * 0.82, at[1] + out.y * r * 0.82, at[2] + out.z * r * 0.82], glow: 1.1, shade: 0.35 }))]),
  ...star([0.1, 1.95, 0.6], 0.2, '#ffe27a', [0, 0, 0.2], 1.6), ...star([0.68, 1.55, 0.5], 0.14, '#ffffff', [0, 0, -0.2], 1.6), ...star([-0.6, 1.4, 0.52], 0.15, '#ffe27a', [0, 0, 0.1], 1.6),
], { size: [1.12, 0.74][n]! })))
const puffTree = (i: number) => puffTrees[i]!

const pad: Piece[] = place([
  { shape: STICK, color: GREY, size: [0.78, 0.1, 0.78], at: [0, 0.05, 0] }, { shape: new TorusGeometry(0.62, 0.035, 6, 40), color: '#ffc94a', at: [0, 0.1, 0], turn: [Math.PI / 2, 0, 0] }, ...range(8).map((i): Piece => ({ shape: SMALL_BALL, color: '#ffb84a', size: 0.05, at: [Math.cos(i * 0.785) * 0.74, 0.11, Math.sin(i * 0.785) * 0.74], glow: 1.6 })), ...rocket([0, 0.1, 0], 1.72, WHITE, '#ff6f7f', [0, 0, 0], false),
  ...[-1, 1].map((s) => limb([0.66, 0.05, s * 0.13], [0.66, 1.85, s * 0.13], 0.025, '#8f86c0')), ...range(8).map((i) => limb([0.66, 0.2 + i * 0.22, -0.13], [0.66, 0.2 + i * 0.22, 0.13], 0.015, '#8f86c0')), limb([0.66, 1.3, 0], [0.4, 1.3, 0], 0.03, '#8f86c0'),
], { at: [3.55, 0, -3.0] })
const crater = (at: Point, size: number, color: string): Piece[] => place([{ shape: STICK, color: '#6f5cb0', size: [0.42, 0.03, 0.42], at: [0, 0.015, 0] }, { shape: STICK, color, size: [0.3, 0.036, 0.3], at: [0, 0.015, 0], glow: 1.2 }, ...range(13).map((i): Piece => ({ shape: BALL, color: pick(DUST, i), size: [0.13, 0.08, 0.11], at: [Math.cos(i * 0.4833) * 0.45, 0.02, Math.sin(i * 0.4833) * 0.45], turn: [0, -i * 0.4833, 0] }))], { at, size })
/** A telescope that looks at the planets. */
const telescope: Piece[] = place([...range(3).map((i) => limb([0, 0.62, 0], [Math.cos(i * 2.1 + 0.5) * 0.3, 0, Math.sin(i * 2.1 + 0.5) * 0.3], 0.024, '#d9a45f')), ...place([{ shape: STICK, color: '#7f8fe8', size: [0.11, 0.62, 0.11], at: [0, 0.18, 0] }, { shape: STICK, color: '#ffd45e', size: [0.13, 0.09, 0.13], at: [0, 0.5, 0] }, { shape: STICK, color: '#a9f4ff', size: [0.1, 0.02, 0.1], at: [0, 0.55, 0], glow: 1.35 }, { shape: STICK, color: '#ffd45e', size: [0.08, 0.12, 0.08], at: [0, -0.17, 0] }], { at: [0, 0.68, 0], turn: [-0.75, 0.6, 0] })], { at: [4.05, 0, 1.2], size: 1.25 })
const flag: Piece[] = place([limb([0, 0, 0], [0, 0.95, 0], 0.018, WHITE), ...range(6).map((i) => box([0.085, 0.3, 0.015], '#ff8fd0', [0.05 + i * 0.075, 0.78 + Math.sin(i * 1.1) * 0.015, Math.sin(i * 1.1) * 0.025], undefined, 0.004)), ...star([0.24, 0.78, 0.045], 0.1, '#ffe27a')], { at: [-4.75, 0, 0.6] })

const glowPlant = (at: Point, tall: number, color: string): Piece[] => [...bend([at, [at[0] + tall * 0.12, tall * 0.6, at[2]], [at[0] + tall * 0.34, tall, at[2]]], 0.014, '#6fc4d0'), { shape: BALL, color, size: tall * 0.17, at: [at[0] + tall * 0.36, tall * 0.98, at[2]], glow: 1.4 }]
const still = bake([
  ...jetty({ planks: ['#c4c0dc', '#b4b0d0', '#d4d0ea'], beam: '#8f86c0', post: '#f6f4ff', cap: '#7fdcff' }), ...stonePath(['#c9baf0', '#b8a6e6', '#dccffa']), ...pad, ...telescope, ...flag, ...crater([-4.15, 0, 1.1], 1.05, '#ff9ff0'), ...crater([3.4, 0, 2.95], 0.62, '#9ff0c4'), ...crater([-3.5, 0, 2.75], 0.62, '#ffe08f'), limb([-1.72, 0, -2.72], [-1.72, 0.54, -2.72], 0.035, GREY), { shape: STICK, color: GREY, size: [0.2, 0.05, 0.2], at: [-1.72, 0.02, -2.72] },
  ...[-0.92, 0.88].flatMap((x): Piece[] => [limb([x, 0, 5.1], [x, 0.6, 5.1], 0.03, WHITE), { shape: BALL, color: '#7fdcff', size: 0.12, at: [x, 0.7, 5.1], glow: 1.5 }]), ...rocks([-2.4, 0, -4.4], 1.3, 3, DUST), ...rocks([1.75, 0, -4.7], 0.9, 6, DUST), ...rocks([-4.95, 0, -0.8], 0.8, 9, DUST), ...rocks([4.7, 0, 2.15], 0.55, 2, DUST),
  ...range(12).map((i): Piece => ({ shape: GEM, color: pick(['#ffe27a', '#7fdcff', '#ff9ff0'], i), size: [0.07, 0.12, 0.07], at: [-2.4 + Math.cos(i * 2.4) * 0.1 * Math.sqrt(i + 1), 0.4 - i * 0.02, -4.25 + Math.sin(i * 2.4) * 0.08 * Math.sqrt(i + 1)], turn: [i, 0, i], glow: 1.4 })),
  ...range(40).flatMap((i) => glowPlant(onCircle(0.4 + i * 0.145, 4.85 + ((i * 0.37) % 1) * 0.6), 0.2 + ((i * 0.61) % 1) * 0.17, pick(['#ff9ff0', '#7fdcff', '#ffe27a', '#9ff0c4'], i))), ...range(8).flatMap((i) => glowPlant([-2.0 + (i % 4) * 0.17, 0, -4.1 + (i % 3) * 0.14], 0.42 + (i % 3) * 0.1, pick(['#ff9ff0', '#7fdcff'], i))),
  ...alongShore(12, (at, i) => (i % 3 ? rocks(at, 0.95, i + 1, DUST) : star([at[0], at[1] + 0.2, at[2]], 0.24, pick(['#ffe27a', '#ff9ff0', '#7fdcff'], i / 3), [-0.5, 0, i], 1.4))), ...rocks([-10.2, WATER_LEVEL - 0.05, 1.2], 1.5, 5, DUST),
])
const post = bake([{ shape: PILL, color: WHITE, size: [0.055, 0.17, 0.055], at: [0, 0.27, 0] }, { shape: BALL, color: '#7fdcff', size: 0.08, at: [0, 0.6, 0], glow: 1.45 }, { shape: STICK, color: '#ff8f6f', size: [0.062, 0.05, 0.062], at: [0, 0.42, 0] }])
const panel = bake([...[0.2, 0.42].map((y, i) => ({ ...limb([-PANEL_LENGTH / 2, y, 0], [PANEL_LENGTH / 2, y, 0], 0.022, i ? '#ff9ff0' : '#9fe4ff'), glow: 1.3 })), ...[-0.25, 0, 0.25].map((x): Piece => ({ shape: STICK, color: GREY, size: [0.02, 0.34, 0.02], at: [x * PANEL_LENGTH, 0.29, 0] }))])
const asteroid = bake([{ shape: BALL, color: DUST[1]!, size: [0.38, 0.26, 0.34], at: [0, 0.03, 0], shade: 0.4 }, ...directions(20).map((out, i): Piece => ({ shape: MEDIUM_BALL, color: pick(DUST, i), size: 0.11, at: [out.x * 0.33, 0.03 + out.y * 0.21, out.z * 0.29], shade: 0.35 })), ...star([0, 0.38, 0], 0.18, '#ffe27a', [-0.4, 0, 0.2]), { shape: CONE, color: '#7fdcff', size: [0.06, 0.2, 0.06], at: [-0.2, 0.3, 0.05], glow: 1.3 }])
