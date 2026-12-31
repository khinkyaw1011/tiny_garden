import { SphereGeometry, Vector3 } from 'three'
import { BALL, leafShape, MEDIUM_BALL, pick, PILL, place, range, SMALL_BALL, type Piece } from './bake'
import { directions } from './fur'
import type { Point } from './layout'
import { bend, leaf, limb, TURN } from './plantParts'

/** The plants of the coral bay. `open` is full bloom, otherwise the bud. */

const seabed = (): Piece[] => range(10).map((i): Piece => ({ shape: SMALL_BALL, color: pick(['#ffe3d0', '#ffd0dc', '#fff6ea', '#cfeee8'], i), size: [0.045, 0.026, 0.04], at: [Math.cos(i * 0.63) * 0.28, 0.012, Math.sin(i * 0.63) * 0.28] }))
const bubbles = (count: number, height: number): Piece[] =>
  range(count).map((i): Piece => ({ shape: MEDIUM_BALL, color: '#e6fbff', glow: 1.1, size: 0.016 + (i % 3) * 0.009, at: [Math.cos(i * 2.4) * 0.27, height * (0.55 + (i % 5) * 0.11), Math.sin(i * 2.4) * 0.24] }))

// ---------- Seaweed ----------

const RIBBON = leafShape({ width: 0.3, droop: 0.1, fold: 0.1, steps: 3, point: 0.9 })

export const seaweed = (open: boolean): Piece[] => [
  ...seabed(),
  ...range(open ? 9 : 6).flatMap((i): Piece[] => {
    const angle = i * 2.4
    const reach = i === 0 ? 0 : 0.08 + (i % 3) * 0.055
    const height = (open ? 0.98 : 0.5) * (1 - (i % 4) * 0.13)
    const greens = pick([['#2fae8a', '#58cba4'], ['#5fbf5a', '#8dda74'], ['#1f9a8d', '#4cc2b0']], i)
    const spot = (t: number): Point => [Math.cos(angle) * reach * (1 + t) + Math.sin(t * 6 + i) * 0.05 * t, height * t, Math.sin(angle) * reach * (1 + t)]
    return [
      ...bend(range(8).map((n) => spot(n / 7)), 0.018, greens[0]!),
      ...range(open ? 11 : 7).map((n): Piece => {
        const t = 0.1 + (n / (open ? 11 : 7)) * 0.9
        return { shape: RIBBON, color: greens[n % 2]!, at: spot(t), turn: [0, angle + (n % 2 ? 0 : Math.PI) + n * 0.25, 0.7], size: 0.24 * (1.15 - t * 0.55) }
      }),
      ...(open && i % 2 === 0 ? range(3).map((n): Piece => ({ shape: MEDIUM_BALL, color: pick(['#ffd45e', '#ffb35c'], n), size: 0.034, at: [spot(0.4 + n * 0.24)[0] + 0.035, spot(0.4 + n * 0.24)[1], spot(0.4 + n * 0.24)[2] + 0.035] })) : []),
    ]
  }),
  ...(open ? bubbles(8, 0.95) : []),
]

// ---------- Sea flower ----------

/** Rows of soft arms with bright tips, like a living flower. */
export const seaFlower = (at: Point, size: number, color: string, tip: string, open: boolean): Piece[] =>
  place([
    { shape: BALL, color: '#f08a9b', size: [0.4, 0.34, 0.4], at: [0, 0.24, 0], shade: 0.4 },
    { shape: BALL, color: '#ffc9b8', size: [0.4, 0.1, 0.4], at: [0, 0.54, 0] },
    ...range(3).flatMap((ring) => range(open ? 16 - ring * 4 : 9 - ring * 2).flatMap((i): Piece[] => {
      const angle = (i / (open ? 16 - ring * 4 : 9 - ring * 2)) * TURN + ring * 0.4
      const lean = open ? 0.62 - ring * 0.18 : 0.12
      const start = 0.34 - ring * 0.1
      const spot = (out: number, y: number): Point => [Math.cos(angle) * out, y, Math.sin(angle) * out]
      const length = open ? 0.62 : 0.34
      const end = spot(start + lean, 0.56 + length * (0.65 + ring * 0.24))
      return [
        ...bend([spot(start, 0.5), spot(start + lean * 0.5, 0.56 + length * 0.6), end], 0.052, color),
        { shape: MEDIUM_BALL, color: tip, size: 0.085, at: end, glow: 1.1 },
      ]
    })),
  ], { at, size })

export const anemone = (open: boolean): Piece[] => [
  ...seabed(),
  ...(open
    ? [...seaFlower([0, 0, -0.03], 0.62, '#ff9ec4', '#fff0a6', true), ...seaFlower([0.31, 0, 0.22], 0.3, '#b9a2ff', '#e9ffff', true), ...seaFlower([-0.3, 0, 0.23], 0.27, '#ffb37a', '#fff3d6', true), ...bubbles(7, 0.85)]
    : seaFlower([0, 0, 0], 0.45, '#ffb8d3', '#fff0a6', false)),
]

