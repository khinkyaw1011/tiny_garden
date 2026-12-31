import { BALL, CONE, LEAF, leafShape, leafyBall, MEDIUM_BALL, pick, place, range, seededRandom, SMALL_BALL, SMALL_LEAF, type Piece } from './bake'
import { CROWN, ON_CROWN, youngTree } from './farmPlants'
import type { Point } from './layout'
import { bend, GREENS, leaf, limb, RAY } from './plantParts'

/** The plants of the dinosaur valley. `open` is full bloom, otherwise the bud. */

/** One feathery fern leaf that rolls up at the tip when young. */
export const fernLeaf = (angle: number, length: number, rise: number, greens: string[], from: Point = [0, 0, 0]): Piece[] => {
  const spot = (t: number): Point => [from[0] + Math.cos(angle) * length * t * (1 - t * 0.1), from[1] + length * (rise * t - 0.85 * t * t), from[2] - Math.sin(angle) * length * t * (1 - t * 0.1)]
  return [
    ...range(6).map((i) => limb(spot(i / 6), spot((i + 1) / 6), length * 0.022 * (1.2 - i / 6), '#8fbf5f')),
    ...range(13).flatMap((i) => [-1, 1].map((side): Piece => { const t = 0.12 + (i / 12) * 0.86; return { ...leaf(SMALL_LEAF, pick(greens, i), 0, angle + side * (1.25 - t * 0.5), -0.1 - t * 0.35, length * (0.3 * Math.sin(Math.PI * (0.2 + t * 0.75)) + 0.03)), at: spot(t), shade: 0.35 } })),
  ]
}
/** A young leaf, rolled up like a snail. */
const curl = (angle: number, height: number, reach: number): Piece[] => {
  const top: Point = [Math.cos(angle) * reach, height, -Math.sin(angle) * reach]
  return [...bend([[0, 0, 0], [top[0] * 0.4, height * 0.6, top[2] * 0.4], top], 0.024, '#8fcf6a'), ...range(12).map((i): Piece => { const r = 0.065 * (1 - i / 14); const a = i * 0.75; return { shape: SMALL_BALL, color: pick(['#a3da78', '#8fcf6a'], i), size: 0.028 - i * 0.0008, at: [top[0] + Math.cos(angle) * (0.05 - Math.cos(a) * r), top[1] + Math.sin(a) * r, top[2] - Math.sin(angle) * (0.05 - Math.cos(a) * r)] } })]
}
export const fern = (open: boolean): Piece[] => open
  ? [
      { shape: MEDIUM_BALL, color: '#8a6a4a', size: [0.11, 0.15, 0.11], at: [0, 0.08, 0] },
      ...range(13).flatMap((i) => fernLeaf(i * 2.4, i < 5 ? 0.66 : 0.56, i < 5 ? 1.55 : 1.05, GREENS, [0, 0.13, 0])), ...range(3).flatMap((i) => curl(i * 2.1 + 0.4, 0.62 + i * 0.06, 0.06)),
      ...range(7).map((i): Piece => ({ shape: SMALL_BALL, color: pick(['#ff9a5f', '#ffd45e'], i), size: 0.034, at: [Math.cos(i * 0.9) * 0.13, 0.24, Math.sin(i * 0.9) * 0.13] })),
    ]
  : [{ shape: MEDIUM_BALL, color: '#8a6a4a', size: [0.08, 0.1, 0.08], at: [0, 0.05, 0] }, ...range(5).flatMap((i) => fernLeaf(i * 1.256, 0.34, 0.9, GREENS, [0, 0.08, 0])), ...range(4).flatMap((i) => curl(i * 1.57, 0.44 + (i % 2) * 0.07, 0.07))]

const chili = ([x, y, z]: Point, size: number, lean: number, color: string): Piece[] => [
  ...range(9).map((i): Piece => { const t = i / 8; return { shape: MEDIUM_BALL, color, size: [size * (0.3 - t * 0.23), size * 0.2, size * (0.3 - t * 0.23)], at: [x + lean * size * t * t * 0.8, y - t * size * 1.35, z], shade: 0.18 } }),
  { shape: CONE, color: '#5fae55', size: [size * 0.3, size * 0.3, size * 0.3], at: [x, y + size * 0.12, z] }, { shape: SMALL_BALL, color: '#ffffff', size: [size * 0.05, size * 0.16, size * 0.03], at: [x - size * 0.1, y - size * 0.25, z + size * 0.25] },
]
export const pepper = (open: boolean): Piece[] => {
  const top = open ? 0.86 : 0.58
  return [
    ...bend([[0, 0, 0], [0.03, top * 0.4, 0], [-0.02, top * 0.75, 0], [0, top, 0]], 0.03, '#6fb35a'),
    ...range(open ? 20 : 11).map((i) => leaf(LEAF, pick(['#4f9f4f', '#62b35c', '#79c26c'], i), 0.2 + (i / 20) * (top - 0.1) * (open ? 1 : 1.5), i * 2.4, 0.3, 0.33 - i * 0.006, 0.02)),
    ...(open
      ? ([[0.24, 0.6, 0.2, 0.19, 0.3], [-0.24, 0.66, 0.17, 0.18, -0.3], [0.02, 0.56, 0.29, 0.2, 0.2], [0.17, 0.86, 0.13, 0.16, 0.3], [-0.16, 0.9, 0.1, 0.15, -0.3], [0.33, 0.78, -0.02, 0.15, 0.4], [-0.33, 0.8, -0.02, 0.15, -0.4]] as const).flatMap(([x, y, z, s, l], i) => [limb([x * 0.2, y + 0.08, z * 0.2], [x, y + s * 0.2, z], 0.011, '#6fb35a'), ...chili([x, y, z], s, l, pick(['#e8382f', '#f2503a', '#ff8a2e'], i))])
      : range(4).flatMap((i): Piece[] => { const at: Point = [Math.cos(i * 1.9) * 0.17, 0.4 + i * 0.05, Math.sin(i * 1.9) * 0.15 + 0.03]; return [...range(5).map((n) => ({ ...leaf(LEAF, '#ffffff', 0, n * 1.256, 0.3, 0.085), at })), { shape: SMALL_BALL, color: '#ffd45e', size: 0.02, at: [at[0], at[1] + 0.02, at[2]] }] })),
  ]
}

