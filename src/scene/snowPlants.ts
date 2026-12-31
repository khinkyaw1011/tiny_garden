import { CylinderGeometry, OctahedronGeometry, Vector3 } from 'three'
import { BALL, CONE, LEAF, leafShape, leafyBall, LONG_LEAF, pick, place, pointing, range, seededRandom, SMALL_BALL, type Piece } from './bake'
import { fir, firRadius } from './fir'
import { directions } from './fur'
import type { Point } from './layout'
import { bend, leaf, limb, PETAL, TURN } from './plantParts'

/** The plants of the snowy hill. `open` is full bloom, otherwise the bud. */

const FROSTY = ['#7fb59a', '#91c4a8', '#6fa88d']
export const CRYSTAL = new OctahedronGeometry(1)

/** A small heap of snow around the stem. */
const snowHeap = (size: number): Piece[] =>
  range(7).map((i): Piece => ({ shape: BALL, color: pick(['#ffffff', '#eef5ff'], i), size: [0.1 * size, 0.045 * size, 0.09 * size], at: [Math.cos(i * 0.9) * 0.13 * size, 0.01, Math.sin(i * 0.9) * 0.13 * size], shade: 0.15 }))

// ---------- Snowdrop ----------

function bell(at: Point, size: number, heading: number): Piece[] {
  return place(
    [
      { shape: BALL, color: '#8cc48a', size: [0.036, 0.042, 0.036], at: [0, 0.02, 0] },
      ...range(3).map((i) => leaf(PETAL, '#ffffff', 0, (i / 3) * TURN, -0.98, 0.25, 0.012)),
      ...range(3).map((i) => leaf(PETAL, '#f3f8ff', -0.01, (i / 3) * TURN + 1.05, -1.22, 0.17, 0.01)),
      ...range(3).map((i): Piece => ({ shape: SMALL_BALL, color: '#9fd18f', size: [0.02, 0.026, 0.02], at: [Math.cos((i / 3) * TURN + 1.05) * 0.055, -0.155, -Math.sin((i / 3) * TURN + 1.05) * 0.055] })),
      { shape: SMALL_BALL, color: '#ffd873', size: [0.018, 0.035, 0.018], at: [0, -0.12, 0] },
    ],
    { at, size, turn: [Math.sin(heading) * 0.25, heading, Math.cos(heading) * 0.15] },
  )
}

export const snowdrop = (open: boolean): Piece[] => {
  const stems = open ? 7 : 4
  return [
    ...snowHeap(1),
    ...range(open ? 9 : 6).map((i) => leaf(LONG_LEAF, pick(FROSTY, i), 0, i * 2.4, 1.05 + (i % 3) * 0.13, open ? 0.56 : 0.42, 0.03)),
    ...range(stems).flatMap((i): Piece[] => {
      const angle = i * 2.4 + 0.5
      const lean = i === 0 ? 0.08 : 0.17 + (i % 3) * 0.045
      const height = (open ? 0.76 : 0.46) - i * 0.045
      const spot = (out: number, y: number): Point => [Math.cos(angle) * out, y, -Math.sin(angle) * out]
      const hang = spot(lean + 0.13, height - 0.035)
      return [
        ...bend([[0, 0, 0], spot(lean * 0.4, height * 0.5), spot(lean * 0.8, height * 0.9), spot(lean + 0.06, height), hang], 0.015, '#86bd8d'),
        leaf(LEAF, '#9ccfa0', height * 0.96, angle, 0.7, 0.13, lean),
        ...(open
          ? bell([hang[0], hang[1] - 0.03, hang[2]], 0.98, angle)
          : [{ shape: BALL, color: '#ffffff', size: [0.036, 0.07, 0.036], at: [hang[0], hang[1] - 0.05, hang[2]] } satisfies Piece]),
      ]
    }),
  ]
}

// ---------- Holly ----------

const SPIKY = leafShape({ width: 0.62, droop: 0.2, fold: 0.42, steps: 3, point: 0.95 })

