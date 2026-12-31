import { CatmullRomCurve3, ConeGeometry, CylinderGeometry, SphereGeometry, TorusGeometry, TubeGeometry, Vector3 } from 'three'
import { bake, BALL, box, CONE, LEAF, leafShape, pick, PILL, range, SMALL_BALL, THIN_STICK, type Piece } from './bake'
import { ball, bead, blush, both, dot, eyes, INK, mouth, PINK, skinWings, SMILE, tube, tuft, whiskers } from './animalParts'
import { FUR_BALL, furry, shortFace } from './fur'
import type { Point } from './layout'

/** The shapes of the five forest animals. They face +z and stand on y = 0. */

const EAR = new ConeGeometry(1, 1, 12, 4).translate(0, 0.5, 0)
const spots = (points: Point[]) => new CatmullRomCurve3(points.map((p) => new Vector3(...p)))

// ---------- Snail ----------

const SKIN = '#f6cfa0'
const SKIN_LIGHT = '#ffe6c4'

/** The shell is a coil: a chain of balls that shrinks towards the middle. */
const COIL = range(64).map((i): Piece => {
  const t = i / 63
  const angle = -0.9 - t * Math.PI * 4.6
  const reach = 0.205 * (1 - t) ** 1.05 + 0.004
  const thick = 0.125 * (1 - t) ** 0.72 + 0.038
  return {
    shape: FUR_BALL, color: Math.floor(t * 26) % 4 === 0 ? '#e0634c' : pick(['#f58a5c', '#f79a63'], i), shade: 0.35,
    size: [thick * (1.15 + t * 0.8), thick, thick], at: [0, 0.37 + Math.sin(angle) * reach, -0.08 + Math.cos(angle) * reach],
  }
})

export const snail = {
  shell: bake([
    ...COIL,
    // Cream line along the coil, on both sides.
    ...both((side) => range(46).map((i): Piece => {
      const t = i / 45
      const angle = -0.9 - t * Math.PI * 4.1
      const reach = 0.205 * (1 - t * 0.93) ** 1.05 + 0.055 * (1 - t)
      return { shape: SMALL_BALL, color: '#fff0d6', size: [0.018, 0.016, 0.022], at: [side * (0.128 * (1 - t * 0.93) ** 0.72 + 0.032 + t * 0.052), 0.37 + Math.sin(angle) * reach, -0.08 + Math.cos(angle) * reach], shade: 0.1 }
    })),
  ]),
  body: bake([
    { shape: BALL, color: SKIN, size: [0.135, 0.075, 0.36], at: [0, 0.07, -0.04], shade: 0.25 },
    { shape: BALL, color: SKIN, size: [0.055, 0.04, 0.2], at: [0, 0.04, -0.36], shade: 0.25 },
    { shape: BALL, color: SKIN_LIGHT, size: [0.165, 0.035, 0.4], at: [0, 0.032, -0.04], shade: 0.2 },
    ...range(9).map((i) => dot(SKIN, [0.105 - i * 0.005, 0.1, 0.1], [0, 0.1 + i * 0.03, 0.2 + Math.sin(i * 0.36) * 0.075])),
    ...both((side) => range(7).map((i) => dot(SKIN_LIGHT, [0.027, 0.022, 0.04], [side * (0.15 - Math.abs(i - 3) * 0.012), 0.038, -0.32 + i * 0.095]))),
  ]),
  head: bake([
    { shape: BALL, color: SKIN, size: [0.18, 0.165, 0.16], shade: 0.25 },
    dot(SKIN_LIGHT, [0.115, 0.08, 0.06], [0, -0.055, 0.115]),
    { shape: SMILE, color: '#a3604a', size: [0.038, 0.028, 0.02], at: [0, -0.045, 0.186], turn: [0.25, 0, Math.PI] },
    ...both((side) => dot('#ffa594', [0.034, 0.024, 0.014], [side * 0.108, -0.03, 0.124], [0, side * 0.7, 0])),
    ...both((side) => tube(SKIN, [[side * 0.05, -0.1, 0.13], [side * 0.075, -0.135, 0.17], [side * 0.085, -0.14, 0.2]], 0.016)),
  ]),
  /** One eye stalk, that starts at y = 0. */
  stalk: bake([tube(SKIN, [[0, 0, 0], [0.012, 0.09, 0.012], [0.02, 0.19, 0.02]], 0.026), dot(SKIN, [0.064, 0.066, 0.06], [0.02, 0.225, 0.02]), dot('#ffffff', [0.053, 0.055, 0.032], [0.02, 0.23, 0.058])]),
  pupil: bake([dot(INK, [0.034, 0.039, 0.018], [0, 0, 0]), dot('#ffffff', 0.0115, [0.011, 0.015, 0.014]), dot('#ffffff', 0.006, [-0.011, -0.013, 0.015])]),
  /** A mushroom hat, because it loves them so much. */
  hat: bake([
    { shape: new SphereGeometry(1, 22, 10, 0, Math.PI * 2, 0, Math.PI * 0.52), color: '#ee5a45', size: [0.115, 0.085, 0.115], at: [0, 0.02, 0] },
    { shape: new CylinderGeometry(1, 1, 1, 22), color: '#fff1dd', size: [0.1, 0.022, 0.1], at: [0, 0.015, 0] },
    ...range(6).map((i) => dot('#fffaf0', [0.018, 0.012, 0.018], [Math.cos(i * 1.05) * 0.077, 0.078, Math.sin(i * 1.05) * 0.077])), dot('#fffaf0', [0.024, 0.012, 0.024], [0, 0.104, 0]),
  ]),
}

