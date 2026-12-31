import { LatheGeometry, Vector2 } from 'three'
import { LEAF, LONG_LEAF, MEDIUM_BALL, pick, place, range, SMALL_BALL, type Piece } from './bake'
import { directions } from './fur'
import type { Point } from './layout'
import { bend, GREENS, leaf, limb, TURN } from './plantParts'

/** The plants of the lavender hills. `open` is full bloom, otherwise the bud. */

/** Leaves of a clover: hearts in a ring. */
const luckyLeaf = (at: Point, size: number, count: number, tone: number): Piece[] => place(range(count).flatMap((i): Piece[] => {
  const a = (i / count) * TURN + 0.4
  return [...[-0.32, 0.32].map((side): Piece => ({ shape: MEDIUM_BALL, color: pick(['#62b356', '#74c266', '#55a64e'], tone), size: [0.34, 0.05, 0.27], at: [Math.cos(a + side) * 0.52, Math.sin(i) * 0.03, Math.sin(a + side) * 0.52], turn: [0, -a - side, 0.12] })), limb([Math.cos(a) * 0.1, 0.05, Math.sin(a) * 0.1], [Math.cos(a) * 0.62, 0.06, Math.sin(a) * 0.62], 0.028, '#bfe8a4')]
}), { at, size, turn: [0.25, 0, 0] })
export const clover = (open: boolean): Piece[] => [
  ...range(open ? 12 : 7).flatMap((i) => {
    const a = i * 2.4
    const reach = 0.06 + Math.sqrt(i / 12) * 0.32
    const at: Point = [Math.cos(a) * reach, (open ? 0.42 : 0.28) - (i % 4) * 0.06, Math.sin(a) * reach]
    return [...bend([[at[0] * 0.3, 0, at[2] * 0.3], [at[0] * 0.7, at[1] * 0.6, at[2] * 0.7], at], 0.013, '#7fc46a'), ...luckyLeaf(at, open ? 0.17 : 0.12, i % 5 === 0 ? 4 : 3, i)]
  }),
  ...range(open ? 5 : 2).flatMap((i): Piece[] => {
    const a = i * 2.4 + 1
    const at: Point = [Math.cos(a) * (i ? 0.21 : 0), (open ? 0.7 : 0.42) - i * 0.05, Math.sin(a) * (i ? 0.21 : 0)]
    const size = open ? 0.1 : 0.045
    return [...bend([[0, 0, 0], [at[0] * 0.5, at[1] * 0.6, at[2] * 0.5], at], 0.014, '#7fc46a'), { shape: MEDIUM_BALL, color: '#f7a9cf', size: size * 0.9, at }, ...directions(open ? 46 : 20).map((out, n): Piece => ({ shape: SMALL_BALL, color: pick(['#ffc4e0', '#ff9fcb', '#ffffff'], n), size: [size * 0.2, size * 0.36, size * 0.2], at: [at[0] + out.x * size, at[1] + out.y * size, at[2] + out.z * size], turn: [out.z * 1.2, 0, -out.x * 1.2] }))]
  }),
]

/** One spike of lavender. */
export const lavenderSpike = (foot: Point, tip: Point, size: number, open: boolean): Piece[] => [
  ...bend([foot, [(foot[0] + tip[0]) / 2 - (tip[0] - foot[0]) * 0.12, (foot[1] + tip[1]) / 2, (foot[2] + tip[2]) / 2 - (tip[2] - foot[2]) * 0.12], tip], size * 0.09, '#8fb88a'),
  ...range(open ? 7 : 4).flatMap((row) => range(5).map((i): Piece => { const a = i * 1.256 + row * 0.6; const r = size * (0.24 - row * 0.022); return { shape: SMALL_BALL, color: pick(open ? ['#9a7fe0', '#b39cf0', '#8468cf', '#c9b8fa'] : ['#a9b5c4', '#a594cf'], i + row), size: [size * 0.15, size * 0.19, size * 0.15], at: [tip[0] + Math.cos(a) * r, tip[1] + row * size * 0.28, tip[2] + Math.sin(a) * r], shade: 0.2 } })),
]
export const lavender = (open: boolean): Piece[] => [
  ...range(open ? 22 : 14).map((i) => leaf(LONG_LEAF, pick(['#93b98f', '#a9cba0', '#7faa80'], i), 0.01, i * 2.4, 1.05 - (i % 4) * 0.18, open ? 0.42 : 0.3, 0.03)),
  ...range(open ? 17 : 8).flatMap((i) => { const a = i * 2.4; const reach = Math.sqrt(i / 17) * 0.36; return lavenderSpike([Math.cos(a) * reach * 0.35, 0, Math.sin(a) * reach * 0.35], [Math.cos(a) * reach, (open ? 0.7 : 0.42) - reach * 0.35, Math.sin(a) * reach], open ? 0.145 : 0.1, open) }),
]

