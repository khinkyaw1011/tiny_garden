import { CapsuleGeometry, LatheGeometry, TorusGeometry, Vector2, Vector3 } from 'three'
import { BALL, CONE, LEAF, leafShape, leafyBall, LONG_LEAF, pick, PILL, place, range, seededRandom, SMALL_BALL, TRUNK, type Piece } from './bake'
import type { Point } from './layout'
import { bend, BROAD_LEAF, leaf, limb, PETAL, TURN } from './plantParts'
import { CRYSTAL } from './snowPlants'

/** The plants of the starry island. Many parts glow. `open` is full bloom, otherwise the bud. */

export const NIGHT_GREENS = ['#6cc4ae', '#86d9bf', '#5cb3a6', '#9be6cb']

/** Little shining stones around the stem. */
const sparkStones = (): Piece[] =>
  range(7).map((i): Piece => ({ shape: CRYSTAL, color: pick(['#bfe9ff', '#d9c8ff', '#fff0b8'], i), size: [0.026, 0.045, 0.026], at: [Math.cos(i * 0.9) * 0.27, 0.03, Math.sin(i * 0.9) * 0.27], turn: [0.3, i, 0.2], glow: 1.6 }))

const lathe = (points: [number, number][], steps = 20) => new LatheGeometry(points.map(([x, y]) => new Vector2(x, y)), steps)

// ---------- Moonbell ----------

const BELL = lathe([[0.02, 0], [0.42, -0.06], [0.62, -0.3], [0.68, -0.66], [0.82, -0.94], [1.02, -1.06], [0.98, -1.09]], 24)

function moonbellFlower(at: Point, size: number, heading: number): Piece[] {
  return place(
    [
      { shape: BELL, color: '#cfe0ff', size: 1, glow: 1.75, shade: 0.25 },
      { shape: BALL, color: '#5fae9f', size: [0.3, 0.16, 0.3], at: [0, 0.03, 0] },
      ...range(6).map((i): Piece => ({ ...leaf(PETAL, '#e2ecff', -0.98, (i / 6) * TURN, -0.2, 0.5, 0.72), glow: 1.8 })),
      { shape: BALL, color: '#fff3bf', size: 0.24, at: [0, -0.86, 0], glow: 2.2 },
      ...range(5).map((i): Piece => ({ shape: SMALL_BALL, color: '#fff7d6', size: 0.075, at: [Math.cos(i * 1.256) * 0.3, -1.02, Math.sin(i * 1.256) * 0.3], glow: 2.4 })),
    ],
    { at, size, turn: [Math.sin(heading) * 0.35, heading, Math.cos(heading) * 0.3] },
  )
}

export const moonbell = (open: boolean): Piece[] => {
  const stems = open ? 6 : 4
  return [
    ...sparkStones(),
    ...range(open ? 9 : 6).map((i) => leaf(LONG_LEAF, pick(NIGHT_GREENS, i), 0, i * 2.4, 0.95 + (i % 3) * 0.13, open ? 0.5 : 0.36, 0.03)),
    ...range(stems).flatMap((i): Piece[] => {
      const angle = i * 2.4 + 0.9
      const lean = i === 0 ? 0.06 : 0.17 + (i % 3) * 0.045
      const height = (open ? 0.92 : 0.5) - i * 0.085
      const spot = (out: number, y: number): Point => [Math.cos(angle) * out, y, -Math.sin(angle) * out]
      const hang = spot(lean + 0.13, height - 0.03)
      return [
        ...bend([[0, 0, 0], spot(lean * 0.4, height * 0.5), spot(lean * 0.8, height * 0.92), spot(lean + 0.06, height), hang], 0.016, '#67b3a4'),
        ...(open ? moonbellFlower([hang[0], hang[1] - 0.01, hang[2]], 0.155, angle) : [{ shape: BALL, color: '#b9d2ff', size: [0.045, 0.075, 0.045], at: [hang[0], hang[1] - 0.05, hang[2]], glow: 1.5 } satisfies Piece]),
      ]
    }),
  ]
}

// ---------- Lantern plant ----------

/** A papery lantern with ribs and a light inside. */
const PAPER = (() => {
  const shape = lathe(range(15).map((i): [number, number] => {
    const t = i / 14
    return [Math.sin(Math.PI * t) ** 0.62 * (1 - t * 0.12) + 0.01, 0.95 - t * 2.05]
  }), 36)
  const position = shape.getAttribute('position')
  for (let i = 0; i < position.count; i++) {
    const rib = 0.9 + 0.1 * Math.abs(Math.cos(Math.atan2(position.getZ(i), position.getX(i)) * 3))
    position.setX(i, position.getX(i) * rib)
    position.setZ(i, position.getZ(i) * rib)
  }
  shape.computeVertexNormals()
  return shape
})()
const RIB = new TorusGeometry(1, 0.025, 5, 22, Math.PI)

