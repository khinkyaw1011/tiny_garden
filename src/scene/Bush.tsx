import { TorusGeometry } from 'three'
import { bake, BALL, box, CONE, LEAF, LONG_LEAF, MEDIUM_BALL, pick, PILL, place, range, SMALL_BALL, STICK, type Piece } from './bake'
import { gumTree, GUMS } from './bushPlants'
import { jetty, PANEL_LENGTH, rocks } from './common'
import { Alive, barrel, door, flowerRing, IslandScene, pane, steps } from './islandKit'
import { WATER_LEVEL, type Point } from './layout'
import { bend, leaf, limb } from './plantParts'
import { alongShore, stonePath } from './scenery'
import { bush } from './tree'

/** Level 15: gum trees, red earth, a house with a tin roof and a camper by the fire. */
export default function Bush() {
  return (
    <IslandScene lawn={['#a8bd72', '#bccf86', '#94ac62', '#cfdc9c', '#c4a876']} blades={13500} house={cottage} still={still} post={post} panel={panel} trees={[[gum, [-3.8, 0, -2.5]], [oldGum, [3.7, 0, -2.8]], [youngGum, [4.85, 0, -0.35]]]} floating={[[surfboard, 4.9, 8.1], [surfboard, -7.9, 5.4]]}
      drift={{ count: 70, colors: ['#93c0a6', '#c9dcae', '#ffe08a'], size: 100, speed: -0.3, sway: 0.6, shape: 'leaf' }}>
      <Alive geometry={swing} at={[-3.05, 1.42, -2.2]} turn={[0, 0.5, 0]} move={(group, time) => { group.rotation.x = Math.sin(time * 1.5) * 0.22 }} />
      <Alive geometry={vane} at={[2.42, 1.98, -3.75]} move={(group, time) => { group.rotation.z = time * 0.9 }} />
    </IslandScene>
  )
}

const TIN = '#c4685a'
const WALL = '#f4e3c0'
const TRIM = '#5f9a94'