// ---------- Raccoon ----------

const GREY = '#a9a3ad'
const DARK = '#5b5260'
const PALE = '#f7f2ee'

const bushy = spots([[0.03, 0.1, -0.2], [0.13, 0.13, -0.36], [0.3, 0.22, -0.4], [0.38, 0.38, -0.3], [0.33, 0.53, -0.2]])

export const raccoon = {
  body: furry([
    ball(GREY, [0.2, 0.225, 0.18], [0, 0.23, -0.02]),
    ball(PALE, [0.135, 0.16, 0.09], [0, 0.22, 0.11]),
    ...both((side) => [ball(GREY, [0.09, 0.105, 0.13], [side * 0.13, 0.12, 0.0]), ball(DARK, [0.058, 0.043, 0.1], [side * 0.13, 0.043, 0.13])]),
  ], { length: 0.044, density: 58 }),
  tail: furry(range(16).map((i) => {
    const t = i / 15
    return tuft(Math.floor(t * 7.99) % 2 ? DARK : GREY, 0.06 + Math.sin(Math.PI * Math.min(1, t * 0.8 + 0.12)) * 0.05, bushy.getPoint(t).toArray())
  }), { length: 0.052, density: 52 }),
  arm: furry([ball(GREY, [0.056, 0.115, 0.06], [0, -0.09, 0]), ball(DARK, [0.05, 0.05, 0.055], [0, -0.19, 0.01])], { length: 0.03, density: 64 }),
  /** Holds a small bunch of grapes. */
  snack: bake([
    ...[[0, 0], [-0.04, 0.03], [0.04, 0.03], [0, 0.065], [-0.055, 0.085], [0.055, 0.085], [0.0, 0.12]].map(([x, y], i) => dot(pick(['#8d5cc4', '#a274d6'], i), 0.034, [x!, y!, (i % 3) * 0.012])),
    { shape: THIN_STICK, color: '#a07a50', size: [0.007, 0.06, 0.007], at: [0, 0.165, 0] }, { shape: LEAF, color: '#a4bb4e', size: 0.1, at: [0, 0.155, 0], turn: [0.5, 0.4, 0.2] },
  ]),
  head: furry([
    ball(GREY, [0.255, 0.21, 0.205], [0, 0, 0]),
    ...both((side) => [
      ball(PALE, [0.11, 0.075, 0.09], [side * 0.165, -0.075, 0.075], [0, side * 0.5, 0]),
      // The mask, with a pale brow above it.
      ball(DARK, [0.1, 0.066, 0.075], [side * 0.105, 0.012, 0.142], [0, side * 0.45, side * -0.32]),
      ball(PALE, [0.078, 0.038, 0.055], [side * 0.105, 0.09, 0.14], [0, side * 0.45, side * -0.25]),
    ]),
    ball(PALE, [0.085, 0.066, 0.115], [0, -0.07, 0.17]),
    ball(GREY, [0.036, 0.075, 0.05], [0, 0.07, 0.17], [-0.3, 0, 0]),
  ], { length: 0.04, density: 60, hair: shortFace }),
  face: bake([
    dot(INK, [0.036, 0.028, 0.026], [0, -0.048, 0.285]), dot('#ffffff', 0.008, [0.011, -0.034, 0.304]),
    ...mouth(-0.09, 0.27, 0.018), ...blush(0.165, -0.065, 0.165, 0.032), ...whiskers(0.1, -0.075, 0.235, 0.11),
  ]),
  eyes: eyes(0.102, 0.207, 0.034),
  ear: furry([ball(GREY, [0.07, 0.085, 0.034], [0, 0.055, 0]), ball(DARK, [0.055, 0.045, 0.028], [0, 0.035, -0.012])], { length: 0.026, density: 64, hair: (_, out) => (out.z > 0.55 ? 0.2 : 1) }),
  earInside: bake([dot('#f7d7cf', [0.042, 0.055, 0.012], [0, 0.052, 0.032])]),
}

