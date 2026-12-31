import { animal, ears, face, fourLegs, fourPaws, look, muzzle, patches, sway, type Part } from './animalKit'
import { ball, band, bead, blush, both, dot, EAR, eyes, INK, tube, tuft } from './animalParts'
import { pulse } from './animalPieces'
import { bake, CONE, pick, range } from './bake'
import { directions, furry, shortFace } from './fur'
import type { Point } from './layout'

/** The five animals of the wide savanna. */

type Round = [size: Point, at: Point]

// ---------- Zebra ----------

const PALE = '#fffaf2'
const STRIPE = '#4b424c'
const zebraBody: Round = [[0.165, 0.16, 0.25], [0, 0.4, -0.05]]
const zebra = animal(1.1,
  {
    fur: furry([
      ball(PALE, ...zebraBody), ball(PALE, [0.13, 0.15, 0.12], [0, 0.435, 0.13]), ball(PALE, [0.085, 0.165, 0.095], [0, 0.575, 0.18], [0.42, 0, 0]),
      ...range(5).map((i) => band(STRIPE, ...zebraBody, -0.72 + i * 0.29, 0.022)), ...range(4).map((i) => ball(STRIPE, [0.094 + i * 0.007, 0.0165, 0.103 + i * 0.005], [0, 0.67 - i * 0.058, 0.215 - i * 0.024], [0.42, 0, 0])),
    ], { length: 0.018, density: 80 }),
    solid: bake([...fourLegs(PALE, '#4b424c', 0.095, [0.13, -0.19], 0.32, 0.042), ...both((side) => [0.13, -0.19].flatMap((z) => range(3).map((i) => dot(STRIPE, [0.0475, 0.013, 0.0475], [side * (0.095 - i * 0.001), 0.1 + i * 0.05, z])))) ]),
  },
  { fur: furry(range(9).map((i) => tuft(i % 2 ? PALE : STRIPE, [0.021, 0.055, 0.032], [0, 0.88 - i * 0.045, 0.17 - i * 0.024 - Math.sin(i * 0.35) * 0.012], [-0.5, 0, 0])), { length: 0.03, density: 62 }) },
  { at: [0, 0.48, -0.29], live: sway('z', 0.3, 2.6), solid: bake([tube(PALE, [[0, 0, 0], [0, -0.04, -0.04], [0, -0.16, -0.045]], 0.013)]), fur: furry([ball(STRIPE, [0.026, 0.055, 0.026], [0, -0.2, -0.045])], { length: 0.034 }) },
  {
    at: [0, 0.76, 0.265], live: look,
    fur: furry([ball(PALE, [0.112, 0.115, 0.12], [0, 0, 0]), ball(PALE, [0.074, 0.076, 0.105], [0, -0.045, 0.1]), ball(STRIPE, [0.07, 0.058, 0.052], [0, -0.07, 0.165]), ...both((side) => [-0.35, 0.1, 0.55].map((a) => ball(STRIPE, [0.012, 0.055, 0.022], [side * (0.085 + a * 0.01), 0.02 - a * 0.05, 0.02 + a * 0.05], [0.4, 0, side * 0.35]))), ball(STRIPE, [0.013, 0.05, 0.03], [0, 0.065, 0.088], [-0.5, 0, 0])], { length: 0.016, density: 82, hair: shortFace }),
    solid: bake(muzzle(-0.055, 0.214, 0.03, [0.09, -0.028, 0.086])),
    parts: [{ eyes: eyes(0.073, 0.09, 0.027), at: [0, 0.03, 0] }, ears({ fur: furry([ball(PALE, [0.04, 0.062, 0.018], [0, 0.055, 0]), ball(STRIPE, [0.03, 0.022, 0.017], [0, 0.105, 0])], { length: 0.016, density: 78 }), inside: bake([dot('#f3c4bd', [0.022, 0.04, 0.006], [0, 0.052, 0.017])]), at: [0.068, 0.085, -0.02], lean: 0.38 })],
  },
)

// ---------- Giraffe ----------

