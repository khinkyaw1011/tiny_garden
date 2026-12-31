import { CatmullRomCurve3, ConeGeometry, TorusGeometry, Vector3 } from 'three'
import { bake, box, CONE, leafShape, pick, PILL, range, type Piece } from './bake'
import { ball, bead, BLUSH, blush, both, dot, eyes, INK, mouth, PINK, skinWings, SMILE, tube, tuft, whiskers } from './animalParts'
import { directions, FUR_BALL, furry, shortFace } from './fur'
import type { Point } from './layout'
import { bend } from './plantParts'
import { crescent } from './starPlants'

/** The shapes of the five night animals. They face +z and stand on y = 0. */

const GOLD = '#ffd45e'
const EAR = new ConeGeometry(1, 1, 12, 4).translate(0, 0.5, 0)
const path = (points: Point[]) => new CatmullRomCurve3(points.map((p) => new Vector3(...p)))
const earHair = (_: Vector3, out: Vector3) => (out.z > 0.5 ? 0.2 : 1)

/** A small shining star that faces +z. */
const spark = (at: Point, size: number, color = '#fff0a8'): Piece[] => [
  ...range(5).map((i): Piece => {
    const angle = (i / 5) * Math.PI * 2
    return { shape: CONE, color, glow: 1.5, size: [size * 0.36, size * 0.8, size * 0.2], at: [at[0] + Math.sin(angle) * size * 0.5, at[1] + Math.cos(angle) * size * 0.5, at[2]], turn: [0, 0, -angle] }
  }),
  { shape: PILL, color, glow: 1.5, size: [size * 0.38, size * 0.12, size * 0.2], at },
]

// ---------- Cloud lamb ----------

const WOOL = ['#ffffff', '#f6f2ff', '#eceaff']
const LAMB = '#cdbdec'

/** Round curls all over a soft shape. */
const curls = (at: Point, [x, y, z]: Point, count: number, size: number, keep: (out: Vector3) => boolean = () => true): Piece[] => [
  ball('#f4f0ff', [x, y, z], at),
  ...directions(count).filter(keep).map((out, i) => tuft(pick(WOOL, i), size * (0.88 + (i % 4) * 0.08), [at[0] + out.x * x * 0.98, at[1] + out.y * y * 0.98, at[2] + out.z * z * 0.98])),
]

export const lamb = {
  body: furry(curls([0, 0.34, -0.04], [0.185, 0.165, 0.215], 40, 0.077), { length: 0.026, density: 62 }),
  legs: bake(both((side) => [0.1, -0.165].flatMap((z): Piece[] => [
    { shape: PILL, color: LAMB, size: [0.042, 0.065, 0.042], at: [side * 0.1, 0.125, z], shade: 0.2 },
    dot('#8f7cc0', [0.045, 0.034, 0.05], [side * 0.1, 0.033, z + 0.006]),
  ]))),
  tail: furry([ball('#ffffff', [0.062, 0.062, 0.062], [0, 0, 0]), ball('#f3efff', 0.046, [0, -0.03, -0.045])], { length: 0.026, density: 62 }),
  head: furry([ball(LAMB, [0.155, 0.16, 0.155], [0, 0, 0]), ball('#dccff5', [0.1, 0.082, 0.09], [0, -0.065, 0.095])], { length: 0.014, density: 90, hair: shortFace }),
  wool: furry(curls([0, 0.085, -0.045], [0.145, 0.12, 0.125], 30, 0.062, (out) => out.y > -0.25), { length: 0.024, density: 62 }),
  face: bake([
    dot('#9a7fc0', [0.024, 0.017, 0.014], [0, -0.045, 0.186]),
    ...mouth(-0.074, 0.19, 0.0155), ...blush(0.105, -0.045, 0.12, 0.031),
    ...spark([0, 0.085, 0.155], 0.05),
  ]),
  eyes: eyes(0.07, 0.143, 0.032),
  ear: furry([ball(LAMB, [0.036, 0.082, 0.024], [0, 0.07, 0])], { length: 0.012, density: 90, hair: earHair }),
  earInside: bake([dot(PINK, [0.021, 0.054, 0.01], [0, 0.07, 0.019])]),
  bell: bake([
    { shape: new TorusGeometry(0.105, 0.02, 8, 24), color: '#7f8df0', at: [0, 0.43, 0.155], turn: [Math.PI / 2 + 0.6, 0, 0] },
    { ...dot(GOLD, 0.036, [0, 0.35, 0.275]), glow: 1.2 }, box([0.042, 0.007, 0.01], '#a87a24', [0, 0.34, 0.309], undefined, 0.003),
  ]),
}

