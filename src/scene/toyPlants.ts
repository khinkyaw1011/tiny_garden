import { TorusGeometry } from 'three'
import { BALL, box, leafShape, pick, place, range, SMALL_BALL, STICK, type Piece } from './bake'
import type { Point } from './layout'
import { bend, BROAD_LEAF, leaf, limb, TURN } from './plantParts'

/** The plants of the toy island. `open` is full bloom, otherwise the bud. */

export const TOYS = ['#ff6f61', '#ffc93d', '#4fb8f0', '#6fcf7a', '#b58cf2', '#ff9a4a']
const FELT = ['#6fcf8a', '#5cbf7a', '#86dba0']
const SAIL = leafShape({ width: 0.95, droop: 0.05, fold: -0.35, steps: 5, point: 0.7 })

/** A paper windmill that faces the camera. */
export const windmill = (at: Point, size: number, colors: string[], turn: Point = [0, 0, 0]): Piece[] => place([
  ...range(8).map((i): Piece => ({ shape: SAIL, color: pick(colors, i), size: 0.92, turn: [Math.PI / 2 - 0.35, 0, 0], at: [0, 0, 0.03] })).map((piece, i) => place([piece], { turn: [0, 0, i * 0.785] })[0]!),
  { shape: BALL, color: '#fffaf0', size: [0.16, 0.16, 0.1], at: [0, 0, 0.1] }, { shape: BALL, color: '#ffc93d', size: [0.08, 0.08, 0.06], at: [0, 0, 0.18] },
], { at, size, turn })
export const pinwheel = (open: boolean): Piece[] => [
  ...range(open ? 7 : 5).map((i) => leaf(BROAD_LEAF, pick(FELT, i), 0.05 + i * 0.03, i * 2.4, 0.5, 0.33, 0.02)),
  ...(open ? ([[0, 0.86, 0, 0.33], [0.29, 0.56, 0.1, 0.22], [-0.29, 0.62, 0.09, 0.22]] as const) : ([[0, 0.55, 0, 0.13]] as const)).flatMap(([x, y, z, size], n): Piece[] => [
    // A striped stick instead of a stem.
    ...range(8).map((i) => limb([x * (i / 8), (y * i) / 8, z * (i / 8)], [x * ((i + 1) / 8), (y * (i + 1)) / 8, z * ((i + 1) / 8)], 0.021, i % 2 ? '#ffffff' : pick(TOYS, n))),
    ...windmill([x, y, z + 0.03], size, open ? [TOYS[n]!, TOYS[n + 1]!, TOYS[n + 2]!, '#fff3d6'] : ['#ffd9a0', '#ffe9c4'], [-0.25, 0, n * 0.3]),
  ]),
]

const RING = new TorusGeometry(0.42, 0.075, 8, 26)
/** A sewing button with four holes. */
export const button = (at: Point, size: number, color: string, turn: Point = [0, 0, 0]): Piece[] => place([
  { shape: STICK, color, size: [0.44, 0.12, 0.44], turn: [Math.PI / 2, 0, 0], shade: 0.1 }, { shape: RING, color, at: [0, 0, 0.05], shade: 0.1 },
  ...range(4).map((i): Piece => ({ shape: STICK, color: '#5a4a56', size: [0.055, 0.02, 0.055], at: [Math.cos(i * 1.57 + 0.785) * 0.16, Math.sin(i * 1.57 + 0.785) * 0.16, 0.055], turn: [Math.PI / 2, 0, 0] })),
  limb([-0.11, -0.11, 0.075], [0.11, 0.11, 0.075], 0.022, '#ffffff'), limb([0.11, -0.11, 0.075], [-0.11, 0.11, 0.075], 0.022, '#ffffff'),
], { at, size, turn })
export const buttonflower = (open: boolean): Piece[] => [
  ...range(open ? 9 : 6).map((i) => leaf(BROAD_LEAF, pick(FELT, i), 0.04 + i * 0.03, i * 2.4, 0.45, 0.34, 0.02)), ...range(open ? 9 : 6).flatMap((i) => range(4).map((n): Piece => { const a = i * 2.4; const r = 0.09 + n * 0.055; return { shape: SMALL_BALL, color: '#fff6e0', size: 0.0085, at: [Math.cos(a) * r, 0.1 + i * 0.03 + n * 0.028, -Math.sin(a) * r] } })),
  ...(open ? ([[0, 0.8, 0.02, 0.5], [0.29, 0.5, 0.13, 0.34], [-0.28, 0.56, 0.12, 0.34]] as const) : ([[0, 0.5, 0, 0.2]] as const)).flatMap(([x, y, z, size], n): Piece[] => [
    ...bend([[0, 0, 0], [x * 0.3, y * 0.6, z * 0.4], [x, y, z]], 0.024, '#4fae70'),
    ...(open ? range(9).map((i): Piece => ({ shape: BALL, color: pick([['#ff8f9f', '#ffa9b3'], ['#ffd45e', '#ffe08a'], ['#8fd0ff', '#abdcff']][n]!, i), size: [size * 0.3, size * 0.3, size * 0.12], at: [x + Math.cos((i / 9) * TURN) * size * 0.48, y + Math.sin((i / 9) * TURN) * size * 0.48, z] })) : []),
    ...button([x, y, z + size * 0.13], size * 0.85, pick(['#4fb8f0', '#ff6f61', '#ffc93d'], n)),
  ]),
]