// ---------- Squirrel ----------

const RED = '#d9743c'
const RED_DARK = '#bd5c2b'
const BELLY = '#fff1df'

const plume = spots([[0, 0.12, -0.17], [0, 0.2, -0.33], [0, 0.44, -0.4], [0, 0.68, -0.33], [0, 0.8, -0.38], [0, 0.76, -0.5]])

export const squirrel = {
  body: furry([
    ball(RED, [0.165, 0.2, 0.155], [0, 0.22, -0.01]),
    ball(BELLY, [0.11, 0.15, 0.075], [0, 0.21, 0.1]),
    ...both((side) => [ball(RED, [0.085, 0.11, 0.12], [side * 0.11, 0.125, -0.01]), ball(RED_DARK, [0.046, 0.038, 0.105], [side * 0.115, 0.038, 0.1])]),
  ], { length: 0.036, density: 64 }),
  tail: furry(range(18).map((i) => {
    const t = i / 17
    const reach = 0.05 + Math.sin(Math.PI * Math.min(1, t * 0.88 + 0.06)) * 0.115
    return tuft(t > 0.84 ? '#f7b27a' : pick([RED, RED_DARK, RED], i / 2), [reach, reach, reach * 0.92], plume.getPoint(t).toArray())
  }), { length: 0.085, density: 42 }),
  arm: furry([ball(RED, [0.045, 0.095, 0.05], [0, -0.075, 0]), ball(RED_DARK, [0.037, 0.037, 0.043], [0, -0.155, 0.01])], { length: 0.024, density: 70 }),
  /** A corn cob to nibble on. */
  snack: bake([
    { shape: PILL, color: '#ffd34d', size: [0.036, 0.042, 0.036], shade: 0.2 },
    ...range(40).map((i): Piece => ({ shape: BALL, color: pick(['#ffdc6b', '#fbc23c'], i), size: 0.0125, at: [Math.cos(i * 2.4) * 0.034, -0.062 + (i / 39) * 0.125, Math.sin(i * 2.4) * 0.034], shade: 0.15 })),
    ...both((side) => ({ shape: LEAF, color: '#a9c95f', size: [0.13, 0.08, 0.12] as Point, at: [0, -0.085, 0] as Point, turn: [0, side > 0 ? 0 : Math.PI, 0.95] as Point })),
  ]),
  head: furry([
    ball(RED, [0.215, 0.19, 0.185], [0, 0, 0]),
    ...both((side) => ball(BELLY, [0.092, 0.075, 0.08], [side * 0.082, -0.075, 0.105])),
    ball(BELLY, [0.055, 0.045, 0.075], [0, -0.05, 0.15]),
    ...both((side) => ball(BELLY, [0.055, 0.05, 0.035], [side * 0.09, 0.042, 0.142], [0, side * 0.4, 0])),
  ], { length: 0.034, density: 66, hair: shortFace }),
  face: bake([
    dot('#7c4036', [0.024, 0.019, 0.018], [0, -0.03, 0.225]),
    ...mouth(-0.062, 0.213, 0.0165), box([0.026, 0.028, 0.01], '#ffffff', [0, -0.09, 0.204], undefined, 0.005),
    ...blush(0.148, -0.045, 0.138, 0.034), ...whiskers(0.095, -0.055, 0.195, 0.115),
  ]),
  eyes: eyes(0.092, 0.172, 0.0355),
  ear: furry([
    { shape: EAR, color: RED, size: [0.062, 0.135, 0.034], shade: 0.15 },
    // The tufts that make it a red squirrel.
    { shape: EAR, color: RED_DARK, size: [0.026, 0.1, 0.018], at: [0, 0.105, 0], shade: 0.1 },
  ], { length: 0.034, density: 64, hair: (_, out) => (out.z > 0.5 ? 0.2 : 1) }),
  earInside: bake([{ shape: EAR, color: '#ffdcc4', size: [0.036, 0.085, 0.012], at: [0, 0.01, 0.03], turn: [-0.15, 0, 0], shade: 0 }]),
}