// ---------- Fluffy bat ----------

const PLUM = '#8d6fc6'
const LILAC = '#d9c4f7'

export const bat = {
  body: furry([ball(PLUM, [0.15, 0.17, 0.14], [0, 0.2, -0.01]), ball(LILAC, [0.105, 0.125, 0.07], [0, 0.19, 0.088])], { length: 0.044, density: 58 }),
  feet: bake(both((side) => [dot('#7557ad', [0.034, 0.024, 0.045], [side * 0.062, 0.024, 0.06]), ...[-1, 0, 1].map((toe) => dot('#f3e9ff', [0.0085, 0.009, 0.016], [side * 0.062 + toe * 0.019, 0.017, 0.105]))])),
  head: furry([
    ball(PLUM, [0.2, 0.175, 0.175], [0, 0, 0]),
    ...both((side) => ball(LILAC, [0.085, 0.09, 0.07], [side * 0.072, -0.012, 0.115])),
    ball(LILAC, [0.075, 0.05, 0.075], [0, -0.07, 0.125]),
    ball(PLUM, [0.06, 0.06, 0.05], [0, 0.17, 0.02]),
  ], { length: 0.038, density: 60, hair: shortFace }),
  face: bake([
    dot('#ff9fb4', [0.026, 0.02, 0.017], [0, -0.034, 0.21]),
    { shape: SMILE, color: '#6d4a7c', size: [0.036, 0.026, 0.02], at: [0, -0.066, 0.208], turn: [0.25, 0, Math.PI] },
    ...both((side) => ({ shape: CONE, color: '#ffffff', size: [0.0095, 0.024, 0.008] as Point, at: [side * 0.021, -0.1, 0.206] as Point, turn: [Math.PI, 0, 0] as Point })),
    ...blush(0.132, -0.05, 0.128, 0.033),
  ]),
  eyes: eyes(0.079, 0.173, 0.039),
  ear: furry([{ shape: EAR, color: PLUM, size: [0.085, 0.19, 0.036], shade: 0.15 }], { length: 0.02, density: 72, hair: earHair }),
  earInside: bake([{ shape: EAR, color: '#ffc3dc', size: [0.055, 0.135, 0.014], at: [0, 0.012, 0.031], turn: [-0.13, 0, 0], shade: 0 }]),
  wings: skinWings('#b294ea', '#7557ad'),
}

// ---------- Moon cat ----------

const MIDNIGHT = '#59639f'
const MIDNIGHT_LIGHT = '#6f7abb'
const MOONLIT = '#e6e6ff'

const curl = path([[0.02, 0.07, -0.17], [0.14, 0.055, -0.27], [0.29, 0.06, -0.2], [0.35, 0.12, -0.06], [0.31, 0.24, 0.0], [0.35, 0.34, 0.0]])