const BELL = new LatheGeometry([[0, 0.5], [0.12, 0.49], [0.24, 0.38], [0.28, 0.2], [0.3, 0.02], [0.37, -0.12], [0.5, -0.2]].map(([x, y]) => new Vector2(x, y)), 14)
/** A small bell that hangs down. */
export const bell = (at: Point, size: number, color: string, turn: Point = [0, 0, 0], glow?: number): Piece[] => place([
  { shape: BELL, color, glow, shade: glow ? 0.1 : 0.22 }, ...range(6).map((i): Piece => ({ ...leaf(LEAF, color, -0.16, i * 1.047, 0.1, 0.34, 0.36), glow })),
  limb([0, 0.3, 0], [0, -0.26, 0], 0.022, '#fff3c4'), { shape: SMALL_BALL, color: '#ffe27a', size: 0.07, at: [0, -0.28, 0] },
], { at, size, turn })
export const bluebell = (open: boolean): Piece[] => [
  ...range(open ? 12 : 8).map((i) => leaf(LONG_LEAF, pick(GREENS, i), 0.01, i * 2.4, 0.95 - (i % 3) * 0.2, open ? 0.5 : 0.36, 0.03)),
  ...range(open ? 4 : 2).flatMap((i): Piece[] => {
    const a = i * 1.57 + 0.6
    const [x, z] = [Math.cos(a), Math.sin(a)]
    const tall = (open ? 0.95 : 0.58) - (i % 2) * 0.14
    const spot = (t: number): Point => [x * (0.03 + t * t * 0.27), tall * (t * 1.32 - t * t * 0.42), z * (0.03 + t * t * 0.27)]
    return [...range(7).map((n) => limb(spot(n / 7), spot((n + 1) / 7), 0.018 - n * 0.0012, '#7fb870')), ...range(open ? 7 : 4).flatMap((n) => {
      const t = 0.48 + n * (open ? 0.085 : 0.13)
      const p = spot(Math.min(1, t))
      const side = n % 2 ? 0.055 : -0.055
      const at: Point = [p[0] + z * side + x * 0.03, p[1] - 0.055, p[2] - x * side + z * 0.03]
      return [limb(p, [at[0], at[1] + 0.05, at[2]], 0.007, '#7fb870'), ...bell(at, open ? 0.125 : 0.06, pick(['#6f95f2', '#86a9fa', '#5f82e4'], n + i))]
    })]
  }),
]

export const foxglove = (open: boolean): Piece[] => [
  ...range(open ? 11 : 8).map((i) => leaf(LEAF, pick(['#6fb068', '#86c27a', '#5ea05a'], i), 0.03 + i * 0.012, i * 2.4, 0.45, 0.42 - i * 0.012, 0.02)),
  ...(open ? ([[0, 0, 1.18, 9, 0.185], [0.25, 0.1, 0.8, 6, 0.145], [-0.25, 0.08, 0.88, 6, 0.145]] as const) : ([[0, 0, 0.62, 5, 0.08]] as const)).flatMap(([x, z, tall, rows, size], n): Piece[] => [
    ...bend([[x * 0.3, 0, z * 0.3], [x * 0.85, tall * 0.5, z * 0.85], [x, tall, z]], 0.024, '#79b36c'),
    ...range(rows).flatMap((row) => range(4).flatMap((i) => { const a = i * 1.57 + row * 0.8; const k = 1 - row / (rows * 1.7); const r = size * 0.42 * k; return bell([x + Math.cos(a) * r, tall * 0.4 + (row / rows) * tall * 0.56, z + Math.sin(a) * r], size * k, pick([['#e86fb0', '#f58cc2'], ['#c98af0', '#d9a4f7'], ['#ffa9c4', '#ffc0d4']][n]!, i + row), [Math.sin(a) * -0.75, 0, Math.cos(a) * 0.75]) })),
    { shape: MEDIUM_BALL, color: '#a9d48f', size: [0.03, 0.05, 0.03], at: [x, tall + 0.03, z] },
  ]),
]