// ---------- Piglet ----------

const PIG = '#ffbccb'
const PIG_DARK = '#f799b1'

export const piglet = {
  body: furry([
    ball(PIG, [0.205, 0.195, 0.25], [0, 0.285, -0.04]),
    ball('#ffd2dc', [0.15, 0.12, 0.19], [0, 0.2, 0.0]),
    ...both((side) => [ball(PIG, [0.085, 0.1, 0.09], [side * 0.105, 0.19, 0.09]), ball(PIG, [0.09, 0.115, 0.1], [side * 0.11, 0.2, -0.17])]),
  ], { length: 0.014, density: 95 }),
  legs: bake(both((side) => [0.1, -0.175].flatMap((z): Piece[] => [
    { shape: PILL, color: PIG, size: [0.056, 0.045, 0.056], at: [side * 0.108, 0.105, z], shade: 0.2 },
    ...[-1, 1].map((toe) => dot('#a8687c', [0.029, 0.033, 0.045], [side * 0.108 + toe * 0.024, 0.031, z + 0.008])),
  ]))),
  /** A curly tail that starts at the origin. */
  tail: bake([{ shape: new TubeGeometry(spots(range(15).map((i): Point => [Math.sin(i * 0.95) * 0.038, Math.cos(i * 0.95) * 0.038 - 0.03, -i * 0.0095])), 48, 0.0145, 7), color: PIG_DARK, shade: 0.15 }]),
  head: furry([
    ball(PIG, [0.235, 0.215, 0.2], [0, 0, 0]),
    ...both((side) => ball(PIG, [0.1, 0.09, 0.09], [side * 0.115, -0.085, 0.08])),
  ], { length: 0.014, density: 95, hair: shortFace }),
  face: bake([
    // The snout.
    { shape: BALL, color: PIG_DARK, size: [0.09, 0.07, 0.075], at: [0, -0.042, 0.19], shade: 0.15 },
    { shape: BALL, color: '#ffaec1', size: [0.08, 0.061, 0.02], at: [0, -0.042, 0.253], shade: 0 },
    ...both((side) => dot('#c9637f', [0.0145, 0.021, 0.008], [side * 0.03, -0.04, 0.271])),
    { shape: SMILE, color: '#b9607a', size: [0.042, 0.03, 0.022], at: [0, -0.115, 0.2], turn: [0.4, 0, Math.PI] },
    ...both((side) => dot('#ff93ab', [0.042, 0.028, 0.016], [side * 0.165, -0.05, 0.14], [0, side * 0.7, 0])),
    // A little tuft.
    ...range(3).map((i) => tube(PIG_DARK, [[0, 0.2, 0.03], [(i - 1) * 0.02, 0.245, 0.045], [(i - 1) * 0.05, 0.265, 0.075]], 0.0075)),
  ]),
  eyes: eyes(0.108, 0.177, 0.033),
  /** Soft ears that fold over at the tip. */
  ear: furry([
    { shape: FUR_BALL, color: PIG, size: [0.075, 0.075, 0.026], at: [0, 0.045, 0], shade: 0.15 },
    { shape: FUR_BALL, color: PIG_DARK, size: [0.056, 0.062, 0.022], at: [0, 0.075, 0.04], turn: [1.05, 0, 0], shade: 0.15 },
  ], { length: 0.01, density: 95 }),
  earInside: bake([dot(PINK, [0.045, 0.035, 0.01], [0, 0.032, 0.026])]),
  /** Bandana with an apple on it. */
  scarf: bake([
    { shape: new TorusGeometry(0.17, 0.028, 8, 28), color: '#6db08a', at: [0, 0.385, 0.13], turn: [Math.PI / 2 + 0.75, 0, 0] },
    { shape: CONE, color: '#6db08a', size: [0.115, 0.15, 0.02], at: [0, 0.225, 0.275], turn: [Math.PI + 0.28, 0, 0] },
    dot('#ee4b4b', [0.03, 0.028, 0.012], [0, 0.245, 0.293]), dot('#5a8c4a', [0.014, 0.007, 0.006], [0.012, 0.278, 0.289], [0, 0, 0.5]),
  ]),
}