const HONEY = '#ffd98a'
const TOFFEE = '#c98048'
const giraffeBody: Round = [[0.14, 0.14, 0.2], [0, 0.44, -0.05]]
const giraffe = animal(1.0,
  {
    fur: furry([ball(HONEY, ...giraffeBody), ball(HONEY, [0.11, 0.14, 0.1], [0, 0.49, 0.09]), ...patches(TOFFEE, ...giraffeBody, [[1, 0.8, 0.3, 0.09], [1, 0.1, -0.2, 0.095], [0.7, 1, -0.5, 0.09], [1, -0.1, 0.6, 0.075], [-1, 0.8, 0.2, 0.095], [-1, 0.0, -0.3, 0.09], [-0.7, 1, -0.6, 0.085], [-1, 0.1, 0.6, 0.08], [0, 1, 0, 0.09]])], { length: 0.016, density: 82 }),
    solid: bake(fourLegs('#ffe3a8', '#8a5a40', 0.08, [0.1, -0.16], 0.38, 0.036)),
  },
  { at: [0, 0.52, -0.24], live: sway('z', 0.35, 2.4), solid: bake([tube(HONEY, [[0, 0, 0], [0, -0.04, -0.04], [0, -0.15, -0.045]], 0.011)]), fur: furry([ball('#8a5a40', [0.022, 0.045, 0.022], [0, -0.18, -0.045])], { length: 0.03 }) },
  {
    // The long neck sways with the head.
    at: [0, 0.52, 0.12], live: (part, time) => part.rotation.set(Math.sin(time * 0.8) * 0.05, Math.sin(time * 0.5) * 0.1, Math.sin(time * 0.7) * 0.06),
    fur: furry([...range(6).map((i) => ball(HONEY, [0.075 - i * 0.004, 0.075, 0.075 - i * 0.004], [0, i * 0.08, 0.02 + i * 0.013])), ...range(8).map((i) => ball(TOFFEE, [0.032, 0.036, 0.032], [Math.sin(i * 2.3) * 0.045, 0.02 + i * 0.05, 0.03 + i * 0.008 + Math.cos(i * 2.3) * 0.042])), ...range(9).map((i) => tuft('#a8643a', [0.017, 0.032, 0.026], [0, 0.02 + i * 0.05, -0.058 + i * 0.009]))], { length: 0.016, density: 82 }),
    parts: [{
      at: [0, 0.5, 0.11], live: look,
      fur: furry([ball(HONEY, [0.112, 0.108, 0.115], [0, 0, 0]), ball('#fff0cc', [0.075, 0.062, 0.09], [0, -0.045, 0.095]), ball(TOFFEE, [0.045, 0.035, 0.03], [0, 0.075, 0.07])], { length: 0.016, density: 82, hair: shortFace }),
      solid: bake([...muzzle(-0.03, 0.18, 0.03, [0.09, -0.025, 0.074]), ...both((side) => [tube('#e8b86a', [[side * 0.04, 0.085, 0], [side * 0.048, 0.14, -0.004], [side * 0.05, 0.17, -0.004]], 0.014), dot('#8a5a40', [0.024, 0.022, 0.024], [side * 0.05, 0.178, -0.004])])]),
      parts: [{ eyes: eyes(0.07, 0.09, 0.027), at: [0, 0.025, 0] }, ears({ fur: furry([ball(HONEY, [0.032, 0.062, 0.015], [0, 0.055, 0])], { length: 0.016, density: 76 }), inside: bake([dot('#f7c9b0', [0.018, 0.04, 0.006], [0, 0.055, 0.014])]), at: [0.095, 0.05, -0.02], lean: 1.25, turn: 0.2 })],
    }],
  },
)

// ---------- Hippo ----------

