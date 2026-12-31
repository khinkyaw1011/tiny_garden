import { TorusGeometry } from 'three'
import { animal, arms, ears, hops, look, sitting, sway, type Part } from './animalKit'
import { ball, bead, blush, both, dot, eyes, grin, mouth, tube, tuft } from './animalParts'
import { pulse } from './animalPieces'
import { bake, BALL, box, CONE, pick, PILL, range, STICK, THIN_STICK, type Piece } from './bake'
import { furry, shortFace } from './fur'
import type { Point } from './layout'
import { button, TOYS } from './toyPlants'

/** The five animals of the toy island: every one is a toy itself. */

const ring = (color: string, radius: number, thick: number, at: Point, turn: Point = [Math.PI / 2, 0, 0]): Piece => ({ shape: new TorusGeometry(radius, thick, 8, 28), color, at, turn, shade: 0.15 })

// ---------- Rubber duck ----------

const YOLK = '#ffd22e'
const squeak: Part['live'] = (part, time) => { const s = pulse(time, 4, 0.5); part.scale.set(1 + s * 0.12, 1 - s * 0.2, 1 + s * 0.12) }
const rubberduck = animal(1.3, { live: squeak, parts: [
  { gloss: bake([dot(YOLK, [0.2, 0.15, 0.235], [0, 0.155, -0.02]), dot(YOLK, [0.075, 0.085, 0.085], [0, 0.23, -0.2], [-0.7, 0, 0]), ...both((side) => [dot('#ffc414', [0.045, 0.085, 0.13], [side * 0.178, 0.185, -0.035], [0.25, side * 0.1, side * 0.2]), dot('#ffc414', [0.03, 0.045, 0.06], [side * 0.182, 0.235, -0.13], [0.5, side * 0.1, side * 0.2])])]) },
  { at: [0, 0.38, 0.075], live: look, gloss: bake([dot(YOLK, [0.15, 0.142, 0.145], [0, 0, 0]), dot('#ff8a2e', [0.072, 0.022, 0.07], [0, -0.028, 0.155], [-0.12, 0, 0]), dot('#f0761f', [0.058, 0.018, 0.05], [0, -0.055, 0.14], [0.12, 0, 0]), ...blush(0.105, -0.025, 0.105, 0.028), ...both((side) => dot('#ffc414', [0.018, 0.04, 0.018], [side * 0.018, 0.145, -0.01], [0, 0, side * -0.4]))]), parts: [{ eyes: eyes(0.068, 0.124, 0.031), at: [0, 0.03, 0] }] },
] })

// ---------- Teddy bear ----------

