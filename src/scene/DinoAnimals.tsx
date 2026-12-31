import { animal, fourPaws, look, patches, sway } from './animalKit'
import { bead, blush, both, dot, eyes, skinWings, tube } from './animalParts'
import { pulse, SkinWings } from './animalPieces'
import { bake, BALL, CONE, LEAF, pick, range, type Piece } from './bake'
import { directions } from './fur'
import type { Point } from './layout'

/** The five animals of the dinosaur valley. Their skin is smooth, with small bumps. */

type Round = [size: Point, at: Point]

/** Small round scales on the upper side of a body. */
const bumps = ([size, at]: Round, color: string, count: number): Piece[] =>
  directions(count).filter((out) => out.y > 0.1 && out.z < 0.75).map((out, i) => bead(color, 0.012 + (i % 3) * 0.004, [at[0] + out.x * size[0], at[1] + out.y * size[1], at[2] + out.z * size[2]]))
const claws = (x: number, zs: number[], reach: number, y = 0.022): Piece[] => both((side) => zs.flatMap((z) => [-1, 0, 1].map((i) => bead('#fff3dc', [0.014, 0.014, 0.018], [side * x + i * 0.032, y, z + reach - Math.abs(i) * 0.012]))))
/** A tail that gets thinner, from the origin backwards. */
const taper = (color: string, count: number, thick: number, step: number, rise: number): Piece[] =>
  range(count).map((i) => { const t = i / count; return dot(color, [thick * (1 - t * 0.86), thick * (1 - t * 0.86), step * 1.5], [0, Math.sin(t * 2.4) * rise, -i * step]) })
const horn = (at: Point, size: Point, turn: Point, color = '#fff3dc'): Piece => ({ shape: CONE, color, size, at, turn, shade: 0.2 })

// ---------- Triceratops ----------

const TEAL = '#5fb8a4'
const triBody: Round = [[0.2, 0.185, 0.27], [0, 0.32, -0.08]]
const triceratops = animal(1.15,
  { solid: bake([dot(TEAL, ...triBody), dot(TEAL, [0.15, 0.15, 0.13], [0, 0.35, 0.12]), dot('#d9f0c9', [0.15, 0.1, 0.21], [0, 0.215, -0.05]), ...bumps(triBody, '#3f9c8c', 60), ...fourPaws(TEAL, 0.125, [0.08, -0.22], [0.062, 0.115, 0.066]), ...claws(0.125, [0.08, -0.22], 0.078)]) },
  { at: [0, 0.32, -0.3], live: sway('y', 0.2, 1.8), solid: bake(taper(TEAL, 7, 0.105, 0.05, -0.05)) },
  {
    at: [0, 0.475, 0.18], live: look,
    solid: bake([
      // The frill, with round knobs along its edge.
      { shape: BALL, color: '#f2a65f', size: [0.25, 0.235, 0.035], at: [0, 0.1, -0.055], turn: [-0.32, 0, 0], shade: 0.2 }, { shape: BALL, color: '#ffd08a', size: [0.195, 0.18, 0.035], at: [0, 0.095, -0.04], turn: [-0.32, 0, 0], shade: 0.1 },
      ...range(11).map((i) => { const a = -1.75 + i * 0.35; return dot('#fff3dc', [0.026, 0.034, 0.022], [Math.sin(a) * 0.247, 0.1 + Math.cos(a) * 0.225, -0.055 - Math.cos(a) * 0.074], [0, 0, -a]) }),
      ...range(5).map((i) => { const a = -1.1 + i * 0.55; return dot('#e8724f', [0.024, 0.032, 0.012], [Math.sin(a) * 0.15, 0.1 + Math.cos(a) * 0.14, -0.012 - Math.cos(a) * 0.047], [-0.32, 0, -a]) }),
      dot(TEAL, [0.142, 0.128, 0.142], [0, 0, 0.02]), dot(TEAL, [0.092, 0.08, 0.1], [0, -0.045, 0.125]), dot('#f2c26a', [0.05, 0.05, 0.05], [0, -0.052, 0.195]),
      ...both((side) => horn([side * 0.062, 0.155, 0.1], [0.024, 0.15, 0.024], [0.5, 0, side * -0.18])), horn([0, 0.032, 0.2], [0.024, 0.07, 0.024], [0.4, 0, 0]),
      ...both((side) => bead('#3f8f80', [0.009, 0.011, 0.007], [side * 0.03, -0.022, 0.218])), tube('#3f8f80', [[-0.055, -0.085, 0.185], [0, -0.1, 0.22], [0.055, -0.085, 0.185]], 0.006), ...blush(0.112, -0.025, 0.11, 0.03),
    ]),
    parts: [{ eyes: eyes(0.082, 0.132, 0.029), at: [0, 0.03, 0] }],
  },
)

