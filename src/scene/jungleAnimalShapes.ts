import { TorusGeometry, Vector3 } from 'three'
import { bake, LEAF, pick, PILL, range, SMALL_BALL, THIN_STICK, type Piece } from './bake'
import { ball, bead, birdWings, blush, both, dot, earHair, eyes, grin, INK, mouth, path, PINK, SMILE, tube, tuft, whiskers } from './animalParts'
import { directions, furry, plumage, quill, shortFace } from './fur'
import type { Point } from './layout'
import { bend } from './plantParts'

/** The shapes of the five jungle animals. They face +z and stand on y = 0. */

const BACKWARDS = new Vector3(0, -0.45, -1).normalize()

// ---------- Monkey ----------

const BROWN = '#a8704a'
const FACE = '#ffdcb8'

const loop = path([[0.03, 0.1, -0.17], [0.16, 0.08, -0.32], [0.33, 0.16, -0.27], [0.39, 0.34, -0.17], [0.33, 0.5, -0.14], [0.23, 0.46, -0.13], [0.25, 0.37, -0.12]])

export const monkey = {
  body: furry([
    ball(BROWN, [0.16, 0.2, 0.15], [0, 0.23, -0.02]), ball(FACE, [0.115, 0.145, 0.075], [0, 0.22, 0.085]),
    ...both((side) => [ball(BROWN, [0.075, 0.09, 0.13], [side * 0.125, 0.105, 0.02], [0, side * 0.3, 0])]),
  ], { length: 0.034, density: 64 }),
  feet: bake(both((side) => [dot(FACE, [0.045, 0.033, 0.075], [side * 0.165, 0.036, 0.15], [0, side * 0.3, 0]), ...range(4).map((toe) => bead(FACE, [0.013, 0.013, 0.022], [side * 0.182 + (toe - 1.5) * 0.02, 0.03, 0.222 - Math.abs(toe - 1.5) * 0.007]))])),
  tail: furry(range(26).map((i) => tuft(BROWN, 0.036 - (i / 25) * 0.007, loop.getPoint(i / 25).toArray())), { length: 0.026, density: 66 }),
  arm: furry([ball(BROWN, [0.044, 0.11, 0.048], [0, -0.085, 0])], { length: 0.026, density: 68 }),
  hand: bake([dot(FACE, [0.034, 0.036, 0.034], [0, -0.19, 0.005])]),
  /** One banana, half peeled. */
  snack: bake([
    ...bend([[-0.02, -0.1, 0], [0.012, -0.05, 0], [0.018, 0.01, 0]], 0.031, '#ffd84a'), ...bend([[0.018, 0.01, 0], [0.012, 0.06, 0], [-0.008, 0.105, 0]], 0.025, '#fff6d8'), dot('#7a5a38', [0.011, 0.018, 0.011], [-0.032, -0.128, 0]),
    ...range(3).map((i): Piece => ({ shape: LEAF, color: '#ffe27a', size: [0.115, 0.05, 0.08], at: [0.018, 0.012, 0], turn: [0, i * 2.1, -0.45] })),
  ]),
  head: furry([
    ball(BROWN, [0.2, 0.185, 0.18], [0, 0, 0]),
    ...both((side) => ball(FACE, [0.088, 0.09, 0.06], [side * 0.065, 0.025, 0.125], [0, side * 0.3, 0])), ball(FACE, [0.135, 0.088, 0.09], [0, -0.072, 0.11]),
    ...range(3).map((i) => tuft(BROWN, [0.024, 0.055, 0.03], [(i - 1) * 0.032, 0.185 - Math.abs(i - 1) * 0.01, 0.03], [0, 0, (1 - i) * 0.45])),
  ], { length: 0.028, density: 68, hair: shortFace }),
  face: bake([
    ...both((side) => dot('#a8684c', [0.0085, 0.0065, 0.006], [side * 0.014, -0.036, 0.205])),
    { shape: SMILE, color: '#a8584a', size: [0.058, 0.04, 0.024], at: [0, -0.077, 0.198], turn: [0.3, 0, Math.PI] }, ...blush(0.125, -0.062, 0.146, 0.032),
  ]),
  eyes: eyes(0.071, 0.178, 0.034),
  ear: furry([ball(BROWN, [0.068, 0.072, 0.03], [0, 0.055, 0])], { length: 0.018, density: 74, hair: earHair }),
  earInside: bake([dot(FACE, [0.045, 0.049, 0.014], [0, 0.053, 0.026])]),
}

