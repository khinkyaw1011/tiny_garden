import { BALL, LEAF, leafShape, leafyBall, LONG_LEAF, MEDIUM_BALL, pick, PILL, place, range, seededRandom, SMALL_BALL, TRUNK, type Piece } from './bake'
import { crownOf, ON_CROWN, youngTree } from './farmPlants'
import { directions } from './fur'
import type { Point } from './layout'
import { bend, leaf, limb, PETAL, RAY, TURN } from './plantParts'

/** The plants of the wide savanna. `open` is full bloom, otherwise the bud. */

const DRY = ['#a5b85a', '#bccb6c', '#93a94e']

const sunDaisy = (at: Point, size: number, tint: string, ring: string): Piece[] => place([
  ...range(14).map((i): Piece => leaf(RAY, i % 2 ? tint : '#fff0c4', 0, (i / 14) * TURN, 0.12, 1, 0.12)), ...range(14).map((i): Piece => leaf(RAY, ring, 0.03, (i / 14) * TURN, 0.12, 0.45, 0.12)),
  { shape: BALL, color: '#6b4638', size: [0.22, 0.13, 0.22], at: [0, 0.06, 0] }, ...directions(40).filter((out) => out.y > 0.2).map((out, i): Piece => ({ shape: SMALL_BALL, color: pick(['#ffc94a', '#d9883a'], i), size: 0.026, at: [out.x * 0.2, 0.07 + out.y * 0.12, out.z * 0.2] })),
], { at, size, turn: [0.6, 0, 0] })
export const daisy = (open: boolean): Piece[] => [
  ...range(open ? 14 : 9).map((i) => leaf(LONG_LEAF, pick(DRY, i), 0.02, i * 2.4, 0.95 - (i % 3) * 0.2, open ? 0.48 : 0.34, 0.03)),
  ...range(open ? 6 : 3).flatMap((i): Piece[] => {
    const angle = i * 2.4 + 0.6
    const reach = i ? 0.27 : 0
    const at: Point = [Math.cos(angle) * reach, (open ? 0.78 : 0.42) - i * 0.07, Math.sin(angle) * reach]
    return [...bend([[0, 0, 0], [at[0] * 0.4, at[1] * 0.6, at[2] * 0.4], at], 0.016, '#93a94e'), ...(open ? sunDaisy(at, i ? 0.2 : 0.27, pick(['#ff9a4a', '#ffc14a', '#ff7f5f'], i), pick(['#d9503f', '#e8703a'], i)) : [{ shape: MEDIUM_BALL, color: '#e9b04a', size: [0.05, 0.065, 0.05], at } satisfies Piece])]
  }),
]

const SPEAR = leafShape({ width: 0.4, droop: 0.12, fold: 0.16, steps: 5, point: 0.9 })
const proteaHead = (at: Point, size: number, turn: Point): Piece[] => place([
  ...range(4).flatMap((ring) => range(12).map((i) => leaf(SPEAR, pick(['#ff8f9f', '#ffa9ae', '#f76f8c', '#ffc0bc'], ring + i), ring * 0.07, ((i + ring / 2) / 12) * TURN, 0.75 + ring * 0.17, 0.85 - ring * 0.05, 0.1))),
  { shape: BALL, color: '#fff0dc', size: [0.27, 0.42, 0.27], at: [0, 0.36, 0] }, ...directions(80).filter((out) => out.y > 0.1).map((out, i): Piece => ({ shape: PILL, color: pick(['#ffffff', '#ffe0d6', '#f3b9b4'], i), size: [0.014, 0.035, 0.014], at: [out.x * 0.25, 0.38 + out.y * 0.4, out.z * 0.25], turn: [out.z * 1.1, 0, -out.x * 1.1] })),
], { at, size, turn })
export const protea = (open: boolean): Piece[] => {
  const top = open ? 0.55 : 0.42
  return [
    ...bend([[0, 0, 0], [-0.02, top * 0.5, 0], [0, top, 0.02]], 0.034, '#9a7a52'), ...range(open ? 16 : 10).map((i) => leaf(LEAF, pick(['#7fa668', '#96b97a', '#6b9460'], i), 0.05 + i * 0.029, i * 2.4, 0.6, 0.31, 0.02)),
    ...(open
      ? [...proteaHead([0, top - 0.02, 0.03], 0.5, [0.35, 0, 0]), limb([0, 0.2, 0], [0.27, 0.36, 0.1], 0.022, '#9a7a52'), ...proteaHead([0.27, 0.35, 0.1], 0.29, [0.45, 0, -0.4]), limb([0, 0.18, 0], [-0.26, 0.3, 0.12], 0.022, '#9a7a52'), ...proteaHead([-0.26, 0.29, 0.12], 0.27, [0.45, 0, 0.4])]
      : [{ shape: BALL, color: '#f2899c', size: [0.09, 0.15, 0.09], at: [0, top + 0.1, 0.02] } satisfies Piece, ...range(9).map((i) => leaf(SPEAR, pick(['#e9788e', '#ffa3ae'], i), top - 0.02, i * 0.698, 1.25, 0.26, 0.05))]),
  ]
}