// ---------- Little dragon ----------

const SCALE = '#f0804c'
const SCALE_DARK = '#dd6434'
const CREAM = '#ffe9bd'
const GOLD = '#ffc34a'
const SCALES = ['#f0804c', '#f58f5a', '#e97342', '#f79c63']

const longTail = spots([[0, 0.13, -0.16], [0.05, 0.09, -0.36], [0.2, 0.075, -0.5], [0.38, 0.1, -0.46], [0.47, 0.17, -0.3]])
/** Rows of overlapping scales, small and smooth. */
const SCALE_SHAPE = leafShape({ width: 0.95, droop: 0.1, fold: 0.06, steps: 3, point: 1.4 })

const scaled = (center: Point, radius: Point, count: number, size: number, keep: (x: number, y: number, z: number) => boolean): Piece[] =>
  range(count).flatMap((i): Piece[] => {
    const y = 1 - 2 * ((i + 0.5) / count)
    const ring = Math.sqrt(1 - y * y)
    const [x, z] = [Math.cos(i * 2.39996) * ring, Math.sin(i * 2.39996) * ring]
    if (!keep(x, y, z)) return []
    const out = new Vector3(x, y, z)
    return [{ shape: SCALE_SHAPE, color: pick(SCALES, i), size, at: [center[0] + x * radius[0], center[1] + y * radius[1], center[2] + z * radius[2]], turn: [0, Math.atan2(-z, x), -Math.PI / 2 + y * 1.1 + 0.12], facing: out, shade: 0.3 }]
  })

