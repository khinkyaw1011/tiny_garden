import { LatheGeometry, Vector2 } from 'three'
import { BALL, LEAF, leafyBall, LONG_LEAF, MEDIUM_BALL, pick, PILL, place, range, seededRandom, SMALL_BALL, SMALL_LEAF, TRUNK, type Piece } from './bake'
import type { Point } from './layout'
import { bend, BROAD_LEAF, GREENS, leaf, limb, PETAL, TURN } from './plantParts'

/** The plants of the happy farm. `open` is full bloom, otherwise the bud. */

/** Two small fallen leaves, so a young tree does not stand in empty soil. */
export const youngTree = (trunk: string, height = 0.62, radius = 0.07): Piece[] => [
  { shape: TRUNK, color: trunk, size: [radius, height, radius], at: [0, height / 2, 0], shade: 0.35 },
  limb([0, height * 0.62, 0], [0.22, height, 0.03], radius * 0.45, trunk), limb([0, height * 0.66, 0], [-0.22, height, 0.03], radius * 0.45, trunk),
  ...range(5).map((i): Piece => ({ shape: PILL, color: trunk, size: [radius * 0.38, radius * 0.55, radius * 0.34], at: [Math.cos(i * 1.256) * radius * 1.05, 0.025, Math.sin(i * 1.256) * radius * 1.05], turn: [Math.sin(i * 1.256) * 1.1, 0, -Math.cos(i * 1.256) * 1.1] })),
]
export const CROWN: [Point, number][] = [[[0, 0.92, 0], 0.27], [[0.25, 0.76, 0.05], 0.2], [[-0.25, 0.77, 0.04], 0.2], [[0.02, 0.72, 0.2], 0.19], [[0, 0.74, -0.19], 0.19]]
export const crownOf = (colors: string[], seed: number, leafSize = 0.12): Piece[] => { const random = seededRandom(seed); return CROWN.flatMap(([at, r]) => leafyBall(at, r, colors, Math.round(r * 260), random, leafSize)) }
/** Spots on the front of that crown, for fruit and flowers. */
export const ON_CROWN: Point[] = [[0.02, 0.95, 0.28], [-0.2, 0.86, 0.22], [0.23, 0.83, 0.23], [-0.33, 0.68, 0.17], [0.09, 0.7, 0.39], [0.38, 0.66, 0.16], [-0.12, 0.63, 0.36], [0.14, 1.12, 0.14], [-0.13, 1.1, 0.13]]

const TURNIP = new LatheGeometry([[0, -0.36], [0.02, -0.3], [0.05, -0.22], [0.16, -0.12], [0.235, 0.02], [0.25, 0.12], [0.2, 0.22], [0.09, 0.275], [0, 0.28]].map(([x, y]) => new Vector2(x, y)), 24)
export const turnip = (open: boolean): Piece[] => place([
  { shape: TURNIP, color: '#fff6f2', at: [0, 0.13, 0], shade: 0.2 },
  // The purple shoulder.
  { shape: TURNIP, color: '#c978c4', size: [1.02, 0.62, 1.02], at: [0, 0.236, 0], shade: 0.15 },
  ...range(3).map((i): Piece => ({ shape: PILL, color: '#e8d6de', size: [0.05, 0.004, 0.006], at: [Math.sin(i * 0.7 - 0.7) * 0.2, 0.1 - i * 0.03, 0.17 - i * 0.02], turn: [0, 0, Math.PI / 2] })),
  ...range(open ? 11 : 6).map((i) => leaf(i % 2 ? LEAF : BROAD_LEAF, pick(GREENS, i), 0.38, i * 2.4, 1.15 - (i % 3) * 0.22, open ? 0.52 - (i % 4) * 0.05 : 0.32, 0.02)),
  ...(open ? range(5).flatMap((i): Piece[] => {
    const at: Point = [Math.cos(i * 2.4) * 0.15, 0.86 + (i % 3) * 0.08, Math.sin(i * 2.4) * 0.13]
    return [...bend([[0, 0.38, 0], [at[0] * 0.5, 0.66, at[2] * 0.5], at], 0.014, '#7fc46a'), ...range(4).map((n) => ({ ...leaf(PETAL, '#ffe06a', 0, n * 1.57, 0.3, 0.1), at })), { shape: SMALL_BALL, color: '#ffb52e', size: 0.024, at: [at[0], at[1] + 0.02, at[2]] } satisfies Piece]
  }) : []),
], { size: open ? 1 : 0.72 })