const HONEY = '#d9a066'
const teddy = animal(1.15,
  { fur: sitting(HONEY, '#f7ddb4', HONEY, 0.03), solid: bake([...both((side) => dot('#f7ddb4', [0.046, 0.046, 0.012], [side * 0.182, 0.076, 0.205], [0, side * 0.35, 0])), ...button([0, 0.27, 0.205], 0.05, '#5fb0e8', [-0.1, 0, 0]), ...button([0, 0.18, 0.21], 0.05, '#5fb0e8', [0.1, 0, 0]),
    // A patch with stitches on its tummy.
    ...range(5).map((i): Piece => ({ shape: THIN_STICK, color: '#8a5a3a', size: [0.0035, 0.026, 0.0035], at: [-0.092, 0.165 + i * 0.022, 0.178], turn: [0, 0, 1.4] }))]) },
  arms(HONEY, (part, time) => { const wave = pulse(time, 5, 2); part.children[1]!.rotation.set(-0.95 - wave * 1.5, 0, -0.42 + wave * (0.75 + Math.sin(time * 10) * 0.25)) }),
  { at: [0, 0.425, 0.125], gloss: bake([...both((side) => dot('#ef5350', [0.062, 0.042, 0.026], [side * 0.058, 0, 0], [0, 0, side * 0.3])), dot('#d9403d', [0.024, 0.026, 0.028], [0, 0, 0.01]), ...both((side) => dot('#ef5350', [0.022, 0.045, 0.014], [side * 0.03, -0.045, 0], [0, 0, side * 0.35]))]) },
  {
    at: [0, 0.575, 0.03], live: look,
    fur: furry([ball(HONEY, [0.185, 0.165, 0.16], [0, 0, 0]), ball('#f7ddb4', [0.08, 0.062, 0.065], [0, -0.05, 0.13])], { length: 0.026, density: 70, hair: shortFace }),
    solid: bake([dot('#6b4436', [0.033, 0.023, 0.02], [0, -0.022, 0.192]), dot('#ffffff', 0.007, [0.01, -0.012, 0.206]), ...mouth(-0.058, 0.186, 0.018), ...blush(0.12, -0.04, 0.122, 0.03), ...range(6).map((i): Piece => ({ shape: THIN_STICK, color: '#a8713f', size: [0.003, 0.02, 0.003], at: [0, 0.07 + i * 0.018, 0.153 - i * i * 0.0036], turn: [-0.3 - i * 0.12, 0, 1.4] }))]),
    parts: [{ eyes: eyes(0.075, 0.147, 0.027), at: [0, 0.025, 0] }, ears({ fur: furry([ball(HONEY, [0.064, 0.064, 0.032], [0, 0.04, 0])], { length: 0.024, density: 70 }), inside: bake([dot('#f7ddb4', [0.036, 0.036, 0.009], [0, 0.04, 0.03])]), at: [0.13, 0.115, -0.01], lean: 0.6 })],
  },
)

// ---------- Balloon dog ----------

const BUBBLE = '#b77ff2'
const puff = (size: Point, at: Point, turn: Point = [0, 0, 0]): Piece => ({ shape: BALL, color: BUBBLE, size, at, turn, shade: 0.22 })
const shine = (at: Point): Piece => dot('#f4e6ff', [0.014, 0.026, 0.012], at)
const balloondog = animal(1.12, { live: hops(0.1, 3), parts: [
  { gloss: bake([puff([0.092, 0.092, 0.19], [0, 0.35, -0.03]), ...both((side) => [puff([0.062, 0.14, 0.062], [side * 0.072, 0.155, 0.13]), puff([0.062, 0.14, 0.062], [side * 0.072, 0.155, -0.2])]), puff([0.062, 0.115, 0.062], [0, 0.47, 0.155], [0.25, 0, 0]), ...[[0, 0.35, 0.155], [0, 0.35, -0.215], [0, 0.575, 0.18]].map((at) => dot('#9a5fd9', 0.026, at as Point)), shine([-0.04, 0.41, 0.03])]) },
  { at: [0, 0.38, -0.23], live: sway('z', 0.4, 9), gloss: bake([puff([0.045, 0.125, 0.045], [0, 0.11, -0.05], [-0.4, 0, 0]), dot('#9a5fd9', [0.016, 0.02, 0.016], [0, 0.24, -0.1])]) },
  { at: [0, 0.625, 0.2], live: look, gloss: bake([puff([0.092, 0.086, 0.09], [0, 0.0, 0]), puff([0.068, 0.062, 0.1], [0, -0.025, 0.125]), ...both((side) => [puff([0.046, 0.105, 0.044], [side * 0.085, 0.105, -0.02], [0, 0, side * -0.45]), shine([side * 0.08, 0.14, 0.022])]), dot('#6f3fae', [0.02, 0.017, 0.016], [0, -0.02, 0.224]), ...blush(0.07, -0.02, 0.067, 0.022)]), parts: [{ eyes: eyes(0.052, 0.078, 0.024), at: [0, 0.028, 0] }] },
] })

// ---------- Rocking horse ----------