// ---------- Stegosaurus ----------

const LIME = '#9ccc62'
const stegBody: Round = [[0.18, 0.18, 0.28], [0, 0.32, -0.06]]
const plate = (z: number, y: number, size: number, side: number, i: number): Piece[] => [
  dot(pick(['#ff9a5a', '#ffb25f'], i), [0.018, size, size * 0.72], [side * 0.03, y + size * 0.62, z], [0, 0, side * -0.16]), horn([side * (0.03 + size * 0.2), y + size * 1.45, z], [0.014, size * 0.75, size * 0.42], [0, 0, side * -0.16], pick(['#ff9a5a', '#ffb25f'], i)),
]
const stegosaurus = animal(1.15,
  { solid: bake([
    dot(LIME, ...stegBody), dot(LIME, [0.12, 0.125, 0.13], [0, 0.33, 0.14]), dot('#e9f4bf', [0.13, 0.1, 0.22], [0, 0.215, -0.03]), ...bumps(stegBody, '#7fb14c', 50), ...fourPaws(LIME, 0.115, [0.1, -0.2], [0.058, 0.115, 0.062]), ...claws(0.115, [0.1, -0.2], 0.073),
    ...([[0.17, 0.42, 0.05], [0.08, 0.465, 0.072], [-0.02, 0.485, 0.09], [-0.13, 0.475, 0.085], [-0.23, 0.44, 0.068]] as const).flatMap(([z, y, s], i) => plate(z, y, s, i % 2 ? 1 : -1, i)),
  ]) },
  { at: [0, 0.33, -0.3], live: sway('y', 0.3, 1.7), solid: bake([...taper(LIME, 8, 0.095, 0.05, 0.05), ...plate(-0.06, 0.09, 0.05, 1, 1), ...plate(-0.15, 0.085, 0.038, -1, 0), ...both((side) => [horn([side * 0.055, 0.085, -0.29], [0.014, 0.1, 0.014], [-0.4, 0, side * -1.0]), horn([side * 0.045, 0.08, -0.35], [0.013, 0.085, 0.013], [-0.7, 0, side * -0.9])])]) },
  {
    at: [0, 0.43, 0.27], live: look,
    solid: bake([dot(LIME, [0.118, 0.11, 0.12], [0, 0, 0]), dot(LIME, [0.082, 0.066, 0.092], [0, -0.035, 0.095]), dot('#e9f4bf', [0.066, 0.035, 0.07], [0, -0.065, 0.1]), ...both((side) => bead('#6f9c42', [0.009, 0.01, 0.007], [side * 0.028, -0.012, 0.182])), tube('#6f9c42', [[-0.052, -0.045, 0.155], [0, -0.062, 0.183], [0.052, -0.045, 0.155]], 0.006), ...blush(0.092, -0.02, 0.085, 0.027)]),
    parts: [{ eyes: eyes(0.072, 0.1, 0.028), at: [0, 0.03, 0] }],
  },
)

// ---------- Pterosaur ----------

