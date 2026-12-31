import { LatheGeometry, OctahedronGeometry, Vector2 } from 'three'
import { BALL, leafShape, MEDIUM_BALL, pick, PILL, place, range, SMALL_BALL, TRUNK, type Piece } from './bake'
import { directions } from './fur'
import type { Point } from './layout'
import { bend, leaf, limb, TURN } from './plantParts'

/** The plants of the crystal cave. They shine. `open` is full bloom, otherwise the bud. */

/** A six-sided crystal, 1 unit tall, that stands on the origin. */
export const PRISM = new LatheGeometry([[0, 0], [0.2, 0.02], [0.24, 0.66], [0, 1]].map(([x, y]) => new Vector2(x, y)), 6).toNonIndexed()
PRISM.computeVertexNormals()
export const GEM = new OctahedronGeometry(1)
export const ICE = ['#8fe4ff', '#b7a4ff', '#ff9fe0', '#9ff0d0', '#ffe08f']

/** A group of crystals that lean outwards. */
export const cluster = (at: Point, size: number, colors: string[], count = 6, glow = 1.15): Piece[] => place(range(count).map((i): Piece => {
  const a = i * 2.4
  const out = i ? 0.2 + (i % 3) * 0.06 : 0
  return { shape: PRISM, color: pick(colors, i), size: i ? [0.62, 0.62 - (i % 3) * 0.12, 0.62] : [0.85, 1.05, 0.85], at: [Math.cos(a) * out, -0.03, Math.sin(a) * out], turn: [Math.sin(a) * out * 1.7, i, -Math.cos(a) * out * 1.7], glow, shade: 0.35 }
}), { at, size })

const CAP = new LatheGeometry([[0, 0.62], [0.28, 0.58], [0.62, 0.38], [0.88, 0.08], [0.94, -0.06], [0.8, -0.1], [0.4, 0.0], [0, 0.04]].map(([x, y]) => new Vector2(x, y)), 22)
export const glowCap = (at: Point, size: number, color: string, tall: number): Piece[] => [
  ...bend([[at[0] * 0.55, 0, at[2] * 0.55], [at[0] * 0.95, tall * 0.5, at[2] * 0.95], [at[0], tall, at[2]]], size * 0.24, '#e6f4ff').map((piece) => ({ ...piece, glow: 1.05 })),
  ...place([{ shape: CAP, color, glow: 1.2, shade: 0.25 } satisfies Piece, ...directions(26).filter((out) => out.y > 0.2).map((out, i): Piece => ({ shape: SMALL_BALL, color: '#ffffff', size: 0.055 + (i % 3) * 0.022, at: [out.x * 0.86, out.y * 0.56 + 0.02, out.z * 0.86], glow: 1.35 })), ...range(9).map((i): Piece => ({ shape: SMALL_BALL, color, size: [0.03, 0.055, 0.03], at: [Math.cos(i * 0.698) * 0.8, -0.2 - (i % 3) * 0.08, Math.sin(i * 0.698) * 0.8], glow: 1.5 }))], { at: [at[0], tall, at[2]], size, turn: [at[2] * 0.5, 0, -at[0] * 0.5] }),
]
export const glowshroom = (open: boolean): Piece[] => [
  ...range(7).map((i): Piece => ({ shape: PRISM, color: pick(ICE, i), size: [0.16, 0.12, 0.16], at: [Math.cos(i * 0.9) * 0.36, 0, Math.sin(i * 0.9) * 0.34], turn: [Math.sin(i) * 0.4, 0, Math.cos(i) * 0.4], glow: 1.1 })),
  ...(open ? ([[0, 0, 0.3, 0.62, '#5fe0d4'], [0.29, 0.1, 0.18, 0.38, '#8fa9ff'], [-0.29, 0.08, 0.2, 0.44, '#d08fff'], [0.09, 0.3, 0.12, 0.22, '#ff9fd8'], [-0.13, -0.26, 0.16, 0.5, '#7fe8a9']] as const) : ([[0, 0, 0.13, 0.34, '#9fe8df'], [0.17, 0.07, 0.085, 0.2, '#b7c6ff'], [-0.16, 0.05, 0.09, 0.24, '#dcb7ff']] as const)).flatMap(([x, z, s, tall, color]) => glowCap([x, 0, z], s, color, tall)),
]

