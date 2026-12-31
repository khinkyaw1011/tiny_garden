import { CapsuleGeometry, Quaternion, SphereGeometry, Vector3 } from 'three'
import { BALL, CONE, LEAF, leafShape, leafyBall, LONG_LEAF, MEDIUM_BALL, pick, PILL, place, range, seededRandom, SMALL_BALL, STICK, THIN_STICK, TRUNK, type Piece } from './bake'
import { directions } from './fur'
import type { Point } from './layout'
import { bend, BROAD_LEAF, GREENS, leaf, limb, PETAL, TURN } from './plantParts'

/** The plants of the autumn forest. `open` is full bloom, otherwise the bud. */

export const AUTUMN = ['#f28c3a', '#e9682f', '#f7ae45', '#d9502f', '#f9c75a']

/** A few fallen leaves around the stem. */
const litter = (size: number): Piece[] =>
  range(8).map((i): Piece => ({ ...leaf(LEAF, pick(AUTUMN, i), 0.03, i * 2.4, 0.05 + (i % 3) * 0.12, 0.13 * size, (0.13 + (i % 4) * 0.045) * size), shade: 0.15 }))

// ---------- Mushroom ----------

const UP = new Vector3(0, 1, 0)
const DOME = new SphereGeometry(1, 28, 12, 0, TURN, 0, Math.PI * 0.52)

/** A mushroom with gills, a skirt and soft white dots. The cap is 1 unit wide from the middle to the edge. */
export function toadstool(cap: string, dots: string, count: number, height: number, stem: string): Piece[] {
  return [
    { shape: TRUNK, color: stem, size: [0.36, height, 0.36], at: [0, height / 2, 0], shade: 0.4 },
    { shape: BALL, color: stem, size: [0.4, 0.2, 0.4], at: [0, 0.08, 0], shade: 0.4 },
    { shape: CONE, color: '#fff4e2', size: [0.44, 0.24, 0.44], at: [0, height * 0.74, 0], shade: 0.3 },
    { shape: DOME, color: cap, size: [1, 0.76, 1], at: [0, height, 0], shade: 0.35 },
    { shape: STICK, color: '#f6dcbc', size: [0.96, 0.035, 0.96], at: [0, height - 0.01, 0], shade: 0.5 },
    ...range(34).map((i): Piece => ({ shape: THIN_STICK, color: i % 2 ? '#e9c6a0' : '#fbe9d2', size: [0.02, 0.62, 0.024], at: [Math.cos((i / 34) * TURN) * 0.62, height - 0.035, Math.sin((i / 34) * TURN) * 0.62], turn: [0, -(i / 34) * TURN, Math.PI / 2] })),
    ...directions(count * 2).filter((out) => out.y > 0.12).map((out, i): Piece => ({
      shape: MEDIUM_BALL, color: dots, size: [0.105 + (i % 3) * 0.035, 0.055, 0.105 + (i % 3) * 0.035], shade: 0.1,
      at: [out.x * 0.985, height + out.y * 0.75, out.z * 0.985], turn: new Quaternion().setFromUnitVectors(UP, out),
    })),
  ]
}

export const mushroom = (open: boolean): Piece[] => {
  const one = (at: Point, size: number, lean: number, height = 1.25) =>
    place(toadstool('#ee5a45', '#fffaf0', 11, height, '#fff1dd'), { at, size, turn: [lean * 0.6, lean * 5, lean] })
  return [
    ...litter(1.1),
    ...range(9).map((i) => leaf(LONG_LEAF, pick(['#9dae54', '#b7bf62'], i), 0, i * 2.4, 1.15, 0.2, 0.2)),
    ...(open
      ? [...one([0, 0, -0.03], 0.36, 0.03, 1.5), ...one([0.27, 0, 0.16], 0.19, -0.16), ...one([-0.27, 0, 0.12], 0.22, 0.14), ...one([0.02, 0, 0.32], 0.115, 0.06)]
      : [...one([0, 0, 0], 0.17, 0.04, 1.4), ...one([0.17, 0, 0.1], 0.1, -0.15), ...one([-0.15, 0, 0.13], 0.085, 0.15)]),
  ]
}

// ---------- Grapes ----------

/** A hanging bunch that is wide at the top and has one berry at the tip. */
function bunch(at: Point, size: number, colors: string[]): Piece[] {
  const rows = [5, 7, 6, 4, 2, 1]
  return place(
    [
      { shape: THIN_STICK, color: '#a07a50', size: [0.02, 0.24, 0.02], at: [0, 0.14, 0] },
      ...rows.flatMap((count, row) => range(count).flatMap((i): Piece[] => {
        const reach = count === 1 ? 0 : 0.06 + count * 0.025
        const angle = (i / count) * TURN + row * 0.7
        const spot: Point = [Math.cos(angle) * reach, -row * 0.115, Math.sin(angle) * reach]
        return [
          { shape: MEDIUM_BALL, color: pick(colors, i + row * 2), size: 0.088, at: spot, shade: 0.45 },
          { shape: SMALL_BALL, color: '#ffffff', size: 0.016, at: [spot[0] - 0.03, spot[1] + 0.045, spot[2] + 0.066], shade: 0 },
        ]
      })),
    ],
    { at, size },
  )
}

