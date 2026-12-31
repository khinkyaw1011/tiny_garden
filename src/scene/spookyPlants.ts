import { LatheGeometry, SphereGeometry, TorusGeometry, Vector2 } from 'three'
import { BALL, CONE, LEAF, LONG_LEAF, MEDIUM_BALL, pick, PILL, place, range, SMALL_BALL, STICK, TRUNK, type Piece } from './bake'
import type { Point } from './layout'
import { bend, BROAD_LEAF, leaf, limb } from './plantParts'

/** The plants of the spooky manor: a little eerie, but friendly. `open` is full bloom, otherwise the bud. */

const DUSK = ['#5f8a72', '#74a082', '#4f7866']

/** A candle with drops of wax. */
export const candle = (at: Point, size: number, lit: boolean, wax = '#fff3dc'): Piece[] => place([
  { shape: STICK, color: wax, size: [0.2, 0.8, 0.2], at: [0, 0.4, 0], glow: lit ? 1.05 : undefined }, { shape: BALL, color: wax, size: [0.21, 0.06, 0.21], at: [0, 0.8, 0] },
  ...range(6).map((i): Piece => ({ shape: PILL, color: wax, size: [0.045, 0.07 + (i % 3) * 0.05, 0.04], at: [Math.cos(i * 1.05) * 0.19, 0.68 - (i % 3) * 0.06, Math.sin(i * 1.05) * 0.19] })), limb([0, 0.8, 0], [0, 0.94, 0], 0.018, '#5a4a56'),
  ...(lit ? [{ shape: MEDIUM_BALL, color: '#ff9a3d', size: [0.1, 0.19, 0.1], at: [0, 1.08, 0], glow: 1.5 } satisfies Piece, { shape: CONE, color: '#ffb84a', size: [0.07, 0.24, 0.07], at: [0, 1.27, 0], glow: 1.6 } satisfies Piece, { shape: MEDIUM_BALL, color: '#fff0a0', size: [0.055, 0.12, 0.055], at: [0, 1.04, 0.055], glow: 1.8 } satisfies Piece] : []),
], { at, size })
export const candleflower = (open: boolean): Piece[] => [
  ...range(open ? 10 : 7).map((i) => leaf(LEAF, pick(DUSK, i), 0.03 + i * 0.01, i * 2.4, 0.4, 0.38, 0.02)),
  ...(open ? ([[0, 0.5, 0, 0.36], [0.28, 0.32, 0.1, 0.26], [-0.28, 0.36, 0.09, 0.27], [0.02, 0.2, 0.32, 0.2]] as const) : ([[0, 0.32, 0, 0.2]] as const)).flatMap(([x, y, z, s], n): Piece[] => [
    ...bend([[0, 0, 0], [x * 0.5, y * 0.4, z * 0.5], [x, y, z]], 0.024, DUSK[0]!), ...range(9).map((i) => ({ ...leaf(LEAF, pick([['#b58ae0', '#c9a4ee'], ['#ff9f8f', '#ffb8a4'], ['#8fa9e8', '#a9c0f4'], ['#e88fc4', '#f4a9d4']][n]!, i), 0, i * 0.698, 0.4, s * 0.95, s * 0.12), at: [x + Math.cos(i * 0.698) * s * 0.12, y, z - Math.sin(i * 0.698) * s * 0.12] as Point })), ...candle([x, y, z], s, open),
  ]),
]

