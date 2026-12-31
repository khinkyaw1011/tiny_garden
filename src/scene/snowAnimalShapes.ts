import { TorusGeometry, Vector3 } from 'three'
import { bake, box, CONE, pick, PILL, range, THIN_STICK, type Piece } from './bake'
import { ball, birdWings, blush, both, dot, eyes, INK, mouth, PINK, SMILE } from './animalParts'
import { furry, plumage, quill, shortFace } from './fur'
import type { Point } from './layout'
import { bend } from './plantParts'

/** The shapes of the five snow animals. They face +z and stand on y = 0. */

const BACKWARDS = new Vector3(0, -0.45, -1).normalize()

/** A knitted scarf with one loose end. */
const scarf = (y: number, reach: number, colors: [string, string], z = 0): Piece[] => [
  { shape: new TorusGeometry(reach, 0.042, 9, 26), color: colors[0], at: [0, y, z], turn: [Math.PI / 2 + 0.08, 0, 0], shade: 0.3 },
  ...range(12).map((i): Piece => ({ shape: new TorusGeometry(0.043, 0.012, 5, 10), color: colors[1], at: [Math.sin(i * 0.5236) * reach, y - Math.cos(i * 0.5236) * reach * 0.08, z + Math.cos(i * 0.5236) * reach], turn: [0, i * 0.5236 + Math.PI / 2, 0] })),
  ...range(5).map((i) => box([0.085, 0.042, 0.03], colors[i % 2]!, [0.085 + i * 0.006, y - 0.045 - i * 0.038, z + reach + 0.022 + i * 0.004], [-0.1, 0.15, 0.12], 0.012)),
]

// ---------- Penguin ----------

const NAVY = '#4d6390'
const LIGHT_NAVY = '#5d76a6'
const WHITE = '#ffffff'
const BEAK = '#ffae42'

export const penguin = {
  body: furry([
    ball(NAVY, [0.205, 0.245, 0.185], [0, 0.265, -0.01]),
    ball(WHITE, [0.165, 0.205, 0.115], [0, 0.245, 0.082]),
    ball(NAVY, [0.07, 0.04, 0.085], [0, 0.07, -0.17], [0.35, 0, 0]),
  ], { length: 0.022, density: 88 }),
  feet: bake(both((side) => [
    dot(BEAK, [0.066, 0.026, 0.085], [side * 0.09, 0.026, 0.115], [0, side * 0.25, 0]),
    ...[-1, 0, 1].map((toe) => dot('#f79a2e', [0.024, 0.021, 0.035], [side * 0.105 + toe * 0.036, 0.022, 0.185 - Math.abs(toe) * 0.012])),
  ])),
  head: furry([
    ball(NAVY, [0.2, 0.185, 0.185], [0, 0, 0]),
    ...both((side) => ball(WHITE, [0.098, 0.11, 0.085], [side * 0.075, -0.012, 0.115])),
    ball(WHITE, [0.115, 0.07, 0.085], [0, -0.085, 0.11]),
  ], { length: 0.02, density: 88, hair: shortFace }),
  face: bake([
    { shape: CONE, color: BEAK, size: [0.045, 0.1, 0.031], at: [0, -0.03, 0.235], turn: [Math.PI / 2 + 0.1, 0, 0], shade: 0.15 },
    { shape: CONE, color: '#f28f22', size: [0.034, 0.066, 0.018], at: [0, -0.056, 0.215], turn: [Math.PI / 2 - 0.05, 0, 0], shade: 0.1 },
    ...blush(0.128, -0.052, 0.142, 0.033),
  ]),
  eyes: eyes(0.084, 0.189, 0.032),
  scarf: bake(scarf(0.445, 0.155, ['#ff7f86', '#fff4e0'], 0.005)),
  flipper: furry([ball(NAVY, [0.034, 0.15, 0.072], [0, -0.125, 0]), ball(LIGHT_NAVY, [0.026, 0.07, 0.05], [0, -0.2, 0.004])], { length: 0.016, density: 88 }),
}

// ---------- Reindeer ----------

const BROWN = '#b98662'
const OAT = '#f3dfc6'

