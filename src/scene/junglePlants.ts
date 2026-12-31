import { Vector3 } from 'three'
import { BALL, LEAF, leafShape, leafyBall, LONG_LEAF, MEDIUM_BALL, pick, place, pointing, range, seededRandom, SMALL_BALL, TRUNK, type Piece } from './bake'
import { directions } from './fur'
import type { Point } from './layout'
import { bend, BROAD_LEAF, leaf, limb, PETAL, TURN } from './plantParts'

/** The plants of the wild jungle. `open` is full bloom, otherwise the bud. */

export const DEEP_GREENS = ['#2f9a5c', '#43b06a', '#57c27a', '#24864f']

/** Moss and tiny ferns on the soil. */
const moss = (): Piece[] => range(9).map((i): Piece => ({ shape: SMALL_BALL, color: pick(['#5fae5a', '#79c268', '#4c9a52'], i), size: [0.07, 0.03, 0.06], at: [Math.cos(i * 0.7) * 0.24, 0.01, Math.sin(i * 0.7) * 0.24] }))

// ---------- Banana ----------

const PADDLE = leafShape({ width: 0.36, droop: 0.62, fold: 0.16, steps: 9, point: 0.8 })

/** Three rows of bananas that curl upwards around a stalk. */
export const bananas = (at: Point, size: number, ripe: boolean): Piece[] =>
  place([
    limb([0, 0.34, 0], [0, -0.5, 0], 0.045, '#8aa34a'),
    ...range(3).flatMap((row) => range(7 - row).flatMap((i): Piece[] => {
      const angle = (i / (7 - row)) * TURN + row * 0.5
      const [x, z] = [Math.cos(angle), Math.sin(angle)]
      const y = 0.1 - row * 0.22
      const curve: Point[] = [[x * 0.06, y, z * 0.06], [x * 0.24, y - 0.04, z * 0.24], [x * 0.34, y + 0.1, z * 0.34], [x * 0.34, y + 0.26, z * 0.34]]
      return [
        ...curve.slice(1).map((point, n): Piece => ({ ...limb(curve[n]!, point, [0.06, 0.075, 0.055][n]!, ripe ? pick(['#ffd84a', '#ffe06a'], i) : '#a9cf5a') })),
        ...curve.slice(1, 3).map((point): Piece => ({ shape: MEDIUM_BALL, color: ripe ? '#ffdc55' : '#a9cf5a', size: 0.072, at: point })),
        { shape: SMALL_BALL, color: '#7a5a34', size: 0.035, at: curve[3]! },
      ]
    })),
    { shape: BALL, color: '#a8406c', size: [0.12, 0.2, 0.12], at: [0, -0.62, 0] },
  ], { at, size })

export const banana = (open: boolean): Piece[] => {
  const top = open ? 0.82 : 0.46
  return [
    ...moss(),
    ...range(6).map((i) => limb([0, (i / 6) * top, 0], [0, ((i + 1) / 6) * top, 0], 0.085 - i * 0.006, pick(['#a9c46a', '#94b25a', '#b9d07c'], i))),
    ...range(open ? 9 : 6).map((i) => leaf(PADDLE, pick(DEEP_GREENS, i), top - 0.02, i * 2.4 + 0.4, i < 3 ? 1.0 : 0.5, open ? 0.68 : 0.46, 0.02)),
    ...(open ? bananas([0.12, 0.58, 0.2], 0.46, true) : bananas([0.07, 0.34, 0.12], 0.2, false)),
  ]
}

// ---------- Orchid ----------

const ROUND_PETAL = leafShape({ width: 1.05, droop: 0.28, fold: 0.04, steps: 6, point: 1.3 })