/** A shiny balloon on a string. */
export const toyBalloon = (from: Point, at: Point, size: number, color: string): Piece[] => [
  ...bend([from, [(from[0] + at[0]) / 2 + 0.03, (from[1] + at[1]) / 2, (from[2] + at[2]) / 2], [at[0], at[1] - size * 1.2, at[2]]], 0.007, '#fff6ea'),
  { shape: BALL, color, size: [size, size * 1.18, size], at, shade: 0.18 }, { shape: BALL, color, size: [size * 0.16, size * 0.12, size * 0.16], at: [at[0], at[1] - size * 1.24, at[2]] },
  { shape: SMALL_BALL, color: '#ffffff', size: [size * 0.16, size * 0.28, size * 0.08], at: [at[0] - size * 0.42, at[1] + size * 0.45, at[2] + size * 0.75], turn: [0, 0, -0.5] },
]
export const balloonplant = (open: boolean): Piece[] => [
  ...range(open ? 9 : 6).map((i) => leaf(BROAD_LEAF, pick(FELT, i), 0.02 + i * 0.015, i * 2.4, 0.4, 0.36, 0.02)),
  ...(open
    ? ([[0, 1.05, 0, 0.19], [0.24, 0.86, 0.08, 0.16], [-0.24, 0.9, 0.06, 0.165], [0.12, 0.68, 0.24, 0.135], [-0.14, 0.64, 0.23, 0.13], [0.02, 0.86, -0.22, 0.16], [0.33, 0.6, -0.06, 0.115], [-0.33, 0.6, -0.04, 0.12]] as const).flatMap(([x, y, z, s], i) => toyBalloon([0, 0.12, 0], [x, y, z], s, pick(TOYS, i)))
    : ([[0, 0.56, 0, 0.09], [0.15, 0.42, 0.05, 0.07], [-0.14, 0.44, 0.05, 0.07]] as const).flatMap(([x, y, z, s], i) => toyBalloon([0, 0.08, 0], [x, y, z], s, pick(['#ffb3ab', '#ffe19a', '#a9dcf7'], i)))),
]

/** A building block with a letter-like mark on it. */
export const block = (at: Point, size: number, color: string, turn = 0): Piece[] => place([
  box([1, 1, 1], color, [0, 0.5, 0], undefined, 0.1), ...range(4).map((i) => box([0.7, 0.7, 0.05], '#fffaf0', [Math.sin(i * 1.57) * 0.495, 0.5, Math.cos(i * 1.57) * 0.495], [0, i * 1.57, 0], 0.02)),
  ...range(4).map((i): Piece => ({ shape: BALL, color, size: [0.2, 0.2, 0.05], at: [Math.sin(i * 1.57) * 0.52, 0.5, Math.cos(i * 1.57) * 0.52], turn: [0, i * 1.57, 0] })),
], { at, size, turn: [0, turn, 0] })
export const blocktree = (open: boolean): Piece[] => place([
  ...range(3).flatMap((i) => block([(i % 2) * 0.012, i * 0.17, 0], 0.17, pick(['#d9a066', '#c98d54'], i), i * 0.25)),
  ...(open
    // Four layers of blocks, small at the top.
    ? [[-0.24, 0, 0], [0, 0, 0.06], [0.24, 0, 0], [-0.12, 0, -0.22], [0.13, 0, -0.22], [-0.13, 0, 0.27], [0.13, 0, 0.27], [-0.13, 1, 0.02], [0.12, 1, 0.05], [0, 1, -0.18], [0, 2, 0]].flatMap(([x, row, z], i) => block([x!, 0.51 + row! * 0.215, z!], 0.215, pick([TOYS[3]!, TOYS[1]!, TOYS[2]!, TOYS[0]!, TOYS[4]!, TOYS[5]!], i), (i % 3 - 1) * 0.13))
    : [[-0.11, 0, 0], [0.11, 0, 0], [0, 1, 0]].flatMap(([x, row, z], i) => block([x!, 0.51 + row! * 0.18, z!], 0.18, pick(['#a9e0b0', '#c3ebc4', '#ffe19a'], i), i * 0.2))),
  ...(open ? [...range(5).map((i): Piece => ({ shape: BALL, color: '#ffc93d', size: [0.05, 0.1, 0.04], at: [Math.sin(i * 1.256) * 0.06, 1.24 + Math.cos(i * 1.256) * 0.06, 0], turn: [0, 0, -i * 1.256], glow: 1.15 })), { shape: BALL, color: '#ffd873', size: [0.06, 0.06, 0.045], at: [0, 1.24, 0], glow: 1.15 } satisfies Piece] : []),
], { size: open ? 0.95 : 0.8 })