// ---------- Tree frog ----------

const GREEN = '#6fcf5f'
const LIME = '#e9f7b4'
const TOE = '#ff9a4d'

export const frog = {
  body: bake([
    dot(GREEN, [0.19, 0.15, 0.2], [0, 0.17, -0.05], [-0.35, 0, 0]), dot(LIME, [0.155, 0.12, 0.14], [0, 0.145, 0.035]),
    ...directions(70).filter((out) => out.y > 0.45 && out.z < 0.3).map((out, i) => bead(i % 3 ? '#54b84e' : '#a5e57f', 0.012 + (i % 3) * 0.004, [out.x * 0.188, 0.175 + out.y * 0.145, -0.055 + out.z * 0.19])),
    ...both((side) => [
      dot(GREEN, [0.075, 0.075, 0.145], [side * 0.19, 0.1, -0.07], [0.15, side * 0.4, 0]), ...bend([[side * 0.23, 0.075, 0.03], [side * 0.27, 0.035, -0.04], [side * 0.27, 0.025, 0.07]], 0.028, '#5fc053'),
      ...bend([[side * 0.12, 0.16, 0.07], [side * 0.165, 0.1, 0.12], [side * 0.135, 0.03, 0.16]], 0.03, GREEN),
      ...([[0.275, 0.09], [0.135, 0.175]] as const).flatMap(([x, z]) => [-1, 0, 1].flatMap((toe) => {
        const tip: Point = [side * x + toe * 0.043, 0.016, z + 0.062 - Math.abs(toe) * 0.018]
        return [tube(TOE, [[side * x, 0.028, z - 0.01], [side * x + toe * 0.025, 0.02, z + 0.03], tip], 0.0095), dot(TOE, [0.019, 0.013, 0.019], tip)]
      })),
    ]),
  ]),
  throat: bake([dot('#f7fbd2', [0.115, 0.07, 0.075], [0, 0, 0])]),
  head: bake([
    dot(GREEN, [0.225, 0.145, 0.175], [0, 0, 0]), dot(LIME, [0.205, 0.075, 0.155], [0, -0.065, 0.022]),
    ...both((side) => dot(GREEN, [0.084, 0.088, 0.08], [side * 0.125, 0.115, 0.045])),
    grin('#4b8f45', 0.135, -0.05, 0.042, 0.0065, [{ size: [0.225, 0.145, 0.175], at: [0, 0, 0] }, { size: [0.205, 0.075, 0.155], at: [0, -0.065, 0.022] }]),
    ...both((side) => [dot('#4b8f45', [0.007, 0.006, 0.005], [side * 0.022, 0.026, 0.174]), dot('#ffb0a0', [0.036, 0.023, 0.012], [side * 0.158, -0.018, 0.123], [0, side * 0.8, 0])]),
  ]),
  eyes: bake(both((side) => [
    dot('#ff6b4a', [0.062, 0.066, 0.034], [side * 0.137, 0, 0.1], [0, side * 0.45, 0]), dot(INK, [0.03, 0.05, 0.02], [side * 0.145, 0, 0.124], [0, side * 0.45, 0]),
    dot('#ffffff', 0.015, [side * 0.145 + 0.016, 0.023, 0.137]), dot('#ffffff', 0.007, [side * 0.145 - 0.012, -0.02, 0.139]),
  ])),
  /** An orchid that it wears behind one eye. */
  flower: bake([...range(5).map((i) => dot(i % 2 ? '#ff9cd0' : '#ffb8de', [0.036, 0.022, 0.009], [Math.cos(i * 1.257) * 0.034, Math.sin(i * 1.257) * 0.034, 0], [0, 0, i * 1.257])), dot('#ffd45e', 0.017, [0, 0, 0.01])]),
}