const CORAL = '#f58f72'
const pterosaur = animal(1.12,
  { solid: bake([dot(CORAL, [0.11, 0.145, 0.105], [0, 0.23, 0], [0.2, 0, 0]), dot('#ffe3c4', [0.08, 0.12, 0.06], [0, 0.22, 0.06], [0.2, 0, 0]), ...both((side): Piece[] => [dot(CORAL, [0.034, 0.055, 0.038], [side * 0.06, 0.09, 0]), dot('#e0704f', [0.036, 0.022, 0.055], [side * 0.06, 0.022, 0.025]), ...[-1, 0, 1].map((i) => bead('#fff3dc', 0.0085, [side * 0.06 + i * 0.018, 0.018, 0.078]))]), tube(CORAL, [[0, 0.14, -0.08], [0, 0.1, -0.17], [0, 0.13, -0.24]], 0.018), dot('#e0704f', [0.035, 0.012, 0.03], [0, 0.133, -0.25])]) },
  { node: <group scale={1.75}><SkinWings shapes={skinWings('#ffc29a', '#e0704f')} at={[0, 0.165, -0.035]} apart={0.045} /></group> },
  {
    at: [0, 0.45, 0.04], live: look,
    solid: bake([dot(CORAL, [0.112, 0.105, 0.11], [0, 0, 0]), dot('#ffd27a', [0.04, 0.034, 0.12], [0, -0.03, 0.15]), horn([0, -0.033, 0.27], [0.036, 0.1, 0.03], [Math.PI / 2 + 0.08, 0, 0], '#ffd27a'), dot('#f2b04f', [0.032, 0.014, 0.12], [0, -0.056, 0.15]),
      // The long crest at the back of the head.
      dot('#e0704f', [0.024, 0.055, 0.12], [0, 0.085, -0.11], [0.5, 0, 0]), dot('#ffd27a', [0.026, 0.026, 0.075], [0, 0.085, -0.1], [0.5, 0, 0]), ...blush(0.085, -0.025, 0.077, 0.027)]),
    parts: [{ eyes: eyes(0.066, 0.092, 0.029), at: [0, 0.025, 0] }],
  },
)

// ---------- Long-neck ----------

const SKY = '#7fb4e8'
const longBody: Round = [[0.19, 0.175, 0.255], [0, 0.3, -0.1]]
const longneck = animal(1.02,
  { solid: bake([dot(SKY, ...longBody), dot('#e6f2ff', [0.14, 0.1, 0.2], [0, 0.2, -0.08]), ...patches('#5f98d4', [0.205, 0.19, 0.27], longBody[1], [[1, 0.8, 0.2, 0.06], [0.7, 1, -0.5, 0.07], [1, 0.3, -0.5, 0.055], [-1, 0.7, 0.1, 0.065], [-0.8, 1, -0.5, 0.06], [-1, 0.2, -0.4, 0.05], [0, 1, 0.2, 0.055]], dot), ...fourPaws(SKY, 0.12, [0.05, -0.24], [0.06, 0.11, 0.064]), ...claws(0.12, [0.05, -0.24], 0.076)]) },
  { at: [0, 0.28, -0.3], live: sway('y', 0.28, 1.3), solid: bake(taper(SKY, 10, 0.095, 0.045, -0.06)) },
  {
    at: [0, 0.36, 0.08], live: (part, time) => part.rotation.set(Math.sin(time * 0.7) * 0.06, Math.sin(time * 0.5) * 0.12, Math.sin(time * 0.6) * 0.07),
    solid: bake([...range(9).map((i) => { const t = i / 8; return dot(SKY, 0.105 - t * 0.045, [0, t * 0.46, 0.02 + Math.sin(t * 1.9) * 0.085]) }), ...range(6).map((i) => dot('#5f98d4', [0.02, 0.024, 0.02], [0, 0.1 + i * 0.065, -0.062 + Math.sin(i * 0.33) * 0.085 + i * 0.004]))]),
    parts: [{
      at: [0, 0.54, 0.11], live: look,
      solid: bake([dot(SKY, [0.105, 0.098, 0.105], [0, 0, 0]), dot(SKY, [0.08, 0.06, 0.08], [0, -0.03, 0.08]), dot('#e6f2ff', [0.062, 0.03, 0.06], [0, -0.06, 0.085]), ...both((side) => bead('#4a82bd', [0.009, 0.01, 0.007], [side * 0.027, -0.006, 0.156])), tube('#4a82bd', [[-0.052, -0.04, 0.128], [0, -0.056, 0.157], [0.052, -0.04, 0.128]], 0.006), ...blush(0.084, -0.018, 0.074, 0.025),
        // It is eating a twig.
        tube('#7fae5a', [[0.03, -0.05, 0.145], [0.09, -0.06, 0.17], [0.15, -0.035, 0.18]], 0.007), ...range(5).map((i): Piece => ({ shape: LEAF, color: pick(['#7cc45a', '#9fdc7a'], i), size: 0.08, at: [0.085 + i * 0.017, -0.055 + i * 0.006, 0.17], turn: [0, i * 1.9, 0.4] }))]),
      parts: [{ eyes: eyes(0.064, 0.086, 0.027), at: [0, 0.03, 0] }],
    }],
  },
)