const LILAC = '#a893b8'
const yawn = (time: number) => pulse(time, 7, 1.8)
const hippo = animal(1.18,
  {
    fur: furry([ball(LILAC, [0.235, 0.205, 0.28], [0, 0.29, -0.06]), ball('#d6b9c6', [0.17, 0.11, 0.22], [0, 0.175, -0.03]), ...fourPaws(LILAC, 0.135, [0.1, -0.2], [0.066, 0.1, 0.07])], { length: 0.008, density: 90 }),
    solid: bake(both((side) => [0.1, -0.2].flatMap((z) => [-1, 0, 1].map((i) => bead('#f3dfe4', [0.016, 0.014, 0.012], [side * 0.135 + i * 0.036, 0.022, z + 0.082 - Math.abs(i) * 0.012]))))),
  },
  { at: [0, 0.36, -0.33], live: sway('z', 0.5, 6), solid: bake([tube(LILAC, [[0, 0, 0], [0, -0.03, -0.03], [0, -0.09, -0.035]], 0.016)]) },
  {
    at: [0, 0.46, 0.2], live: (part, time) => part.rotation.set(-yawn(time) * 0.28, Math.sin(time * 0.6) * 0.14, 0),
    fur: furry([ball(LILAC, [0.155, 0.14, 0.145], [0, 0.02, 0]), ball('#b9a3c6', [0.168, 0.092, 0.115], [0, -0.03, 0.14])], { length: 0.008, density: 90 }),
    solid: bake([...both((side) => [dot('#7d6a8c', [0.018, 0.013, 0.012], [side * 0.058, 0.035, 0.226], [-0.5, 0, 0]), ...blush(0.125, 0.01, 0.105, 0.032), bead('#fffaf0', [0.017, 0.028, 0.015], [side * 0.082, -0.1, 0.205])])]),
    parts: [
      { at: [0, -0.075, 0.03], live: (part, time) => { part.rotation.x = 0.06 + yawn(time) * 0.7 }, solid: bake([dot('#a893b8', [0.142, 0.055, 0.115], [0, -0.03, 0.1]), dot('#f29aa6', [0.112, 0.03, 0.09], [0, 0.002, 0.1])]) },
      { eyes: eyes(0.077, 0.112, 0.027), at: [0, 0.088, 0] }, ears({ fur: furry([ball(LILAC, [0.035, 0.036, 0.018], [0, 0.028, 0])], { length: 0.008, density: 90 }), inside: bake([dot('#f3b9c6', [0.019, 0.02, 0.006], [0, 0.028, 0.017])]), at: [0.1, 0.135, -0.04], lean: 0.5 }),
      // A small bird rides on its head.
      { at: [0, 0.158, -0.02], live: (part, time) => { part.position.y = 0.158 + pulse(time, 2.7, 0.3) * 0.03 }, solid: bake([dot('#ffd04f', [0.04, 0.038, 0.046], [0, 0.036, 0]), dot('#ffd04f', 0.032, [0, 0.076, 0.018]), { shape: CONE, color: '#ff8f3d', size: [0.01, 0.024, 0.01], at: [0, 0.074, 0.056], turn: [Math.PI / 2, 0, 0] }, ...both((side) => [bead(INK, 0.006, [side * 0.015, 0.084, 0.044]), bead('#f2b52e', [0.012, 0.022, 0.034], [side * 0.038, 0.038, -0.008])]), bead('#f2b52e', [0.014, 0.008, 0.032], [0, 0.04, -0.052])]) },
    ],
  },
)

// ---------- Lion cub ----------

const SAND = '#f5bc62'
const lion = animal(1.15,
  { fur: furry([ball(SAND, [0.165, 0.155, 0.215], [0, 0.27, -0.06]), ball(SAND, [0.13, 0.15, 0.115], [0, 0.3, 0.08]), ball('#fff0cf', [0.09, 0.12, 0.07], [0, 0.285, 0.135]), ...fourPaws(SAND, 0.095, [0.12, -0.18])], { length: 0.026, density: 72 }) },
  { at: [0, 0.32, -0.25], live: sway('y', 0.5, 1.9), solid: bake([tube(SAND, [[0, 0, 0], [0, 0.04, -0.12], [0.02, 0.17, -0.2], [0.03, 0.28, -0.17]], 0.019)]), fur: furry([ball('#a85a34', [0.042, 0.06, 0.042], [0.03, 0.31, -0.165])], { length: 0.042, density: 56 }) },
  {
    at: [0, 0.525, 0.12], live: look,
    parts: [
      { fur: furry([...range(16).map((i) => { const a = (i / 16) * Math.PI * 2; return tuft(pick(['#c4703a', '#b5602f', '#d9824a'], i), [0.062, 0.08, 0.055], [Math.sin(a) * 0.17, Math.cos(a) * 0.158 + 0.01, -0.035], [0, 0, -a]) }), ball('#b5602f', [0.16, 0.15, 0.09], [0, 0.01, -0.06])], { length: 0.05, density: 50 }) },
      { fur: furry([ball(SAND, [0.158, 0.143, 0.14], [0, 0, 0.02]), ...both((side) => ball('#fff3dc', [0.05, 0.042, 0.045], [side * 0.036, -0.052, 0.14])), ball('#fff3dc', [0.045, 0.03, 0.04], [0, -0.088, 0.118]), ball('#ffd48a', [0.03, 0.055, 0.03], [0, 0.0, 0.147])], { length: 0.022, density: 74, hair: shortFace }) },
      { solid: bake([...face('#a85a50', -0.018, 0.187, [0.115, -0.035, 0.112]), ...both((side) => [0, 1, 2].map((i) => bead('#c98a4a', 0.0045, [side * (0.045 + (i % 2) * 0.014), -0.045 - i * 0.009, 0.182 - (i % 2) * 0.004])))]) },
      { eyes: eyes(0.068, 0.142, 0.028), at: [0, 0.026, 0] }, ears({ fur: furry([ball(SAND, [0.05, 0.05, 0.024], [0, 0.035, 0])], { length: 0.02, density: 70 }), inside: bake([dot('#ffe0c0', [0.028, 0.028, 0.008], [0, 0.035, 0.022])]), at: [0.115, 0.125, 0.02], lean: 0.55 }),
    ],
  },
)