// ---------- Toucan ----------

const BLACKS = ['#4a4660', '#56526e', '#413d56']
const WHITES = ['#fffaf0', '#fff1d8']
const BEAK = ['#ffcf4a', '#ffb53d', '#ff9438', '#ff6f45']

export const toucan = {
  body: bake([
    dot(BLACKS[0]!, [0.155, 0.18, 0.16], [0, 0.27, -0.02]),
    ...plumage({ center: [0, 0.27, -0.02], radius: [0.16, 0.185, 0.165], flow: BACKWARDS, size: 0.095, count: 220, color: (out, i) => pick(out.z > 0.35 && Math.abs(out.x) < 0.6 && out.y > 0.0 ? WHITES : out.y < -0.55 ? ['#ff6f6a'] : BLACKS, i) }),
    ...range(7).map((i) => quill(pick(i === 3 ? ['#ff6f6a'] : BLACKS, i), [(i - 3) * 0.014, 0.21 + (i % 2) * 0.007, -0.13], [0, Math.PI / 2 + (i - 3) * 0.07, -0.25], 0.32 - Math.abs(i - 3) * 0.03, 0.4)),
    ...both((side) => [
      { shape: THIN_STICK, color: '#6fb4d6', size: [0.0155, 0.1, 0.0155], at: [side * 0.065, 0.065, 0.02] } satisfies Piece,
      ...[-0.5, 0, 0.5].map((angle): Piece => ({ shape: PILL, color: '#6fb4d6', size: [0.013, 0.019, 0.0115], at: [side * 0.065 + Math.sin(angle) * 0.036, 0.014, 0.02 + Math.cos(angle) * 0.036], turn: [Math.PI / 2, 0, -angle] })),
    ]),
  ]),
  head: bake([
    dot(BLACKS[0]!, [0.185, 0.18, 0.175], [0, 0, 0]),
    ...plumage({ center: [0, 0, 0], radius: [0.19, 0.185, 0.18], flow: BACKWARDS, size: 0.08, count: 230, color: (_, i) => pick(BLACKS, i) }).filter(({ facing }) => facing!.z < 0.3 || Math.hypot(Math.abs(facing!.x) - 0.45, facing!.y + 0.05) > 0.5),
    ...both((side) => [dot(WHITES[0]!, [0.092, 0.1, 0.055], [side * 0.092, -0.01, 0.128], [0, side * 0.55, 0]), dot('#7fd0f0', [0.056, 0.06, 0.02], [side * 0.107, 0.026, 0.166], [0, side * 0.52, 0])]),
    dot(WHITES[0]!, [0.1, 0.085, 0.07], [0, -0.09, 0.1]),
  ]),
  /** The huge beak, painted from yellow to red. */
  face: bake([
    ...range(16).map((i): Piece => { const t = i / 15; return { ...dot(pick(BEAK, Math.floor(t * 3.99)), [0.068 * (1 - t * 0.55), 0.082 * (1 - t * 0.42), 0.05], [0, 0.005 + Math.sin(t * 2.0) * 0.032 - t * t * 0.105, 0.17 + t * 0.255]), shade: 0.06 } }),
    dot(INK, [0.027, 0.034, 0.03], [0, -0.088, 0.438]),
    ...both((side) => tube('#c25a34', [[side * 0.066, -0.022, 0.2], [side * 0.058, -0.012, 0.29], [side * 0.036, -0.055, 0.4]], 0.0045)),
    ...both((side) => range(3).map((i) => dot('#fff0b8', [0.004, 0.016, 0.008], [side * (0.064 - i * 0.006), 0.035, 0.215 + i * 0.038]))),
  ]),
  eyes: eyes(0.108, 0.183, 0.029),
  wings: birdWings(BLACKS, BLACKS, ['#625e7c', ...BLACKS]),
}