// ---------- Baby T-rex ----------

const LEAFY = '#6fc07a'
const roar = (time: number) => pulse(time, 6, 1.7)
const trexArm = bake([dot(LEAFY, [0.026, 0.055, 0.028], [0, -0.04, 0]), ...[-1, 1].map((i) => bead('#fff3dc', [0.0085, 0.014, 0.0085], [i * 0.013, -0.095, 0.006]))])
const trex = animal(1.2,
  { solid: bake([
    dot(LEAFY, [0.165, 0.18, 0.17], [0, 0.29, -0.03], [0.2, 0, 0]), dot('#f0f7c9', [0.12, 0.145, 0.09], [0, 0.28, 0.07], [0.2, 0, 0]), ...range(4).map((i) => tube('#d5e6a4', [[-0.085, 0.2 + i * 0.05, 0.135 - Math.abs(i - 1) * 0.008], [0, 0.192 + i * 0.05, 0.166 - Math.abs(i - 1) * 0.01], [0.085, 0.2 + i * 0.05, 0.135 - Math.abs(i - 1) * 0.008]], 0.004)), ...bumps([[0.165, 0.18, 0.17], [0, 0.29, -0.03]], '#4fa564', 44),
    ...both((side) => [dot(LEAFY, [0.075, 0.105, 0.09], [side * 0.12, 0.155, -0.02]), dot(LEAFY, [0.062, 0.035, 0.095], [side * 0.13, 0.034, 0.03])]), ...claws(0.13, [0.03], 0.09, 0.024),
  ]) },
  { at: [0, 0.2, -0.16], live: sway('y', 0.32, 2.2), solid: bake(taper(LEAFY, 8, 0.105, 0.046, -0.06)) },
  { at: [0, 0.335, 0.12], live: (part, time) => part.children.forEach((arm, i) => { arm.rotation.set(-0.9 - Math.sin(time * 16 + i) * 0.35 * roar(time), 0, (i ? 1 : -1) * 0.25) }), parts: [-1, 1].map((side) => ({ solid: trexArm, at: [side * 0.12, 0, 0] as Point })) },
  {
    at: [0, 0.525, 0.05], live: (part, time) => part.rotation.set(-roar(time) * 0.32, Math.sin(time * 0.7) * 0.16 * (1 - roar(time)), 0),
    solid: bake([dot(LEAFY, [0.165, 0.145, 0.155], [0, 0.03, 0]), dot(LEAFY, [0.132, 0.078, 0.12], [0, 0.0, 0.135]), ...both((side) => [bead('#4fa564', [0.011, 0.012, 0.008], [side * 0.04, 0.035, 0.246]), ...blush(0.135, -0.005, 0.105, 0.032)]), ...range(6).map((i) => horn([(i - 2.5) * 0.036, -0.058, 0.222 - Math.abs(i - 2.5) ** 2 * 0.0085], [0.011, 0.03, 0.011], [Math.PI, 0, 0], '#ffffff')), ...range(4).map((i) => dot('#ff9a5a', [0.014, 0.032, 0.026], [0, 0.175 - i * i * 0.013, -0.01 - i * 0.048], [-i * 0.35, 0, 0]))]),
    parts: [{ at: [0, -0.045, 0.02], live: (part, time) => { part.rotation.x = 0.04 + roar(time) * 0.62 }, solid: bake([dot('#8fd08f', [0.115, 0.042, 0.12], [0, -0.022, 0.1]), dot('#f27f8c', [0.085, 0.022, 0.092], [0, 0.005, 0.1])]) }, { eyes: eyes(0.09, 0.128, 0.031), at: [0, 0.075, 0] }],
  },
)

export default { triceratops, stegosaurus, pterosaur, longneck, trex }
