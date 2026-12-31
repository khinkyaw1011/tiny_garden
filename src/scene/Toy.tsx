import { TorusGeometry } from 'three'
import { bake, BALL, box, CONE, MEDIUM_BALL, pick, place, range, SMALL_BALL, STICK, type Piece } from './bake'
import { jetty, PANEL_LENGTH } from './common'
import { directions } from './fur'
import { Alive, door, IslandScene, pane } from './islandKit'
import { onCircle, shoreRadius, type Point } from './layout'
import { bend, limb } from './plantParts'
import { block, button, toyBalloon, TOYS, windmill } from './toyPlants'

/** Level 17: a castle of building blocks, and a little train that drives around the garden. */
export default function Toy() {
  return (
    <IslandScene lawn={['#8fe0a0', '#a5eab0', '#7bd290', '#c4f2c4']} blades={13000} house={castle} still={still} post={post} panel={panel} trees={[[pompom(0), [-3.55, 0, -2.45]], [pompom(1), [3.45, 0, -2.75]], [pompom(2), [4.3, 0, -0.55]]]} floating={[[ring, 4.9, 8.1], [ring, -7.9, 5.4], [ball, 9.3, 1.4], [ball, -10.4, -2.5]]}
      drift={{ count: 90, colors: ['#ff9fa0', '#ffe08a', '#9fdcff', '#b9f0b9', '#d9c4ff'], size: 95, speed: -0.32, sway: 0.7, shape: 'leaf' }}>
      {/* The train always drives forward along its rails. */}
      {TRAIN.map((shape, i) => <Alive key={i} geometry={shape} at={[0, 0, 0]} move={(group, time) => { const angle = time * 0.14 - i * 0.135; group.position.set(...onCircle(angle, RAIL, 0.05)); group.rotation.y = angle + Math.PI / 2 }} />)}
      <Alive geometry={pinwheel} at={[1.62, 0.92, -2.62]} move={(group, time) => { group.rotation.z = -time * 1.6 }} />
    </IslandScene>
  )
}

const RAIL = 5.05
const CREAM = '#fff6e2'

const tower = (x: number, z: number, height: number, color: string, roof: string): Piece[] => [
  { shape: STICK, color, size: [0.34, height, 0.34], at: [x, height / 2, z], shade: 0.2 }, { shape: STICK, color: CREAM, size: [0.38, 0.1, 0.38], at: [x, height, z] }, { shape: CONE, color: roof, size: [0.45, 0.72, 0.45], at: [x, height + 0.4, z] }, { shape: BALL, color: '#ffd45e', size: 0.07, at: [x, height + 0.79, z] },
  { shape: STICK, color: CREAM, size: [0.36, 0.06, 0.36], at: [x, 0.3, z] }, ...pane([x, height * 0.66, z + 0.335], [0.17, 0.24], '#ffffff'), box([0.22, 0.13, 0.012], roof === '#ffc93d' ? '#ff6f61' : '#ffc93d', [x + 0.12, height + 0.94, z], undefined, 0.005), limb([x, height + 0.8, z], [x, height + 1.02, z], 0.012, '#ffffff'),
]
const castle = bake([
  ...[0, 1].flatMap((level) => range(5 - level).map((i) => box([0.36, 0.36, 0.62], pick(TOYS, i * 2 + level * 3), [(i - (4 - level) / 2) * 0.37, 0.2 + level * 0.37, 0.1], undefined, 0.035, 2))), box([1.5, 0.75, 0.55], '#fff0d8', [0, 0.38, -0.2], undefined, 0.03), box([1.55, 0.14, 0.95], '#4fb8f0', [0, 0.83, -0.02], undefined, 0.04), ...range(5).map((i) => box([0.2, 0.18, 0.2], pick(TOYS, i + 1), [(i - 2) * 0.33, 0.98, 0.33], undefined, 0.03)),
  ...tower(-0.98, 0.05, 1.25, '#ff8f84', '#4fb8f0'), ...tower(0.98, 0.05, 1.25, '#ffd76a', '#ff6f61'), ...tower(0, -0.35, 1.55, '#a9e0b0', '#b58cf2'),
  { shape: STICK, color: CREAM, size: [0.31, 0.05, 0.31], at: [0, 0.42, 0.425], turn: [Math.PI / 2, 0, 0] }, box([0.62, 0.42, 0.05], CREAM, [0, 0.21, 0.425], undefined, 0.02), ...door([0, 0.03, 0.46], [0.36, 0.38], '#c98a5a', '#ffc93d', true), ...[-0.62, 0.62].flatMap((x) => button([x, 0.55, 0.43], 0.24, '#ffffff')), box([0.7, 0.05, 0.3], '#ffc93d', [0, 0.03, 0.68], undefined, 0.02),
])
/** A striped stick with a woollen ball on top. */
const pompomShapes = [['#ff8f9c', '#ffb3bc', '#ff7a8a'], ['#6fc4f4', '#9ad8f9', '#54b0ea'], ['#ffd35a', '#ffe28f', '#ffc53a']].map((wool, n) => bake(place([
  ...range(8).map((i): Piece => ({ shape: STICK, color: i % 2 ? '#ffffff' : pick(TOYS, n + 3), size: [0.09, 0.15, 0.09], at: [0, 0.075 + i * 0.15, 0] })), ...([[[0, 1.72, 0], 0.62], [[0.5, 1.32, 0.12], 0.36], [[-0.48, 1.38, 0.05], 0.38]] as [Point, number][]).flatMap(([at, r]): Piece[] => [{ shape: BALL, color: wool[2]!, size: r * 0.93, at }, ...directions(Math.round(r * 420)).map((out, i): Piece => ({ shape: MEDIUM_BALL, color: pick(wool, i), size: 0.085, at: [at[0] + out.x * r, at[1] + out.y * r, at[2] + out.z * r], shade: 0.35 }))]),
  ...button([0, 1.75, 0.66], 0.32, '#ffffff'), ...button([0.5, 1.33, 0.52], 0.2, pick(TOYS, n + 1)), ...button([-0.46, 1.4, 0.46], 0.2, pick(TOYS, n + 4)),
], { size: [1.08, 1.0, 0.78][n]! })))
const pompom = (i: number) => pompomShapes[i]!