function orchidFlower(at: Point, size: number, color: string, pale: string, turn: Point): Piece[] {
  const petal = (tint: string, angle: number, length: number, y = 0): Piece => ({ ...leaf(ROUND_PETAL, tint, y, angle, 0.12, length), shade: 0.1 })
  return place([
    // Three narrow petals behind and two wide ones in front.
    ...[Math.PI / 2, Math.PI * 1.17, Math.PI * 1.83].map((angle) => ({ ...leaf(PETAL, pale, 0, angle, 0.08, 0.95), shade: 0.1 })),
    petal(color, 0.12, 1.02, 0.05), petal(color, Math.PI - 0.12, 1.02, 0.05),
    { ...leaf(PETAL, '#c22f7a', 0.12, -Math.PI / 2, 0.35, 0.62) },
    ...[-1, 1].map((side): Piece => ({ shape: BALL, color: '#d8478f', size: [0.13, 0.12, 0.2], at: [side * 0.13, 0.16, 0.02] })),
    { shape: BALL, color: '#ffe27a', size: 0.115, at: [0, 0.2, 0.02] },
    ...range(6).map((i): Piece => ({ shape: SMALL_BALL, color: '#c22f7a', size: 0.03, at: [(i % 2 ? 1 : -1) * (0.25 + i * 0.05), 0.12, 0.02 - i * 0.01] })),
  ], { at, size, turn })
}

export const orchid = (open: boolean): Piece[] => {
  const arcs = open ? [1, -1] : [1]
  return [
    ...moss(),
    ...range(open ? 8 : 6).map((i) => leaf(BROAD_LEAF, pick(DEEP_GREENS, i), 0.03, i * 0.8, 0.5, open ? 0.42 : 0.32, 0.03)),
    ...arcs.flatMap((side, n): Piece[] => {
      const height = (open ? 1.02 : 0.58) - n * 0.2
      const spot = (t: number): Point => [side * (0.02 + t * t * 0.36), height * Math.sin(t * 1.75) / Math.sin(1.57), 0.03 + t * 0.14]
      return [
        ...bend(range(8).map((i) => spot(i / 7)), 0.02, '#6b9a4c'),
        ...range(open ? 4 : 3).flatMap((i): Piece[] => {
          const at = spot(1 - i * 0.18)
          const front: Point = [at[0], at[1] - 0.02, at[2] + 0.05]
          return open
            ? orchidFlower(front, 0.165 - i * 0.008, n ? '#fff3fb' : '#f58cc4', n ? '#ffe0f1' : '#f9b4d8', [1.25, 0, side * -0.15 * (i - 1)])
            : [{ shape: BALL, color: '#e79cc6', size: [0.04, 0.06, 0.04], at: front }]
        }),
      ]
    }),
  ]
}

// ---------- Dragon fruit ----------

/** A pink fruit with green-tipped scales. */
export const dragonFruit = (at: Point, size: number, ripe = true, turn: Point = [0, 0, 0]): Piece[] =>
  place([
    { shape: BALL, color: ripe ? '#ff4f93' : '#a5cf6e', size: [0.78, 1, 0.78] },
    ...directions(34).filter((out) => out.y > -0.92).map((out, i): Piece => ({
      shape: LEAF, color: ripe ? pick(['#c6e06a', '#ff86b4', '#d9ea85'], i) : '#8cc06b', size: 0.62,
      at: [out.x * 0.74, out.y * 0.95, out.z * 0.74], turn: pointing(new Vector3(out.x * 0.9, 0.9, out.z * 0.9), out), shade: 0.2,
    })),
  ], { at, size, turn })

/** The cut half with white flesh and black seeds, facing +z. */
const fruitHalf = (at: Point, size: number, turn: Point): Piece[] =>
  place([
    { shape: BALL, color: '#ff4f93', size: [0.8, 1, 0.42], at: [0, 0, -0.2] },
    { shape: BALL, color: '#ffffff', size: [0.7, 0.89, 0.26], shade: 0.05 },
    ...directions(80).filter((out) => out.z > 0.4).map((out): Piece => ({ shape: SMALL_BALL, color: '#33262f', size: 0.032, at: [out.x * 0.66, out.y * 0.84, out.z * 0.26] })),
  ], { at, size, turn })

