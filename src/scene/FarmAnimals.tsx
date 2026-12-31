import { TorusGeometry, Vector3 } from 'three'
import { animal, ears, face, fourLegs, look, muzzle, patches, sway, type Part } from './animalKit'
import { ball, bead, birdLegs, birdWings, blush, both, dot, EAR, eyes, tube, tuft } from './animalParts'
import { FoldingWings, pulse } from './animalPieces'
import { bake, CONE, pick, range, type Piece } from './bake'
import { furry, plumage, quill, shortFace } from './fur'
import { leaf, PETAL } from './plantParts'
import type { Point } from './layout'

/** The five animals of the happy farm. */

const BACK = new Vector3(0, -0.4, -1).normalize()
const flower = (at: Point, size: number, color: string): Piece[] => [...range(5).map((i) => ({ ...leaf(PETAL, color, 0, i * 1.256, 0.3, size), at })), bead('#ffd45e', size * 0.28, [at[0], at[1] + size * 0.14, at[2]])]
const collar = (color: string, at: Point, radius: number, tilt: number): Piece[] => [{ shape: new TorusGeometry(radius, 0.014, 6, 24), color, at, turn: [Math.PI / 2 + tilt, 0, 0] }]

// ---------- Little goat ----------

const CREAM = '#fffaf0'
const goat = animal(1.12,
  {
    fur: furry([ball(CREAM, [0.165, 0.155, 0.23], [0, 0.34, -0.05]), ball(CREAM, [0.13, 0.145, 0.12], [0, 0.375, 0.12]), ball(CREAM, [0.082, 0.13, 0.085], [0, 0.49, 0.175], [0.45, 0, 0]), ...patches('#c98f62', [0.165, 0.155, 0.23], [0, 0.34, -0.05], [[1, 0.7, -0.5, 0.15], [-1, 0.5, 0.3, 0.13]])], { length: 0.042 }),
    solid: bake([...fourLegs('#fff3e2', '#7d6358', 0.09, [0.11, -0.18], 0.27), ...collar('#e8574f', [0, 0.5, 0.175], 0.1, 0.4), dot('#ffcf4a', [0.032, 0.036, 0.032], [0, 0.455, 0.285]), dot('#8a6a3a', 0.009, [0, 0.427, 0.3])]),
  },
  { fur: furry([ball(CREAM, [0.036, 0.062, 0.03], [0, 0.03, 0])], { length: 0.036 }), at: [0, 0.44, -0.27], turn: [-0.5, 0, 0], live: sway('z', 0.35, 9) },
  {
    at: [0, 0.645, 0.23], live: look,
    fur: furry([ball(CREAM, [0.128, 0.122, 0.128], [0, 0, 0]), ball(CREAM, [0.08, 0.066, 0.095], [0, -0.045, 0.1]), ball('#c98f62', [0.06, 0.065, 0.05], [0.075, 0.03, 0.085]), ...range(3).map((i) => tuft(CREAM, [0.02, 0.045 - i * 0.006, 0.02], [0, -0.12 - i * 0.022, 0.125 - i * 0.012])), tuft('#c98f62', [0.035, 0.045, 0.035], [0, 0.125, 0.03])], { length: 0.03, density: 68, hair: shortFace }),
    solid: bake([...both((side) => tube('#d9c0a0', [[side * 0.05, 0.09, -0.01], [side * 0.068, 0.17, -0.03], [side * 0.082, 0.2, -0.1], [side * 0.085, 0.175, -0.15]], 0.019)), ...face('#e58e96', -0.03, 0.19, [0.098, -0.03, 0.082], 0.9)]),
    parts: [{ eyes: eyes(0.07, 0.106, 0.026), at: [0, 0.03, 0] }, ears({ fur: furry([ball(CREAM, [0.036, 0.075, 0.017], [0, 0.065, 0])], { length: 0.02, density: 70 }), inside: bake([dot('#f7b9bd', [0.02, 0.05, 0.006], [0, 0.066, 0.017])]), at: [0.11, 0.045, -0.02], lean: 1.8, turn: 0.2 })],
  },
)