const wheels = (xs: number[], r: number, color: string): Piece[] => xs.flatMap((x) => [-1, 1].flatMap((s): Piece[] => [{ shape: STICK, color, size: [r, 0.045, r], at: [x, r, s * 0.16], turn: [Math.PI / 2, 0, 0] }, { shape: STICK, color: '#ffffff', size: [r * 0.45, 0.06, r * 0.45], at: [x, r, s * 0.16], turn: [Math.PI / 2, 0, 0] }]))
/** All parts of the train drive towards -x. The rider in each wagon is a small ball with a face. */
const rider = (color: string): Piece[] => [{ shape: BALL, color, size: [0.1, 0.11, 0.1], at: [0, 0.39, 0] }, ...[-1, 1].flatMap((s): Piece[] => [{ shape: BALL, color, size: 0.042, at: [0.02, 0.48, s * 0.07] }, { shape: SMALL_BALL, color: '#3b3038', size: 0.014, at: [-0.09, 0.41, s * 0.038] }]), { shape: SMALL_BALL, color: '#fff6e2', size: [0.02, 0.026, 0.036], at: [-0.092, 0.375, 0] }]
const TRAIN = [
  bake([box([0.58, 0.07, 0.3], '#5a6fa8', [0, 0.13, 0], undefined, 0.02), { shape: STICK, color: '#ff6f61', size: [0.125, 0.34, 0.125], at: [-0.1, 0.28, 0], turn: [0, 0, Math.PI / 2] }, { shape: BALL, color: '#ffc93d', size: [0.05, 0.12, 0.12], at: [-0.27, 0.28, 0] }, box([0.2, 0.36, 0.28], '#4fb8f0', [0.19, 0.33, 0], undefined, 0.03), box([0.28, 0.05, 0.36], '#ff6f61', [0.19, 0.53, 0], undefined, 0.02), box([0.1, 0.13, 0.29], '#fff6e2', [0.19, 0.4, 0], undefined, 0.01), { shape: STICK, color: '#ffc93d', size: [0.04, 0.13, 0.04], at: [-0.18, 0.45, 0] }, { shape: CONE, color: '#ffc93d', size: [0.075, 0.1, 0.075], at: [-0.18, 0.53, 0], turn: [Math.PI, 0, 0] }, { shape: BALL, color: '#fff2b8', size: 0.035, at: [-0.32, 0.33, 0], glow: 1.4 }, ...[-1, 1].map((s): Piece => ({ shape: SMALL_BALL, color: '#3b3038', size: 0.02, at: [-0.315, 0.28, s * 0.05] })), ...[-0.62, -0.7, -0.6].map((x, i): Piece => ({ shape: BALL, color: '#ffffff', size: 0.06 + i * 0.022, at: [x + 0.47, 0.68 + i * 0.13, 0] })), ...wheels([-0.2, 0.0, 0.2], 0.08, '#ffc93d')]),
  ...([['#ffc93d', '#ff9fb4'], ['#6fcf7a', '#d9a878'], ['#b58cf2', '#9fdcff']] as const).map(([color, toy]) => bake([box([0.46, 0.2, 0.32], color, [0, 0.22, 0], undefined, 0.03), box([0.5, 0.04, 0.36], '#ffffff', [0, 0.33, 0], undefined, 0.015), limb([-0.36, 0.15, 0], [0.3, 0.15, 0], 0.016, '#5a6fa8'), ...rider(toy), ...wheels([-0.13, 0.13], 0.08, '#ff6f61')])),
]
const rails: Piece[] = [
  ...range(84).map((i) => { const angle = (i / 84) * Math.PI * 2; return box([0.09, 0.035, 0.42], '#c99a6a', onCircle(angle, RAIL, 0.018), [0, angle, 0], 0.012) }),
  ...[-0.13, 0.13].map((r): Piece => ({ shape: new TorusGeometry(RAIL + r, 0.02, 6, 110), color: '#a9b7d0', at: [0, 0.05, 0], turn: [Math.PI / 2, 0, 0] })),
]