const cottage = bake([
  box([2.35, 0.14, 1.85], '#b98a6a', [0, 0.15, 0.1], undefined, 0.02), ...range(13).map((i) => box([0.17, 0.03, 1.84], pick(['#cba080', '#bd9272'], i), [-1.08 + i * 0.18, 0.225, 0.1], undefined, 0.01)), ...[-1, 0, 1].flatMap((x) => [-0.7, 0.95].map((z): Piece => ({ shape: STICK, color: '#94694f', size: [0.05, 0.2, 0.05], at: [x * 1.08, 0.08, z] }))),
  box([1.75, 0.95, 1.05], WALL, [0, 0.7, -0.15], undefined, 0.02), ...range(8).map((i) => box([1.765, 0.012, 1.065], '#dcc79e', [0, 0.32 + i * 0.115, -0.15], undefined, 0.003)), ...door([0, 0.24, 0.385], [0.36, 0.66], TRIM, '#ffffff'), ...pane([-0.56, 0.74, 0.385], [0.32, 0.36], '#ffffff'), ...pane([0.56, 0.74, 0.385], [0.32, 0.36], '#ffffff'),
  ...[-1, 1].flatMap((s) => place(range(17).map((i) => box([0.105, 0.05, 0.86], pick([TIN, '#d17a6a'], i), [-0.96 + i * 0.12, 0, 0], undefined, 0.024)), { at: [0, 1.36, -0.15 + s * 0.35], turn: [s * 0.62, 0, 0] })), ...[-1, 1].map((s): Piece => ({ shape: CONE, color: WALL, size: [0.6, 0.46, 0.04], at: [s * 0.86, 1.33, -0.15], turn: [0, Math.PI / 2, 0] })), { shape: STICK, color: '#a8564a', size: [0.045, 2.06, 0.045], at: [0, 1.62, -0.15], turn: [0, 0, Math.PI / 2] },
  // The roof over the porch, on thin posts with curls.
  ...place(range(20).map((i) => box([0.105, 0.04, 0.72], pick([TIN, '#d17a6a'], i), [-1.14 + i * 0.12, 0, 0], undefined, 0.02)), { at: [0, 1.08, 0.7], turn: [0.24, 0, 0] }), ...[-1.08, -0.36, 0.36, 1.08].flatMap((x): Piece[] => [box([0.055, 0.8, 0.055], '#ffffff', [x, 0.62, 0.98], undefined, 0.015), ...[-1, 1].map((s): Piece => ({ shape: new TorusGeometry(0.075, 0.014, 6, 12, 1.57), color: '#ffffff', at: [x + s * 0.1, 0.89, 0.98], turn: [0, 0, s > 0 ? 1.57 : 0] }))]), ...[-0.72, 0.72].flatMap((x) => [box([0.7, 0.04, 0.04], '#ffffff', [x, 0.5, 0.98], undefined, 0.012), ...range(5).map((i) => box([0.025, 0.26, 0.025], '#ffffff', [x + (i - 2) * 0.125, 0.36, 0.98], undefined, 0.008))]), ...steps(1.2, 0.6, ['#bd9272', '#cba080']),
  ...barrel([1.38, 0, -0.35], 1.25, ['#b9c6c9', '#a8b7bb'], '#8fa0a5'), box([0.2, 0.55, 0.2], '#c98f74', [0.55, 1.65, -0.35], undefined, 0.02), box([0.26, 0.06, 0.26], '#a8705a', [0.55, 1.93, -0.35], undefined, 0.02),
])
const gum = bake(place(gumTree(GUMS, 31, true), { size: 2.1 }))
const oldGum = bake(place(gumTree(['#8fb89c', '#a3cbae', '#7aa88e', '#b9d8bd'], 47, false), { size: 2.25 }))
const youngGum = bake(place(gumTree(GUMS, 12, true), { size: 1.35 }))
const swing = bake([...[-0.16, 0.16].map((x) => limb([x, 0, 0], [x, -1.0, 0], 0.011, '#e6cfa8')), box([0.42, 0.04, 0.17], '#cba080', [0, -1.0, 0], undefined, 0.015)])
const windpump: Piece[] = place([...[-1, 1].flatMap((x) => [-1, 1].map((z) => limb([x * 0.24, 0, z * 0.24], [x * 0.05, 1.9, z * 0.05], 0.022, '#8fa0a5'))), ...range(4).flatMap((i) => { const w = 0.21 - i * 0.045; const y = 0.35 + i * 0.42; return [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([x, z]) => box(x ? [0.02, 0.02, w * 2] : [w * 2, 0.02, 0.02], '#a8b7bb', [x! * w, y, z! * w], undefined, 0.005)) }), box([0.02, 0.2, 0.42], TIN, [0, 1.98, -0.38], undefined, 0.01), limb([0, 1.98, 0.1], [0, 1.98, -0.3], 0.018, '#8fa0a5')], { at: [2.42, 0, -3.95] })
const vane = bake([{ shape: BALL, color: '#8fa0a5', size: 0.05 }, { shape: new TorusGeometry(0.34, 0.009, 5, 30), color: '#8fa0a5' }, ...range(12).flatMap((i) => place([box([0.11, 0.3, 0.012], pick(['#dfe8ea', '#c9d6d9'], i), [0, 0.26, 0], [0, 0.4, 0], 0.006)], { turn: [0, 0, i * 0.5236] }))])

