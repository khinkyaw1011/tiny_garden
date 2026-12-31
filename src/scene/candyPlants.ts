import { LatheGeometry, TorusGeometry, Vector2, Vector3 } from 'three'
import { BALL, LEAF, MEDIUM_BALL, pick, PILL, place, range, SMALL_BALL, STICK, TRUNK, type Piece } from './bake'
import { directions, FUR_BALL } from './fur'
import type { Point } from './layout'
import { bend, BROAD_LEAF, leaf, limb, TURN } from './plantParts'

/** The plants of the candy island. `open` is full bloom, otherwise the bud. */

export const SWEETS = ['#ff8fb8', '#ffd166', '#8fdcc0', '#9cc8ff', '#c9a4ff', '#ffa98a']
export const MINT = ['#7fd6b4', '#9be3c6', '#69c7a4']

/** Coloured sprinkles on the soil. */
const sprinkles = (count: number, reach: number): Piece[] =>
  range(count).map((i): Piece => ({ shape: PILL, color: pick(SWEETS, i), size: [0.012, 0.016, 0.012], at: [Math.cos(i * 2.4) * reach * (0.6 + (i % 3) * 0.2), 0.02, Math.sin(i * 2.4) * reach * (0.6 + (i % 3) * 0.2)], turn: [Math.PI / 2, 0, i] }))

// ---------- Gumdrops ----------

const DROP = new LatheGeometry([[0, 1], [0.3, 0.97], [0.55, 0.82], [0.72, 0.55], [0.86, 0.22], [0.96, 0.06], [0.9, 0], [0, 0]].map(([x, y]) => new Vector2(x, y)), 22)

/** A soft sweet covered in grains of sugar. */
export const gumdropSweet = (at: Point, size: number, color: string, turn: Point = [0, 0, 0]): Piece[] =>
  place([
    { shape: DROP, color, size: [0.8, 1, 0.8], shade: 0.3 },
    ...directions(90).filter((out) => out.y > -0.1).map((out): Piece => {
      const reach = Math.min(0.78, 0.8 * (1 - Math.max(0, out.y) ** 2.4) + 0.02)
      const flat = Math.hypot(out.x, out.z) || 1
      return { shape: SMALL_BALL, color: '#ffffff', size: 0.026, at: [(out.x / flat) * reach * Math.min(1, flat * 1.35), 0.12 + Math.max(0, out.y) * 0.86, (out.z / flat) * reach * Math.min(1, flat * 1.35)], shade: 0 }
    }),
  ], { at, size, turn })

export const gumdrop = (open: boolean): Piece[] => {
  const stems = open ? 6 : 4
  return [
    ...sprinkles(14, 0.3),
    ...range(8).map((i) => leaf(BROAD_LEAF, pick(MINT, i), 0.02, i * 0.8, 0.3, open ? 0.32 : 0.24, 0.03)),
    ...range(stems).flatMap((i): Piece[] => {
      const angle = i * 2.4 + 0.6
      const reach = i === 0 ? 0 : 0.2 + (i % 2) * 0.06
      const height = open ? 0.62 - i * 0.07 : 0.32 - i * 0.03
      const tip: Point = [Math.cos(angle) * reach, height, Math.sin(angle) * reach]
      return [
        ...bend([[0, 0, 0], [tip[0] * 0.5, height * 0.6, tip[2] * 0.5], tip], 0.024, MINT[2]!),
        ...range(4).map((n) => ({ ...leaf(LEAF, MINT[1]!, 0, n * 1.57, 0.2, open ? 0.16 : 0.09), at: tip })),
        ...gumdropSweet(tip, open ? 0.2 : 0.085, pick(SWEETS, i)),
      ]
    }),
  ]
}

// ---------- Lollipop ----------