export const dragon = {
  body: bake([
    dot(SCALE, [0.215, 0.235, 0.2], [0, 0.27, -0.02]),
    ...scaled([0, 0.275, -0.02], [0.215, 0.235, 0.2], 260, 0.075, (_, y, z) => z < 0.62 && y > -0.85),
    // Round belly with bands.
    dot(CREAM, [0.158, 0.195, 0.1], [0, 0.255, 0.12]),
    ...range(5).map((i): Piece => ({ shape: new TorusGeometry(0.16 - Math.abs(i - 2.4) * 0.022, 0.008, 5, 20, Math.PI), color: '#f0c98a', at: [0, 0.13 + i * 0.062, 0.128 + Math.sin((i + 0.6) * 0.62) * 0.022], turn: [Math.PI / 2, 0, 0], size: [0.95, 0.6, 1] })),
    ...both((side) => [
      dot(SCALE, [0.1, 0.095, 0.14], [side * 0.155, 0.1, 0.06], [0, side * 0.3, 0]),
      dot(SCALE, [0.077, 0.052, 0.09], [side * 0.175, 0.05, 0.17], [0, side * 0.25, 0]),
      ...[-1, 0, 1].map((toe) => ({ shape: CONE, color: '#fff6e2', size: [0.017, 0.045, 0.017] as Point, at: [side * 0.19 + toe * 0.04, 0.032, 0.258 - Math.abs(toe) * 0.012] as Point, turn: [Math.PI / 2, 0, 0] as Point })),
    ]),
  ]),
  tail: bake([
    ...range(24).map((i) => {
      const t = i / 23
      return dot(pick(SCALES, i), 0.098 * (1 - t * 0.72), longTail.getPoint(t).toArray())
    }),
    ...range(7).map((i): Piece => {
      const t = 0.08 + (i / 6) * 0.78
      const at = longTail.getPoint(t)
      return { shape: CONE, color: GOLD, size: [0.034 - t * 0.012, 0.085 - t * 0.03, 0.034 - t * 0.012], at: [at.x, at.y + 0.115 * (1 - t * 0.6), at.z] }
    }),
    // A leaf-shaped tip.
    { shape: LEAF, color: GOLD, size: [0.22, 0.12, 0.3], at: [0.465, 0.165, -0.31], turn: [0, -1.25, 0.75] },
  ]),
  arm: bake([dot(SCALE, [0.05, 0.1, 0.055], [0, -0.08, 0]), dot(SCALE_DARK, [0.045, 0.043, 0.048], [0, -0.165, 0.01]), ...[-1, 0, 1].map((claw): Piece => ({ shape: CONE, color: '#fff6e2', size: [0.011, 0.03, 0.011], at: [claw * 0.024, -0.2, 0.03], turn: [Math.PI - 0.4, 0, 0] }))]),
  head: bake([
    dot(SCALE, [0.25, 0.215, 0.205], [0, 0, 0]),
    ...scaled([0, 0, 0], [0.25, 0.215, 0.205], 230, 0.07, (_, y, z) => z < 0.3 && y > -0.6),
    dot(SCALE, [0.15, 0.1, 0.13], [0, -0.055, 0.17]),
    dot(CREAM, [0.135, 0.062, 0.115], [0, -0.1, 0.165]),
    // Horns, cheek fins and a row of plates.
    ...both((side) => [
      ...range(18).map((i) => bead(i % 6 > 3 ? '#f0d6a0' : '#fff6e2', 0.038 - i * 0.0017, [side * (0.115 + Math.sin(i * 0.16) * 0.045), 0.165 + i * 0.0105, -0.03 - i * 0.0075])),
      ...[-0.45, 0, 0.45].map((lift): Piece => ({ shape: LEAF, color: GOLD, size: [0.15 - Math.abs(lift) * 0.05, 0.08, 0.13], at: [side * 0.225, -0.01, 0.0], turn: [0, side > 0 ? 0.5 : Math.PI - 0.5, 0.15 + lift] })),
    ]),
    ...range(4).map((i): Piece => ({ shape: CONE, color: GOLD, size: [0.034, 0.085 - i * 0.008, 0.034], at: [0, Math.cos(i * 0.5 - 0.15) * 0.235, -Math.sin(i * 0.5 - 0.15) * 0.225], turn: [-(i * 0.5 - 0.15), 0, 0] })),
  ]),
  face: bake([
    ...both((side) => dot('#b34f2b', [0.014, 0.011, 0.008], [side * 0.045, -0.018, 0.292])),
    { shape: SMILE, color: '#a8482c', size: [0.062, 0.04, 0.024], at: [0, -0.078, 0.268], turn: [0.3, 0, Math.PI] },
    ...both((side) => ({ shape: CONE, color: '#ffffff', size: [0.0125, 0.026, 0.01] as Point, at: [side * 0.042, -0.112, 0.268] as Point, turn: [Math.PI, 0, 0] as Point })),
    ...both((side) => dot('#ffb08c', [0.042, 0.027, 0.016], [side * 0.165, -0.05, 0.152], [0, side * 0.75, 0])),
  ]),
  eyes: eyes(0.108, 0.186, 0.042),
  wings: skinWings('#ffcb62', SCALE_DARK),
}
