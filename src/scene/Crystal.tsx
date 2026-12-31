import { CylinderGeometry, TorusGeometry } from 'three'
import { bake, BALL, box, CONE, MEDIUM_BALL, pick, place, range, SMALL_BALL, STICK, type Piece } from './bake'
import { jetty, PANEL_LENGTH, rocks } from './common'
import { cluster, crystalfern, GEM, geodeAt, geodetree, glowCap, ICE, PRISM } from './crystalPlants'
import { directions } from './fur'
import { Alive, door, duskCloud, IslandScene, LightPools, Stars } from './islandKit'
import { onCircle, shoreRadius, WATER_LEVEL, type Point } from './layout'
import { limb } from './plantParts'
import { alongShore, stonePath } from './scenery'

/** Level 18: a home inside a giant geode, a mine cart full of gems and mushrooms that glow. */
export default function Crystal() {
  return (
    <IslandScene lawn={['#5fa8b8', '#74c0c8', '#5a92b8', '#86cfd0', '#8f9fe0']} bare={BARE} blades={12000} house={home} still={still} post={post} panel={panel} clouds={CLOUD} trees={[[geodes, [-3.75, 0, -2.5]], [mushrooms, [3.7, 0, -2.75]], [smallGeodes, [4.85, 0, -0.45]]]} floating={[[iceberg, 4.9, 8.1], [iceberg, -7.9, 5.4], [iceberg, 9.3, 1.4]]}
      drift={{ count: 90, colors: ['#9ff0ff', '#e0c4ff', '#ffc4ec', '#c9ffe4'], size: 190, speed: 0.14, sway: 0.6, shape: 'light', area: [14, 4, 14], floor: 0.1 }}>
      <LightPools spots={LIGHTS} />
      {[[0, 3.05, -3.6, 0.3], [-1.05, 2.45, -3.3, 0.16], [1.05, 2.55, -3.35, 0.18]].map(([x, y, z, size], i) => <Alive key={i} geometry={floater(i)} at={[x!, y!, z!]} size={size!} move={(group, time) => { group.position.y = Math.sin(time * 1.1 + i * 2) * 0.35; group.rotation.y = time * 0.6 }} />)}
      <Stars colors={['#ffffff', '#c4f0ff', '#e6d0ff']} />
    </IslandScene>
  )
}

const CLOUD = duskCloud('#9aa8e8', '#5a68b8')
const BARE: [number, number, number][] = [[-4.1, 1.15, 0.7]]
const LIGHTS: [number, number, number, string][] = [[0, -2.3, 1.3, '#ffd98a'], [-4.1, 1.15, 1.5, '#7fe8ff'], [4.05, 1.2, 1.3, '#d9a4ff'], [3.6, -2.3, 1.4, '#7fe8d8'], [-3.6, -2.0, 1.4, '#d0a0ff'], [-3.6, 2.6, 0.9, '#ff9fd8'], [3.4, 2.85, 0.9, '#8fd0ff'], [-1.75, -2.6, 0.8, '#ff9fd8'], [1.75, -2.6, 0.8, '#8fd0ff'], [1.2, 5.3, 1, '#ffd98a'], [-1.2, 5.3, 1, '#ffd98a']]
const ROCK = ['#7f86b4', '#6b72a4', '#949bc6']
const VIOLETS = ['#b58cf2', '#d3b0ff', '#9a6fe4', '#8fd4ff']