// ---------- Hen ----------

const GINGER = ['#e8935a', '#f2a86c', '#d97f48']
const peck: Part['live'] = (part, time) => { const down = pulse(time, 5, 1.3); part.rotation.set(down * 1.05 + Math.sin(time * 14) * 0.12 * down, Math.sin(time * 0.8) * 0.25 * (1 - down), 0) }
const hen = animal(1.18,
  { solid: bake([
    dot(GINGER[0]!, [0.175, 0.165, 0.205], [0, 0.29, -0.02]), ...plumage({ center: [0, 0.29, -0.02], radius: [0.18, 0.17, 0.21], flow: BACK, size: 0.095, count: 150, color: (out, i) => (out.z > 0.45 && out.y < 0.3 ? '#fbd0a0' : pick(GINGER, i)) }),
    ...plumage({ center: [0, 0.42, 0.1], radius: [0.088, 0.12, 0.085], flow: new Vector3(0, -1, -0.2), size: 0.08, count: 54, color: (_, i) => pick(['#ffc489', '#f7b274'], i) }),
    ...range(11).map((i) => quill(pick(['#8a4f3a', '#b56a45', '#6f4236'], i), [(i - 5) * 0.012, 0.36, -0.17], [0, Math.PI / 2 + (i - 5) * 0.13, 1.0 + (i % 2) * 0.22], 0.25, 0.7)),
    ...birdLegs(0.07, 0.15, '#f5a83d'),
  ]) },
  { node: <group scale={1.25}><FoldingWings shapes={birdWings(['#b56a45', '#8a4f3a'], GINGER, ['#fbd0a0', '#f2a86c'])} at={[0, 0.26, 0.05]} apart={0.12} /></group> },
  {
    at: [0, 0.5, 0.12], live: peck,
    solid: bake([dot('#ffc489', [0.098, 0.1, 0.098], [0, 0.03, 0]), ...plumage({ center: [0, 0.03, 0], radius: [0.1, 0.102, 0.1], flow: BACK, size: 0.06, count: 50, color: (_, i) => pick(['#ffc489', '#ffd3a0'], i) }).filter((_, i) => i > 4), ...range(4).map((i) => bead('#ef4b45', [0.018, 0.034 - Math.abs(i - 1.4) * 0.006, 0.026], [0, 0.145 - Math.abs(i - 1.2) * 0.012, 0.055 - i * 0.034])), { shape: CONE, color: '#f5b53d', size: [0.028, 0.06, 0.024], at: [0, 0.015, 0.12], turn: [Math.PI / 2 + 0.1, 0, 0] }, ...both((side) => bead('#ef4b45', [0.014, 0.026, 0.014], [side * 0.014, -0.035, 0.103])), ...blush(0.066, 0.005, 0.078, 0.02)]),
    parts: [{ eyes: eyes(0.05, 0.088, 0.021), at: [0, 0.05, 0] }],
  },
)

// ---------- Cow ----------