export const reindeer = {
  body: furry([
    ball(BROWN, [0.17, 0.165, 0.25], [0, 0.46, -0.04]),
    ball(BROWN, [0.155, 0.16, 0.15], [0, 0.48, 0.12]),
    ball(OAT, [0.125, 0.12, 0.17], [0, 0.4, 0.09]),
    ball(BROWN, [0.105, 0.17, 0.11], [0, 0.63, 0.2], [0.4, 0, 0]),
    ball(OAT, [0.085, 0.12, 0.075], [0, 0.57, 0.265], [0.3, 0, 0]),
    ...both((side) => [ball(BROWN, [0.075, 0.12, 0.09], [side * 0.095, 0.4, -0.17]), ball(BROWN, [0.06, 0.11, 0.07], [side * 0.085, 0.38, 0.13])]),
  ], { length: 0.042, density: 60 }),
  legs: bake(both((side) => [0.135, -0.185].flatMap((z, i): Piece[] => [
    ...bend([[side * 0.088, 0.36, z], [side * 0.09, 0.2, z + (i ? -0.015 : 0.012)], [side * 0.09, 0.05, z]], 0.036, BROWN),
    dot(BROWN, 0.034, [side * 0.09, 0.2, z + (i ? -0.015 : 0.012)]),
    dot(OAT, [0.037, 0.03, 0.037], [side * 0.09, 0.085, z]),
    dot('#5f4438', [0.04, 0.036, 0.047], [side * 0.09, 0.032, z + 0.01]),
  ]))),
  tail: furry([ball(OAT, [0.045, 0.06, 0.045], [0, 0, 0])], { length: 0.045, density: 60 }),
  head: furry([
    ball(BROWN, [0.18, 0.165, 0.17], [0, 0, 0]),
    ball(OAT, [0.098, 0.08, 0.115], [0, -0.065, 0.165]),
    ...both((side) => ball(OAT, [0.062, 0.055, 0.045], [side * 0.082, 0.045, 0.125])),
  ], { length: 0.03, density: 68, hair: shortFace }),
  face: bake([
    dot('#f4515d', [0.048, 0.042, 0.04], [0, -0.032, 0.278]),
    dot('#ffd2d2', [0.013, 0.01, 0.008], [0.014, -0.014, 0.312]),
    ...mouth(-0.092, 0.262, 0.018),
    ...blush(0.138, -0.035, 0.125, 0.034),
    // Antlers with soft round ends.
    ...both((side) => {
      const branch = (points: Point[], radius: number) => [...bend(points.map(([x, y, z]): Point => [side * x, y, z]), radius, '#e2c39d'), dot('#efd7b8', radius * 1.0, [side * points.at(-1)![0], points.at(-1)![1], points.at(-1)![2]])]
      return [
        ...branch([[0.07, 0.13, 0], [0.12, 0.25, -0.03], [0.2, 0.35, -0.04], [0.21, 0.48, -0.02]], 0.025),
        ...branch([[0.12, 0.25, -0.03], [0.1, 0.36, 0.03]], 0.021),
        ...branch([[0.18, 0.33, -0.04], [0.285, 0.39, -0.02]], 0.02),
      ]
    }),
  ]),
  eyes: eyes(0.088, 0.156, 0.035),
  ear: furry([ball(BROWN, [0.042, 0.092, 0.028], [0, 0.075, 0])], { length: 0.024, density: 68, hair: (_, out) => (out.z > 0.6 ? 0.2 : 1) }),
  earInside: bake([dot(PINK, [0.024, 0.06, 0.011], [0, 0.072, 0.024])]),
  collar: bake([
    { shape: new TorusGeometry(0.112, 0.024, 8, 24), color: '#5cb39b', at: [0, 0.665, 0.215], turn: [Math.PI / 2 + 0.45, 0, 0] },
    dot('#ffd34d', 0.038, [0, 0.598, 0.342]),
    box([0.045, 0.008, 0.01], '#a87a24', [0, 0.588, 0.376], undefined, 0.003),
  ]),
}

// ---------- Polar bear cub ----------

const MILK = '#fffdf8'
const SHADE = '#eaf0f8'