const SHARD = leafShape({ width: 0.7, droop: 0.05, fold: 0.35, steps: 2, point: 1 })
const gemHead = (at: Point, size: number, colors: string[], turn: Point): Piece[] => place([
  ...range(3).flatMap((ring) => range(7).map((i): Piece => ({ ...leaf(SHARD, pick(colors, i + ring), ring * 0.06, ((i + ring / 2) / 7) * TURN, 0.2 + ring * 0.42, 0.95 - ring * 0.2, 0.06), glow: 1.2, shade: 0.35 }))),
  { shape: GEM, color: '#ffffff', size: [0.2, 0.26, 0.2], at: [0, 0.3, 0], glow: 1.4 },
], { at, size, turn })
export const gemflower = (open: boolean): Piece[] => {
  const top = open ? 0.72 : 0.48
  return [
    ...bend([[0, 0, 0], [0.03, top * 0.5, 0], [0, top, 0.02]], 0.026, '#7fc4d9'), ...range(open ? 9 : 6).map((i): Piece => ({ ...leaf(SHARD, pick(['#6fd0c4', '#8fe4d4', '#7fc4e8'], i), 0.05 + i * 0.045, i * 2.4, 0.55, 0.3, 0.02), glow: 1.08 })),
    ...(open
      ? [...gemHead([0, top, 0.03], 0.38, ['#a98bff', '#c4adff', '#8f9fff'], [0.6, 0, 0]), limb([0, 0.28, 0], [0.28, 0.48, 0.1], 0.018, '#7fc4d9'), ...gemHead([0.28, 0.48, 0.1], 0.25, ['#ff9fe0', '#ffb9ea'], [0.6, 0, -0.35]), limb([0, 0.24, 0], [-0.28, 0.42, 0.12], 0.018, '#7fc4d9'), ...gemHead([-0.28, 0.42, 0.12], 0.24, ['#7fe0ff', '#a9ecff'], [0.6, 0, 0.35])]
      : [{ shape: GEM, color: '#b79fff', size: [0.08, 0.14, 0.08], at: [0, top + 0.11, 0.02], glow: 1.2 } satisfies Piece, ...range(5).map((i): Piece => ({ ...leaf(SHARD, '#8fe4d4', top, i * 1.256, 1.1, 0.17, 0.03), glow: 1.08 }))]),
  ]
}

export const crystalfern = (open: boolean): Piece[] => [
  ...cluster([0, 0, 0], open ? 0.3 : 0.2, ['#7fd8ff', '#a9e8ff'], 6),
  ...range(open ? 11 : 6).flatMap((i): Piece[] => {
    const a = i * 2.4
    const long = open ? 0.64 - (i % 3) * 0.06 : 0.36
    const rise = i % 2 ? 1.45 : 1.05
    const spot = (t: number): Point => [Math.cos(a) * long * t, 0.08 + long * (rise * t - 0.8 * t * t), Math.sin(a) * long * t]
    return [...range(6).map((n): Piece => ({ ...limb(spot(n / 6), spot((n + 1) / 6), 0.013, '#9fdcf7'), glow: 1.1 })), ...range(open ? 8 : 5).flatMap((n) => [-1, 1].map((side): Piece => { const t = 0.2 + (n / 8) * 0.8; const p = spot(t); const w = long * 0.16 * Math.sin(Math.PI * (0.2 + t * 0.7)); return { shape: GEM, color: pick(['#8fe0ff', '#b5a9ff', '#a9f0e0'], n + i), size: [w * 0.62, w * 0.2, w * 0.36], at: [p[0] - Math.sin(a) * side * w * 0.6, p[1], p[2] + Math.cos(a) * side * w * 0.6], turn: [0, -a + side * 1.1, -0.2], glow: 1.18, shade: 0.35 } })), { shape: SMALL_BALL, color: '#ffffff', size: 0.02, at: spot(1), glow: 1.5 }]
  }),
]