const FLAME = leafShape({ width: 0.42, droop: 0.75, fold: 0.12, steps: 7, point: 1.0 })
/** A lily with petals like small flames. */
export const fireFlower = (at: Point, size: number, turn: Point): Piece[] => place([
  ...range(6).map((i): Piece => ({ ...leaf(FLAME, i % 2 ? '#ff6a2e' : '#ff8a3a', 0, i * 1.047, 0.72, 1, 0.05), glow: 1.15, shade: 0.12 })), ...range(6).map((i): Piece => ({ ...leaf(RAY, '#ffd34f', 0.03, i * 1.047, 0.78, 0.6, 0.04), glow: 1.25, shade: 0.1 })),
  ...range(6).flatMap((i): Piece[] => { const tip: Point = [Math.cos(i * 1.047 + 0.5) * 0.24, 0.6, Math.sin(i * 1.047 + 0.5) * 0.24]; return [limb([0, 0.05, 0], tip, 0.014, '#ffe9a0'), { shape: SMALL_BALL, color: '#b8323f', size: [0.032, 0.05, 0.032], at: tip }] }),
], { at, size, turn })
export const firelily = (open: boolean): Piece[] => {
  const top = open ? 0.68 : 0.5
  return [
    ...range(5).map((i): Piece => ({ shape: MEDIUM_BALL, color: pick(['#5a4a50', '#6b585c'], i), size: [0.07, 0.045, 0.06], at: [Math.cos(i * 1.256 + 0.3) * 0.2, 0.02, Math.sin(i * 1.256 + 0.3) * 0.2] })),
    ...bend([[0, 0, 0], [0.02, top * 0.5, 0], [0, top, 0.02]], 0.028, '#7fae5a'), ...range(open ? 18 : 11).map((i) => leaf(RAY, pick(['#6fa850', '#86bb62', '#5c9646'], i), 0.04 + i * 0.03, i * 2.4, 0.55, 0.36 - i * 0.007, 0.02)),
    ...(open
      ? [...fireFlower([0, top, 0.03], 0.42, [0.5, 0, 0]), limb([0, 0.3, 0], [0.27, 0.5, 0.1], 0.02, '#7fae5a'), ...fireFlower([0.27, 0.5, 0.1], 0.29, [0.6, 0, -0.4]), limb([0, 0.26, 0], [-0.27, 0.44, 0.12], 0.02, '#7fae5a'), ...fireFlower([-0.27, 0.44, 0.12], 0.28, [0.6, 0, 0.4])]
      : [{ shape: MEDIUM_BALL, color: '#ff8a3a', size: [0.055, 0.15, 0.055], at: [0, top + 0.1, 0.02], glow: 1.1 } satisfies Piece, ...[-1, 1].map((side): Piece => ({ shape: MEDIUM_BALL, color: '#e8b04a', size: [0.035, 0.085, 0.035], at: [side * 0.09, top + 0.02, 0.03], turn: [0, 0, -side * 0.4] }))]),
  ]
}

/** Leaves shaped like small fans. */
const fan = (at: Point, size: number, angle: number, color: string, tilt = 0.5): Piece[] => [
  ...range(5).map((i): Piece => ({ ...leaf(SMALL_LEAF, color, 0, angle + (i - 2) * 0.34, tilt, size * (1 - Math.abs(i - 2) * 0.07)), at, shade: 0.35 })),
]
export const ginkgo = (open: boolean): Piece[] => {
  const random = seededRandom(91)
  const gold = open ? ['#ffc93d', '#ffd75f', '#f7b52e'] : ['#a9d46a', '#c3e085']
  return place([
    ...youngTree('#a98a68', 0.66), ...CROWN.flatMap(([at, r]) => leafyBall(at, r * 0.96, gold, Math.round(r * 150), random, 0.12)),
    ...range(open ? 46 : 26).flatMap((i) => { const [center, r] = pick(CROWN, i); const a = i * 2.4; const y = 0.75 - ((i * 0.37) % 1.3); const ring = Math.sqrt(Math.max(0, 1 - y * y)); return fan([center[0] + Math.cos(a) * ring * r, center[1] + y * r, center[2] - Math.sin(a) * ring * r], 0.13, a, pick(gold, i + 1), 0.25 + y * 0.6) }),
    ...(open ? ON_CROWN.slice(2, 8).map((at): Piece => ({ shape: BALL, color: '#ff9f5a', size: 0.042, at: [at[0], at[1] - 0.05, at[2] + 0.02] })) : []),
    ...(open ? range(7).flatMap((i) => fan([Math.cos(i * 2.4) * 0.3, 0.025, Math.sin(i * 2.4) * 0.28], 0.1, i, '#ffd75f', 0.05)) : []),
  ], { size: open ? 1 : 0.72 })
}
