import { Vector3 } from 'three'
import { animal, arms, ears, face, fourLegs, Leaping, look, patches, sitting, soles, sway } from './animalKit'
import { ball, birdWings, blush, both, dot, earHair, EAR, eyes, INK, tube, tuft } from './animalParts'
import { Eyes, FoldingWings, pulse, Solid } from './animalPieces'
import { bake, CONE, LEAF, leafShape, pick, range, THIN_STICK, type Piece } from './bake'
import { cane } from './blossomPlants'
import { furry, plumage, quill, shortFace } from './fur'

/** The five animals of the blossom garden. */

// ---------- Red panda ----------

const RUST = '#d96a3a'
const SOOT = '#5b3b3a'
const SNOWY = '#fff6ec'
const redpanda = animal(1.12,
  { fur: sitting(RUST, SOOT, SOOT, 0.046), solid: bake(soles('#e9b0a4')) },
  // A thick tail with rings, laid around its side.
  { live: sway('y', 0.09, 1.3), fur: furry(range(9).map((i) => tuft(i % 2 ? '#f5b887' : RUST, [0.068 + Math.sin(i * 0.38) * 0.022, 0.07 + Math.sin(i * 0.38) * 0.02, 0.055], [0.1 + Math.sin(i * 0.26) * 0.3, 0.09 + i * 0.012, -0.19 + i * 0.045 - Math.sin(i * 0.35) * 0.05], [0, 0.4 - i * 0.16, 0])), { length: 0.05, density: 52 }) },
  arms(SOOT, (part, time) => { part.position.y = 0.37 + Math.sin(time * 12) * 0.006 * pulse(time, 4, 2) }),
  { at: [-0.02, 0.3, 0.24], turn: [0.1, 0, 0.75], solid: bake(cane([0, -0.13, 0], 0.26, 0.018, 2)) },
  {
    at: [0, 0.57, 0.035], live: look,
    fur: furry([ball(RUST, [0.225, 0.18, 0.18], [0, 0, 0]), ...both((side) => [ball(SNOWY, [0.075, 0.06, 0.055], [side * 0.135, -0.05, 0.105]), ball(SNOWY, [0.032, 0.022, 0.03], [side * 0.075, 0.088, 0.142]), ball('#a84a2c', [0.026, 0.05, 0.03], [side * 0.082, -0.06, 0.145], [0, 0, side * -0.4])]), ball(SNOWY, [0.075, 0.055, 0.07], [0, -0.055, 0.15])], { length: 0.038, density: 62, hair: shortFace }),
    solid: bake(face(INK, -0.03, 0.222, [0.15, -0.035, 0.142])),
    parts: [{ eyes: eyes(0.086, 0.171, 0.028), at: [0, 0.022, 0] }, ears({ fur: furry([{ shape: EAR, color: SNOWY, size: [0.075, 0.13, 0.035] }], { length: 0.032, density: 62, hair: earHair }), inside: bake([{ shape: EAR, color: SOOT, size: [0.043, 0.08, 0.012], at: [0, 0.012, 0.028] }]), at: [0.145, 0.11, -0.01], lean: 0.55, turn: 0.2 })],
  },
)

// ---------- Crane ----------