const paperLantern = (at: Point, size: number, color: string, glow: number): Piece[] =>
  place(
    [
      { shape: PAPER, color, glow, shade: 0.32 },
      ...range(3).map((i): Piece => ({ shape: RIB, color: '#fff0b0', size: [0.95, 1, 0.95], turn: [0, (i / 3) * Math.PI + 0.5, Math.PI / 2], at: [0, -0.05, 0], glow: 1.5 })),
      { shape: CONE, color: '#5fae9f', size: [0.34, 0.3, 0.34], at: [0, 0.98, 0] },
      { shape: SMALL_BALL, color: '#fff2b4', size: 0.1, at: [0, -1.12, 0], glow: 2.4 },
    ],
    { at, size },
  )

export const lantern = (open: boolean): Piece[] => {
  const height = open ? 1.02 : 0.62
  const branches = open ? 7 : 4
  return [
    ...sparkStones(),
    ...bend([[0, 0, 0], [0.03, height * 0.35, 0], [-0.02, height * 0.7, 0], [0, height, 0]], 0.03, '#5da396'),
    leaf(LEAF, NIGHT_GREENS[3]!, height, 0.5, 0.9, 0.2), leaf(LEAF, NIGHT_GREENS[1]!, height, 3.4, 0.8, 0.18),
    ...range(branches).flatMap((i): Piece[] => {
      const angle = i * 2.4 + 0.75
      const y = height * (0.95 - (i / branches) * 0.52)
      const reach = (open ? 0.24 : 0.16) + (i % 3) * 0.055
      const spot = (out: number, up: number): Point => [Math.cos(angle) * out, up, -Math.sin(angle) * out]
      const tip = spot(reach, y - 0.02)
      return [
        ...bend([spot(0, y - 0.09), spot(reach * 0.5, y + 0.03), tip], 0.014, '#67b3a4'),
        { ...leaf(BROAD_LEAF, pick(NIGHT_GREENS, i), y - 0.03, angle + 0.75, 0.3, open ? 0.29 : 0.22, 0.04) },
        ...(open
          ? paperLantern([tip[0], tip[1] - 0.125, tip[2]], 0.112, pick(['#ffa24a', '#ff8f5e', '#ffbd55'], i), 2.1)
          : paperLantern([tip[0], tip[1] - 0.06, tip[2]], 0.05, '#b5d98a', 1.1)),
      ]
    }),
  ]
}

// ---------- Star flower ----------

const POINTED = leafShape({ width: 0.42, droop: 0.12, fold: 0.22, steps: 5, point: 0.72 })

function starBlossom(where: Parameters<typeof place>[1], color: string, inner: string): Piece[] {
  return place(
    [
      ...range(5).map((i): Piece => ({ ...leaf(POINTED, color, 0, (i / 5) * TURN + Math.PI / 2, 0.08, 0.4, 0.03), size: [0.42, 0.4, 0.62], glow: 1.25, shade: 0.15 })),
      ...range(5).map((i): Piece => ({ ...leaf(POINTED, inner, 0.022, (i / 5) * TURN + Math.PI / 2 + Math.PI / 5, 0.32, 0.22, 0.03), size: [0.22, 0.2, 0.3], glow: 1.5 })),
      { shape: BALL, color: '#fff6cf', size: [0.075, 0.055, 0.075], at: [0, 0.045, 0], glow: 2 },
      ...range(10).map((i): Piece => ({ shape: SMALL_BALL, color: '#ffffff', size: 0.0145, at: [Math.cos(i * 0.628) * 0.09, 0.1, Math.sin(i * 0.628) * 0.09], glow: 2 })),
    ],
    where,
  )
}

