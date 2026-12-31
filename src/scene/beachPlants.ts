import { CylinderGeometry, Float32BufferAttribute, SphereGeometry, Vector3 } from 'three'
import { BALL, leafShape, pick, place, pointing, range, SMALL_BALL, type Piece } from './bake'
import { directions } from './fur'
import { onCircle, type Point } from './layout'
import { palm } from './palm'
import { bend, BROAD_LEAF, GREENS, leaf, limb, PETAL, STEM, TURN } from './plantParts'

/** The plants of the sunny beach. `open` is full bloom, otherwise the bud. */

// ---------- Watermelon ----------

const melonShape = (() => {
  const shape = new SphereGeometry(1, 48, 24)
  const position = shape.getAttribute('position')
  const colors = range(position.count).flatMap((i) => {
    const [x, y, z] = [position.getX(i), position.getY(i), position.getZ(i)]
    // Stripes run from end to end and wobble a little.
    const stripe = Math.cos(Math.atan2(y, z) * 9 + Math.sin(x * 11) * 0.7)
    return stripe > 0.2 ? [0.16, 0.44, 0.2] : [0.52, 0.8, 0.38]
  })
  shape.setAttribute('color', new Float32BufferAttribute(colors, 3))
  return shape
})()

const HALF_DISC = new CylinderGeometry(1, 1, 1, 28, 1, false, 0, Math.PI)
const slice = (where: Parameters<typeof place>[1]): Piece[] =>
  place(
    [
      { shape: HALF_DISC, color: '#4f9e55', size: [0.27, 0.1, 0.27] },
      { shape: HALF_DISC, color: '#f3f7d6', size: [0.25, 0.106, 0.25] },
      { shape: HALF_DISC, color: '#ff5f6d', size: [0.226, 0.112, 0.226] },
      ...range(7).flatMap((i) => [-1, 1].map((side): Piece => {
        const angle = 0.35 + (i / 6) * (Math.PI - 0.7)
        const reach = i % 2 ? 0.165 : 0.11
        return { shape: SMALL_BALL, color: '#4a3036', size: [0.011, 0.006, 0.018], at: [Math.sin(angle) * reach, side * 0.056, Math.cos(angle) * reach], turn: [0, angle, 0] }
      })),
    ],
    where,
  )

const yellowFlower = (where: Parameters<typeof place>[1]): Piece[] =>
  place([...range(5).map((i) => leaf(PETAL, '#ffd95a', 0, (i / 5) * TURN, 0.3, 0.16)), { shape: BALL, color: '#f2a93b', size: 0.032, at: [0, 0.03, 0] }], where)

export const watermelon = (open: boolean): Piece[] => [
  ...range(open ? 9 : 7).flatMap((i): Piece[] => {
    const angle = i * 0.72 + 0.2
    const reach = 0.27 + (i % 3) * 0.08
    const tip: Point = [Math.cos(angle) * reach, 0.1 + (i % 2) * 0.05, -Math.sin(angle) * reach]
    return [
      limb([0, 0.02, 0], tip, 0.015, STEM),
      // Three lobes make one leaf.
      ...[-0.8, 0, 0.8].map((side): Piece => ({ shape: BROAD_LEAF, color: pick(GREENS, i), at: tip, turn: [0, angle + side, 0.12], size: side ? 0.17 : 0.24 })),
    ]
  }),
  ...(open
    ? [
        ...place([
          { shape: melonShape, color: '#ffffff', size: [0.39, 0.3, 0.31], shade: 0.4 },
          ...bend([[-0.37, 0.02, 0], [-0.44, 0.08, 0], [-0.44, 0.16, 0.04]], 0.024, '#8aa653'),
        ], { at: [-0.05, 0.31, -0.1], turn: [0.15, 0.3, 0.08] }),
        // A slice leans against the melon, its rind on the ground.
        ...slice({ at: [0.2, 0.27, 0.27], turn: pointing(new Vector3(0.12, -1, 0.3), new Vector3(0.12, 0.3, 1)), size: 1.05 }),
        ...yellowFlower({ at: [-0.36, 0.25, 0.3], turn: [0.6, 0, 0.3] }),
      ]
    : [
        ...place([{ shape: melonShape, color: '#f2ffe0', size: [0.17, 0.13, 0.135], shade: 0.3 }], { at: [0.05, 0.14, 0.12], turn: [0, 0.4, 0] }),
        ...yellowFlower({ at: [-0.2, 0.26, 0.18], turn: [0.6, 0, 0.2], size: 1.2 }),
        ...yellowFlower({ at: [0.24, 0.26, -0.14], turn: [0.3, 0, -0.2] }),
      ]),
]

// ---------- Hibiscus ----------

const RUFFLED = leafShape({ width: 1.05, droop: 0.62, fold: -0.08, steps: 7, point: 1.7 })

function hibiscusFlower(where: Parameters<typeof place>[1], color: string, pale: string): Piece[] {
  return place(
    [
      ...range(5).map((i) => leaf(RUFFLED, i % 2 ? color : pale, i * 0.004, (i / 5) * TURN + 0.3, 0.42, 0.3, 0.02)),
      ...range(5).map((i) => leaf(RUFFLED, '#c22f5b', 0.012 + i * 0.004, (i / 5) * TURN + 0.3, 0.42, 0.125, 0.012)),
      limb([0, 0.02, 0], [0.04, 0.27, 0.02], 0.014, '#ffe3a0'),
      ...range(14).map((i): Piece => ({ shape: SMALL_BALL, color: i > 10 ? '#ff5b6e' : '#ffc93d', size: 0.0165, at: [0.018 + i * 0.0016 + Math.cos(i * 2.4) * 0.026, 0.15 + i * 0.0095, 0.01 + Math.sin(i * 2.4) * 0.026] })),
    ],
    where,
  )
}