const DOWNWARDS = new Vector3(0, -0.35, -1).normalize()
const WHITE = ['#ffffff', '#f6f4f2']
const crane = animal(1.0,
  { solid: bake([
    dot('#ffffff', [0.125, 0.115, 0.215], [0, 0.45, -0.03], [-0.15, 0, 0]), ...plumage({ center: [0, 0.45, -0.03], radius: [0.13, 0.12, 0.22], flow: DOWNWARDS, size: 0.11, count: 96, color: (_, i) => pick(WHITE, i) }),
    ...range(9).map((i) => quill(i % 2 ? '#3f3a48' : '#544d5e', [(i - 4) * 0.016, 0.45, -0.17], [0, Math.PI / 2 + (i - 4) * 0.09, -0.5 - (i % 3) * 0.12], 0.26, 0.8)),
    ...both((side): Piece[] => [{ shape: THIN_STICK, color: '#54505e', size: [0.013, 0.36, 0.013], at: [side * 0.05, 0.19, 0] }, dot('#54505e', 0.02, [side * 0.05, 0.2, 0]), ...[-0.5, 0, 0.5].map((a) => tube('#54505e', [[side * 0.05, 0.012, 0], [side * 0.05 + Math.sin(a) * 0.035, 0.012, Math.cos(a) * 0.035], [side * 0.05 + Math.sin(a) * 0.07, 0.01, Math.cos(a) * 0.07]], 0.009))]),
  ]) },
  { node: <group scale={2.0}><FoldingWings shapes={birdWings(['#3f3a48', '#ffffff', '#ffffff'], WHITE, WHITE)} at={[0, 0.25, 0.025]} apart={0.058} speed={8} /></group> },
  {
    at: [0, 0.5, 0.13], live: (part, time) => part.rotation.set(Math.sin(time * 0.9) * 0.05 + pulse(time, 7, 1.6) * 0.45, Math.sin(time * 0.6) * 0.18, 0),
    solid: bake([tube('#ffffff', [[0, -0.05, -0.03], [0, 0.06, 0.06], [0, 0.19, 0.04]], 0.046), tube('#3f3a48', [[0, 0.16, 0.047], [0, 0.27, 0.035], [0, 0.38, 0.07]], 0.036), dot('#ffffff', [0.075, 0.072, 0.082], [0, 0.42, 0.085]), dot('#e8404a', [0.05, 0.026, 0.055], [0, 0.476, 0.085]), dot('#3f3a48', [0.05, 0.04, 0.03], [0, 0.4, 0.14]), { shape: CONE, color: '#b9a77f', size: [0.02, 0.17, 0.017], at: [0, 0.405, 0.24], turn: [Math.PI / 2 + 0.06, 0, 0] }, ...blush(0.056, 0.4, 0.128, 0.018)]),
    parts: [{ eyes: eyes(0.046, 0.148, 0.019), at: [0, 0.43, 0] }],
  },
)

// ---------- Spotted fawn ----------

const TAN = '#d9945f'
const fawnBody: [[number, number, number], [number, number, number]] = [[0.145, 0.14, 0.215], [0, 0.4, -0.05]]
const fawn = animal(1.1,
  {
    fur: furry([ball(TAN, ...fawnBody), ball(TAN, [0.11, 0.13, 0.1], [0, 0.435, 0.1]), ball(TAN, [0.07, 0.13, 0.075], [0, 0.545, 0.15], [0.35, 0, 0]), ball('#fff3e4', [0.075, 0.11, 0.06], [0, 0.44, 0.15]), ball('#fff3e4', [0.1, 0.05, 0.16], [0, 0.29, -0.04])], { length: 0.024, density: 74 }),
    solid: bake([...fourLegs('#d08a56', '#5b4038', 0.075, [0.09, -0.18], 0.34, 0.03), ...patches('#fff6e6', [0.166, 0.161, 0.236], fawnBody[1], [[0.9, 0.9, 0.3, 0.026], [0.9, 0.5, -0.1, 0.028], [0.7, 1, -0.4, 0.026], [0.9, 0.35, -0.7, 0.024], [0.4, 1, 0.1, 0.024], [0.35, 1, -0.7, 0.024], [-0.9, 0.9, 0.3, 0.026], [-0.9, 0.5, -0.1, 0.028], [-0.7, 1, -0.4, 0.026], [-0.9, 0.35, -0.7, 0.024], [-0.4, 1, 0.1, 0.024]], dot)]),
  },
  { at: [0, 0.48, -0.25], turn: [-0.7, 0, 0], live: sway('z', 0.3, 8), fur: furry([ball(TAN, [0.032, 0.06, 0.024], [0, 0.03, -0.008]), ball('#ffffff', [0.028, 0.055, 0.02], [0, 0.03, 0.012])], { length: 0.034 }) },
  {
    at: [0, 0.68, 0.19], live: look,
    fur: furry([ball(TAN, [0.128, 0.12, 0.125], [0, 0, 0]), ball(TAN, [0.07, 0.06, 0.085], [0, -0.04, 0.105]), ball('#fff3e4', [0.062, 0.042, 0.06], [0, -0.07, 0.12]), ...both((side) => ball('#ffe2c4', [0.036, 0.036, 0.026], [side * 0.07, 0.024, 0.098]))], { length: 0.022, density: 76, hair: shortFace }),
    solid: bake([...face(INK, -0.03, 0.186, [0.096, -0.03, 0.084], 0.95), ...both((side) => dot('#b5734a', [0.02, 0.026, 0.02], [side * 0.045, 0.125, -0.01])), ...range(5).map((i): Piece => ({ shape: LEAF, color: '#ffc0d6', size: [0.06, 0.05, 0.07], at: [-0.1, 0.1, 0.05], turn: [0.6, i * 1.256, 0.35] })), dot('#ffe27a', 0.014, [-0.103, 0.112, 0.06])]),
    parts: [{ eyes: eyes(0.073, 0.108, 0.029), at: [0, 0.02, 0] }, ears({ fur: furry([ball(TAN, [0.047, 0.1, 0.018], [0, 0.09, 0])], { length: 0.02, density: 72 }), inside: bake([dot('#ffd3c4', [0.027, 0.068, 0.007], [0, 0.092, 0.018])]), at: [0.1, 0.065, -0.02], lean: 1.05, turn: 0.3 })],
  },
)

