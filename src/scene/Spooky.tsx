import { CylinderGeometry, SphereGeometry, TorusGeometry } from 'three'
import { bake, BALL, box, CONE, LEAF, MEDIUM_BALL, pick, place, range, SMALL_BALL, STICK, type Piece } from './bake'
import { jetty, PANEL_LENGTH, rocks } from './common'
import { Alive, door, duskCloud, IslandScene, LightPools, pane, porthole, Stars, tiles } from './islandKit'
import { onCircle, WATER_LEVEL, type Point } from './layout'
import { bend, leaf, limb } from './plantParts'
import { alongShore, stonePath } from './scenery'
import { candle, crookedTree, hat, lanternPumpkin } from './spookyPlants'
import { bush } from './tree'

/** Level 19: a crooked house under a full moon. Everything here is friendly, only a bit spooky. */
export default function Spooky() {
  return (
    <IslandScene lawn={['#6f9a72', '#83ae80', '#5f8a6c', '#9abf8c', '#8a86b4']} blades={14000} house={manor} still={still} post={post} panel={panel} clouds={CLOUD} trees={[[oldTree, [-3.75, 0, -2.45]], [bareTree, [3.75, 0, -2.75]], [smallTree, [4.85, 0, -0.4]]]} floating={[[pumpkinBoat, 4.9, 8.1], [pumpkinBoat, -7.9, 5.4], [pumpkinBoat, 9.3, 1.4]]}
      drift={{ count: 60, colors: ['#ffb84a', '#c9a0ff', '#9ff0a8'], size: 180, speed: 0.13, sway: 0.8, shape: 'light', area: [14, 3.6, 14], floor: 0.1 }}>
      <LightPools spots={LIGHTS} />
      {/* Bats fly around the tower. */}
      {range(5).map((i) => <Alive key={i} geometry={bat} at={[0, 2.5 + (i % 3) * 0.35, -3.4]} move={(group, time) => { const angle = time * (0.45 + i * 0.05) + i * 1.3; group.position.set(Math.cos(angle) * (1.9 + (i % 2) * 0.7), Math.sin(time * 2 + i) * 0.15, Math.sin(angle) * 1.3); group.rotation.y = -angle; group.scale.set(0.75 + Math.sin(time * 11 + i) * 0.28, 1, 1) }} />)}
      <Alive geometry={brew} at={[4.05, 0.52, 1.2]} move={(group, time) => { group.rotation.y = time * 0.7; group.scale.y = 1 + Math.sin(time * 3) * 0.12 }} />
      <mesh geometry={moon} position={[-15, 7.5, -26]}><meshBasicMaterial color="#fff0c4" /></mesh>
      <Stars colors={['#ffffff', '#ffe6b0', '#dcc4ff']} />
    </IslandScene>
  )
}

const CLOUD = duskCloud('#a08fc8', '#6a5098')
const LIGHTS: [number, number, number, string][] = [[0, -2.25, 1.5, '#ffb84a'], [4.05, 1.2, 1.3, '#7fe88f'], [-1.6, -2.55, 0.9, '#ffb84a'], [1.62, -2.55, 0.9, '#ffb84a'], [-3.55, 2.7, 1, '#ffb84a'], [3.45, 2.9, 0.9, '#ffb84a'], [-4.15, 1.1, 1.2, '#c9a0ff'], [1.1, 5.25, 1, '#ffb84a'], [-1.15, 5.25, 1, '#ffb84a']]
const moon = new SphereGeometry(2.4, 28, 20)
const WALL = '#8f7fb0'
const TRIM = '#e6d4ec'
const ROOF = ['#54477a', '#625489', '#493d6c']
const GLOW = '#ffd06a'