/** Half of a geode. Its crystals shine around the door. */
const home = bake([
  { shape: BALL, color: ROCK[1]!, size: [1.15, 1.22, 0.92], at: [0, 0.9, -0.15], shade: 0.4 }, ...directions(150).filter((out) => out.z < 0.42 && out.y > -0.6).map((out, i): Piece => ({ shape: MEDIUM_BALL, color: pick(ROCK, i), size: [0.17, 0.15, 0.16], at: [out.x * 1.13, 0.9 + out.y * 1.18, -0.15 + out.z * 0.9], shade: 0.4 })),
  { shape: BALL, color: '#fdf0ff', size: [0.98, 1.05, 0.2], at: [0, 0.94, 0.45], glow: 1.05 }, { shape: BALL, color: VIOLETS[0]!, size: [0.86, 0.93, 0.18], at: [0, 0.94, 0.53], glow: 1.1 }, { shape: BALL, color: '#7f5fd0', size: [0.72, 0.79, 0.14], at: [0, 0.94, 0.61], glow: 1.05 },
  ...range(40).map((i): Piece => { const a = i * 0.98; const r = 0.72 + (i % 3) * 0.075; return { shape: PRISM, color: pick(VIOLETS, i), size: [0.24, 0.24 + (i % 3) * 0.07, 0.24], at: [Math.sin(a) * r, 0.94 + Math.cos(a) * r * 1.08, 0.56], turn: [Math.PI / 2 - 0.55, 0, Math.sin(a) * 0.55], glow: 1.25 } }),
  ...door([0, 0.12, 0.76], [0.42, 0.56], '#8a6a9c', '#ffd98a', true), ...[-0.4, 0.4].flatMap((x): Piece[] => [{ shape: BALL, color: '#ffe9a8', size: [0.12, 0.15, 0.04], at: [x, 1.0, 0.75], glow: 1.4 }, { shape: new TorusGeometry(0.13, 0.025, 6, 6), color: '#ffd98a', at: [x, 1.0, 0.765], size: [0.95, 1.18, 1] }]), { shape: GEM, color: '#7fe8ff', size: [0.13, 0.18, 0.08], at: [0, 1.32, 0.78], glow: 1.5 },
  ...cluster([-1.18, 0, 0.35], 0.72, ['#8fe4ff', '#b7f0ff', '#6fc4f4'], 7), ...cluster([1.2, 0, 0.3], 0.8, ['#ff9fe0', '#ffc4ee', '#e07fd0'], 7), ...cluster([0.15, 1.95, -0.25], 0.62, VIOLETS, 8, 1.2), ...cluster([-0.75, 1.6, -0.3], 0.4, ICE, 5, 1.2), ...cluster([0.8, 1.55, -0.3], 0.4, ICE, 5, 1.2),
  ...range(2).map((i) => box([0.7 - i * 0.1, 0.07, 0.2], ROCK[2]!, [0, 0.03 + i * 0.045, 1.02 - i * 0.12], undefined, 0.025)),
])
const cap = (at: Point, size: number, color: string, tall: number): Piece[] => place(glowCap([0, 0, 0], size, color, tall), { at })
const floaters = ['#9ff0ff', '#ffb0e6', '#c9a8ff'].map((color) => bake([{ shape: GEM, color, size: [0.55, 0.95, 0.55], glow: 1.3 }, ...range(4).map((i): Piece => ({ shape: SMALL_BALL, color: '#ffffff', size: 0.07, at: [Math.cos(i * 1.57) * 0.85, 0.1, Math.sin(i * 1.57) * 0.85], glow: 1.6 }))]))
const floater = (i: number) => floaters[i]!

const geodes = bake(place(geodetree(true), { size: 2.05 }))
const smallGeodes = bake(place(geodetree(true), { size: 1.25 }))
const mushrooms = bake([...glowCap([0, 0, 0], 0.92, '#4fd8d0', 1.75), ...glowCap([0.72, 0, 0.42], 0.46, '#8f9fff', 0.95), ...glowCap([-0.68, 0, 0.4], 0.5, '#d08fff', 1.1), ...glowCap([-0.15, 0, 0.72], 0.26, '#ff9fd8', 0.5)])
const lantern = (at: Point, size: number): Piece[] => place([limb([0, 0, 0], [0, 0.85, 0], 0.03, '#8a6a7c'), limb([0, 0.84, 0], [0.2, 0.84, 0], 0.022, '#8a6a7c'), limb([0.19, 0.84, 0], [0.19, 0.74, 0], 0.008, '#5a5478'), { shape: STICK, color: '#ffe39a', size: [0.065, 0.14, 0.065], at: [0.19, 0.65, 0], glow: 1.5 }, ...[0.57, 0.73].map((y): Piece => ({ shape: STICK, color: '#5a5478', size: [0.08, 0.025, 0.08], at: [0.19, y, 0] })), ...range(4).map((i) => limb([0.19 + Math.cos(i * 1.57) * 0.07, 0.57, Math.sin(i * 1.57) * 0.07], [0.19 + Math.cos(i * 1.57) * 0.07, 0.73, Math.sin(i * 1.57) * 0.07], 0.007, '#5a5478'))], { at, size })