export const holly = (open: boolean): Piece[] => {
  const random = seededRandom(12)
  const greens = ['#2f7d58', '#3d9068', '#4aa077', '#2a7050']
  const mounds: [Point, number][] = open
    ? [[[0, 0.38, 0], 0.3], [[0.22, 0.25, 0.08], 0.21], [[-0.22, 0.26, 0.05], 0.22], [[0.02, 0.62, 0], 0.19]]
    : [[[0, 0.24, 0], 0.2], [[0.02, 0.4, 0], 0.12]]
  return [
    ...snowHeap(1.1),
    limb([0, 0, 0], [0, 0.3, 0], 0.04, '#8a6a55'),
    ...mounds.flatMap(([center, radius]) => [
      ...leafyBall(center, radius, greens, Math.round(radius * 90), random, 0.1),
      ...directions(Math.round(radius * 190)).map((out, i): Piece => ({
        shape: SPIKY, color: pick(greens, i), size: 0.15,
        at: [center[0] + out.x * radius * 0.9, center[1] + out.y * radius * 0.9, center[2] + out.z * radius * 0.9],
        turn: pointing(out.clone().add(new Vector3(Math.cos(i * 1.7) * 0.8, 0.25, Math.sin(i * 1.7) * 0.8)), out), shade: 0.35,
      })),
      ...directions(Math.round(radius * 60)).filter((out) => out.y > 0.55).map((out, i): Piece => ({
        shape: SMALL_BALL, color: pick(['#ffffff', '#eff6ff'], i), size: [0.065, 0.032, 0.06], shade: 0.12,
        at: [center[0] + out.x * radius, center[1] + out.y * radius * 1.04, center[2] + out.z * radius],
      })),
    ]),
    ...(open ? range(11) : range(3)).flatMap((i): Piece[] => {
      const [center, radius] = pick(mounds, i)
      const angle = i * 2.4 + 0.9
      // Most bunches hang on the front, where they can be seen.
      const out = new Vector3(Math.cos(angle) * 0.8, 0.15 + (i % 3) * 0.2, Math.abs(Math.sin(angle)) + 0.15).normalize()
      const at = new Vector3(...center).addScaledVector(out, radius * 1.06)
      return range(3).map((n): Piece => ({ shape: BALL, color: open ? pick(['#ee3f4d', '#ff5560'], i + n) : '#b9cf7a', size: open ? 0.041 : 0.026, at: [at.x + Math.cos(n * 2.1) * 0.036, at.y + Math.sin(n * 2.1) * 0.036, at.z + 0.01], shade: 0.35 }))
    }),
  ]
}

// ---------- Frost rose ----------

const CUPPED = leafShape({ width: 1.05, droop: 0.75, fold: 0.1, steps: 6, point: 1.5 })

function rose(where: Parameters<typeof place>[1]): Piece[] {
  // From the tight middle to the open outer petals.
  const rings: [count: number, tilt: number, size: number, from: number, color: string][] = [
    [4, 1.42, 0.19, 0.012, '#8fb4f2'], [5, 1.22, 0.235, 0.03, '#a4c8fa'], [6, 0.95, 0.265, 0.045, '#bcdcff'],
    [7, 0.62, 0.285, 0.055, '#d2eaff'], [8, 0.28, 0.295, 0.06, '#e8f6ff'],
  ]
  return place(
    [
      { shape: BALL, color: '#7d9fe6', size: [0.05, 0.08, 0.05], at: [0, 0.08, 0] },
      ...rings.flatMap(([count, tilt, size, from, color], ring) =>
        range(count).map((i): Piece => ({ ...leaf(CUPPED, color, 0.045 - ring * 0.012, (i / count) * TURN + ring * 0.7, tilt, size, from), shade: 0.35 }))),
      ...range(5).map((i) => leaf(LEAF, '#7fb8b2', -0.03, (i / 5) * TURN + 0.3, 0.05, 0.24)),
      // Frost on the edges of the petals.
      ...range(16).map((i): Piece => ({ shape: CRYSTAL, color: '#ffffff', size: 0.0145, at: [Math.cos(i * 2.4) * (0.13 + (i % 4) * 0.045), 0.16 - (i % 4) * 0.022, Math.sin(i * 2.4) * (0.13 + (i % 4) * 0.045)], shade: 0 })),
    ],
    where,
  )
}