export const mango = (open: boolean): Piece[] => place([
  ...youngTree('#9a7050'), ...crownOf(open ? ['#4f9f56', '#64b264', '#7cc274'] : ['#8fcb6f', '#a9d987'], 71, 0.135),
  ...ON_CROWN.flatMap((at, i): Piece[] => open && i < 7
    ? [limb([at[0], at[1] + 0.05, at[2]], [at[0], at[1] - 0.03, at[2] + 0.02], 0.007, '#8a6a48'), { shape: BALL, color: pick(['#ffb03d', '#ff9a4a'], i), size: [0.066, 0.092, 0.064], at: [at[0], at[1] - 0.1, at[2] + 0.03], turn: [0, 0, 0.25] }, { shape: MEDIUM_BALL, color: '#f2644a', size: [0.043, 0.06, 0.042], at: [at[0] + 0.022, at[1] - 0.075, at[2] + 0.057] }]
    : range(6).map((n): Piece => ({ shape: SMALL_BALL, color: '#ffe3a0', size: 0.024, at: [at[0] + Math.cos(n * 2.4) * 0.035, at[1] + n * 0.013, at[2] + Math.sin(n * 2.4) * 0.03] }))),
], { size: open ? 1 : 0.72 })

/** The fat trunk with its small crowns. Used big in the scenery too. */
export const baobabTree = (leaves: string[], flowers: string | null, seed: number): Piece[] => {
  const random = seededRandom(seed)
  const tips: Point[] = [[0.4, 0.98, 0.04], [-0.41, 1.0, 0.02], [0.13, 1.12, -0.14], [-0.16, 1.1, 0.16], [0.24, 1.02, 0.25]]
  return [
    { shape: TRUNK, color: '#b98a6a', size: [0.23, 0.72, 0.23], at: [0, 0.35, 0], shade: 0.3 }, { shape: BALL, color: '#b98a6a', size: [0.215, 0.24, 0.215], at: [0, 0.46, 0] },
    ...range(11).map((i): Piece => ({ shape: PILL, color: pick(['#a87a5c', '#c99a78'], i), size: [0.013, 0.038, 0.011], at: [Math.cos(i * 0.571) * 0.205, 0.2 + (i % 4) * 0.095, Math.sin(i * 0.571) * 0.205] })),
    ...range(7).map((i): Piece => ({ shape: PILL, color: '#a87a5c', size: [0.055, 0.07, 0.05], at: [Math.cos(i * 0.898) * 0.23, 0.03, Math.sin(i * 0.898) * 0.23], turn: [Math.sin(i * 0.898) * 1.2, 0, -Math.cos(i * 0.898) * 1.2] })),
    ...tips.flatMap((tip) => [...bend([[tip[0] * 0.25, 0.6, tip[2] * 0.25], [tip[0] * 0.65, 0.82, tip[2] * 0.65], tip], 0.06, '#b98a6a'), ...leafyBall([tip[0], tip[1] + 0.04, tip[2]], [0.21, 0.12, 0.2], leaves, 46, random, 0.12),
      ...(flowers ? range(3).flatMap((n): Piece[] => { const at: Point = [tip[0] + (n - 1) * 0.11, tip[1] - 0.05 - (n % 2) * 0.03, tip[2] + 0.17]; return [...range(5).map((k) => ({ ...leaf(PETAL, flowers, 0, k * 1.256, 0.2, 0.075), at })), { shape: SMALL_BALL, color: '#ffc94a', size: 0.022, at: [at[0], at[1] - 0.01, at[2] + 0.015] }] }) : [])]),
  ]
}
export const baobab = (open: boolean): Piece[] => place(baobabTree(open ? ['#7fb35a', '#98c46c', '#6ca34e'] : ['#a9cf7c', '#c0dc94'], open ? '#ffffff' : null, 81), { size: open ? 0.95 : 0.68 })