/** A cart on rails that is filled with gems. */
const cart: Piece[] = place([
  ...range(8).map((i) => box([0.1, 0.04, 0.62], '#8a6a7c', [(i - 3.5) * 0.24, 0.02, 0], undefined, 0.012)), ...[-0.2, 0.2].map((z) => box([1.95, 0.045, 0.04], '#a9b0d0', [0, 0.06, z], undefined, 0.01)),
  ...[-0.24, 0.24].flatMap((x) => [-0.2, 0.2].flatMap((z): Piece[] => [{ shape: STICK, color: '#5a5478', size: [0.1, 0.05, 0.1], at: [x, 0.16, z], turn: [Math.PI / 2, 0, 0] }, { shape: STICK, color: '#ffd98a', size: [0.04, 0.07, 0.04], at: [x, 0.16, z], turn: [Math.PI / 2, 0, 0] }])),
  { shape: new CylinderGeometry(0.62, 0.46, 0.42, 4, 1).toNonIndexed().rotateY(Math.PI / 4), color: '#8f7fae', size: [1, 1, 0.7], at: [0, 0.44, 0], shade: 0.4 }, box([0.96, 0.06, 0.68], '#ffd98a', [0, 0.65, 0], undefined, 0.02), ...range(17).map((i): Piece => { const r = 0.085 * Math.sqrt(i); return { shape: GEM, color: pick(ICE, i), size: [0.11, 0.14, 0.11], at: [Math.cos(i * 2.4) * r, 0.86 - r * 0.42, Math.sin(i * 2.4) * r * 0.72], turn: [i, i * 2, 0], glow: 1.25 } }),
], { at: [4.05, 0, 1.2], turn: [0, -0.6, 0], size: 1.0 })
const spring: Piece[] = place([
  { shape: STICK, color: '#3fa4d8', size: [0.62, 0.03, 0.5], at: [0, 0.02, 0], glow: 1.15 }, { shape: STICK, color: '#8ff0ff', size: [0.42, 0.036, 0.32], at: [0, 0.022, 0], glow: 1.25 }, ...range(17).map((i): Piece => ({ shape: BALL, color: pick(ROCK, i), size: [0.1, 0.08, 0.09], at: [Math.cos(i * 0.37) * 0.64, 0.03, Math.sin(i * 0.37) * 0.52] })), ...cluster([-0.45, 0, -0.42], 0.75, ['#8fe4ff', '#c4f4ff', '#6fc4f4'], 7), ...cluster([0.5, 0, -0.38], 0.5, ['#b7a4ff', '#d9ccff'], 5), ...cap([0.66, 0, 0.2], 0.13, '#ff9fd8', 0.26), ...cap([0.8, 0, 0.05], 0.1, '#7fe8a9', 0.2),
], { at: [-4.1, 0, 1.15], turn: [0, 0.5, 0] })
/** Big crystals that rise out of the sea. */
const seaCrystals: Piece[] = ([[-8.4, -4.0, 2.7, ['#8fd4ff', '#b7e8ff', '#6fb0f4']], [9.0, -3.7, 2.2, ['#d9a4ff', '#efccff', '#b57fe8']], [-10.6, 1.8, 1.3, ['#ff9fe0', '#ffc9ef']]] as [number, number, number, string[]][]).flatMap(([x, z, size, colors]) => [...cluster([x, WATER_LEVEL - 0.1, z], size, colors, 8, 1.1), ...rocks([x, WATER_LEVEL - 0.1, z], size * 0.9, 4, ROCK)])