// ---------- Tanuki ----------

const DUN = '#a98768'
const DARK = '#574640'
const tanuki = animal(1.15,
  { fur: sitting(DUN, '#fff3de', DARK, 0.05), solid: bake(soles('#d9b3a4')) },
  { at: [0, 0.14, -0.17], live: sway('y', 0.25, 1.6), fur: furry([ball(DUN, [0.095, 0.09, 0.14], [0, 0.03, -0.1], [0.4, 0, 0]), ball(DARK, [0.066, 0.064, 0.07], [0, 0.09, -0.21])], { length: 0.055, density: 50 }) },
  // It drums on its round belly.
  arms(DARK, (part, time) => { const drum = pulse(time, 5, 2.4); part.children.forEach((arm, i) => { arm.rotation.x = -0.95 + Math.sin(time * 13 + i * Math.PI) * 0.28 * drum }) }),
  {
    at: [0, 0.57, 0.04], live: look,
    fur: furry([ball(DUN, [0.205, 0.175, 0.17], [0, 0, 0]), ...both((side) => [ball(DARK, [0.075, 0.052, 0.05], [side * 0.098, 0, 0.13], [0, side * 0.4, side * -0.35]), ball('#fff3de', [0.05, 0.026, 0.035], [side * 0.085, 0.075, 0.133], [0, 0, side * -0.15]), ball('#fff3de', [0.07, 0.055, 0.055], [side * 0.13, -0.075, 0.075])]), ball('#fff3de', [0.07, 0.052, 0.085], [0, -0.055, 0.145])], { length: 0.04, density: 60, hair: shortFace }),
    solid: bake([...face(INK, -0.03, 0.232, [0.13, -0.062, 0.135]), { shape: LEAF, color: '#7cc45a', size: [0.26, 0.2, 0.3], at: [-0.12, 0.192, 0.03], turn: [0.2, 0.2, 0.12] }, tube('#5fa348', [[-0.16, 0.19, 0.04], [-0.1, 0.205, 0.03], [0.06, 0.212, -0.005]], 0.006)]),
    parts: [{ eyes: eyes(0.087, 0.176, 0.028), at: [0, 0.014, 0] }, ears({ fur: furry([ball(DARK, [0.055, 0.06, 0.028], [0, 0.04, 0])], { length: 0.024, density: 66 }), inside: bake([dot('#d9b3a4', [0.028, 0.032, 0.008], [0, 0.04, 0.026])]), at: [0.13, 0.125, -0.01], lean: 0.5 })],
  },
)