export const grapes = (open: boolean): Piece[] => {
  const top = open ? 0.98 : 0.66
  const berries = open ? ['#8d5cc4', '#7a4bb0', '#a274d6', '#9365cb'] : ['#b7cf6d', '#c9db84', '#a9c35d']
  const leaves = ['#8fb64c', '#b5bf4b', '#e0a63f', '#a4bb4e']
  return [
    ...litter(1),
    // Two posts with a rail between them.
    ...[-0.36, 0.36].flatMap((x): Piece[] => [
      { shape: STICK, color: '#b98a63', size: [0.034, top + 0.06, 0.034], at: [x, (top + 0.06) / 2, -0.04] },
      { shape: BALL, color: '#d3a67f', size: [0.044, 0.026, 0.044], at: [x, top + 0.065, -0.04] },
    ]),
    ...[top, top * 0.55].map((y): Piece => ({ shape: STICK, color: '#c99f7a', size: [0.021, 0.84, 0.021], at: [0, y, -0.04], turn: [0, 0, Math.PI / 2] })),
    // The vine winds up and runs along the rail.
    ...bend([[0, 0, 0.02], [-0.08, top * 0.3, 0], [0.06, top * 0.6, 0.01], [-0.02, top * 0.95, 0], [-0.2, top + 0.03, 0], [-0.4, top + 0.01, 0.01]], 0.027, '#9a7650'),
    ...bend([[-0.02, top * 0.9, 0], [0.14, top + 0.03, 0.01], [0.4, top, 0]], 0.022, '#9a7650'),
    ...range(open ? 22 : 12).map((i): Piece => {
      const t = i / (open ? 21 : 11)
      return { shape: BROAD_LEAF, color: pick(leaves, i), at: [(t - 0.5) * 0.92, top + 0.03 - (i % 3) * 0.05, 0.02 + (i % 2) * 0.03], turn: [i % 2 ? 0.9 : -0.6, i * 1.9, 0.15], size: 0.2 + (i % 3) * 0.035 }
    }),
    ...(open
      ? [...bunch([-0.24, top - 0.2, 0.1], 0.74, berries), ...bunch([0.05, top - 0.27, 0.13], 0.9, berries), ...bunch([0.3, top - 0.19, 0.09], 0.66, berries)]
      : [...bunch([-0.15, top - 0.12, 0.08], 0.4, berries), ...bunch([0.16, top - 0.13, 0.08], 0.36, berries)]),
  ]
}

// ---------- Corn ----------

const HUSK = leafShape({ width: 0.5, droop: 0.35, fold: 0.3, steps: 5, point: 0.85 })
const BLADE = leafShape({ width: 0.17, droop: 0.95, fold: 0.16, steps: 8, point: 0.8 })

function cob(where: Parameters<typeof place>[1]): Piece[] {
  const rows = 11
  return place(
    [
      { shape: PILL, color: '#f3b93a', size: [0.09, 0.13, 0.09], at: [0, 0.27, 0] },
      ...range(rows).flatMap((row) => {
        const t = row / (rows - 1)
        const reach = 0.097 * Math.sin(Math.PI * (0.24 + t * 0.66)) ** 0.6
        return range(11).map((i): Piece => {
          const angle = ((i + (row % 2) * 0.5) / 11) * TURN
          return { shape: SMALL_BALL, color: pick(['#ffd34d', '#ffdc6b', '#fbc23c'], i * 2 + row), size: [0.029, 0.025, 0.029], at: [Math.cos(angle) * reach, 0.1 + t * 0.42, Math.sin(angle) * reach], shade: 0.25 }
        })
      }),
      // Open husk and silky threads.
      ...range(5).map((i) => leaf(HUSK, pick(['#a9c95f', '#bfd676', '#98bb55'], i), 0, (i / 5) * TURN + 0.6, 1.18 - (i % 2) * 0.25, 0.42, 0.05)),
      ...range(7).map((i): Piece => limb([0, 0.52, 0], [Math.cos(i * 0.9) * 0.06, 0.62 - (i % 2) * 0.03, Math.sin(i * 0.9) * 0.06], 0.007, '#d98b4a')),
    ],
    where,
  )
}