// ---------- Little rhino ----------

const SLATE = '#9fa9b8'
const stamp: Part['live'] = (part, time) => { const p = pulse(time, 5, 1.6); part.position.y = Math.abs(Math.sin(time * 9)) * 0.035 * p; part.rotation.x = -Math.sin(time * 9) * 0.03 * p }
const rhino = animal(1.2, { live: stamp, parts: [
  {
    fur: furry([ball(SLATE, [0.215, 0.19, 0.28], [0, 0.32, -0.06]), ball('#aeb8c6', [0.185, 0.19, 0.12], [0, 0.35, 0.09]), ball('#aeb8c6', [0.2, 0.175, 0.1], [0, 0.34, -0.22]), ball('#c6ccd6', [0.15, 0.09, 0.2], [0, 0.2, -0.05]), ...fourPaws(SLATE, 0.125, [0.1, -0.2], [0.066, 0.11, 0.07])], { length: 0.008, density: 90 }),
    solid: bake([...both((side) => [0.1, -0.2].flatMap((z) => [-1, 0, 1].map((i) => bead('#eef0f2', [0.017, 0.015, 0.012], [side * 0.125 + i * 0.036, 0.022, z + 0.082 - Math.abs(i) * 0.012])))), ...directions(44).filter((out) => out.y > -0.1 && Math.abs(out.x) > 0.3).map((out) => bead('#8f99aa', [0.013, 0.013, 0.013], [out.x * 0.217, 0.32 + out.y * 0.192, -0.06 + out.z * 0.282]))]),
  },
  { at: [0, 0.4, -0.33], live: sway('z', 0.4, 5), solid: bake([tube(SLATE, [[0, 0, 0], [0, -0.03, -0.03], [0, -0.13, -0.035]], 0.014), dot('#6f7888', [0.018, 0.028, 0.018], [0, -0.14, -0.035])]) },
  {
    at: [0, 0.46, 0.2], live: look,
    fur: furry([ball(SLATE, [0.145, 0.135, 0.15], [0, 0, 0]), ball('#aeb8c6', [0.105, 0.09, 0.12], [0, -0.05, 0.125])], { length: 0.008, density: 90 }),
    solid: bake([{ shape: CONE, color: '#fff3dc', size: [0.05, 0.2, 0.05], at: [0, 0.095, 0.215], turn: [0.45, 0, 0] }, { shape: CONE, color: '#fff3dc', size: [0.034, 0.09, 0.034], at: [0, 0.108, 0.115], turn: [0.15, 0, 0] }, dot('#8f99aa', [0.056, 0.02, 0.056], [0, 0.022, 0.19], [0.45, 0, 0]), ...muzzle(-0.045, 0.24, 0.046, [0.115, -0.03, 0.105])]),
    parts: [{ eyes: eyes(0.088, 0.108, 0.027), at: [0, 0.03, 0] }, ears({ fur: furry([{ shape: EAR, color: SLATE, size: [0.036, 0.095, 0.022] }], { length: 0.008, density: 90 }), inside: bake([{ shape: EAR, color: '#f3c4c9', size: [0.02, 0.062, 0.008], at: [0, 0.012, 0.015] }]), at: [0.09, 0.105, -0.04], lean: 0.4 })],
  },
] })

export default { zebra, giraffe, hippo, lion, rhino }