const cowBody: [Point, Point] = [[0.2, 0.185, 0.27], [0, 0.375, -0.05]]
const cow = animal(1.14,
  {
    fur: furry([ball('#ffffff', ...cowBody), ball('#ffffff', [0.15, 0.16, 0.13], [0, 0.42, 0.14]), ...patches('#4f454c', ...cowBody, [[1, 0.6, 0.35, 0.17], [-1, 0.9, -0.3, 0.19], [0.9, 0.2, -0.75, 0.15], [-1, -0.1, 0.55, 0.12]])], { length: 0.026, density: 72 }),
    solid: bake([...fourLegs('#fff4ee', '#6b5650', 0.115, [0.12, -0.19], 0.28, 0.046), dot('#f9b6bd', [0.075, 0.055, 0.075], [0, 0.205, -0.13]), ...both((side) => bead('#f29aa6', [0.012, 0.022, 0.012], [side * 0.032, 0.155, -0.11])), ...collar('#4fa3d9', [0, 0.5, 0.2], 0.13, 0.75), dot('#ffcf4a', [0.04, 0.044, 0.04], [0, 0.415, 0.325]), dot('#8a6a3a', 0.011, [0, 0.38, 0.342])]),
  },
  { at: [0, 0.47, -0.3], live: sway('z', 0.3, 2.2), solid: bake([tube('#ffffff', [[0, 0, 0], [0, -0.04, -0.045], [0, -0.17, -0.05]], 0.0135)]), fur: furry([ball('#4f454c', [0.026, 0.048, 0.026], [0, -0.2, -0.05])], { length: 0.03 }) },
  {
    at: [0, 0.605, 0.27], live: look,
    fur: furry([ball('#ffffff', [0.145, 0.145, 0.135], [0, 0, 0]), ball('#4f454c', [0.075, 0.085, 0.06], [-0.077, 0.035, 0.08]), tuft('#ffffff', [0.04, 0.045, 0.035], [0, 0.14, 0.04])], { length: 0.024, density: 74, hair: shortFace }),
    solid: bake([dot('#fbbdc0', [0.112, 0.08, 0.075], [0, -0.075, 0.1]), ...muzzle(-0.055, 0.168, 0.044, [0.122, -0.01, 0.072]), ...both((side) => tube('#f3e2c4', [[side * 0.08, 0.1, 0], [side * 0.125, 0.14, 0.005], [side * 0.125, 0.195, 0.012]], 0.02)), ...flower([0.105, 0.125, 0.07], 0.055, '#ff8fb0')]),
    parts: [{ eyes: eyes(0.077, 0.12, 0.027), at: [0, 0.03, 0] }, ears({ fur: furry([ball('#4f454c', [0.042, 0.075, 0.018], [0, 0.065, 0])], { length: 0.02, density: 70 }), inside: bake([dot('#f7a8b4', [0.024, 0.048, 0.006], [0, 0.066, 0.018])]), at: [0.13, 0.065, -0.02], lean: 1.65, turn: 0.2 })],
  },
)

// ---------- Pony ----------

const COAT = '#c98a5c'
const MANE = ['#fff0cf', '#ffe3b0']
const pony = animal(1.12,
  {
    fur: furry([ball(COAT, [0.17, 0.165, 0.25], [0, 0.385, -0.05]), ball(COAT, [0.135, 0.155, 0.125], [0, 0.42, 0.13]), ball(COAT, [0.09, 0.17, 0.1], [0, 0.56, 0.18], [0.45, 0, 0])], { length: 0.02, density: 78 }),
    solid: bake([...fourLegs(COAT, '#6b4f45', 0.1, [0.13, -0.2], 0.31, 0.044), ...both((side) => [0.13, -0.2].map((z) => dot('#fff3dc', [0.054, 0.045, 0.054], [side * 0.1, 0.085, z + 0.002])))]),
  },
  // A long mane and forelock.
  { fur: furry([...range(8).map((i) => tuft(pick(MANE, i), [0.038, 0.062, 0.052], [Math.sin(i * 1.9) * 0.018 + 0.03, 0.8 - i * 0.047, 0.16 - i * 0.026])), ...range(6).map((i) => tuft(pick(MANE, i + 1), [0.026, 0.06, 0.04], [0.095, 0.7 - i * 0.043, 0.15 - i * 0.02]))], { length: 0.045, density: 52 }) },
  { at: [0, 0.48, -0.28], live: sway('z', 0.22, 2.4), fur: furry(range(6).map((i) => tuft(pick(MANE, i), [0.04 + Math.sin(i * 0.6) * 0.014, 0.06, 0.042], [0, 0.01 - i * 0.055, -0.03 - Math.sin(i * 0.45) * 0.05])), { length: 0.046, density: 52 }) },
  {
    at: [0, 0.74, 0.27], live: look,
    fur: furry([ball(COAT, [0.115, 0.118, 0.125], [0, 0, 0]), ball(COAT, [0.078, 0.082, 0.11], [0, -0.05, 0.1]), ball('#fff3dc', [0.03, 0.075, 0.045], [0, 0.02, 0.105], [-0.3, 0, 0]), ball('#fff0e4', [0.072, 0.06, 0.055], [0, -0.075, 0.16])], { length: 0.018, density: 80, hair: shortFace }),
    solid: bake([...muzzle(-0.06, 0.214, 0.03, [0.09, -0.03, 0.09]), ...flower([-0.085, 0.105, 0.04], 0.055, '#ff7f8f'), ...flower([-0.05, 0.125, 0.0], 0.045, '#8fc4ff')]),
    parts: [{ fur: furry(range(3).map((i) => tuft(pick(MANE, i), [0.03, 0.05, 0.026], [(i - 1) * 0.03, 0.115 - Math.abs(i - 1) * 0.012, 0.07], [-0.4, 0, (i - 1) * -0.3])), { length: 0.034, density: 56 }) }, { eyes: eyes(0.074, 0.094, 0.027), at: [0, 0.028, 0] }, ears({ fur: furry([{ shape: EAR, color: COAT, size: [0.034, 0.105, 0.022] }], { length: 0.016, density: 78 }), inside: bake([{ shape: EAR, color: '#f3bfa6', size: [0.018, 0.07, 0.008], at: [0, 0.012, 0.016] }]), at: [0.062, 0.09, -0.02], lean: 0.22 })],
  },
)