export const frostrose = (open: boolean): Piece[] => {
  const top = open ? 0.74 : 0.6
  return [
    ...snowHeap(1),
    ...bend([[0, 0, 0], [0.03, 0.25, 0], [-0.01, 0.5, 0], [0, top, 0.02]], 0.034, '#6fa79d'),
    ...range(open ? 9 : 6).map((i) => leaf(PETAL, pick(['#79b3a8', '#8cc4b8', '#a5d4cb'], i), 0.1 + i * 0.06, i * 2.4, 0.45, 0.31 - i * 0.012, 0.02)),
    ...range(6).map((i) => ({ ...leaf(CONE, '#9cc9c1', 0.14 + i * 0.08, i * 2.4 + 1, -Math.PI / 2 + 0.3, 1, 0.035), size: [0.012, 0.05, 0.012] as Point })),
    // Ice crystals growing at the foot.
    ...range(open ? 8 : 4).map((i): Piece => ({ shape: CRYSTAL, color: pick(['#bfe4ff', '#d8d6ff', '#e6f7ff'], i), size: [0.032, 0.085 + (i % 3) * 0.03, 0.032], at: [Math.cos(i * 0.85) * 0.22, 0.07, Math.sin(i * 0.85) * 0.22], turn: [Math.sin(i * 0.85) * 0.35, i, -Math.cos(i * 0.85) * 0.35], shade: 0.35 })),
    ...(open
      ? [
          ...rose({ at: [0, top, 0.03], turn: [0.62, 0, 0], size: 1.12 }),
          limb([0.02, 0.2, 0], [0.26, 0.44, 0.1], 0.02, '#6fa79d'),
          ...rose({ at: [0.26, 0.43, 0.12], turn: [0.75, 0.3, -0.25], size: 0.56 }),
        ]
      : [
          { shape: BALL, color: '#b5d8fb', size: [0.085, 0.13, 0.085], at: [0, top + 0.09, 0.02] } satisfies Piece,
          ...range(5).map((i) => leaf(PETAL, i % 2 ? '#cfe8ff' : '#a9cdf8', top + 0.01, (i / 5) * TURN, 1.38, 0.25, 0.075)),
          ...range(5).map((i) => leaf(LEAF, '#7fb8b2', top, (i / 5) * TURN + 0.6, 1.1, 0.17, 0.05)),
        ]),
  ]
}

// ---------- Little pine ----------

const RIM = new CylinderGeometry(1, 1, 1, 10)

/** A star that stands upright and faces the front. */
export const star = (at: Point, size: number): Piece[] =>
  place(
    [
      ...range(5).map((i): Piece => ({ shape: CONE, color: i % 2 ? '#ffd34d' : '#ffdc6b', size: [0.36, 0.85, 0.17], at: [Math.sin((i / 5) * TURN) * 0.52, Math.cos((i / 5) * TURN) * 0.52, 0], turn: [0, 0, -(i / 5) * TURN], shade: 0.1 })),
      { shape: BALL, color: '#ffe48c', size: [0.33, 0.33, 0.2] },
    ],
    { at, size },
  )

export const pine = (open: boolean): Piece[] => {
  const height = open ? 1.12 : 0.74
  const radius = open ? 0.4 : 0.3
  return [
    ...snowHeap(1.2),
    ...fir({ height, radius, tiers: open ? 6 : 5, snow: open ? 0.3 : 0.45, seed: 21 }),
    ...(open
      ? [
          ...range(26).flatMap((i): Piece[] => {
            const t = 0.02 + (i / 26) * 0.8
            const angle = i * 2.39996
            const reach = firRadius(radius, t) * 1.02
            const at: Point = [Math.cos(angle) * reach, height * (0.17 + t * 0.78), Math.sin(angle) * reach]
            return [
              { shape: BALL, color: pick(['#ff6b6b', '#ffd34d', '#6fb8f2', '#ff9ac4', '#b79bf5'], i), size: 0.046 - t * 0.012, at, shade: 0.3 },
              { shape: RIM, color: '#f0d9a0', size: [0.012, 0.018, 0.012], at: [at[0], at[1] + 0.045, at[2]] },
            ]
          }),
          // A garland that winds down the tree.
          ...range(90).map((i): Piece => {
            const t = i / 90
            const angle = t * TURN * 4
            const reach = firRadius(radius, t * 0.88) * 0.97
            return { shape: SMALL_BALL, color: i % 5 ? '#fff6dc' : '#ffcf5a', size: i % 5 ? 0.011 : 0.017, at: [Math.cos(angle) * reach, height * (0.2 + t * 0.72), Math.sin(angle) * reach], shade: 0 }
          }),
          ...star([0, height + 0.1, 0], 0.13),
        ]
      : []),
  ]
}