/** A pointed roof with four sides. */
const spire = (at: Point, w: number, h: number, lean = 0): Piece[] => place([{ shape: new CylinderGeometry(0.02, 0.72, 1, 4, 5).toNonIndexed().rotateY(Math.PI / 4), color: ROOF[0]!, size: [w, h, w], at: [0, h / 2, 0], shade: 0.3 }, ...range(5).map((i): Piece => { const s = w * (1.06 - i * 0.2); return { ...box([s, 0.035, s], pick(ROOF, i + 1), [0, i * h * 0.19 + 0.02, 0], undefined, 0.012) } }), limb([0, h * 0.96, 0], [0, h + 0.22, 0], 0.014, '#493d6c'), { shape: SMALL_BALL, color: '#ffd45e', size: 0.045, at: [0, h + 0.23, 0] }], { at, turn: [0, 0, lean] })
const manor = bake([
  box([2.2, 0.14, 1.5], '#a49ab8', [0, 0.05, 0], undefined, 0.03), box([1.7, 1.05, 1.1], WALL, [0.1, 0.62, -0.1], undefined, 0.02), ...range(9).map((i) => box([1.715, 0.012, 1.115], '#7a6a9c', [0.1, 0.2 + i * 0.115, -0.1], undefined, 0.003)), ...[-0.73, 0.93].map((x) => box([0.08, 1.06, 0.08], TRIM, [x, 0.62, 0.45], undefined, 0.015)),
  // The main roof with a small gable.
  ...[1, -1].flatMap((s) => [...place([box([1.95, 0.06, 0.98], ROOF[0]!, [0, 0, 0], undefined, 0.02)], { at: [0.1, 1.45, -0.1 + s * 0.33], turn: [s * 0.88, 0, 0] }), ...place(tiles([0, 0, 0], 1.95, 0.98, 0.88, ROOF), { at: [0.1, 1.12, -0.1 + s * 0.66], turn: [0, s > 0 ? 0 : Math.PI, 0] })]), ...[-1, 1].map((s): Piece => ({ shape: CONE, color: WALL, size: [0.56, 0.7, 0.04], at: [0.1 + s * 0.83, 1.46, -0.1], turn: [0, Math.PI / 2, 0] })),
  // The leaning tower.
  ...place([box([0.62, 2.1, 0.62], '#9a8abc', [0, 1.05, 0], undefined, 0.02), ...range(9).map((i) => box([0.632, 0.012, 0.632], '#8272a4', [0, 0.2 + i * 0.22, 0], undefined, 0.003)), box([0.74, 0.08, 0.74], TRIM, [0, 2.1, 0], undefined, 0.02), ...porthole([0, 1.78, 0.32], 0.15, TRIM, GLOW, 1.5), ...pane([0, 1.15, 0.32], [0.22, 0.34], TRIM, GLOW, 1.45), ...spire([0, 2.13, 0], 0.86, 1.0, 0.07)], { at: [-0.88, 0.05, 0.18], turn: [0, 0, 0.045] }),
  ...door([0.12, 0.12, 0.47], [0.4, 0.58], '#6a4a70', TRIM, true), ...[-0.33, 0.6].flatMap((x) => pane([x, 0.72, 0.47], [0.24, 0.36], TRIM, GLOW, 1.45)), ...[-0.33, 0.6].map((x): Piece => ({ shape: CONE, color: ROOF[1]!, size: [0.2, 0.14, 0.09], at: [x, 1.0, 0.49] })), box([0.24, 0.6, 0.24], '#a49ab8', [0.68, 1.85, -0.3], [0, 0, -0.08], 0.02), box([0.31, 0.07, 0.31], '#8a80a0', [0.71, 2.15, -0.3], [0, 0, -0.08], 0.02),
  ...place([box([0.42, 0.42, 0.42], '#9a8abc', [0, 0.2, 0], undefined, 0.02), ...porthole([0, 0.24, 0.22], 0.12, TRIM, GLOW, 1.5), ...spire([0, 0.42, 0], 0.56, 0.5, -0.08)], { at: [0.4, 1.32, 0.12] }), ...range(3).map((i) => box([0.62 - i * 0.06, 0.06, 0.16], '#a49ab8', [0.12, 0.03 + i * 0.045, 0.9 - i * 0.12], undefined, 0.02)),
  // A cobweb in the corner and a bench of pumpkins.
  ...range(5).map((i) => limb([0.9, 1.1, 0.52], [0.9 - Math.sin(i * 0.39) * 0.3, 1.1 - Math.cos(i * 0.39) * 0.3, 0.52], 0.004, '#ffffff')), ...range(3).flatMap((n) => bend(range(5).map((i): Point => [0.9 - Math.sin(i * 0.39) * (0.1 + n * 0.08), 1.1 - Math.cos(i * 0.39) * (0.1 + n * 0.08), 0.52]), 0.004, '#ffffff')), ...lanternPumpkin([-0.18, 0.12, 0.72], 0.2, 0.1), ...lanternPumpkin([0.52, 0.12, 0.74], 0.24, -0.15),
])