export const starflower = (open: boolean): Piece[] => {
  const top = open ? 0.82 : 0.58
  return [
    ...sparkStones(),
    ...bend([[0, 0, 0], [0.03, top * 0.35, 0], [-0.015, top * 0.7, 0], [0, top, 0.02]], 0.03, '#5da396'),
    ...range(open ? 8 : 6).map((i) => leaf(PETAL, pick(NIGHT_GREENS, i), 0.05 + i * 0.05, i * 2.4, 0.5, 0.34 - i * 0.014, 0.02)),
    ...(open
      ? [
          ...starBlossom({ at: [0, top, 0.05], turn: [0.95, 0, 0], size: 1.08 }, '#ffd95c', '#fff0a6'),
          limb([0.01, 0.3, 0], [0.31, 0.47, 0.13], 0.018, '#5da396'),
          ...starBlossom({ at: [0.31, 0.47, 0.17], turn: [0.95, 0.2, -0.15], size: 0.55 }, '#ff9fd0', '#ffd6ec'),
          limb([0, 0.24, 0], [-0.3, 0.38, 0.15], 0.018, '#5da396'),
          ...starBlossom({ at: [-0.3, 0.38, 0.19], turn: [0.95, -0.2, 0.15], size: 0.5 }, '#9fd4ff', '#dcf0ff'),
        ]
      : [
          { shape: BALL, color: '#ffe48c', size: [0.075, 0.115, 0.075], at: [0, top + 0.08, 0.02], glow: 1.3 } satisfies Piece,
          ...range(5).map((i) => leaf(LEAF, '#74c4b0', top, (i / 5) * TURN, 1.15, 0.22, 0.05)),
        ]),
  ]
}

// ---------- Little moon tree ----------

const CRESCENT = (() => {
  // A chain of balls along an arc, thick in the middle and thin at both tips.
  const pieces: Piece[] = range(33).map((i) => {
    const t = i / 32
    const angle = Math.PI * (0.62 + t * 1.24)
    const thick = 0.34 * Math.sin(Math.PI * (0.04 + t * 0.92)) ** 0.8
    return { shape: BALL, color: '#ffdf80', size: [thick, thick, thick * 0.75], at: [Math.cos(angle) * 0.78, Math.sin(angle) * 0.78, 0], glow: 1.35, shade: 0.12 }
  })
  return pieces
})()

/** A crescent that stands upright. Its open side faces +x. */
export const crescent = (at: Point, size: number, tilt = 0.35): Piece[] => place(CRESCENT, { at, size, turn: [0, 0, tilt] })

const DROP = new CapsuleGeometry(1, 0.6, 4, 10)

export const moontree = (open: boolean): Piece[] => {
  const random = seededRandom(17)
  const colors = open ? ['#a78cf0', '#bda6ff', '#8f78de', '#d3c0ff', '#f0b6ee'] : ['#7f8fd8', '#93a3e8', '#a0b4f0']
  const crown: [Point, number][] = [[[0, 0.82, 0], 0.31], [[0.25, 0.7, 0.05], 0.23], [[-0.25, 0.71, 0.05], 0.23], [[0, 0.67, 0.22], 0.21]]
  return [
    ...sparkStones(),
    ...place(
      [
        { shape: TRUNK, color: '#cfc3ee', size: [0.075, 0.62, 0.075], at: [0, 0.3, 0] },
        limb([0, 0.36, 0], [0.22, 0.64, 0.04], 0.032, '#bdb0e4'), limb([0, 0.38, 0], [-0.22, 0.64, 0.04], 0.032, '#bdb0e4'),
        ...range(5).map((i): Piece => ({ shape: PILL, color: '#bdb0e4', size: [0.028, 0.04, 0.025], at: [Math.cos(i * 1.256) * 0.075, 0.025, Math.sin(i * 1.256) * 0.075], turn: [Math.sin(i * 1.256) * 1.1, 0, -Math.cos(i * 1.256) * 1.1] })),
        ...crown.flatMap(([center, radius]) => leafyBall(center, radius, colors, Math.round(radius * 250), random, 0.125)),
        // Drops of moonlight that hang from the branches.
        ...range(open ? 14 : 7).flatMap((i): Piece[] => {
          const [center, radius] = pick(crown, i)
          const angle = i * 2.4 + 0.3
          const out = new Vector3(Math.cos(angle), -0.35 + (i % 3) * 0.25, Math.abs(Math.sin(angle)) + 0.3).normalize()
          const [x, y, z] = new Vector3(...center).addScaledVector(out, radius * 1.07).toArray()
          return [
            { shape: DROP, color: pick(['#fff3b8', '#c9ecff', '#ffd9f3'], i), size: open ? 0.042 : 0.026, at: [x, y, z], glow: 1.9 },
          ]
        }),
      ],
      { size: open ? 1 : 0.7 },
    ),
    ...(open ? crescent([0.02, 1.33, 0], 0.17) : []),
  ]
}