// ---------- Sloth ----------

const TAN = '#bfa083'
const SAND = '#f4e2c8'
const MASK = '#8a6a54'

export const sloth = {
  body: furry([
    ball(TAN, [0.2, 0.22, 0.175], [0, 0.23, -0.02]), ball(SAND, [0.13, 0.155, 0.08], [0, 0.22, 0.105]),
    ...both((side) => ball(TAN, [0.09, 0.09, 0.15], [side * 0.14, 0.095, 0.06], [0, side * 0.3, 0])),
    // A little moss grows on its back.
    ...directions(26).filter((out) => out.z < -0.1 && out.y > 0).map((out) => tuft('#9dbb78', 0.055, [out.x * 0.17, 0.25 + out.y * 0.19, -0.03 + out.z * 0.15])),
  ], { length: 0.055, density: 50 }),
  claws: bake(both((side) => [-1, 0, 1].map((toe) => tube('#fff3dc', [[side * 0.19 + toe * 0.032, 0.085, 0.19], [side * 0.195 + toe * 0.034, 0.075, 0.26], [side * 0.195 + toe * 0.034, 0.03, 0.285]], 0.0125)))),
  arm: furry([ball(TAN, [0.056, 0.15, 0.06], [0, -0.125, 0]), ball('#ac8d70', [0.05, 0.05, 0.055], [0, -0.25, 0.005])], { length: 0.045, density: 54 }),
  nails: bake([-1, 0, 1].map((toe) => tube('#fff3dc', [[toe * 0.028, -0.27, 0.015], [toe * 0.03, -0.335, 0.03], [toe * 0.03, -0.365, 0.075]], 0.0115))),
  head: furry([
    ball(TAN, [0.215, 0.18, 0.18], [0, 0, 0]), ball(SAND, [0.165, 0.135, 0.09], [0, -0.012, 0.112]),
    ...both((side) => ball(MASK, [0.077, 0.036, 0.04], [side * 0.108, 0.0, 0.16], [0, side * 0.55, side * -0.42])),
    ball(SAND, [0.07, 0.05, 0.06], [0, -0.052, 0.165]), ...range(5).map((i) => tuft(TAN, [0.03, 0.06, 0.035], [(i - 2) * 0.045, 0.165 - Math.abs(i - 2) * 0.014, 0.075], [0.5, 0, (2 - i) * 0.3])),
  ], { length: 0.042, density: 56, hair: shortFace }),
  face: bake([
    dot('#5b443c', [0.031, 0.022, 0.018], [0, -0.032, 0.228]), dot('#ffffff', 0.0065, [0.009, -0.022, 0.243]),
    { shape: SMILE, color: '#7a5648', size: [0.07, 0.034, 0.022], at: [0, -0.063, 0.212], turn: [0.3, 0, Math.PI] }, ...blush(0.135, -0.068, 0.158, 0.03),
  ]),
  eyes: eyes(0.089, 0.2, 0.027),
}

// ---------- Tiger cub ----------

const ORANGE = '#ffa04a'
const STRIPE = '#5b4038'
const WHITE = '#fff8ec'
const TORSO: Point = [0.165, 0.215, 0.165]
const swish = path([[0, 0.09, -0.17], [-0.14, 0.07, -0.29], [-0.3, 0.1, -0.26], [-0.38, 0.22, -0.17], [-0.36, 0.35, -0.12]])
const stripe = (at: Point, size: Point, turn: Point) => ball(STRIPE, size, at, turn)