const oldTree = bake(place(crookedTree('#7a6488'), { size: 1.95 }))
const bareTree = bake(place([...crookedTree('#6b567a'), ...range(14).map((i): Piece => ({ ...leaf(LEAF, pick(['#ff9a3d', '#ffb84a', '#e8703d'], i), 0, i * 2.4, -0.3, 0.14), at: pick<Point>([[0.33, 0.96, 0.05], [-0.33, 1.1, 0.06], [0.26, 1.26, -0.05], [-0.3, 0.82, 0.1], [0.1, 1.04, 0.28]], i) }))], { size: 2.05, turn: [0, 0.4, 0] }))
const smallTree = bake(place(crookedTree('#84709a'), { size: 1.25, turn: [0, -0.4, 0] }))
const bat = bake([{ shape: BALL, color: '#5a4a80', size: [0.06, 0.075, 0.055] }, { shape: BALL, color: '#5a4a80', size: 0.055, at: [0, 0.08, 0.02] }, ...[-1, 1].flatMap((s): Piece[] => [{ shape: CONE, color: '#5a4a80', size: [0.02, 0.06, 0.014], at: [s * 0.032, 0.145, 0.02] }, { shape: SMALL_BALL, color: '#ffe68a', size: 0.013, at: [s * 0.022, 0.09, 0.07], glow: 1.5 }, ...range(3).map((i): Piece => ({ shape: BALL, color: pick(['#6f5f9c', '#7c6bab'], i), size: [0.1, 0.055 - i * 0.008, 0.012], at: [s * (0.1 + i * 0.085), 0.04 - i * 0.022, 0], turn: [0, 0, s * (0.35 - i * 0.4)] }))])])

/** A big pot with green soup. */
const cauldron: Piece[] = place([{ shape: BALL, color: '#5a5470', size: [0.42, 0.36, 0.42], at: [0, 0.4, 0] }, { shape: new TorusGeometry(0.37, 0.055, 8, 28), color: '#6b6484', at: [0, 0.58, 0], turn: [Math.PI / 2, 0, 0] }, { shape: STICK, color: '#8ff09a', size: [0.35, 0.05, 0.35], at: [0, 0.6, 0], glow: 1.35 }, ...range(3).map((i) => limb([Math.cos(i * 2.1) * 0.24, 0.14, Math.sin(i * 2.1) * 0.24], [Math.cos(i * 2.1) * 0.32, 0, Math.sin(i * 2.1) * 0.32], 0.035, '#5a5470')), ...range(5).map((i) => limb([Math.cos(i * 1.256) * 0.42, 0.03, Math.sin(i * 1.256) * 0.42], [Math.cos(i * 1.256 + 2.9) * 0.1, 0.09, Math.sin(i * 1.256 + 2.9) * 0.1], 0.035, '#8a6a5c')), limb([0.1, 0.55, 0.05], [0.42, 1.0, -0.1], 0.022, '#c9966c')], { at: [4.05, 0, 1.2], size: 1.05 })
const brew = bake(range(11).map((i): Piece => ({ shape: MEDIUM_BALL, color: pick(['#a9ffb0', '#8ff09a', '#d0ffd0'], i), size: 0.035 + (i % 3) * 0.022, at: [Math.cos(i * 2.4) * 0.07 * Math.sqrt(i), 0.12 + (i % 4) * 0.07, Math.sin(i * 2.4) * 0.07 * Math.sqrt(i)], glow: 1.4 })))
/** Old stones with a kind face, a heart or a star. */
const stone = (at: Point, size: number, turn: number, lean: number): Piece[] => place([box([0.42, 0.42, 0.13], '#a9a0bc', [0, 0.21, 0], undefined, 0.03), { shape: STICK, color: '#a9a0bc', size: [0.21, 0.13, 0.21], at: [0, 0.42, 0], turn: [Math.PI / 2, 0, 0] }, box([0.54, 0.09, 0.24], '#8f86a4', [0, 0.03, 0], undefined, 0.02), ...[-0.07, 0.07].map((x): Piece => ({ shape: SMALL_BALL, color: '#5a5070', size: [0.024, 0.032, 0.012], at: [x, 0.42, 0.066] })), ...bend([[-0.06, 0.33, 0.068], [0, 0.305, 0.068], [0.06, 0.33, 0.068]], 0.01, '#5a5070'), ...range(5).map((i): Piece => ({ shape: MEDIUM_BALL, color: '#7fa87a', size: [0.06, 0.03, 0.05], at: [-0.2 + i * 0.09, 0.07, 0.09] }))], { at, size, turn: [0, turn, lean] })
const broom: Piece[] = place([limb([0, 0, 0], [0, 0.95, 0], 0.022, '#c9966c'), ...range(16).map((i) => limb([0, 0.28, 0], [Math.cos(i * 2.4) * 0.1, -0.02, Math.sin(i * 2.4) * 0.1], 0.012, pick(['#e3b964', '#d3a552'], i))), { shape: STICK, color: '#c9566a', size: [0.045, 0.05, 0.045], at: [0, 0.28, 0] }], { at: [1.36, 0.02, -2.95], turn: [-0.2, 0, 0.25] })