const abacus: Piece[] = place([...[-1, 1].map((s) => box([0.07, 0.82, 0.12], '#c98a5a', [s * 0.46, 0.42, 0], undefined, 0.02)), ...[0.05, 0.8].map((y) => box([0.98, 0.07, 0.14], '#c98a5a', [0, y, 0], undefined, 0.02)), ...range(4).flatMap((row): Piece[] => [{ shape: STICK, color: '#dfe4ea', size: [0.01, 0.88, 0.01], at: [0, 0.2 + row * 0.16, 0], turn: [0, 0, Math.PI / 2] }, ...range(6).map((i): Piece => ({ shape: BALL, color: pick(TOYS, row), size: [0.045, 0.066, 0.066], at: [-0.36 + i * 0.095 + (i > 1 + row ? 0.2 : 0), 0.2 + row * 0.16, 0] }))])], { at: [-4.0, 0, 1.15], turn: [0, 0.65, 0], size: 0.95 })
/** Blocks, a beach ball and stacking rings on the lawn. */
const beachBall = (at: Point, size: number): Piece[] => place(range(3).map((i): Piece => ({ shape: BALL, color: pick(['#ff6f61', '#4fb8f0', '#ffc93d'], i), size: [0.4, 1, 1.02], turn: [0, i * 1.0472, 0] })).concat({ shape: BALL, color: '#ffffff', size: 0.97 }), { at, size, turn: [0.5, 0, 0.4] })
const rings = (at: Point, size: number): Piece[] => place([{ shape: STICK, color: '#c98a5a', size: [0.34, 0.06, 0.34], at: [0, 0.03, 0] }, ...range(5).map((i): Piece => ({ shape: new TorusGeometry(0.24 - i * 0.032, 0.085 - i * 0.006, 10, 26), color: pick(TOYS, i), at: [0, 0.13 + i * 0.145, 0], turn: [Math.PI / 2, 0, 0] })), { shape: BALL, color: '#ff6f61', size: 0.12, at: [0, 0.88, 0] }], { at, size })
const slide: Piece[] = place([...[-1, 1].flatMap((s) => [limb([-0.35, 0, s * 0.18], [-0.12, 0.85, s * 0.18], 0.028, '#4fb8f0'), limb([0.02, 0, s * 0.18], [-0.12, 0.85, s * 0.18], 0.028, '#4fb8f0')]), ...range(4).map((i) => limb([-0.3 + i * 0.053, 0.18 + i * 0.19, -0.18], [-0.3 + i * 0.053, 0.18 + i * 0.19, 0.18], 0.022, '#ffc93d')), ...[-1, 1].flatMap((s) => bend([[-0.1, 0.86, s * 0.17], [0.2, 0.66, s * 0.17], [0.6, 0.24, s * 0.17], [0.95, 0.12, s * 0.17]], 0.032, '#ff6f61')), ...range(12).map((i) => { const t = i / 11; const y = 0.82 - 0.72 * (t < 0.72 ? t * 1.28 : 0.92 + (t - 0.72) * 0.28); return box([0.13, 0.03, 0.34], '#ff8f84', [-0.1 + t * 1.04, y, 0], [0, 0, t > 0.1 && t < 0.74 ? -0.8 : -0.15], 0.01) })], { at: [3.72, 0, 1.25], turn: [0, -0.75, 0], size: 1.05 })
const pinwheel = bake(windmill([0, 0, 0], 0.36, ['#ff6f61', '#ffc93d', '#4fb8f0', '#6fcf7a']))
const pencil = (at: Point, turn: number, color: string): Piece[] => place([{ shape: STICK, color, size: [0.07, 0.9, 0.07], turn: [0, 0, Math.PI / 2], at: [0, 0.07, 0] }, { shape: CONE, color: '#f0cfa0', size: [0.07, 0.17, 0.07], at: [0.53, 0.07, 0], turn: [0, 0, -Math.PI / 2] }, { shape: CONE, color, size: [0.027, 0.065, 0.027], at: [0.585, 0.07, 0], turn: [0, 0, -Math.PI / 2] }, { shape: STICK, color: '#ff9fb4', size: [0.072, 0.1, 0.072], at: [-0.48, 0.07, 0], turn: [0, 0, Math.PI / 2] }], { at, turn: [0, turn, 0] })