const SHEET = new LatheGeometry([[0, 0.52], [0.14, 0.5], [0.28, 0.4], [0.34, 0.22], [0.35, 0], [0.38, -0.2], [0.45, -0.36]].map(([x, y]) => new Vector2(x, y)), 16)
/** A flower like a little ghost, with a face. */
const ghostling = (at: Point, size: number, turn: Point, tint: string): Piece[] => place([
  { shape: SHEET, color: tint, glow: 1.12, shade: 0.15 }, ...range(7).map((i): Piece => ({ shape: MEDIUM_BALL, color: tint, size: [0.13, 0.1, 0.1], at: [Math.cos(i * 0.898) * 0.38, -0.36, Math.sin(i * 0.898) * 0.38], glow: 1.12 })),
  ...[-0.12, 0.12].map((x): Piece => ({ shape: SMALL_BALL, color: '#4a3f5c', size: [0.045, 0.07, 0.03], at: [x, 0.16, 0.33] })), { shape: SMALL_BALL, color: '#4a3f5c', size: [0.045, 0.035, 0.03], at: [0, 0.02, 0.355] },
  ...[-0.21, 0.21].map((x): Piece => ({ shape: SMALL_BALL, color: '#ffb3c8', size: [0.05, 0.03, 0.02], at: [x, 0.06, 0.3] })), ...range(4).map((i) => leaf(LEAF, '#7fae8a', 0.48, i * 1.57, 0.1, 0.24, 0.02)),
], { at, size, turn })
export const ghostbell = (open: boolean): Piece[] => [
  ...range(open ? 11 : 7).map((i) => leaf(LONG_LEAF, pick(DUSK, i), 0.01, i * 2.4, 0.9 - (i % 3) * 0.2, open ? 0.46 : 0.34, 0.03)),
  ...(open ? ([[0.05, 0.98, 0.16, 0.42, 1], [0.34, 0.68, 0.1, 0.32, 1], [-0.34, 0.76, 0.1, 0.34, -1], [-0.1, 0.46, 0.34, 0.26, -1]] as const) : ([[0.08, 0.5, 0.08, 0.16, 1]] as const)).flatMap(([x, y, z, s, side], i): Piece[] => [
    ...bend([[0, 0, 0], [x * 0.2 - side * 0.05, y * 0.6, z * 0.2], [x * 0.6, y + s * 0.42, z * 0.6], [x, y + s * 0.3, z]], 0.018, DUSK[1]!), ...ghostling([x, y - s * 0.2, z], s, [0.1, side * 0.15, side * 0.1], pick(['#ffffff', '#eae6ff', '#f0fff6'], i)),
  ]),
]

const HAT = new LatheGeometry([[0, 1], [0.05, 0.94], [0.12, 0.7], [0.24, 0.36], [0.34, 0.08], [0.7, 0.02], [0.72, -0.02], [0.3, -0.03], [0, -0.03]].map(([x, y]) => new Vector2(x, y)), 22)
/** A pointed hat with a ribbon and a buckle. */
export const hat = (at: Point, size: number, color: string, ribbon: string, turn: Point = [0, 0, 0]): Piece[] => place([
  { shape: HAT, color, shade: 0.3 }, { shape: new TorusGeometry(0.315, 0.045, 8, 26), color: ribbon, at: [0, 0.13, 0], turn: [Math.PI / 2, 0, 0], size: [1, 1, 1.5] },
  { shape: new TorusGeometry(0.075, 0.022, 6, 4), color: '#ffd45e', at: [0, 0.13, 0.36], turn: [0, 0, Math.PI / 4], glow: 1.1 }, { shape: SMALL_BALL, color: '#ffd45e', size: 0.06, at: [0, 1.02, 0], glow: 1.15 },
], { at, size, turn })
export const witchhat = (open: boolean): Piece[] => [
  ...range(open ? 9 : 6).map((i) => leaf(BROAD_LEAF, pick(DUSK, i), 0.04 + i * 0.035, i * 2.4, 0.45, 0.35, 0.02)),
  ...(open ? ([[0, 0.62, 0, 0.56, '#7f5fc4', '#ff9a3d'], [0.29, 0.4, 0.12, 0.36, '#5f6fb8', '#8fe08a'], [-0.29, 0.44, 0.11, 0.37, '#a4568f', '#ffd45e']] as const) : ([[0, 0.44, 0, 0.24, '#9a86c4', '#ffc48f']] as const)).flatMap(([x, y, z, s, color, ribbon], n): Piece[] => [
    ...bend([[0, 0, 0], [x * 0.4, y * 0.6, z * 0.4], [x, y, z]], 0.024, DUSK[0]!), ...(open ? range(8).map((i): Piece => ({ ...leaf(LEAF, pick(['#ffe08f', '#ffd06a'], i), 0, i * 0.785, -0.25, s * 0.5, s * 0.3), at: [x + Math.cos(i * 0.785) * s * 0.32, y - 0.01, z - Math.sin(i * 0.785) * s * 0.32] })) : []), ...hat([x, y, z], s, color, ribbon, [0.12, 0, [0.1, -0.2, 0.2][n]!]),
  ]),
]