const WOOD = '#f3cf98'
const rock: Part['live'] = (part, time) => { const a = Math.sin(time * 2.4) * 0.13; part.rotation.x = a; part.position.set(0, Math.abs(a) * 0.05, a * 0.3) }
const rocker = (side: number): Piece[] => [tube('#ef5f56', range(9).map((i): Point => { const t = i / 4 - 1; return [side * 0.125, 0.026 + t * t * 0.09, t * 0.34] }), 0.024), ...[-1, 1].map((end) => dot('#ffc93d', 0.034, [side * 0.125, 0.118, end * 0.34]))]
const WOOL = ['#8a5a3c', '#a06c48']
const rockinghorse = animal(1.08, { live: rock, parts: [
  { solid: bake([...rocker(-1), ...rocker(1), ...[-0.17, 0.17].map((z): Piece => ({ shape: STICK, color: '#ffc93d', size: [0.018, 0.25, 0.018], at: [0, 0.058, z], turn: [0, 0, Math.PI / 2] })),
    dot(WOOD, [0.115, 0.115, 0.215], [0, 0.375, -0.02]), ...both((side): Piece[] => [-1, 1].map((end) => ({ shape: THIN_STICK, color: '#e6bb80', size: [0.03, 0.3, 0.03], at: [side * 0.1, 0.19, end * 0.165], turn: [end * -0.18, Math.PI, side * -0.17] }))), dot(WOOD, [0.066, 0.15, 0.078], [0, 0.51, 0.165], [0.5, 0, 0]),
    // A blue saddle with gold studs.
    dot('#4fa9ee', [0.118, 0.08, 0.1], [0, 0.42, -0.03]), dot('#ef5f56', [0.085, 0.036, 0.07], [0, 0.485, -0.03]), dot('#ef5f56', [0.06, 0.05, 0.02], [0, 0.505, -0.1]), ...both((side) => range(4).map((i) => bead('#ffc93d', 0.011, [side * 0.118, 0.4, 0.035 - i * 0.043]))),
  ]) },
  { fur: furry([...range(7).map((i) => tuft(pick(WOOL, i), [0.032, 0.05, 0.042], [0, 0.735 - i * 0.045, 0.16 - i * 0.026])), ...range(5).map((i) => tuft(pick(WOOL, i), [0.034, 0.05, 0.034], [0, 0.42 - i * 0.05, -0.24 - Math.sin(i * 0.7) * 0.04])), tuft(WOOL[0]!, [0.03, 0.042, 0.03], [0, 0.735, 0.235])], { length: 0.04, density: 54 }) },
  { at: [0, 0.66, 0.24], solid: bake([dot(WOOD, [0.092, 0.092, 0.1], [0, 0, 0]), dot(WOOD, [0.066, 0.064, 0.09], [0, -0.045, 0.085]), ...both((side) => [{ shape: CONE, color: WOOD, size: [0.026, 0.08, 0.018], at: [side * 0.055, 0.105, -0.01], turn: [0, 0, side * -0.2] } satisfies Piece, bead('#a8713f', [0.008, 0.01, 0.006], [side * 0.024, -0.03, 0.168]), dot('#ffc93d', 0.017, [side * 0.076, -0.03, 0.05])]), ring('#ef5f56', 0.075, 0.0095, [0, -0.03, 0.065], [0.35, 0, 0]), ...blush(0.07, -0.01, 0.068, 0.022), ...mouth(-0.07, 0.163, 0.013)]), parts: [{ eyes: eyes(0.06, 0.074, 0.024), at: [0, 0.022, 0] }] },
] })

// ---------- Little robot ----------