const wheel = (at: Point): Piece[] => place([{ shape: new TorusGeometry(0.115, 0.045, 8, 20), color: '#4c4752', size: [1, 1, 1.3] }, { shape: STICK, color: '#ffffff', size: [0.08, 0.07, 0.08], turn: [Math.PI / 2, 0, 0] }], { at })
const camper: Piece[] = place([
  box([1.12, 0.36, 0.56], '#5fb8b0', [0, 0.36, 0], undefined, 0.09, 3), box([1.06, 0.38, 0.54], '#fff6e6', [-0.02, 0.68, 0], undefined, 0.12, 3), box([1.14, 0.05, 0.58], '#ffffff', [0, 0.53, 0], undefined, 0.02), ...[-0.33, 0, 0.32].map((x) => box([0.25, 0.2, 0.02], '#bfe6ef', [x, 0.7, 0.27], undefined, 0.02)), box([0.02, 0.21, 0.42], '#bfe6ef', [0.515, 0.7, 0], undefined, 0.02), ...[-0.36, 0.36].flatMap((x) => [...wheel([x, 0.16, 0.26]), ...wheel([x, 0.16, -0.26])]), ...[-0.17, 0.17].map((z): Piece => ({ shape: BALL, color: '#fff2b8', size: [0.03, 0.06, 0.06], at: [0.56, 0.38, z], glow: 1.2 })), { shape: STICK, color: '#ffffff', size: [0.075, 0.02, 0.075], at: [0.57, 0.4, 0], turn: [0, 0, Math.PI / 2] },
  ...[['#ff8f5a', -0.12], ['#ffd45e', 0.12]].map(([color, z]): Piece => ({ shape: BALL, color: color as string, size: [0.5, 0.025, 0.085], at: [-0.02, 0.92, z as number] })), ...[-0.25, 0.22].map((x) => box([0.03, 0.03, 0.5], '#8fa0a5', [x, 0.885, 0], undefined, 0.01)),
], { at: [4.05, 0, 1.25], turn: [0, -0.62, 0], size: 1.05 })
const fire: Piece[] = place([...range(9).map((i): Piece => ({ shape: BALL, color: pick(['#c98a6a', '#b0745a'], i), size: [0.08, 0.055, 0.065], at: [Math.cos(i * 0.698) * 0.24, 0.03, Math.sin(i * 0.698) * 0.24] })), ...range(4).map((i) => limb([Math.cos(i * 1.571) * 0.17, 0.02, Math.sin(i * 1.571) * 0.17], [0, 0.18, 0], 0.03, '#8a5a42')), ...([['#ff7a3d', 0.1, 0.3], ['#ffb03d', 0.07, 0.22], ['#ffe27a', 0.035, 0.14]] as const).map(([color, r, h]): Piece => ({ shape: CONE, color, size: [r, h, r], at: [0, 0.1 + h / 2, 0.01], glow: 1.35 })), ...[-1, 1].map((s) => limb([s * 0.33, 0, 0], [s * 0.33, 0.55, 0], 0.018, '#8a5a42')), limb([-0.36, 0.54, 0], [0.36, 0.54, 0], 0.014, '#8a5a42'), { shape: BALL, color: '#6b7a80', size: [0.09, 0.08, 0.09], at: [0, 0.42, 0] }, ...bend([[-0.07, 0.45, 0], [0, 0.55, 0], [0.07, 0.45, 0]], 0.007, '#4c4752')], { at: [-4.15, 0, 1.1] })
/** A sign with a jumping kangaroo. */
const sign: Piece[] = place([box([0.05, 0.75, 0.05], '#a8b7bb', [0, 0.37, 0], undefined, 0.012), box([0.42, 0.42, 0.03], '#ffc93d', [0, 0.85, 0.02], [0, 0, Math.PI / 4], 0.05), { shape: BALL, color: '#4c4038', size: [0.095, 0.065, 0.01], at: [0, 0.84, 0.04], turn: [0, 0, 0.6] }, { shape: BALL, color: '#4c4038', size: [0.038, 0.03, 0.01], at: [0.1, 0.95, 0.04] }, ...bend([[-0.06, 0.8, 0.04], [-0.13, 0.76, 0.04], [-0.17, 0.81, 0.04]], 0.013, '#4c4038'), ...bend([[-0.01, 0.8, 0.04], [0.04, 0.73, 0.04], [0.11, 0.73, 0.04]], 0.014, '#4c4038'), limb([0.1, 0.96, 0.04], [0.085, 1.02, 0.04], 0.01, '#4c4038')], { at: [1.5, 0, 4.35], turn: [0, -0.15, 0], size: 0.85 })
const grassTree = (at: Point, size: number): Piece[] => place([{ shape: STICK, color: '#5f4a42', size: [0.09, 0.3, 0.09], at: [0, 0.15, 0] }, ...range(46).map((i) => leaf(LONG_LEAF, pick(['#8aac5f', '#a3c274', '#b9d48c'], i), 0.3, i * 2.4, 0.15 + (i % 7) * 0.2, 0.52)), limb([0, 0.3, 0], [0, 0.85, 0], 0.016, '#a88a5a'), { shape: PILL, color: '#c9a876', size: [0.035, 0.12, 0.035], at: [0, 0.98, 0] }], { at, size })
const redRock: Piece[] = [[-8.9, -4.3, 2.0, 0.95], [-7.6, -5.4, 1.2, 0.6], [9.4, -4.2, 1.5, 0.8]].flatMap(([x, z, w, h]): Piece[] => range(5).map((i): Piece => ({ shape: MEDIUM_BALL, color: pick(['#c9683f', '#d97a4a', '#b85a38'], i), size: [w! * (1 - i * 0.07), h! * 0.36, w! * 0.72 * (1 - i * 0.08)], at: [x!, WATER_LEVEL + i * h! * 0.27, z!], shade: 0.5 })))
const blossoms = (at: Point, size: number, color: string): Piece[] => [...bush(at, size, color, 6, GUMS), ...range(22).map((i): Piece => { const y = 0.95 - i * 0.032; const r = Math.sqrt(1 - Math.min(0.99, y * y)); return { shape: SMALL_BALL, color, size: 0.036, at: [at[0] + Math.cos(i * 2.4) * r * size * 0.42, at[1] + size * (0.25 + y * 0.35), at[2] + Math.sin(i * 2.4) * r * size * 0.42] } })]