const still = bake([
  ...jetty({ planks: ['#ff9f94', '#ffd98a', '#9fdcff', '#b5ecb9'], beam: '#c98a5a', post: '#ffffff', cap: '#ff6f61' }), ...range(9).flatMap((i) => place(button([0, 0, 0], 0.5, pick(TOYS, i)), { at: [i % 2 ? 0.13 : -0.13, 0.02, 3.62 + i * 0.34], turn: [-Math.PI / 2, 0, i] })), ...rails, ...abacus, ...slide,
  ...block([-1.62, 0, -2.75], 0.34, '#ff6f61', 0.3), ...block([-1.98, 0, -2.6], 0.32, '#4fb8f0', -0.3), ...block([-1.78, 0.34, -2.7], 0.3, '#ffc93d', 0.7), limb([1.62, 0, -2.66], [1.62, 0.92, -2.66], 0.025, '#ffffff'), ...beachBall([-3.3, 0.33, 2.75], 0.33), ...rings([-3.85, 0, 2.2], 0.72), ...block([3.15, 0, 2.9], 0.34, '#b58cf2', 0.5), ...block([3.5, 0, 2.68], 0.28, '#6fcf7a', -0.2), ...pencil([2.0, 0, 3.95], 0.5, '#ff9a4a'), ...pencil([-1.75, 0, 4.05], -0.7, '#4fb8f0'), ...pencil([-2.35, 0, -4.15], 0.1, '#6fcf7a'),
  ...([[2.25, -3.85], [-2.5, -3.6]] as const).flatMap(([x, z], n) => range(4).flatMap((i) => toyBalloon([x, 0.05, z], [x + [-0.2, 0.22, 0.02, 0.05][i]!, 1.35 + [0, 0.12, 0.42, -0.2][i]!, z + [0, 0.05, -0.05, 0.2][i]!], 0.17, pick(TOYS, i + n * 2)))),
  ...range(13).flatMap((i) => { const angle = 0.38 + i * 0.46; return i % 3 ? place(button([0, 0, 0], 0.55, pick(TOYS, i)), { at: onCircle(angle, shoreRadius(angle) - 0.5, -0.2), turn: [-1.25, angle, 0] }) : block(onCircle(angle, shoreRadius(angle) - 0.5, -0.25), 0.38, pick(TOYS, i), i) }),
])
/** The fence is made of crayons. */
const crayon = (at: Point, color: string, tall: number, r: number): Piece[] => place([{ shape: STICK, color, size: [r, tall, r], at: [0, tall / 2, 0] }, ...[0.16, 0.84].map((t): Piece => ({ shape: STICK, color: '#ffffff', size: [r * 1.05, 0.035, r * 1.05], at: [0, tall * t, 0] })), { shape: CONE, color, size: [r * 0.8, r * 1.9, r * 0.8], at: [0, tall + r * 0.9, 0] }], { at })
const post = bake(crayon([0, 0, 0], '#ff6f61', 0.62, 0.075))
const panel = bake([...range(6).flatMap((i) => crayon([(i - 2.5) * (PANEL_LENGTH / 6.4), 0.02, 0], pick(TOYS, i + 1), 0.42 + (i % 2) * 0.05, 0.052)), ...[0.17, 0.35].map((y) => box([PANEL_LENGTH, 0.035, 0.03], '#fffaf0', [0, y, -0.05], undefined, 0.01))])
const ring = bake([...range(10).map((i): Piece => ({ shape: new TorusGeometry(0.36, 0.13, 10, 6, Math.PI / 5), color: i % 2 ? '#ffffff' : '#ff6f61', turn: [Math.PI / 2, 0, i * 0.6283], at: [0, 0.03, 0] })), { shape: BALL, color: '#ffc93d', size: [0.12, 0.13, 0.12], at: [0.36, 0.2, 0] }, { shape: BALL, color: '#ffc93d', size: 0.1, at: [0.36, 0.36, 0] }, { shape: CONE, color: '#ff9a4a', size: [0.035, 0.09, 0.035], at: [0.36, 0.35, 0.12], turn: [Math.PI / 2, 0, 0] }, ...[-1, 1].map((s): Piece => ({ shape: SMALL_BALL, color: '#3b3038', size: 0.016, at: [0.36 + s * 0.04, 0.39, 0.09] }))])
const ball = bake(beachBall([0, 0.1, 0], 0.34))