const TIN = '#a9c9dc'
const robot = animal(1.12,
  { solid: bake([
    box([0.3, 0.26, 0.23], TIN, [0, 0.27, 0], undefined, 0.05, 3), box([0.21, 0.15, 0.02], '#f4fafd', [0, 0.28, 0.116], undefined, 0.01), ...range(3).map((i): Piece => ({ ...dot(pick([TOYS[0]!, TOYS[1]!, TOYS[3]!], i), 0.018, [-0.062 + i * 0.062, 0.32, 0.128]), glow: 1.25 })), ...range(5).map((i) => box([0.021, 0.022 + ((i * 7) % 4) * 0.012, 0.01], '#4fb8f0', [-0.06 + i * 0.03, 0.235 + ((i * 7) % 4) * 0.006, 0.128], undefined, 0.003)),
    ...both((side) => [box([0.1, 0.06, 0.16], '#6f8ba0', [side * 0.082, 0.032, 0.02], undefined, 0.025, 2), { shape: STICK, color: '#8aa6ba', size: [0.03, 0.08, 0.03], at: [side * 0.082, 0.1, 0] } satisfies Piece, ...[-1, 1].flatMap((y) => dot('#7f9db2', 0.0115, [side * 0.125, 0.27 + y * 0.1, 0.118]))]), { shape: STICK, color: '#8aa6ba', size: [0.05, 0.06, 0.05], at: [0, 0.42, 0] },
  ]) },
  { at: [0, 0.33, 0], live: (part, time) => part.children.forEach((arm, i) => { const side = i ? 1 : -1; const wave = i ? pulse(time, 5, 2) : 0; arm.rotation.set(Math.sin(time * 1.5 + i * 2) * 0.15, 0, side * (0.22 + wave * (2.0 + Math.sin(time * 11) * 0.3))) }), parts: [-1, 1].map((side) => ({ at: [side * 0.165, 0, 0] as Point, solid: bake([dot('#6f8ba0', 0.04, [0, 0, 0]), ...range(4).map((i): Piece => ring(i % 2 ? '#8aa6ba' : '#c4dbe8', 0.02, 0.0125, [0, -0.04 - i * 0.026, 0])), ...[-1, 1].map((x) => ({ shape: PILL, color: '#ff8a5f', size: [0.0135, 0.018, 0.017], at: [x * 0.026, -0.165, 0], turn: [0, 0, x * 0.35] } satisfies Piece)), dot('#ff8a5f', [0.036, 0.022, 0.024], [0, -0.138, 0])]) })) },
  {
    at: [0, 0.565, 0], live: (part, time) => part.rotation.set(0, Math.sin(time * 0.8) * 0.3, 0),
    solid: bake([box([0.34, 0.25, 0.25], TIN, [0, 0, 0], undefined, 0.07, 3), box([0.27, 0.165, 0.02], '#34465a', [0, -0.002, 0.126], undefined, 0.01), ...both((side): Piece[] => [{ ...dot('#7ff0ff', [0.034, 0.042, 0.008], [side * 0.066, 0.016, 0.139]), glow: 1.45 }, { ...dot('#ffffff', [0.011, 0.013, 0.006], [side * 0.066 + 0.011, 0.03, 0.146]), glow: 1.4 }, { ...dot('#ff9fb8', [0.02, 0.011, 0.005], [side * 0.105, -0.034, 0.138]), glow: 1.15 }, { shape: STICK, color: '#ffc93d', size: [0.045, 0.036, 0.045], at: [side * 0.183, 0, 0], turn: [0, 0, Math.PI / 2] }]), { ...grin('#7ff0ff', 0.03, -0.042, 0.014, 0.0055, [{ size: [1, 1, 0.139], at: [0, 0, 0] }]), glow: 1.45 }, { shape: THIN_STICK, color: '#8aa6ba', size: [0.0105, 0.1, 0.0105], at: [0, 0.17, 0] }]),
    // The light on its head blinks.
    parts: [{ at: [0, 0.235, 0], live: (part, time) => part.scale.setScalar(0.85 + pulse(time, 1.2, 0.6) * 0.45), solid: bake([{ ...dot('#ff6f61', 0.034, [0, 0, 0]), glow: 1.5 }]) }],
  },
)

export default { rubberduck, teddy, balloondog, rockinghorse, robot }