const still = bake([
  ...jetty({ planks: ['#a48fb8', '#9680ac', '#b5a0c8'], beam: '#7a6694', post: '#7f86b4', cap: '#9ff0ff' }), ...stonePath(['#a4aad4', '#9198c6', '#b9bee2']), ...lantern([0.85, 0, 5.05], 1), ...lantern([-0.95, 0, 5.05], 1), ...cart, ...spring, ...seaCrystals,
  ...cluster([-2.3, 0, -4.4], 1.15, ['#ff9fe0', '#ffc4ee', '#e07fd0'], 8), ...cluster([2.1, 0, -4.55], 1.05, ['#9ff0d0', '#c9ffe8', '#6fd8b0'], 8), ...cluster([-4.95, 0, -0.75], 0.8, ['#ffe08f', '#fff0c4', '#ffc95f'], 7), ...cluster([-3.55, 0, 2.7], 0.62, ['#ff9fe0', '#ffc4ee'], 6), ...cluster([3.4, 0, 2.9], 0.6, ['#8fe4ff', '#c4f4ff'], 6), ...cluster([4.7, 0, 2.2], 0.45, ICE, 6),
  ...place(crystalfern(true), { at: [-1.7, 0, -2.65], size: 0.72 }), ...place(crystalfern(true), { at: [1.72, 0, -2.65], size: 0.72 }), ...cap([-4.0, 0, 2.2], 0.2, '#7fe8a9', 0.42), ...cap([-3.0, 0, 3.1], 0.16, '#8fa9ff', 0.32), ...geodeAt([-2.75, 0.2, -3.95], 0.55, ['#ffc94a', '#ffe59a', '#ffab5f'], [-0.5, 0.3, 0]), ...geodeAt([2.7, 0.18, -4.1], 0.5, ['#4fc4e8', '#9feaff', '#6fa4ff'], [-0.5, -0.3, 0]),
  ...range(38).flatMap((i): Piece[] => { const at = onCircle(0.4 + i * 0.152, 4.85 + ((i * 0.37) % 1) * 0.6); return i % 3 ? [{ shape: PRISM, color: pick(ICE, i), size: [0.24, 0.17 + (i % 4) * 0.04, 0.24], at: [at[0], -0.02, at[2]], turn: [Math.sin(i) * 0.3, i, Math.cos(i) * 0.3], glow: 1.2 }] : cap(at, 0.085, pick(['#7fe8d8', '#ff9fd8', '#b7a4ff'], i / 3), 0.17) }),
  ...alongShore(13, (at, i) => (i % 2 ? rocks(at, 0.9, i + 2, ROCK) : cluster(at, 0.55, [pick(ICE, i / 2), '#ffffff'], 5))), ...[1.0, 2.4, 3.9, 5.2].flatMap((angle, i) => cluster(onCircle(angle, shoreRadius(angle) + 0.25, WATER_LEVEL - 0.05), 0.75, [pick(ICE, i), pick(ICE, i + 1)], 6)),
])
const post = bake([{ shape: PRISM, color: '#a9c4ff', size: [0.46, 0.8, 0.46], at: [0, -0.02, 0], glow: 1.15 }, { shape: BALL, color: ROCK[1]!, size: [0.14, 0.08, 0.13], at: [0, 0.02, 0] }])
const panel = bake([...[0.2, 0.42].map((y) => limb([-PANEL_LENGTH / 2, y, 0], [PANEL_LENGTH / 2, y, 0], 0.02, '#8f7fae')), ...range(5).map((i): Piece => ({ shape: PRISM, color: pick(['#c9a8ff', '#8fe4ff', '#ffb0e6'], i), size: [0.22, 0.5 + (i % 2) * 0.08, 0.22], at: [(i - 2) * (PANEL_LENGTH / 5.4), 0, 0.02], glow: 1.12 }))])
const iceberg = bake([...cluster([0, -0.05, 0], 0.85, ['#9ff0ff', '#d9f8ff', '#b7a4ff'], 7), { shape: CONE, color: '#8fa0d8', size: [0.4, 0.2, 0.36], at: [0, -0.02, 0] }])