export const corn = (open: boolean): Piece[] => {
  const top = open ? 1.16 : 0.66
  return [
    ...litter(1),
    ...bend([[0, 0, 0], [0.012, top * 0.35, 0], [-0.01, top * 0.7, 0], [0, top, 0]], 0.036, '#8fb653'),
    ...range(open ? 5 : 3).map((i): Piece => ({ shape: STICK, color: '#a9c96b', size: [0.04, 0.018, 0.04], at: [0, 0.16 + i * 0.19, 0] })),
    ...range(open ? 9 : 6).map((i) => leaf(BLADE, pick(['#86b04c', '#9cc05a', '#b7c95f'], i), 0.1 + (i / 9) * top * 0.95, i * 2.55 + 0.4, 0.62 + (i % 3) * 0.1, (open ? 0.66 : 0.46) - i * 0.024, 0.02)),
    // The feathery top.
    ...range(open ? 9 : 5).map((i): Piece => limb([0, top - 0.02, 0], [Math.cos(i * 2.4) * 0.1, top + 0.2 - (i % 3) * 0.035, Math.sin(i * 2.4) * 0.1], 0.0085, '#e2b765')),
    ...range(open ? 27 : 10).map((i): Piece => ({ shape: SMALL_BALL, color: pick(['#f0cc7d', '#dfaf58'], i), size: [0.013, 0.021, 0.013], at: [Math.cos(i * 2.4) * (0.03 + (i % 3) * 0.033), top + 0.055 + (i % 3) * 0.05, Math.sin(i * 2.4) * (0.03 + (i % 3) * 0.033)] })),
    ...(open
      ? [
          ...cob({ at: [0.05, 0.42, 0.05], turn: [0.38, 0, -0.42], size: 0.95 }),
          ...cob({ at: [-0.05, 0.27, 0.05], turn: [0.45, 0, 0.5], size: 0.86 }),
        ]
      : [{ shape: PILL, color: '#b5d071', size: [0.04, 0.065, 0.04], at: [0.06, 0.36, 0.05], turn: [0.3, 0, -0.35] } satisfies Piece]),
  ]
}

// ---------- Little apple tree ----------

const APPLE_CURVE = new CapsuleGeometry(1, 0.05, 6, 14)

export const redApple = (at: Point, size: number, color = '#ee4b4b'): Piece[] => [
  { shape: APPLE_CURVE, color, size: [size, size * 0.86, size], at, shade: 0.4 },
  { shape: SMALL_BALL, color: '#ffffff', size: size * 0.2, at: [at[0] - size * 0.38, at[1] + size * 0.4, at[2] + size * 0.72], shade: 0 },
  { shape: THIN_STICK, color: '#7a5640', size: [size * 0.1, size * 0.6, size * 0.1], at: [at[0], at[1] + size * 1.05, at[2]] },
  { ...leaf(LEAF, '#8fbf55', at[1] + size * 1.1, 0.3, 0.3, size * 0.95), at: [at[0], at[1] + size * 1.1, at[2]] },
]

export const apple = (open: boolean): Piece[] => {
  const random = seededRandom(33)
  const size = open ? 1 : 0.66
  const greens = open ? ['#8fb74e', '#a9c455', '#c4c956', '#e0b94d', '#9abf52'] : GREENS
  const crown: [Point, number][] = [[[0, 0.86, 0], 0.33], [[0.24, 0.72, 0.06], 0.24], [[-0.24, 0.73, 0.05], 0.25], [[0.02, 0.68, 0.22], 0.22], [[0, 1.08, -0.02], 0.22]]
  return [
    ...litter(1.2),
    ...place(
      [
        { shape: TRUNK, color: '#b08160', size: [0.085, 0.66, 0.085], at: [0, 0.32, 0] },
        limb([0, 0.4, 0], [0.22, 0.68, 0.05], 0.035, '#a67856'), limb([0, 0.42, 0], [-0.22, 0.68, 0.04], 0.035, '#a67856'),
        ...range(5).map((i): Piece => ({ shape: PILL, color: '#a67856', size: [0.03, 0.04, 0.026], at: [Math.cos(i * 1.256) * 0.085, 0.025, Math.sin(i * 1.256) * 0.085], turn: [Math.sin(i * 1.256) * 1.1, 0, -Math.cos(i * 1.256) * 1.1] })),
        ...crown.flatMap(([center, radius]) => leafyBall(center, radius, greens, Math.round(radius * 260), random, 0.125)),
        ...range(open ? 13 : 18).flatMap((i): Piece[] => {
          const [center, radius] = pick(crown, i)
          const angle = i * 2.4 + 0.5
          const out = new Vector3(Math.cos(angle), 0.05 - (i % 3) * 0.22, Math.abs(Math.sin(angle)) + 0.35).normalize()
          const at = new Vector3(...center).addScaledVector(out, radius * 1.05).toArray()
          return open
            ? redApple(at, 0.074, pick(['#ee4b4b', '#f25d4d', '#e23f48'], i))
            : place([...range(5).map((n) => leaf(PETAL, '#ffeef2', 0, (n / 5) * TURN, 0.25, 0.1, 0.012)), { shape: SMALL_BALL, color: '#ffd873', size: 0.02, at: [0, 0.012, 0] }], { at, turn: [1.1, 0, -out.x * 0.7] })
        }),
      ],
      { size },
    ),
    // One apple has already dropped.
    ...(open ? redApple([0.3, 0.07, 0.3], 0.075) : []),
  ]
}