export const bear = {
  body: furry([
    ball(MILK, [0.225, 0.225, 0.2], [0, 0.235, -0.02]),
    ball(SHADE, [0.15, 0.15, 0.085], [0, 0.22, 0.125]),
    ball(MILK, [0.05, 0.05, 0.05], [0, 0.14, -0.23]),
    // Legs that stick out to the front, as it is sitting.
    ...both((side) => [
      ball(MILK, [0.092, 0.085, 0.15], [side * 0.15, 0.09, 0.12], [0, side * 0.3, 0]),
      ball(MILK, [0.085, 0.09, 0.05], [side * 0.19, 0.105, 0.255], [0, side * 0.3, 0]),
    ]),
  ], { length: 0.045, density: 58 }),
  pads: bake(both((side) => [
    dot('#8d7f8f', [0.043, 0.037, 0.018], [side * 0.207, 0.09, 0.311], [0, side * 0.3, 0]),
    ...[-1, 0, 1].map((toe) => dot('#8d7f8f', [0.0155, 0.0155, 0.014], [side * 0.204 + toe * 0.036, 0.142 - Math.abs(toe) * 0.012, 0.302 - side * toe * 0.012])),
  ])),
  arm: furry([ball(MILK, [0.066, 0.14, 0.072], [0, -0.1, 0]), ball(MILK, [0.066, 0.06, 0.07], [0, -0.205, 0.012])], { length: 0.038, density: 58 }),
  head: furry([
    ball(MILK, [0.245, 0.215, 0.215], [0, 0, 0]),
    ...both((side) => ball(MILK, [0.1, 0.085, 0.085], [side * 0.115, -0.07, 0.1])),
    ball(SHADE, [0.1, 0.078, 0.115], [0, -0.055, 0.17]),
  ], { length: 0.042, density: 58, hair: shortFace }),
  face: bake([
    dot(INK, [0.043, 0.032, 0.03], [0, -0.022, 0.285]),
    dot('#ffffff', 0.009, [0.013, -0.008, 0.308]),
    ...mouth(-0.078, 0.274, 0.02),
    ...blush(0.165, -0.045, 0.158, 0.038),
  ]),
  eyes: eyes(0.103, 0.196, 0.033),
  ear: furry([ball(MILK, [0.072, 0.07, 0.036], [0, 0.04, 0])], { length: 0.032, density: 58, hair: (_, out) => (out.z > 0.6 ? 0.2 : 1) }),
  earInside: bake([dot('#f3c3cc', [0.043, 0.043, 0.012], [0, 0.038, 0.035])]),
  scarf: bake(scarf(0.425, 0.172, ['#6fb1e8', '#fff4e0'], 0.01)),
}

// ---------- Snowy owl ----------

const DOWN = ['#ffffff', '#f6f9fd', '#fdfdff']
const FLECKS = ['#b9c2d0', '#a9b4c4']
const flecked = (i: number, every: number) => (i % every === 0 ? pick(FLECKS, i / every) : pick(DOWN, i))

export const owl = {
  body: bake([
    dot('#e9eef5', [0.18, 0.205, 0.17], [0, 0.265, -0.02]),
    ...plumage({ center: [0, 0.265, -0.02], radius: [0.185, 0.21, 0.175], flow: new Vector3(0, -1, -0.35).normalize(), size: 0.1, count: 290, color: (out, i) => (out.z > 0.72 ? pick(DOWN, i) : flecked(i, 5)) }),
    ...range(7).map((i) => quill(flecked(i, 3), [(i - 3) * 0.022, 0.15, -0.14], [0, Math.PI / 2 + (i - 3) * 0.1, -0.35], 0.2, 0.75)),
    // Fluffy feet with dark claws.
    ...both((side) => [
      dot('#ffffff', [0.055, 0.05, 0.07], [side * 0.08, 0.045, 0.05]),
      ...[-1, 0, 1].map((toe) => dot('#5c5563', [0.0095, 0.012, 0.02], [side * 0.08 + toe * 0.028, 0.014, 0.12])),
    ]),
  ]),
  head: bake([
    dot('#edf1f7', [0.225, 0.195, 0.195], [0, 0, 0]),
    ...plumage({ center: [0, 0, 0], radius: [0.23, 0.2, 0.2], flow: BACKWARDS, size: 0.082, count: 330, color: (out, i) => (out.y > 0.15 ? flecked(i, 6) : pick(DOWN, i)) }).filter(({ facing }) => {
      const { x, y, z } = facing!
      return z < 0.2 || (Math.hypot(Math.abs(x) - 0.42, y - 0.02) > 0.5 && Math.hypot(x, y + 0.2) > 0.3)
    }),
    // Round face discs, made of short feathers around each eye.
    ...both((side) => [
      dot('#fbfcff', [0.108, 0.108, 0.045], [side * 0.092, 0.0, 0.152], [0, side * 0.42, 0]),
      ...range(22).map((i): Piece => {
        const angle = (i / 22) * Math.PI * 2
        return { shape: THIN_STICK, color: i % 2 ? '#d5dce7' : '#e6ebf2', size: [0.007, 0.045, 0.005], at: [side * 0.096 + Math.cos(angle) * 0.077, Math.sin(angle) * 0.077, 0.193 - Math.cos(angle) * side * 0.034], turn: [0, side * 0.42, angle - Math.PI / 2], shade: 0 }
      }),
      dot('#ffcf3f', [0.053, 0.055, 0.028], [side * 0.094, 0.008, 0.184], [0, side * 0.4, 0]),
    ]),
  ]),
  face: bake([
    { shape: CONE, color: '#5b5562', size: [0.026, 0.07, 0.03], at: [0, -0.055, 0.213], turn: [Math.PI - 0.35, 0, 0], shade: 0.2 },
    ...blush(0.155, -0.088, 0.145, 0.028),
  ]),
  eyes: eyes(0.097, 0.2, 0.0355),
  wings: birdWings(['#dfe6ef', '#c4cedb', '#eef2f8'], ['#ffffff', '#f3f7fc', '#cbd4e0'], DOWN),
}

