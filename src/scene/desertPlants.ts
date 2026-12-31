import { Vector3 } from 'three'
import { BALL, CONE, leafShape, MEDIUM_BALL, pick, PILL, place, pointing, range, SMALL_BALL, type Piece } from './bake'
import { directions } from './fur'
import type { Point } from './layout'
import { palm } from './palm'
import { bend, BROAD_LEAF, leaf, limb, PETAL, TURN } from './plantParts'

/** The plants of the golden desert. `open` is full bloom, otherwise the bud. */

const CACTUS_GREENS = ['#5fae7a', '#79c48e']
const pebbles = (): Piece[] => range(9).map((i): Piece => ({ shape: SMALL_BALL, color: pick(['#e8c08a', '#d9a872', '#f3d6a8'], i), size: [0.05, 0.03, 0.045], at: [Math.cos(i * 0.7) * 0.27, 0.012, Math.sin(i * 0.7) * 0.27] }))

// ---------- Cactus ----------

/** A ribbed, prickly column. `height` counts from the bottom to the round top. */
export function cactusArm(at: Point, radius: number, height: number): Piece[] {
  const ribs = 10
  return place([
    { shape: PILL, color: CACTUS_GREENS[0]!, size: [radius, height / 4, radius], at: [0, height / 2, 0], shade: 0.35 },
    ...range(ribs).flatMap((i): Piece[] => {
      const angle = (i / ribs) * TURN
      const [x, z] = [Math.cos(angle), Math.sin(angle)]
      return [
        { shape: PILL, color: CACTUS_GREENS[1]!, size: [radius * 0.17, height / 4.3, radius * 0.17], at: [x * radius * 0.93, height / 2, z * radius * 0.93], shade: 0.2 },
        ...range(Math.max(2, Math.round(height / 0.11))).map((n): Piece => ({ shape: CONE, color: '#fff6dc', size: [0.007, 0.05, 0.007], at: [x * (radius * 1.1 + 0.018), height * (0.2 + (n / Math.max(1, Math.round(height / 0.11) - 1)) * 0.62), z * (radius * 1.1 + 0.018)], turn: pointing(new Vector3(0, 1, 0), new Vector3(x, 0, z)).multiply(pointing(new Vector3(0, -1, 0), new Vector3(1, 0, 0))) })),
      ]
    }),
  ], { at })
}

export const cactusFlower = (at: Point, size: number, color: string, turn: Point = [0, 0, 0]): Piece[] =>
  place([
    ...range(9).map((i) => leaf(PETAL, color, 0, (i / 9) * TURN, 0.5, 1)),
    ...range(7).map((i) => leaf(PETAL, '#ffe3ef', 0.08, (i / 7) * TURN + 0.3, 0.85, 0.66)),
    { shape: BALL, color: '#ffd34d', size: [0.24, 0.2, 0.24], at: [0, 0.2, 0] },
  ], { at, size, turn })

export const cactus = (open: boolean): Piece[] => open
  ? [
      ...pebbles(),
      ...cactusArm([0, 0, 0], 0.15, 0.92),
      ...bend([[0.1, 0.34, 0.02], [0.27, 0.35, 0.04], [0.31, 0.46, 0.04]], 0.075, CACTUS_GREENS[0]!), { shape: BALL, color: CACTUS_GREENS[0]!, size: 0.08, at: [0.27, 0.36, 0.04] }, ...cactusArm([0.31, 0.4, 0.04], 0.085, 0.38),
      ...bend([[-0.1, 0.24, 0.02], [-0.25, 0.25, 0.05], [-0.29, 0.34, 0.05]], 0.07, CACTUS_GREENS[0]!), { shape: BALL, color: CACTUS_GREENS[0]!, size: 0.075, at: [-0.25, 0.26, 0.05] }, ...cactusArm([-0.29, 0.29, 0.05], 0.078, 0.3),
      ...cactusFlower([0, 0.9, 0], 0.17, '#ff6fa3'), ...cactusFlower([0.31, 0.77, 0.04], 0.115, '#ff8fb8', [0, 0, -0.15]), ...cactusFlower([-0.29, 0.58, 0.05], 0.105, '#ffb14d', [0, 0, 0.15]), ...cactusFlower([0.05, 0.62, 0.14], 0.08, '#ff8fb8', [1.2, 0, 0]),
    ]
  : [...pebbles(), ...cactusArm([0, 0, 0], 0.12, 0.5), ...cactusArm([0.18, 0, 0.08], 0.065, 0.22), { shape: BALL, color: '#ff9cbc', size: [0.045, 0.06, 0.045], at: [0, 0.52, 0] }]

// ---------- Aloe ----------

const THICK_LEAF = leafShape({ width: 0.22, droop: 0.42, fold: 0.42, steps: 8, point: 0.55 })