// ---------- Golden koi ----------

const FIN = leafShape({ width: 0.75, droop: 0.2, fold: 0.05, steps: 6, point: 0.7 })
const GOLD = ['#ffb03d', '#ffc45f', '#ff9a2e']
const koiBody: [[number, number, number], [number, number, number]] = [[0.165, 0.17, 0.44], [0, 0, 0]]
const koiShape = {
  body: bake([
    dot(GOLD[0]!, ...koiBody), dot('#fff3dc', [0.14, 0.12, 0.38], [0, -0.062, 0.03]), dot(GOLD[0]!, [0.075, 0.095, 0.2], [0, 0, -0.42]), ...patches('#fffaf0', ...koiBody, [[0.7, 1, 0.45, 0.16], [-0.8, 0.9, -0.2, 0.17], [0.7, 0.8, -0.5, 0.15]], dot), ...patches('#f2583a', ...koiBody, [[-0.6, 1, 0.55, 0.14], [0.8, 0.8, 0, 0.13]], dot),
    // Rows of scales.
    ...range(70).map((i): Piece => { const t = -0.8 + (i % 14) * 0.115; const a = -0.25 + Math.floor(i / 14) * 0.9; const ring = Math.sqrt(1 - t * t); return dot(pick(GOLD, i), [0.034, 0.012, 0.036], [Math.cos(a) * 0.163 * ring, Math.sin(a) * 0.168 * ring, t * 0.44], [0, 0, a - Math.PI / 2]) }),
    ...range(6).map((i): Piece => ({ shape: FIN, color: pick(['#ff9a2e', '#ffd27a'], i), size: [0.24 - i * 0.016, 0.18, 0.16], at: [0, 0.14, 0.13 - i * 0.055], turn: [Math.PI / 2, Math.PI / 2, -0.7 - i * 0.06] })),
    ...both((side): Piece[] => [{ shape: FIN, color: '#ffd27a', size: [0.27, 0.2, 0.24], at: [side * 0.125, -0.07, 0.2], turn: [0, side > 0 ? 0.7 : Math.PI - 0.7, -0.35] }, { shape: FIN, color: '#ffd27a', size: [0.17, 0.12, 0.15], at: [side * 0.09, -0.1, -0.15], turn: [0, side > 0 ? 0.8 : Math.PI - 0.8, -0.5] }]),
  ]),
  tail: bake(range(8).map((i): Piece => ({ shape: FIN, color: pick(['#ff9a2e', '#ffd27a', '#fff0c8'], i), size: [0.42 - Math.abs(i - 3.5) * -0.02, 0.2, 0.2], at: [0, 0, 0.03], turn: [Math.PI / 2, Math.PI / 2, -Math.PI / 2 + 0.77 - i * 0.22] }))),
  face: bake([dot('#ffc8a0', [0.05, 0.03, 0.03], [0, -0.045, 0.425]), dot('#c9604a', [0.026, 0.016, 0.016], [0, -0.045, 0.45]), ...both((side) => tube('#ffd27a', [[side * 0.045, -0.055, 0.42], [side * 0.075, -0.1, 0.45], [side * 0.09, -0.15, 0.43]], 0.008)), ...blush(0.105, -0.03, 0.345, 0.032)]),
  eyes: eyes(0.103, 0.335, 0.034),
}
const koi = () => (
  <Leaping size={1.7} tail={koiShape.tail} tailAt={[0, 0, -0.58]} wag="y">
    <Solid shape={koiShape.body} castShadow />
    <Solid shape={koiShape.face} />
    <Eyes shape={koiShape.eyes} y={0.055} />
  </Leaping>
)

export default { redpanda, crane, fawn, tanuki, koi }