const SLICE = new SphereGeometry(1, 8, 12)
/** A pumpkin that smiles. */
export const lanternPumpkin = (at: Point, size: number, turn = 0, face = true): Piece[] => place([
  ...range(9).map((i): Piece => ({ shape: SLICE, color: pick(['#ff9a3d', '#ff8a2e'], i), size: [0.36, 0.42, 0.36], at: [Math.cos(i * 0.698) * 0.24, 0.4, Math.sin(i * 0.698) * 0.24], shade: 0.3 })), ...bend([[0, 0.76, 0], [0.03, 0.9, 0], [0.12, 0.97, 0]], 0.055, '#7a9a5a'),
  ...(face ? [...[-0.19, 0.19].map((x): Piece => ({ shape: CONE, color: '#ffe68a', size: [0.095, 0.14, 0.04], at: [x, 0.5, 0.575], glow: 1.5 })), ...range(7).map((i): Piece => ({ shape: SMALL_BALL, color: '#ffe68a', size: [0.055, 0.045, 0.03], at: [(i - 3) * 0.075, 0.24 + ((i - 3) / 3) ** 2 * 0.075, 0.595 - Math.abs(i - 3) * 0.008], glow: 1.5 }))] : []),
], { at, size, turn: [0, turn, 0] })
const TWIGS: Point[] = [[0.33, 0.96, 0.05], [-0.33, 1.1, 0.06], [0.26, 1.26, -0.05], [-0.3, 0.82, 0.1], [0.1, 1.04, 0.28], [0.06, 1.12, 0]]
/** A bare, twisted tree. Used big in the scenery too. */
export const crookedTree = (bark: string): Piece[] => [
  { shape: TRUNK, color: bark, size: [0.11, 0.5, 0.11], at: [0, 0.24, 0], shade: 0.35 }, ...bend([[0, 0.42, 0], [0.05, 0.64, 0], [-0.04, 0.86, 0], [0.06, 1.12, 0]], 0.07, bark),
  ...([[0.05, 0.62, 0.36, 0.84, 0.05], [-0.02, 0.78, -0.36, 0.98, 0.06], [-0.03, 0.9, 0.28, 1.14, -0.05], [0, 0.56, -0.32, 0.7, 0.1], [0.02, 0.7, 0.1, 0.92, 0.28]] as const).flatMap(([x, y, tx, ty, tz]) => [...bend([[x, y, 0], [tx * 0.7, y + (ty - y) * 0.35, tz * 0.7], [tx, ty, tz], [tx * 0.92, ty + 0.12, tz]], 0.036, bark), limb([tx * 0.7, y + (ty - y) * 0.35, tz * 0.7], [tx * 1.15, y + (ty - y) * 0.4, tz], 0.014, bark), { shape: SMALL_BALL, color: bark, size: 0.03, at: [tx * 0.92, ty + 0.13, tz] } satisfies Piece]),
  ...range(6).map((i): Piece => ({ shape: PILL, color: bark, size: [0.04, 0.07, 0.034], at: [Math.cos(i * 1.05) * 0.13, 0.025, Math.sin(i * 1.05) * 0.13], turn: [Math.sin(i * 1.05) * 1.2, 0, -Math.cos(i * 1.05) * 1.2] })),
  // A sleepy face in the bark.
  ...[-0.04, 0.04].map((x): Piece => ({ shape: SMALL_BALL, color: '#3f3448', size: [0.018, 0.024, 0.012], at: [x, 0.36, 0.088] })), { shape: SMALL_BALL, color: '#3f3448', size: [0.022, 0.014, 0.012], at: [0, 0.29, 0.096] },
]
export const spookytree = (open: boolean): Piece[] => place([
  ...crookedTree('#7a6488'),
  ...(open ? [...([[0.36, 0.74, 0.08, 0.17], [-0.36, 0.86, 0.08, 0.18], [0.1, 0.78, 0.32, 0.15], [0.29, 1.04, -0.02, 0.14], [-0.32, 0.56, 0.12, 0.15]] as const).flatMap(([x, y, z, s], i): Piece[] => [limb([x, y + s * 1.5, z], [x, y + s * 0.8, z], 0.006, '#d9c4e4'), ...lanternPumpkin([x, y - s * 0.1, z], s, i % 2 ? 0.3 : -0.2)]), ...range(12).map((i) => ({ ...leaf(LEAF, pick(['#b58ae0', '#ff9a5f', '#8f6fc4'], i), 0, i * 2.4, 0.2, 0.14), at: TWIGS[i % 6]! }))]
    : range(9).map((i) => ({ ...leaf(LEAF, pick(['#a9c49a', '#b58ae0'], i), 0, i * 2.4, 0.4, 0.13), at: TWIGS[i % 6]! }))),
], { size: open ? 0.98 : 0.66 })