const fruit = (at: Point, size: number, ripe: boolean): Piece[] => [
  ...range(5).map((i): Piece => ({ shape: MEDIUM_BALL, color: ripe ? '#ef4f45' : '#a9d46a', size: [size * 0.68, size * 0.8, size * 0.68], at: [at[0] + Math.cos(i * 1.256) * size * 0.38, at[1], at[2] + Math.sin(i * 1.256) * size * 0.38], shade: 0.25 })),
  ...range(5).map((i) => ({ ...leaf(SMALL_LEAF, '#5fae55', 0, i * 1.256, -0.15, size * 1.1), at: [at[0], at[1] + size * 0.74, at[2]] as Point })),
  { shape: SMALL_BALL, color: '#ffffff', size: [size * 0.13, size * 0.2, size * 0.08], at: [at[0] - size * 0.36, at[1] + size * 0.4, at[2] + size * 0.84] },
]
export const tomato = (open: boolean): Piece[] => {
  const top = open ? 1.02 : 0.68
  return [
    limb([0.05, 0, -0.06], [0.05, top + 0.12, -0.06], 0.02, '#c89a6a'),
    ...bend([[0, 0, 0], [0.05, top * 0.35, 0.02], [-0.03, top * 0.7, 0], [0.02, top, 0]], 0.028, '#6ab35a'),
    ...range(open ? 15 : 9).map((i) => leaf(LEAF, pick(GREENS, i), 0.14 + (i / 15) * top * (open ? 0.92 : 1.3), i * 2.4, 0.25, 0.36 - i * 0.009, 0.01)),
    ...(open
      ? ([[0.24, 0.42, 0.2, 0.13], [-0.25, 0.52, 0.17, 0.12], [0.03, 0.66, 0.23, 0.115], [0.24, 0.8, 0.08, 0.1], [-0.2, 0.86, 0.09, 0.09], [-0.04, 0.3, 0.29, 0.1]] as const).flatMap(([x, y, z, s]) => [limb([x * 0.2, y + s + 0.06, z * 0.2], [x, y + s * 0.6, z], 0.012, '#6ab35a'), ...fruit([x, y, z], s, true)])
      : ([[0.16, 0.36, 0.15], [-0.17, 0.46, 0.13]] as const).flatMap(([x, y, z]) => fruit([x, y, z], 0.065, false))),
  ]
}

export const wheat = (open: boolean): Piece[] => range(open ? 13 : 8).flatMap((i): Piece[] => {
  const angle = i * 2.4
  const reach = 0.05 + Math.sqrt(i / 13) * 0.27
  const [x, z] = [Math.cos(angle) * reach, Math.sin(angle) * reach]
  const tall = (open ? 0.72 : 0.46) - (i % 4) * 0.05
  const gold = open ? ['#f2c14e', '#ffd873', '#e8b03f'] : ['#b5cf6a', '#c9dc82']
  const tip: Point = [x * 1.55, tall, z * 1.55]
  return [
    ...bend([[x * 0.6, 0, z * 0.6], [x, tall * 0.55, z], tip], 0.013, open ? '#d9b04e' : '#8fc46a'), leaf(LONG_LEAF, open ? '#dcc062' : '#8ed079', tall * 0.3, angle, 0.7, 0.3, reach * 0.6),
    // Grains in four rows, with long hairs at the top.
    ...range(open ? 14 : 8).map((n): Piece => ({ shape: SMALL_BALL, color: pick(gold, n + i), size: [0.022, 0.036, 0.022], at: [tip[0] * (1 + n * 0.007) + Math.cos(n * 1.57 + i) * 0.023, tall + n * 0.0165, tip[2] * (1 + n * 0.007) + Math.sin(n * 1.57 + i) * 0.023], turn: [Math.sin(n * 1.57 + i) * 0.35, 0, -Math.cos(n * 1.57 + i) * 0.35] })),
    ...(open ? range(5).map((n) => limb([tip[0], tall + 0.2, tip[2]], [tip[0] + Math.cos(n * 1.256) * 0.055, tall + 0.37, tip[2] + Math.sin(n * 1.256) * 0.055], 0.0035, '#ffe6a0')) : []),
  ]
}).concat(open ? ([[0.3, 0.16], [-0.32, 0.2]] as const).flatMap(([x, z], i): Piece[] => [limb([x, 0, z], [x, 0.34, z], 0.011, '#7fc46a'), ...range(5).map((n) => ({ ...leaf(PETAL, i ? '#6f9fe8' : '#ff6f5f', 0, n * 1.256, 0.35, 0.115), at: [x, 0.34, z] as Point })), { shape: SMALL_BALL, color: '#4a3f48', size: 0.026, at: [x, 0.365, z] }]) : [])

const pear = ([x, y, z]: Point, size: number): Piece[] => [
  { shape: BALL, color: '#d9dc5a', size: [size, size * 0.95, size], at: [x, y, z] }, { shape: MEDIUM_BALL, color: '#e3e06a', size: [size * 0.62, size * 0.8, size * 0.62], at: [x, y + size * 0.8, z] },
  { shape: SMALL_BALL, color: '#f2a04a', size: [size * 0.4, size * 0.5, size * 0.2], at: [x + size * 0.45, y, z + size * 0.75] }, limb([x, y + size * 1.4, z], [x + 0.008, y + size * 2, z], 0.008, '#8a5f40'),
  { ...leaf(SMALL_LEAF, '#8ed079', 0, 0.4, 0.3, size * 1.1), at: [x, y + size * 1.75, z] },
]
export const peartree = (open: boolean): Piece[] => place([
  ...youngTree('#a97c58'), ...crownOf(open ? ['#7cc45a', '#93d26b', '#a9de80'] : ['#9ad67a', '#b4e394'], 51),
  ...ON_CROWN.flatMap((at, i): Piece[] => open && i < 7 ? pear([at[0], at[1] - 0.05, at[2] + 0.02], 0.068) : [...range(5).map((n) => ({ ...leaf(PETAL, '#ffffff', 0, n * TURN / 5, 0.4, 0.085), at })), { shape: SMALL_BALL, color: '#ffd45e', size: 0.02, at: [at[0], at[1] + 0.02, at[2] + 0.01] }]),
], { size: open ? 1 : 0.72 })