// ---------- Duck family ----------

const duck = (coat: string[], breast: string, cap: string, size: number, at: Point): Part => ({
  at, size,
  live: (part, time) => { part.position.y = at[1] + Math.sin(time * 2.2 + at[2] * 5) * 0.025; part.rotation.z = Math.sin(time * 1.7 + at[2] * 3) * 0.05 },
  solid: bake([
    dot(coat[0]!, [0.16, 0.115, 0.235], [0, 0.07, -0.02]), ...plumage({ center: [0, 0.07, -0.02], radius: [0.165, 0.12, 0.24], flow: BACK, size: 0.1, count: 90, color: (out, i) => (out.z > 0.4 ? breast : pick(coat, i)) }),
    ...range(5).map((i) => quill(pick(coat, i), [(i - 2) * 0.02, 0.1, -0.2], [0, Math.PI / 2 + (i - 2) * 0.18, 0.55], 0.15, 0.8)), ...both((side) => range(4).map((i) => quill(pick(coat, i + 1), [side * 0.145, 0.12 - i * 0.02, 0.07], [side * 0.3, Math.PI / 2 + side * 0.08, -0.05 - i * 0.03], 0.27 - i * 0.02, 0.8))),
    dot(cap, [0.062, 0.1, 0.062], [0, 0.2, 0.14]),
  ]),
  parts: [{ at: [0, 0.31, 0.165], live: look, solid: bake([dot(cap, [0.09, 0.088, 0.092], [0, 0, 0]), dot('#ffb03d', [0.05, 0.014, 0.062], [0, -0.022, 0.115]), dot('#f39a2c', [0.042, 0.011, 0.045], [0, -0.04, 0.1]), ...blush(0.06, -0.015, 0.067, 0.02)]), parts: [{ eyes: eyes(0.045, 0.078, 0.02), at: [0, 0.02, 0] }] }],
})
const BABY = ['#ffdf6a', '#ffe98f']
const ducks = animal(2.1,
  duck(['#ffffff', '#f3efe8', '#fffdf8'], '#fffdf8', '#ffffff', 1.25, [0, 0, 0.42]),
  duck(BABY, '#fff0ae', BABY[0]!, 0.66, [0.09, 0, -0.08]), duck(BABY, '#fff0ae', BABY[0]!, 0.62, [-0.07, 0, -0.42]), duck(BABY, '#fff0ae', BABY[0]!, 0.58, [0.06, 0, -0.74]),
)

export default { goat, hen, cow, pony, ducks }