// ---------- Coral bush ----------

/** Branches that split again and again, with a round knob at every end. */
export function coralBranches(at: Point, size: number, color: string, tip: string, splits: number, seed = 0): Piece[] {
  const pieces: Piece[] = []
  const grow = (from: Vector3, heading: Vector3, length: number, radius: number, left: number, turn: number) => {
    const to = from.clone().addScaledVector(heading, length)
    pieces.push(limb(from.toArray(), to.toArray(), radius, color), { shape: MEDIUM_BALL, color: left ? color : tip, size: radius * (left ? 1.02 : 1.35), at: to.toArray(), shade: 0.15 })
    if (!left) return
    range(left === splits ? 4 : 2).forEach((i) => {
      const angle = turn + (i / (left === splits ? 4 : 2)) * TURN
      const next = heading.clone().multiplyScalar(0.95).add(new Vector3(Math.cos(angle) * 0.62, 0.3, Math.sin(angle) * 0.62)).normalize()
      grow(to, next, length * 0.84, radius * 0.8, left - 1, turn + 1.3 + i)
    })
  }
  grow(new Vector3(), new Vector3(0, 1, 0), 0.32, 0.11, splits, seed)
  return place(pieces, { at, size })
}

export const coralbush = (open: boolean): Piece[] => [
  ...seabed(),
  ...(open
    ? [
        ...coralBranches([0, 0, -0.04], 0.94, '#ff7a6b', '#fff0e2', 3, 0.4),
        ...coralBranches([0.29, 0, 0.2], 0.5, '#b58cff', '#f3e8ff', 2, 1), ...coralBranches([-0.29, 0, 0.22], 0.46, '#ffb84d', '#fff5d6', 2, 2), ...bubbles(6, 0.95),
      ]
    : coralBranches([0, 0, 0], 0.6, '#ffa598', '#fff0e2', 2, 0.4)),
]

// ---------- Pearl shell ----------

const HALF = new SphereGeometry(1, 30, 9, 0, TURN, 0, Math.PI / 2)
const PETAL_WEED = leafShape({ width: 0.5, droop: 0.4, fold: 0.15, steps: 5, point: 0.9 })

/** A scalloped shell. Its hinge is at the back, and `gap` opens it. */
export function clam(at: Point, size: number, gap: number, color: string, pearl: boolean): Piece[] {
  const half = (up: boolean): Piece[] => [
    { shape: HALF, color, size: [1, up ? 0.46 : 0.4, 0.86], at: [0, 0, 0.8], shade: 0.25 },
    ...range(9).map((i): Piece => {
      const angle = ((i - 4) / 4) * 1.28
      return { shape: PILL, color: pick(['#fff0f4', '#ffd6e4'], i), size: [0.115, 0.23, 0.085], at: [Math.sin(angle) * 0.62, up ? 0.29 : 0.25, 0.72 + Math.cos(angle) * 0.42], turn: [Math.PI / 2 + 0.42, 0, -angle], shade: 0.15 }
    }),
    { shape: BALL, color: '#fff8f4', size: [0.9, 0.05, 0.76], at: [0, 0.0, 0.8], shade: 0 },
  ]
  return place([
    ...place(half(false), { turn: [0, 0, Math.PI], at: [0, 0.4, 0] }),
    ...place(half(true), { turn: [-gap, 0, 0], at: [0, 0.44, 0] }),
    { shape: BALL, color: '#ffb7cf', size: [0.74, 0.1, 0.6], at: [0, 0.45, 0.8], shade: 0.1 },
    ...(pearl ? [{ shape: BALL, color: '#fffaf6', size: 0.3, at: [0, 0.72, 0.88], glow: 1.12, shade: 0.22 } satisfies Piece, { shape: SMALL_BALL, color: '#ffffff', size: 0.06, at: [0.1, 0.86, 1.11], glow: 1.4 } satisfies Piece] : []),
  ], { at, size })
}

export const pearlshell = (open: boolean): Piece[] => [
  ...seabed(),
  ...range(open ? 12 : 8).map((i) => leaf(PETAL_WEED, pick(['#3fb59a', '#5ccbb0', '#2f9f92'], i), 0.02, i * 2.4, 0.55 + (i % 3) * 0.2, open ? 0.5 : 0.36, 0.06)),
  ...bend([[0, 0, 0], [0.02, 0.12, 0], [0, open ? 0.3 : 0.2, 0]], 0.06, '#3fa58f'),
  ...(open
    ? [...clam([0, 0.24, -0.27], 0.37, 0.95, '#ffa9c6', true), ...directions(12).filter((out) => out.y > 0).map((out): Piece => ({ shape: SMALL_BALL, color: '#fffbe0', size: 0.014, at: [out.x * 0.42, 0.55 + out.y * 0.42, out.z * 0.36], glow: 1.5 })), ...bubbles(5, 0.9)]
    : clam([0, 0.17, -0.15], 0.2, 0.06, '#ffc4d8', false)),
]