export const cat = {
  body: furry([
    ball(MIDNIGHT, [0.165, 0.22, 0.165], [0, 0.23, -0.03]),
    ball(MOONLIT, [0.095, 0.13, 0.07], [0, 0.27, 0.095]),
    ...both((side) => [ball(MIDNIGHT, [0.095, 0.105, 0.135], [side * 0.115, 0.11, -0.05]), ball(MIDNIGHT, [0.05, 0.13, 0.056], [side * 0.068, 0.15, 0.11]), ball(MOONLIT, [0.052, 0.036, 0.066], [side * 0.07, 0.036, 0.14]), ball(MOONLIT, [0.045, 0.033, 0.06], [side * 0.15, 0.033, 0.07])]),
  ], { length: 0.034, density: 66 }),
  tail: furry(range(24).map((i) => {
    const t = i / 23
    return tuft(t > 0.78 ? MOONLIT : i % 6 === 0 ? MIDNIGHT_LIGHT : MIDNIGHT, 0.042 + Math.sin(t * Math.PI) * 0.01, curl.getPoint(t).toArray())
  }), { length: 0.036, density: 62 }),
  head: furry([
    ball(MIDNIGHT, [0.225, 0.19, 0.185], [0, 0, 0]),
    ...both((side) => [ball(MIDNIGHT, [0.09, 0.075, 0.08], [side * 0.13, -0.06, 0.05]), ball(MOONLIT, [0.055, 0.045, 0.055], [side * 0.036, -0.07, 0.15])]),
    ball(MOONLIT, [0.04, 0.035, 0.05], [0, -0.1, 0.13]),
  ], { length: 0.032, density: 66, hair: shortFace }),
  face: bake([
    dot('#ff9fb4', [0.022, 0.016, 0.015], [0, -0.04, 0.208]),
    ...mouth(-0.068, 0.206, 0.0165), ...whiskers(0.09, -0.06, 0.18, 0.13), ...blush(0.142, -0.052, 0.142, 0.029),
    // The moon on its forehead.
    ...crescent([0.0, 0.1, 0.162], 0.04, 0.3),
  ]),
  /** Golden eyes that shine in the dark. */
  eyes: bake(both((side) => [
    { ...dot('#ffd85c', [0.05, 0.053, 0.026], [side * 0.09, 0, 0.158], [0, side * 0.4, 0]), glow: 1.25 },
    dot(INK, [0.033, 0.043, 0.02], [side * 0.089, 0, 0.171], [0, side * 0.4, 0]),
    dot('#ffffff', 0.0125, [side * 0.089 + 0.013, 0.018, 0.188]), dot('#ffffff', 0.006, [side * 0.089 - 0.012, -0.015, 0.189]),
  ])),
  ear: furry([{ shape: EAR, color: MIDNIGHT, size: [0.078, 0.145, 0.036], shade: 0.15 }], { length: 0.024, density: 70, hair: earHair }),
  earInside: bake([{ shape: EAR, color: '#ffbfd6', size: [0.046, 0.092, 0.013], at: [0, 0.013, 0.031], turn: [-0.15, 0, 0], shade: 0 }]),
  collar: bake([
    { shape: new TorusGeometry(0.118, 0.019, 8, 26), color: '#ff8fb8', at: [0, 0.402, 0.02], turn: [Math.PI / 2 + 0.2, 0, 0] },
    ...spark([0, 0.36, 0.158], 0.058, GOLD),
  ]),
}

// ---------- Axolotl ----------

const ROSE = '#ffb9d3'
const ROSE_LIGHT = '#ffdbe9'
const CORAL = '#ff7fa8'

const swim = path([[0, 0.12, -0.2], [0.02, 0.11, -0.36], [0.1, 0.1, -0.48], [0.24, 0.1, -0.52]])
const FIN = leafShape({ width: 0.7, droop: 0, fold: 0, steps: 6, point: 0.8 })