// ---------- Yeti ----------

const ICE = '#cfe3fb'
const DEEP_ICE = '#b3d0f3'
const FACE = '#8db4e6'

export const yeti = {
  body: furry([
    ball(ICE, [0.31, 0.33, 0.255], [0, 0.4, 0]),
    ball(DEEP_ICE, [0.28, 0.2, 0.23], [0, 0.27, -0.03]),
    ball('#eef6ff', [0.2, 0.22, 0.11], [0, 0.37, 0.165]),
  ], { length: 0.085, density: 42 }),
  feet: furry(both((side) => [ball(ICE, [0.125, 0.085, 0.17], [side * 0.15, 0.08, 0.075], [0, side * 0.2, 0])]), { length: 0.055, density: 48 }),
  toes: bake(both((side) => [-1, 0, 1].map((toe) => dot(FACE, [0.036, 0.034, 0.034], [side * 0.18 + toe * 0.066, 0.045, 0.245 - Math.abs(toe) * 0.022])))),
  arm: furry([ball(ICE, [0.085, 0.165, 0.09], [0, -0.14, 0]), ball(DEEP_ICE, [0.08, 0.085, 0.085], [0, -0.265, 0.01])], { length: 0.07, density: 46 }),
  hand: bake([dot(FACE, [0.062, 0.062, 0.045], [0, -0.345, 0.025]), ...[-1, 0, 1].map((finger) => dot(FACE, [0.021, 0.034, 0.021], [finger * 0.04, -0.395 + Math.abs(finger) * 0.012, 0.03])), dot(FACE, [0.02, 0.03, 0.02], [0.062, -0.335, 0.05], [0, 0, 0.8])]),
  head: furry([
    ball(ICE, [0.27, 0.235, 0.22], [0, 0, 0]),
    ...both((side) => ball(ICE, [0.1, 0.1, 0.08], [side * 0.18, -0.07, 0.06])),
    // A tuft on top.
    ...range(3).map((i) => ball('#eef6ff', [0.05, 0.075, 0.05], [(i - 1) * 0.05, 0.225, 0.02], [0, 0, (1 - i) * 0.4])),
  ], { length: 0.08, density: 42, hair: (spot, out) => (out.z > 0.55 && Math.abs(spot.x) < 0.19 && spot.y < 0.14 ? 0.05 : 1) }),
  face: bake([
    dot(FACE, [0.19, 0.145, 0.085], [0, -0.012, 0.165]),
    dot('#a7c8f1', [0.05, 0.035, 0.035], [0, -0.022, 0.25]),
    { shape: SMILE, color: '#4c6da3', size: [0.05, 0.036, 0.024], at: [0, -0.072, 0.238], turn: [0.28, 0, Math.PI] },
    ...[-1, 1].map((side) => box([0.02, 0.026, 0.012], '#ffffff', [side * 0.026, -0.093, 0.248], [0.2, 0, 0], 0.005)),
    ...blush(0.128, -0.05, 0.202, 0.036),
    ...both((side) => [
      { shape: PILL, color: '#6f97cf', size: [0.0085, 0.017, 0.0085], at: [side * 0.082, 0.088, 0.216], turn: [0, 0, side * (Math.PI / 2 - 0.25)] } as Piece,
      // Small horns.
      ...range(4).map((i) => dot(i % 2 ? '#fff3dc' : '#f3dfbd', 0.042 - i * 0.0085, [side * (0.185 + i * 0.02), 0.18 + i * 0.042, 0.01])),
    ]),
  ]),
  eyes: eyes(0.08, 0.242, 0.034),
}