const still = bake([
  ...jetty({ planks: ['#cba080', '#bd9272', '#d8b094'], beam: '#94694f', post: '#8fa0a5', cap: '#ffffff' }), ...stonePath(['#d99a74', '#c98562', '#e6b08e']), ...windpump, ...camper, ...fire, ...sign, ...redRock,
  ...[[-4.15, 1.68, 0.1], [-4.7, 1.0, 1.35]].flatMap(([x, z, turn]) => place([{ shape: STICK, color: '#c9b59c', size: [0.11, 0.55, 0.11], at: [0, 0.1, 0], turn: [0, 0, Math.PI / 2] }, ...[-1, 1].map((s): Piece => ({ shape: STICK, color: '#f0e0c4', size: [0.092, 0.02, 0.092], at: [s * 0.275, 0.1, 0], turn: [0, 0, Math.PI / 2] }))], { at: [x!, 0, z!], turn: [0, turn!, 0] })),
  ...grassTree([-2.35, 0, -4.4], 1.15), ...grassTree([-4.95, 0, -0.75], 0.85), ...grassTree([3.55, 0, 2.85], 0.72), ...blossoms([-3.5, 0, 2.65], 0.6, '#ffd34f'), ...blossoms([-3.95, 0, 2.25], 0.45, '#e8483f'), ...blossoms([1.75, 0, -4.75], 0.62, '#ffd34f'), ...blossoms([-1.65, 0, -2.6], 0.42, '#e8483f'), ...rocks([1.7, 0, -2.55], 0.55, 4, ['#d97a4a', '#c9683f', '#e69a6a']),
  ...flowerRing(['#ffd34f', '#ff8f7a', '#fff6e6', '#c9a0e8'], '#8aa35a', { count: 36, seed: 27 }), ...alongShore(12, (at, i) => rocks(at, i % 3 ? 0.75 : 1.1, i + 3, ['#d97a4a', '#c9683f', '#e69a6a'])),
])
const post = bake([{ shape: STICK, color: '#b9a48c', size: [0.055, 0.64, 0.055], at: [0, 0.32, 0], turn: [0, 0, -0.02] }, { shape: MEDIUM_BALL, color: '#cbb89f', size: [0.055, 0.025, 0.055], at: [0.01, 0.64, 0] }])
const panel = bake([...[0.14, 0.33, 0.52].map((y) => limb([-PANEL_LENGTH / 2, y, 0], [PANEL_LENGTH / 2, y + 0.01, 0], 0.009, '#a8b7bb')), ...[-0.33, 0.33].map((x) => limb([x * PANEL_LENGTH, 0, 0], [x * PANEL_LENGTH + 0.02, 0.58, 0], 0.03, '#c9b59c'))])
const surfboard = bake([{ shape: BALL, color: '#fff6e6', size: [0.21, 0.045, 0.72] }, { shape: BALL, color: '#ff8f5a', size: [0.07, 0.05, 0.66] }, { shape: BALL, color: '#5fb8b0', size: [0.03, 0.054, 0.62] }, { shape: LEAF, color: '#5fb8b0', size: [0.18, 0.1, 0.18], at: [0, 0.03, -0.55], turn: [0, 0, 1.2] }])