export const dragonfruit = (open: boolean): Piece[] => {
  const top = open ? 0.72 : 0.48
  const arms = open ? 9 : 6
  return [
    ...moss(),
    { shape: TRUNK, color: '#9a7a52', size: [0.075, top, 0.075], at: [0, top / 2, 0] },
    // Long three-sided stems that climb up and hang over.
    ...range(arms).flatMap((i): Piece[] => {
      const angle = i * 2.4
      const reach = 0.36 + (i % 3) * 0.06
      const spot = (t: number): Point => [Math.cos(angle) * reach * t, top + Math.sin(t * 2.6) * 0.2 - t * t * 0.32, Math.sin(angle) * reach * t]
      return [
        ...bend(range(6).map((n) => spot(n / 5)), 0.045, pick(DEEP_GREENS, i)),
        ...range(5).map((n): Piece => ({ shape: SMALL_BALL, color: '#8fd98a', size: [0.03, 0.022, 0.03], at: [spot(n / 5 + 0.1)[0], spot(n / 5 + 0.1)[1] + 0.035, spot(n / 5 + 0.1)[2]] })),
      ]
    }),
    ...(open
      ? [
          ...dragonFruit([0.27, 0.44, 0.26], 0.16), ...dragonFruit([-0.3, 0.5, 0.2], 0.145, true, [0, 1, 0.2]), ...dragonFruit([0.02, 0.98, 0.05], 0.15), ...dragonFruit([0.1, 0.55, -0.33], 0.13),
          ...fruitHalf([-0.05, 0.17, 0.35], 0.17, [-0.25, 0.1, 0.2]),
        ]
      : [...dragonFruit([0.25, 0.42, 0.18], 0.075, false), ...dragonFruit([-0.24, 0.44, 0.16], 0.07, false)]),
  ]
}

// ---------- Cacao ----------

/** A ribbed pod that hangs from the trunk. */
const pod = (at: Point, size: number, color: string, ridge: string, lean: number): Piece[] =>
  place([
    { shape: BALL, color, size: [0.42, 0.92, 0.42] },
    ...range(8).map((i): Piece => ({ shape: MEDIUM_BALL, color: ridge, size: [0.09, 0.84, 0.09], at: [Math.cos((i / 8) * TURN) * 0.37, 0, Math.sin((i / 8) * TURN) * 0.37], shade: 0.2 })),
    limb([0, 0.85, 0], [0, 1.2, 0], 0.07, '#8a6342'),
  ], { at, size, turn: [0, 0, lean] })

export const cacao = (open: boolean): Piece[] => {
  const random = seededRandom(23)
  const crown: [Point, number][] = [[[0, 0.98, 0], 0.3], [[0.26, 0.86, 0.03], 0.21], [[-0.26, 0.87, 0.02], 0.21], [[0, 0.85, -0.2], 0.2]]
  return [
    ...moss(),
    ...place([
      { shape: TRUNK, color: '#8a6342', size: [0.085, 0.86, 0.085], at: [0, 0.42, 0] },
      limb([0, 0.55, 0], [0.24, 0.84, 0.03], 0.034, '#7b5739'), limb([0, 0.58, 0], [-0.24, 0.84, 0.03], 0.034, '#7b5739'),
      ...crown.flatMap(([center, radius]) => leafyBall(center, radius, DEEP_GREENS, Math.round(radius * 230), random, 0.15)),
      ...range(7).map((i) => leaf(LONG_LEAF, pick(['#c9743f', '#b7d56a'], i), 0.82, i * 0.9, -0.2, 0.32, 0.12)),
      ...(open
        ? [...pod([0.13, 0.42, 0.1], 0.17, '#ff9a3d', '#ffb765', 0.3), ...pod([-0.13, 0.5, 0.1], 0.16, '#d9543c', '#ef7a58', -0.3), ...pod([0.02, 0.27, 0.13], 0.145, '#ffc44d', '#ffd97c', 0), ...pod([-0.3, 0.63, 0.13], 0.12, '#ff9a3d', '#ffb765', 0)]
        : [...pod([0.11, 0.46, 0.08], 0.085, '#9ccb63', '#b7dc83', 0.3), ...pod([-0.1, 0.36, 0.08], 0.075, '#9ccb63', '#b7dc83', -0.3)]),
    ], { size: open ? 1 : 0.72 }),
  ]
}