export const aloe = (open: boolean): Piece[] => {
  const size = open ? 0.66 : 0.44
  return [
    ...pebbles(),
    ...range(open ? 17 : 11).flatMap((i): Piece[] => {
      const angle = i * 2.39996
      const tilt = 0.32 + (i / 17) * 0.85
      const length = size * (1 - (i / 17) * 0.25)
      const main: Piece = { ...leaf(THICK_LEAF, pick(['#6cbfa0', '#83cfb0', '#5bb092'], i), 0.03, angle, tilt, length, 0.03) }
      return [
        { ...main, size: [length, length, length * 1.25] },
        // Pale teeth along the edges.
        ...range(4).flatMap((n) => [-1, 1].map((side): Piece => {
          const t = 0.25 + n * 0.18
          const out = t * Math.cos(tilt) * length + 0.03
          const across = side * length * 0.105 * (1 - t * 0.45)
          return { shape: SMALL_BALL, color: '#fff2d0', size: 0.0095, at: [Math.cos(angle) * out - Math.sin(angle) * across, 0.05 + Math.sin(tilt) * t * length + 0.4 * (t - t * t * 1.35) * length * Math.cos(tilt), -Math.sin(angle) * out - Math.cos(angle) * across] }
        })),
      ]
    }),
    ...(open ? [[0, 1.02, 0], [0.18, 0.84, 0.08]] as Point[] : [[0, 0.56, 0] as Point]).flatMap((top, n): Piece[] => [
      ...bend([[0, 0.1, 0], [top[0] * 0.5, top[1] * 0.6, top[2] * 0.5], top], 0.022, '#9a8a5a'),
      ...range(open ? 26 - n * 6 : 9).map((i): Piece => {
        const y = top[1] - 0.01 - i * 0.0115
        const reach = 0.035 + i * 0.0016
        return { shape: PILL, color: pick(['#ff7a45', '#ff9a4d', '#ffbe5c'], i / 6), size: [0.017, 0.028, 0.017], at: [top[0] + Math.cos(i * 2.4) * reach, y, top[2] + Math.sin(i * 2.4) * reach], turn: [Math.sin(i * 2.4) * 2.5, 0, -Math.cos(i * 2.4) * 2.5] }
      }),
    ]),
  ]
}

// ---------- Desert rose ----------

export const desertrose = (open: boolean): Piece[] => {
  const tips: Point[] = open ? [[0, 0.8, 0.06], [0.28, 0.62, 0.14], [-0.28, 0.65, 0.1], [0.14, 0.68, -0.2], [-0.14, 0.52, 0.26]] : [[0, 0.5, 0.03], [0.17, 0.4, 0.06], [-0.17, 0.42, 0.05]]
  return [
    ...pebbles(),
    // A trunk as round as a bottle.
    { shape: BALL, color: '#cdb39a', size: open ? [0.2, 0.2, 0.19] : [0.13, 0.13, 0.125], at: [0, open ? 0.14 : 0.09, 0], shade: 0.4 },
    ...range(6).map((i): Piece => ({ shape: PILL, color: '#bca086', size: [0.03, 0.05, 0.03], at: [Math.cos(i * 1.05) * 0.17, 0.03, Math.sin(i * 1.05) * 0.17], turn: [Math.sin(i * 1.05) * 1.2, 0, -Math.cos(i * 1.05) * 1.2] })),
    ...tips.flatMap((tip, n): Piece[] => [
      ...bend([[0, 0.18, 0], [tip[0] * 0.55, tip[1] * 0.6, tip[2] * 0.55], tip], open ? 0.05 : 0.035, '#c2a78d'),
      ...range(6).map((i) => ({ ...leaf(BROAD_LEAF, pick(['#4fa56a', '#6cbc7c'], i), 0, i * 1.05 + n, 0.35, open ? 0.22 : 0.15), at: [tip[0], tip[1] - 0.02, tip[2]] as Point })),
      ...(open
        ? place([
            ...range(5).map((i) => leaf(PETAL, '#ff4f86', 0, (i / 5) * TURN, 0.35, 1)),
            ...range(5).map((i) => leaf(PETAL, '#ffd3e2', 0.02, (i / 5) * TURN, 0.42, 0.62)),
            { shape: BALL, color: '#ffe06a', size: 0.17, at: [0, 0.1, 0] } satisfies Piece,
          ], { at: [tip[0], tip[1] + 0.03, tip[2]], size: n ? 0.185 : 0.22, turn: [0.7, 0, -tip[0] * 1.4] })
        : [{ shape: BALL, color: '#ff7fa6', size: [0.036, 0.07, 0.036], at: [tip[0], tip[1] + 0.06, tip[2]] } satisfies Piece]),
    ]),
  ]
}

// ---------- Date palm ----------

/** A bunch of dates on thin orange strings. */
export const dates = (at: Point, size: number, ripe: boolean): Piece[] =>
  place([
    ...range(9).map((i) => limb([0, 0.7, 0], [Math.cos(i * 0.7) * 0.2, -0.05, Math.sin(i * 0.7) * 0.2], 0.02, '#f0a848')),
    ...directions(34).map((out, i): Piece => ({ shape: MEDIUM_BALL, color: ripe ? pick(['#a8502f', '#c4683a', '#8d3f28'], i) : '#e6c45a', size: [0.085, 0.125, 0.085], at: [out.x * 0.28, -0.1 + out.y * 0.42, out.z * 0.28] })),
  ], { at, size })

export const datepalm = (open: boolean): Piece[] => [
  ...pebbles(),
  ...palm(open
    ? { height: 0.92, lean: -0.05, radius: 0.09, fronds: 11, length: 0.52, leaflets: 10, nuts: 0 }
    : { height: 0.46, lean: 0.03, radius: 0.075, fronds: 7, length: 0.4, leaflets: 8, nuts: 0 }),
  ...(open ? [...dates([0.1, 0.7, 0.13], 0.3, true), ...dates([-0.19, 0.72, 0.1], 0.27, true), ...dates([0.0, 0.7, -0.17], 0.27, true)] : dates([0.08, 0.36, 0.09], 0.15, false)),
]