const still = bake([
  ...jetty({ planks: ['#8f7a94', '#806b86', '#9f8aa4'], beam: '#6b5874', post: '#6b5874', cap: '#ffb84a' }), ...stonePath(['#b4aac4', '#a198b4', '#c6bdd4']), ...cauldron, ...broom, ...lanternPumpkin([0.85, 0, 5.1], 0.46, 0), ...lanternPumpkin([-0.92, 0, 5.1], 0.42, 0.1),
  ...stone([-4.35, 0, 0.75], 1.05, 0.7, 0.06), ...stone([-3.75, 0, 1.35], 0.9, 0.55, -0.08), ...stone([-4.55, 0, 1.55], 0.8, 0.8, 0.1), ...candle([-4.0, 0, 0.85], 0.3, true), ...candle([-3.85, 0, 0.72], 0.2, true),
  ...lanternPumpkin([-3.5, 0, 2.7], 0.62, 0.35), ...lanternPumpkin([-3.95, 0, 2.25], 0.4, 0.5), ...lanternPumpkin([3.4, 0, 2.95], 0.55, -0.4), ...hat([3.4, 0.45, 2.95], 0.42, '#7f5fc4', '#8fe08a', [0, 0, -0.12]), ...lanternPumpkin([3.85, 0, 2.65], 0.36, -0.5), ...lanternPumpkin([-1.62, 0, -2.6], 0.38, 0.2), ...lanternPumpkin([1.68, 0, -2.55], 0.36, -0.2), ...lanternPumpkin([4.75, 0, 2.05], 0.34, -0.6),
  ...bush([-2.1, 0, -4.6], 0.75, '#c9a0ff', 3, ['#5f8a72', '#74a082', '#4f7866']), ...bush([2.0, 0, -4.7], 0.75, '#ff9a5a', 6, ['#5f8a72', '#74a082', '#4f7866']), ...bush([-4.9, 0, -0.75], 0.65, '#ffb84a', 5, ['#5f8a72', '#74a082', '#4f7866']),
  ...range(9).flatMap((i) => candle(onCircle([0.55, 0.95, 1.4, 2.2, 2.6, 3.7, 4.1, 5.0, 5.7][i]!, 5.25), 0.2 + (i % 3) * 0.05, true)), ...range(22).flatMap((i): Piece[] => { const at = onCircle(0.45 + i * 0.26, 4.9 + ((i * 0.37) % 1) * 0.5); return [limb(at, [at[0], 0.12, at[2]], 0.022, '#f4ecdf'), { shape: MEDIUM_BALL, color: pick(['#b58cf2', '#ff9a5a', '#8fb8e8'], i), size: [0.075, 0.05, 0.075], at: [at[0], 0.14, at[2]] }, ...range(3).map((n): Piece => ({ shape: SMALL_BALL, color: '#ffffff', size: 0.014, at: [at[0] + Math.cos(n * 2.1) * 0.045, 0.175, at[2] + Math.sin(n * 2.1) * 0.045] }))] }),
  ...alongShore(12, (at, i) => (i % 3 ? rocks(at, 0.95, i + 2, ['#9a90b0', '#867c9c', '#aea4c2']) : lanternPumpkin(at, 0.36, Math.atan2(at[0], at[2]) * 0.4))), ...rocks([-8.6, WATER_LEVEL - 0.05, -4.1], 2.8, 4, ['#7f7598', '#6d6486', '#9087a8']), ...place(crookedTree('#6b567a'), { at: [-8.6, 0.3, -4.1], size: 1.5 }), ...rocks([9.2, WATER_LEVEL - 0.05, -3.6], 2.1, 7, ['#7f7598', '#6d6486', '#9087a8']),
])
const post = bake([{ shape: STICK, color: '#5f5480', size: [0.045, 0.68, 0.045], at: [0, 0.34, 0] }, { shape: BALL, color: '#ffb84a', size: 0.075, at: [0, 0.74, 0], glow: 1.25 }, { shape: STICK, color: '#5f5480', size: [0.07, 0.03, 0.07], at: [0, 0.67, 0] }])
const panel = bake([...[0.12, 0.42].map((y) => box([PANEL_LENGTH, 0.03, 0.03], '#5f5480', [0, y, 0], undefined, 0.01)), ...range(7).flatMap((i): Piece[] => { const x = (i - 3) * (PANEL_LENGTH / 7.4); return [{ shape: STICK, color: '#6f6394', size: [0.014, 0.5, 0.014], at: [x, 0.3, 0] }, { shape: CONE, color: '#6f6394', size: [0.032, 0.09, 0.02], at: [x, 0.58, 0] }] })])
const pumpkinBoat = bake([...lanternPumpkin([0, -0.12, 0], 0.62, 0), ...hat([0, 0.4, 0], 0.4, '#7f5fc4', '#ffb84a', [0, 0, 0.12])])