/** A tree of stone with half-open geodes for a crown. */
export const geodeAt = (at: Point, size: number, tint: string[], turn: Point): Piece[] => place([
  { shape: BALL, color: '#8f86a4', size: [0.5, 0.5, 0.42], shade: 0.4 }, ...directions(24).filter((out) => out.z < 0.35).map((out, i): Piece => ({ shape: MEDIUM_BALL, color: pick(['#a097b5', '#7f769a'], i), size: 0.13, at: [out.x * 0.45, out.y * 0.45, out.z * 0.38] })),
  { shape: BALL, color: '#fff4fb', size: [0.42, 0.42, 0.1], at: [0, 0, 0.36], glow: 1.05 }, { shape: BALL, color: tint[0]!, size: [0.34, 0.34, 0.09], at: [0, 0, 0.41], glow: 1.1 },
  ...directions(34).filter((out) => out.z > 0.3).map((out, i): Piece => ({ shape: GEM, color: pick(tint, i), size: [0.07, 0.07, 0.15], at: [out.x * 0.3, out.y * 0.3, 0.46], turn: [-out.y * 0.5, out.x * 0.5, i], glow: 1.3 })),
], { at, size, turn })
export const geodetree = (open: boolean): Piece[] => place([
  { shape: TRUNK, color: '#9a90b0', size: [0.1, 0.62, 0.1], at: [0, 0.31, 0], shade: 0.4 }, limb([0, 0.36, 0], [0.26, 0.64, 0.04], 0.042, '#8f86a4'), limb([0, 0.4, 0], [-0.26, 0.66, 0.04], 0.042, '#8f86a4'), ...range(6).map((i): Piece => ({ shape: PILL, color: '#8f86a4', size: [0.036, 0.05, 0.03], at: [Math.cos(i * 1.05) * 0.1, 0.025, Math.sin(i * 1.05) * 0.1], turn: [Math.sin(i * 1.05) * 1.1, 0, -Math.cos(i * 1.05) * 1.1] })),
  ...(open
    ? [...geodeAt([0, 0.93, 0], 0.58, ['#b06fe8', '#d09fff', '#8f5fd9'], [-0.25, 0, 0]), ...geodeAt([0.33, 0.7, 0.07], 0.42, ['#4fc4e8', '#9feaff', '#6fa4ff'], [-0.2, 0.35, 0]), ...geodeAt([-0.33, 0.72, 0.07], 0.42, ['#ff7fc4', '#ffb3e0', '#ff9f9f'], [-0.2, -0.35, 0]), ...geodeAt([0.02, 0.6, 0.24], 0.32, ['#ffc94a', '#ffe59a', '#ffab5f'], [-0.15, 0, 0]), ...cluster([0.02, 1.16, -0.02], 0.2, ICE, 5, 1.2)]
    : ([[0, 0.8, 0, 0.36], [0.27, 0.66, 0.05, 0.24], [-0.27, 0.68, 0.05, 0.24]] as const).flatMap(([x, y, z, s]): Piece[] => [{ shape: BALL, color: '#a39ab8', size: s * 0.5, at: [x, y, z] }, ...directions(18).map((out, i): Piece => ({ shape: MEDIUM_BALL, color: pick(['#b5adc8', '#8f86a4'], i), size: s * 0.14, at: [x + out.x * s * 0.46, y + out.y * s * 0.46, z + out.z * s * 0.46] })), { shape: PILL, color: '#d9b3ff', size: [0.009, s * 0.12, 0.008], at: [x, y, z + s * 0.51], turn: [0, 0, 0.5], glow: 1.4 }])),
], { size: open ? 1 : 0.8 })