export const hibiscus = (open: boolean): Piece[] => {
  const tips: Point[] = open
    ? [[0, 0.72, 0.1], [0.27, 0.5, 0.2], [-0.29, 0.52, 0.14], [0.13, 0.62, -0.22], [-0.16, 0.56, -0.2]]
    : [[0, 0.52, 0.06], [0.18, 0.38, 0.1], [-0.18, 0.4, 0.04]]
  return [
    ...tips.flatMap((tip, n): Piece[] => [
      ...bend([[0, 0, 0], [tip[0] * 0.35, tip[1] * 0.5, tip[2] * 0.35], tip], 0.026, '#8a7a4c'),
      ...range(open ? 9 : 7).map((i) => {
        const t = 0.3 + (i / 9) * 0.68
        return {
          ...leaf(BROAD_LEAF, pick(['#4fa556', '#64b862', '#7ac96f'], i + n), 0, i * 2.4 + n, 0.3, 0.22 - t * 0.05),
          at: [tip[0] * t, tip[1] * t, tip[2] * t] as Point,
        }
      }),
    ]),
    ...(open
      ? [
          ...hibiscusFlower({ at: tips[0]!, turn: [0.75, 0, 0], size: 1.05 }, '#ff6f8e', '#ff86a0'),
          ...hibiscusFlower({ at: tips[1]!, turn: [0.95, 0.5, -0.4], size: 0.82 }, '#ff8f6b', '#ffa585'),
          ...hibiscusFlower({ at: tips[2]!, turn: [0.9, -0.5, 0.45], size: 0.86 }, '#ff6f8e', '#ff86a0'),
        ]
      : tips.flatMap((at, i): Piece[] => [
          { shape: BALL, color: '#6cbb5c', size: [0.05, 0.06, 0.05], at: [at[0], at[1] + 0.03, at[2]] },
          { shape: BALL, color: i ? '#ff9d86' : '#ff7d98', size: [0.038, 0.085, 0.038], at: [at[0], at[1] + 0.1, at[2] + 0.012], turn: [0.2, 0, 0] },
        ])),
  ]
}

// ---------- Pineapple ----------

const SPIKE = leafShape({ width: 0.17, droop: 0.45, fold: 0.35, steps: 6, point: 0.75 })
const spikes = (count: number, colors: string[], y: number, tilt: number, size: number, from: number, start = 0) =>
  range(count).map((i) => leaf(SPIKE, pick(colors, i), y, i * 2.39996 + start, tilt + (i % 3) * 0.13, size * (0.88 + (i % 4) * 0.08), from))

export const pineapple = (open: boolean): Piece[] => {
  const body: Point = open ? [0.205, 0.285, 0.205] : [0.11, 0.13, 0.11]
  const middle = open ? 0.55 : 0.36
  return [
    ...spikes(open ? 17 : 12, ['#5fae74', '#74bf80', '#4f9d69'], 0.02, 0.45, open ? 0.62 : 0.48, 0.04),
    limb([0, 0, 0], [0, middle - body[1] * 0.8, 0], 0.06, '#7dab62'),
    { shape: BALL, color: open ? '#e5932f' : '#a8bd62', size: body, at: [0, middle, 0], shade: 0.4 },
    // Rows of scales, each with a little pointed tip.
    ...directions(open ? 118 : 46).filter((out) => Math.abs(out.y) < 0.97).flatMap((out, i): Piece[] => {
      const at: Point = [out.x * body[0], middle + out.y * body[1], out.z * body[2]]
      const turn = pointing(new Vector3(out.x, 0.75, out.z), out)
      const size = open ? 1 : 0.62
      return [
        { shape: SMALL_BALL, color: pick(open ? ['#ffc04a', '#ffb23a', '#ffcb62'] : ['#c3d37a', '#b5c96c'], i), size: [0.036 * size, 0.017 * size, 0.031 * size], at, turn, shade: 0.35 },
        { shape: SPIKE, color: open ? '#c9762a' : '#7f9c4a', size: [0.052 * size, 0.05 * size, 0.12 * size], at: [at[0] * 1.05, at[1], at[2] * 1.05], turn },
      ]
    }),
    ...spikes(open ? 13 : 7, ['#64b67a', '#7fca89'], middle + body[1] * 0.86, 0.75, open ? 0.3 : 0.17, 0.025, 0.5),
    ...spikes(open ? 8 : 4, ['#93d695', '#7fca89'], middle + body[1] * 0.92, 1.15, open ? 0.33 : 0.18, 0.012, 1.4),
  ]
}

// ---------- Coconut ----------

export const coconut = (open: boolean): Piece[] => [
  ...palm(open
    ? { height: 0.98, lean: 0.17, radius: 0.075, fronds: 9, length: 0.56, leaflets: 9, nuts: 4 }
    : { height: 0.52, lean: 0.05, radius: 0.06, fronds: 7, length: 0.44, leaflets: 8, nuts: 0 }),
  ...range(9).map((i): Piece => ({ shape: SMALL_BALL, color: pick(['#f0d49a', '#e2c184'], i), at: onCircle(i * 0.7, 0.13, 0.01), size: 0.04 })),
]