export const axolotl = {
  body: bake([
    dot(ROSE, [0.15, 0.125, 0.24], [0, 0.15, -0.03]), dot(ROSE_LIGHT, [0.125, 0.1, 0.21], [0, 0.115, 0.01]),
    // Speckles on its back.
    ...directions(60).filter((out) => out.y > 0.55 && out.z < 0.5).map((out, i) => bead(i % 3 ? '#ff9dc0' : '#ffe9a8', 0.011 + (i % 3) * 0.003, [out.x * 0.149, 0.15 + out.y * 0.124, -0.03 + out.z * 0.239])),
    // Little legs with round toes.
    ...both((side) => ([[0.13, 0.1], [-0.17, -0.12]] as const).flatMap(([z, turn]) => [
      tube(ROSE, [[side * 0.1, 0.13, z], [side * 0.18, 0.09, z + 0.01], [side * 0.205, 0.03, z + 0.035]], 0.034),
      ...[-1, 0, 1].map((toe) => dot(ROSE_LIGHT, [0.017, 0.014, 0.034], [side * 0.21 + toe * 0.024, 0.015, z + 0.066 - Math.abs(toe) * 0.008], [0, side * turn + toe * 0.35, 0])),
    ])),
  ]),
  tail: bake([
    ...range(14).map((i) => dot(ROSE, [0.095 * (1 - (i / 13) * 0.72), 0.095 * (1 - (i / 13) * 0.6), 0.075], swim.getPoint(i / 13).toArray())),
    // A soft fin above and below the tail.
    ...range(9).map((i): Piece => {
      const t = i / 8
      const at = swim.getPoint(t * 0.95)
      const along = swim.getTangent(t * 0.95)
      return { shape: FIN, color: pick(['#ffa3c4', '#ff94ba'], i), size: [0.15 - Math.abs(t - 0.55) * 0.08, 0.05, 0.13], at: [at.x, at.y + 0.02, at.z], turn: [Math.PI / 2, Math.atan2(-along.z, along.x), 0.85 - t * 0.55], shade: 0.05 }
    }),
    { shape: FIN, color: '#ffa3c4', size: [0.17, 0.05, 0.16], at: swim.getPoint(0.96).toArray(), turn: [Math.PI / 2, -0.25, 0], shade: 0.05 },
  ]),
  head: bake([
    dot(ROSE, [0.245, 0.18, 0.19], [0, 0, 0]), dot(ROSE_LIGHT, [0.2, 0.1, 0.15], [0, -0.075, 0.05]),
    { shape: SMILE, color: '#c9577f', size: [0.066, 0.036, 0.024], at: [0, -0.03, 0.211], turn: [0.2, 0, Math.PI] },
    ...both((side) => dot('#ff8fb0', [0.043, 0.027, 0.014], [side * 0.165, -0.038, 0.13], [0, side * 0.75, 0])),
    ...range(4).map((i) => dot('#ffe9a8', 0.0125 - i * 0.0015, [(i - 1.5) * 0.045, 0.165 - Math.abs(i - 1.5) * 0.012, 0.06 + (i % 2) * 0.025])),
    ...crescent([0, 0.115, 0.148], 0.034, 0.3),
  ]),
  eyes: eyes(0.13, 0.142, 0.037),
  /** One feathery gill that starts at the origin and points up. */
  gill: bake([
    tube(CORAL, [[0, 0, 0], [0.008, 0.1, -0.01], [0.0, 0.2, -0.03]], 0.02), dot(CORAL, 0.021, [0, 0.2, -0.03]),
    ...range(9).flatMap((i) => both((side): Piece => ({ shape: FUR_BALL, color: pick(['#ff6b98', '#ff8fb3', '#ff9dbe'], i), size: [0.0135, 0.041 - Math.abs(i - 3) * 0.0028, 0.011], at: [side * 0.032, 0.045 + i * 0.0195, -0.004 - i * 0.003], turn: [0, 0, -side * 0.9], shade: 0.1 }))),
  ]),
}

// ---------- Baby unicorn ----------

const PEARL = '#fffaff'
const RAINBOW = ['#ff9fc8', '#ffb98f', '#ffe17f', '#9fe6b8', '#8fd0ff', '#c0a4ff']