/** A flat sweet with a spiral on both sides. It faces +z. */
export function swirl(at: Point, size: number, color: string, stripe = '#ffffff', turn: Point = [0, 0, 0]): Piece[] {
  return place([
    { shape: BALL, color, size: [1, 1, 0.27], shade: 0.15 },
    ...[-1, 1].flatMap((side) => range(44).map((i): Piece => {
      const t = i / 43
      const reach = 0.04 + t * 0.86
      const angle = t * TURN * 2.3
      return { shape: MEDIUM_BALL, color: stripe, size: [0.095, 0.095, 0.05], at: [Math.cos(angle) * reach, Math.sin(angle) * reach, side * 0.27 * Math.sqrt(1 - reach * reach) * 0.97], shade: 0.05 }
    })),
  ], { at, size, turn })
}

const bow = (at: Point, size: number, color: string): Piece[] =>
  place([
    ...[-1, 1].flatMap((side): Piece[] => [
      { shape: BALL, color, size: [0.6, 0.36, 0.2], at: [side * 0.55, 0.08, 0], turn: [0, 0, side * 0.3] },
      { shape: BALL, color, size: [0.16, 0.5, 0.1], at: [side * 0.3, -0.45, 0], turn: [0, 0, side * 0.45] },
    ]),
    { shape: BALL, color: '#ffffff', size: 0.2 },
  ], { at, size })

export const lollipop = (open: boolean): Piece[] => {
  const top = open ? 0.86 : 0.5
  return [
    ...sprinkles(12, 0.28),
    { shape: STICK, color: '#fffaf2', size: [0.026, top, 0.026], at: [0, top / 2, 0] },
    ...range(open ? 7 : 5).map((i) => leaf(BROAD_LEAF, pick(MINT, i), 0.03 + i * 0.03, i * 2.4, 0.45, 0.32 - i * 0.015, 0.02)),
    ...(open
      ? [
          ...swirl([0, top + 0.18, 0], 0.27, '#ff7fae'), ...bow([0, top - 0.12, 0.05], 0.12, '#8fc9ff'),
          limb([0, 0.18, 0], [0.31, 0.5, 0.1], 0.019, '#fffaf2'), ...swirl([0.33, 0.6, 0.11], 0.15, '#8fdcc0', '#ffffff', [0, 0.2, -0.2]),
          limb([0, 0.14, 0], [-0.3, 0.42, 0.12], 0.019, '#fffaf2'), ...swirl([-0.32, 0.51, 0.13], 0.135, '#ffc94f', '#ffffff', [0, -0.2, 0.2]),
        ]
      : swirl([0, top + 0.07, 0], 0.12, '#ffa9c8')),
  ]
}

// ---------- Cupcake flower ----------

const CUP = new LatheGeometry([[0, 0], [0.62, 0], [0.95, 0.72]].map(([x, y]) => new Vector2(x, y)), 26)
const FROSTING = new TorusGeometry(1, 0.42, 9, 22)

/** A cake in a paper cup with three rings of frosting and a cherry. */
export const cake = (at: Point, size: number, paper: string, frosting: string, turn: Point = [0, 0, 0]): Piece[] =>
  place([
    { shape: CUP, color: paper, shade: 0.3 },
    ...range(18).map((i): Piece => ({ shape: STICK, color: '#ffffff', size: [0.028, 0.76, 0.02], at: [Math.cos((i / 18) * TURN) * 0.79, 0.36, Math.sin((i / 18) * TURN) * 0.79], turn: [Math.sin((i / 18) * TURN) * 0.42, 0, -Math.cos((i / 18) * TURN) * 0.42] })),
    ...([[0.7, 0.8], [0.47, 1.13], [0.22, 1.42]] as const).map(([reach, y], i): Piece => ({ shape: FROSTING, color: frosting, size: [reach, reach, 0.62 - i * 0.06], at: [0, y, 0], turn: [Math.PI / 2 + 0.06, 0, i], shade: 0.35 })),
    { shape: BALL, color: frosting, size: [0.62, 0.5, 0.62], at: [0, 0.95, 0] },
    ...range(26).map((i): Piece => {
      const reach = pick([1.02, 0.76, 0.46], i)
      return { shape: PILL, color: pick(SWEETS, i), size: [0.03, 0.04, 0.03], at: [Math.cos(i * 2.4) * reach, pick([0.93, 1.24, 1.5], i), Math.sin(i * 2.4) * reach], turn: [i, 0, 1 + i * 0.7] }
    }),
    { shape: BALL, color: '#e8364f', size: 0.24, at: [0, 1.74, 0] },
    { shape: SMALL_BALL, color: '#ffffff', size: 0.05, at: [0.08, 1.85, 0.17] },
    ...bend([[0, 1.92, 0], [0.05, 2.08, 0], [0.18, 2.2, 0]], 0.03, '#7a9a4a'),
  ], { at, size, turn })