export const tiger = {
  body: furry([
    ball(ORANGE, TORSO, [0, 0.23, -0.03]), ball(WHITE, [0.1, 0.145, 0.07], [0, 0.265, 0.09]),
    // Stripes that go round its back.
    ...both((side) => [0.32, 0.24, 0.16].map((y, i) => stripe([side * 0.112, y, -0.105 + (i - 1) * 0.004], [0.075, 0.014, 0.062], [0, side * 0.75, side * -0.25]))),
    ...both((side) => [
      ball(ORANGE, [0.095, 0.108, 0.135], [side * 0.12, 0.11, -0.04]), ball(ORANGE, [0.055, 0.135, 0.06], [side * 0.075, 0.155, 0.11]), stripe([side * 0.186, 0.14, -0.03], [0.034, 0.013, 0.07], [0, 0, side * -0.6]),
      ball(WHITE, [0.059, 0.039, 0.073], [side * 0.077, 0.038, 0.142]), ball(WHITE, [0.05, 0.036, 0.066], [side * 0.165, 0.036, 0.08]), ...[0.105, 0.155].map((y) => stripe([side * 0.105, y, 0.118], [0.03, 0.011, 0.045], [0, side * 0.5, 0])),
    ]),
  ], { length: 0.032, density: 66 }),
  tail: furry(range(28).map((i) => tuft(i > 24 || Math.floor(i / 3) % 3 === 2 ? STRIPE : ORANGE, 0.04, swish.getPoint(i / 27).toArray())), { length: 0.03, density: 64 }),
  head: furry([
    ball(ORANGE, [0.23, 0.195, 0.19], [0, 0, 0]),
    ...both((side) => [
      ball(WHITE, [0.09, 0.07, 0.07], [side * 0.142, -0.075, 0.075], [0, side * 0.6, 0]), ball(WHITE, [0.066, 0.055, 0.066], [side * 0.042, -0.072, 0.16]), ball(WHITE, [0.056, 0.036, 0.034], [side * 0.09, 0.086, 0.148], [0, side * 0.45, side * -0.15]),
      ...[0.02, -0.035].map((y) => stripe([side * 0.203, y, 0.062], [0.018, 0.011, 0.052], [0, side * 0.35, side * 0.25])),
    ]),
    ball(WHITE, [0.05, 0.04, 0.055], [0, -0.105, 0.135]),
    // The mark of a king on its forehead.
    ...[0.075, 0.115, 0.153].map((y, i) => stripe([0, y, 0.175 - i * 0.031], [0.048 + i * 0.013, 0.0115, 0.026], [-0.5 - i * 0.28, 0, 0])), stripe([0, 0.112, 0.152], [0.0105, 0.052, 0.022], [-0.6, 0, 0]),
  ], { length: 0.03, density: 68, hair: shortFace }),
  face: bake([
    dot('#ff8f9c', [0.029, 0.021, 0.018], [0, -0.032, 0.222]), ...mouth(-0.067, 0.223, 0.0185), ...whiskers(0.095, -0.06, 0.195, 0.14), ...blush(0.15, -0.038, 0.148, 0.03),
  ]),
  eyes: eyes(0.094, 0.18, 0.037),
  ear: furry([ball(ORANGE, [0.069, 0.074, 0.033], [0, 0.05, 0]), ball(STRIPE, [0.056, 0.04, 0.024], [0, 0.082, -0.012])], { length: 0.022, density: 70, hair: earHair }),
  earInside: bake([dot(PINK, [0.041, 0.046, 0.012], [0, 0.046, 0.03])]),
  collar: bake([{ shape: new TorusGeometry(0.125, 0.019, 8, 26), color: '#58c2a0', at: [0, 0.405, 0.018], turn: [Math.PI / 2 + 0.2, 0, 0] }, { ...dot('#ffd45e', 0.034, [0, 0.358, 0.165]), glow: 1.15 }, { shape: SMALL_BALL, color: '#a87a24', size: 0.0095, at: [0, 0.344, 0.197] }]),
}