export const unicorn = {
  body: furry([
    ball(PEARL, [0.17, 0.165, 0.25], [0, 0.42, -0.05]), ball(PEARL, [0.15, 0.155, 0.14], [0, 0.44, 0.12]),
    ball(PEARL, [0.105, 0.17, 0.11], [0, 0.59, 0.185], [0.4, 0, 0]),
    ...both((side) => [ball(PEARL, [0.08, 0.125, 0.095], [side * 0.095, 0.36, -0.18]), ball(PEARL, [0.062, 0.11, 0.07], [side * 0.085, 0.34, 0.125])]),
  ], { length: 0.018, density: 84 }),
  legs: bake(both((side) => [0.135, -0.19].flatMap((z): Piece[] => [
    ...bend([[side * 0.09, 0.33, z], [side * 0.092, 0.18, z], [side * 0.092, 0.06, z]], 0.043, '#f6efff'),
    ...range(6).map((i) => bead('#e9dcff', [0.02, 0.026, 0.02], [side * 0.092 + Math.cos(i * 1.047) * 0.036, 0.083, z + Math.sin(i * 1.047) * 0.036])),
    { ...dot(GOLD, [0.047, 0.038, 0.052], [side * 0.092, 0.034, z + 0.008]), glow: 1.1 },
  ]))),
  marks: bake(both((side) => spark([0, 0, 0], 0.062, '#ffc7e6').map((piece): Piece => {
    // The star lies on its hip, turned to the side.
    const [x = 0, y = 0] = piece.at ?? []
    return { ...piece, at: [side * 0.196, 0.42 + y, -0.17 - side * x], turn: [0, side * Math.PI / 2, (piece.turn as Point | undefined)?.[2] ?? 0], glow: 1.15 }
  }))),
  mane: furry([
    ...range(11).map((i) => {
      const t = i / 10
      const side = i % 2 ? 1 : -1
      return tuft(pick(RAINBOW, i), [0.052, 0.075, 0.055], [0.055 + side * 0.024 + Math.sin(t * 3) * 0.03, 0.88 - t * 0.38, 0.13 - Math.sin(t * Math.PI * 0.8) * 0.095], [0.5, 0, -0.35])
    }),
    ...range(5).map((i) => tuft(pick(RAINBOW, i + 2), [0.036, 0.058, 0.04], [0.1 + (i % 2) * 0.022, 0.73 - i * 0.055, 0.15 - i * 0.008], [0.2, 0, -0.25])),
  ], { length: 0.05, density: 48 }),
  tail: furry(range(18).map((i) => {
    const t = i / 17
    return tuft(pick(RAINBOW, i / 3), 0.036 + Math.sin(Math.PI * Math.min(1, t * 0.9 + 0.1)) * 0.032, [Math.sin(t * 5) * 0.035, 0.03 - t * 0.33 + Math.sin(t * Math.PI) * 0.06, -Math.sin(t * Math.PI * 0.75) * 0.17])
  }), { length: 0.05, density: 48 }),
  head: furry([
    ball(PEARL, [0.18, 0.17, 0.17], [0, 0, 0]), ball('#fff0f6', [0.105, 0.085, 0.115], [0, -0.068, 0.155]),
  ], { length: 0.016, density: 84, hair: shortFace }),
  fringe: furry(range(6).map((i) => tuft(pick(RAINBOW, i), [0.032, 0.064, 0.034], [(i - 2.5) * 0.033, 0.142 - Math.abs(i - 2.5) * 0.014, 0.1 - Math.abs(i - 2.5) * 0.008], [-0.9, 0, (i - 2.5) * 0.24])), { length: 0.032, density: 58 }),
  face: bake([
    ...both((side) => dot('#e3a0c0', [0.0125, 0.0155, 0.008], [side * 0.04, -0.045, 0.262], [0, side * 0.3, 0])),
    { shape: SMILE, color: '#b9789c', size: [0.034, 0.025, 0.02], at: [0, -0.094, 0.256], turn: [0.35, 0, Math.PI] },
    ...both((side) => dot(BLUSH, [0.036, 0.024, 0.014], [side * 0.137, -0.045, 0.119], [0, side * 0.7, 0])),
  ]),
  eyes: eyes(0.092, 0.148, 0.039),
  /** The horn: a cone with a golden band around it. */
  horn: bake([
    { shape: CONE, color: '#fff3c0', size: [0.04, 0.27, 0.04], at: [0, 0.125, 0], glow: 1.35, shade: 0.1 },
    ...range(34).map((i): Piece => {
      const t = i / 33
      const reach = 0.039 * (1 - t) + 0.001
      return { ...bead('#ffc94a', 0.0115 * (1 - t * 0.55), [Math.cos(t * 25) * reach, t * 0.25, Math.sin(t * 25) * reach]), glow: 1.25 }
    }),
  ]),
  ear: furry([{ shape: EAR, color: PEARL, size: [0.045, 0.125, 0.027], shade: 0.15 }], { length: 0.014, density: 84, hair: earHair }),
  earInside: bake([{ shape: EAR, color: '#ffc9dd', size: [0.026, 0.085, 0.01], at: [0, 0.012, 0.022], turn: [-0.12, 0, 0], shade: 0 }]),
  spark: bake(spark([0, 0, 0], 1, '#fff0a8')),
}