export const cupcake = (open: boolean): Piece[] => {
  const top = open ? 0.5 : 0.36
  return [
    ...sprinkles(14, 0.3),
    ...bend([[0, 0, 0], [0.03, top * 0.4, 0], [0, top, 0]], 0.034, MINT[2]!),
    ...range(open ? 8 : 6).map((i) => leaf(BROAD_LEAF, pick(MINT, i), 0.04 + i * 0.035, i * 2.4, 0.4, 0.35 - i * 0.014, 0.02)),
    ...range(8).map((i) => leaf(LEAF, i % 2 ? '#ffc2d9' : '#ffa7c8', top, (i / 8) * TURN, 0.25, open ? 0.38 : 0.2, 0.04)),
    ...(open ? cake([0, top, 0], 0.225, '#7cc7ee', '#ffc1da') : cake([0, top, 0], 0.095, '#a7dcc6', '#fff0d8')),
  ]
}

// ---------- Cotton candy tree ----------

/** A cloud of spun sugar. */
export const fluff = (center: Point, radius: number, colors: string[]): Piece[] => [
  { shape: BALL, color: colors[0]!, size: radius * 0.92, at: center, shade: 0.35 },
  ...directions(26).map((out, i): Piece => ({ shape: FUR_BALL, color: pick(colors, i), size: radius * (0.34 + (i % 3) * 0.05), at: new Vector3(...center).addScaledVector(out, radius * 0.78).toArray(), shade: 0.22 })),
]

export const cottoncandy = (open: boolean): Piece[] => {
  const pink = ['#ffb9d8', '#ffc9e2', '#ffd9ec']
  const blue = ['#b5dcff', '#c8e6ff', '#d9eeff']
  const parts: Piece[] = [
    ...range(9).map((i): Piece => ({ shape: STICK, color: i % 2 ? '#ff8fb8' : '#fffaf4', size: [0.07 - i * 0.003, 0.078, 0.07 - i * 0.003], at: [0, 0.035 + i * 0.075, 0] })),
    limb([0, 0.38, 0], [0.24, 0.66, 0.05], 0.03, '#fffaf4'), limb([0, 0.42, 0], [-0.24, 0.68, 0.04], 0.03, '#ff8fb8'),
    ...fluff([0, 0.92, 0], 0.29, open ? pink : ['#ffe3ee', '#fff0f6']), ...fluff([0.28, 0.76, 0.06], 0.2, open ? blue : ['#e3f2ff', '#f1f8ff']), ...fluff([-0.28, 0.78, 0.05], 0.2, open ? ['#e3c8ff', '#edd9ff', '#f3e6ff'] : ['#f3e9ff', '#faf4ff']),
    ...(open ? range(11).map((i): Piece => ({ shape: MEDIUM_BALL, color: pick(SWEETS, i), size: 0.036, at: [-0.4 + i * 0.08, 0.74 + Math.sin(i * 1.9) * 0.18, 0.29 - Math.abs(i - 5) * 0.012] })) : []),
  ]
  return [...sprinkles(14, 0.32), { shape: TRUNK, color: '#f7d9c4', size: [0.13, 0.06, 0.13], at: [0, 0.02, 0] }, ...place(parts, { size: open ? 1.05 : 0.68 })]
}
