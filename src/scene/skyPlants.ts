import { LatheGeometry, TorusGeometry, Vector2, Vector3 } from 'three'
import { BALL, LEAF, leafShape, leafyBall, LONG_LEAF, MEDIUM_BALL, pick, PILL, place, range, seededRandom, SMALL_BALL, TRUNK, type Piece } from './bake'
import { directions, FUR_BALL } from './fur'
import type { Point } from './layout'
import { bend, BROAD_LEAF, leaf, limb, PETAL, RAY, TURN } from './plantParts'
import { CRYSTAL } from './snowPlants'

/** The plants of the rainbow sky. `open` is full bloom, otherwise the bud. */

export const RAINBOW = ['#ff8f9f', '#ffb878', '#ffe27a', '#9fe39a', '#8fd0ff', '#bda2ff']
const SKY_GREENS = ['#86d6a8', '#a4e3bc', '#6fc596']

/** Tufts of cloud around the stem. */
const mist = (): Piece[] => range(8).map((i): Piece => ({ shape: FUR_BALL, color: pick(['#ffffff', '#f1f6ff'], i), size: [0.1, 0.055, 0.09], at: [Math.cos(i * 0.785) * 0.2, 0.02, Math.sin(i * 0.785) * 0.2], shade: 0.12 }))

/** A little heap of cloud. */
export const cloudlet = (at: Point, size: number, tint = '#f1f6ff'): Piece[] =>
  place([
    { shape: BALL, color: '#ffffff', size: [0.62, 0.5, 0.55], shade: 0.18 },
    ...directions(13).map((out, i): Piece => ({ shape: FUR_BALL, color: pick(['#ffffff', tint], i), size: 0.33 + (i % 3) * 0.06, at: [out.x * 0.55, out.y * 0.36, out.z * 0.46], shade: 0.16 })),
  ], { at, size })

// ---------- Cloud flower ----------

export const cloudflower = (open: boolean): Piece[] => {
  const stems = open ? 5 : 3
  return [
    ...mist(),
    ...range(open ? 9 : 6).map((i) => leaf(LONG_LEAF, pick(SKY_GREENS, i), 0.02, i * 2.4, 0.95, open ? 0.46 : 0.34, 0.03)),
    ...range(stems).flatMap((i): Piece[] => {
      const angle = i * 2.4 + 0.5
      const reach = i === 0 ? 0 : 0.27
      const height = (open ? 0.84 : 0.46) - i * 0.09
      const tip: Point = [Math.cos(angle) * reach, height, Math.sin(angle) * reach]
      return [
        ...bend([[0, 0, 0], [tip[0] * 0.4, height * 0.6, tip[2] * 0.4], tip], 0.02, SKY_GREENS[2]!),
        ...(open
          ? [
              ...range(7).map((n) => ({ ...leaf(PETAL, pick(RAINBOW, i), 0, (n / 7) * TURN, 0.1, i ? 0.21 : 0.26), at: tip })),
              ...cloudlet([tip[0], tip[1] + 0.06, tip[2]], i ? 0.145 : 0.185, '#ffeef6'),
              ...range(4).map((n): Piece => ({ shape: SMALL_BALL, color: '#9fd8ff', size: [0.012, 0.022, 0.012], at: [tip[0] + (n - 1.5) * 0.06, tip[1] - 0.09 - (n % 2) * 0.05, tip[2] + 0.08], glow: 1.2 })),
            ]
          : cloudlet(tip, 0.07)),
      ]
    }),
  ]
}

// ---------- Sun bloom ----------

export const sunbloom = (open: boolean): Piece[] => {
  const top = open ? 0.78 : 0.52
  return [
    ...mist(),
    ...bend([[0, 0, 0], [0.03, top * 0.35, 0], [-0.02, top * 0.7, 0], [0, top, 0.02]], 0.034, '#7bc990'),
    ...range(open ? 8 : 6).map((i) => leaf(BROAD_LEAF, pick(SKY_GREENS, i), 0.05 + i * 0.05, i * 2.4, 0.45, 0.35 - i * 0.015, 0.02)),
    ...(open
      ? place([
          ...range(16).map((i): Piece => ({ ...leaf(RAY, i % 2 ? '#ffb02e' : '#ffd447', 0, (i / 16) * TURN, 0.06, i % 2 ? 0.5 : 0.38, 0.16), glow: 1.15, shade: 0.1 })),
          ...range(14).map((i): Piece => ({ ...leaf(PETAL, pick(['#ffe98a', '#ffdf62'], i), 0.03, (i / 14) * TURN + 0.1, 0.35, 0.27, 0.11), glow: 1.15, shade: 0.1 })),
          { shape: BALL, color: '#fff3b8', size: [0.2, 0.125, 0.2], at: [0, 0.06, 0], glow: 1.25 } satisfies Piece,
          ...directions(70).filter((out) => out.y > 0.15).map((out, i): Piece => ({ shape: SMALL_BALL, color: pick(['#ffcf4a', '#ffffff', '#ffb44a'], i), size: 0.0145, at: [out.x * 0.2, 0.06 + out.y * 0.125, out.z * 0.2], glow: 1.2 })),
        ], { at: [0, top + 0.06, 0.06], turn: [1.0, 0, 0], size: 1.02 })
      : [
          { shape: BALL, color: '#ffdc6a', size: [0.1, 0.13, 0.1], at: [0, top + 0.09, 0.02], glow: 1.1 } satisfies Piece,
          ...range(6).map((i) => leaf(LEAF, '#8ed7a2', top, (i / 6) * TURN, 1.1, 0.24, 0.06)),
        ]),
  ]
}

// ---------- Crystal rose ----------

const FACET = leafShape({ width: 0.92, droop: 0.1, fold: 0.3, steps: 2, point: 1.1 })

/** Petals like cut glass that wrap around each other. */
export const glassRose = (at: Point, size: number, colors: string[], turn: Point = [0, 0, 0]): Piece[] =>
  place([
    ...range(24).map((i): Piece => {
      const t = i / 23
      return { ...leaf(FACET, pick(colors, i), 0.05 + (1 - t) * 0.24, i * 2.39996, 1.3 - t * 1.05, 0.42 + t * 0.62, 0.02 + t * 0.05), glow: 1.2, shade: 0.35 }
    }),
    { shape: CRYSTAL, color: '#ffffff', size: [0.13, 0.24, 0.13], at: [0, 0.38, 0], glow: 1.4 },
  ], { at, size, turn })

export const crystalrose = (open: boolean): Piece[] => {
  const top = open ? 0.68 : 0.46
  return [
    ...mist(),
    ...bend([[0, 0, 0], [0.03, top * 0.4, 0], [0, top, 0]], 0.03, '#79c9b4'),
    ...range(6).map((i): Piece => ({ shape: CRYSTAL, color: pick(['#c9f1ff', '#e6d8ff'], i), size: [0.032, 0.08, 0.032], at: [Math.cos(i * 1.05) * 0.24, 0.06, Math.sin(i * 1.05) * 0.24], turn: [Math.sin(i) * 0.4, 0, Math.cos(i) * 0.4], glow: 1.25 })),
    ...range(open ? 7 : 5).map((i) => leaf(FACET, pick(['#8fe0cc', '#a9ecd9'], i), 0.06 + i * 0.06, i * 2.4, 0.5, 0.29, 0.02)),
    ...(open
      ? [
          ...glassRose([0, top, 0.03], 0.34, ['#a8d8ff', '#c9e8ff', '#d9c6ff', '#ffc9ea'], [0.55, 0, 0]),
          limb([0, 0.28, 0], [0.28, 0.44, 0.13], 0.02, '#79c9b4'), ...glassRose([0.29, 0.45, 0.15], 0.19, ['#ffb8dc', '#ffd3ea', '#ffe6f4'], [0.6, 0, -0.35]),
          limb([0, 0.22, 0], [-0.27, 0.36, 0.15], 0.02, '#79c9b4'), ...glassRose([-0.28, 0.37, 0.17], 0.17, ['#c9b2ff', '#dccdff', '#eee6ff'], [0.6, 0, 0.35]),
        ]
      : [{ shape: CRYSTAL, color: '#bfe2ff', size: [0.085, 0.15, 0.085], at: [0, top + 0.1, 0], glow: 1.2 } satisfies Piece, ...range(5).map((i) => leaf(LEAF, '#8fe0cc', top, (i / 5) * TURN, 1.1, 0.2, 0.05))]),
  ]
}

// ---------- Rainbow tree ----------

const ARCH = (radius: number) => new TorusGeometry(radius, 0.021, 6, 30, Math.PI)
const DROP = new LatheGeometry([[0, 1], [0.16, 0.6], [0.5, 0.1], [0.58, -0.2], [0.42, -0.52], [0, -0.68]].map(([x, y]) => new Vector2(x, y)), 12)

export const rainbowtree = (open: boolean): Piece[] => {
  const random = seededRandom(31)
  // One colour for every ball of leaves, from left to right.
  const crown: [Point, number, string[]][] = [
    [[-0.33, 0.68, 0.03], 0.18, ['#ff8f9f', '#ffa9b3']], [[-0.2, 0.88, 0], 0.2, ['#ffb878', '#ffcb96']], [[0, 0.98, 0], 0.22, ['#ffe27a', '#ffeb9e']],
    [[0.2, 0.88, 0], 0.2, ['#9fe39a', '#b8edb0']], [[0.33, 0.68, 0.03], 0.18, ['#8fd0ff', '#abdcff']], [[0, 0.74, 0.12], 0.2, ['#bda2ff', '#cfbaff']], [[0, 0.76, -0.18], 0.2, ['#ffb3dd', '#ffc9e7']],
  ]
  return [
    ...mist(),
    ...place([
      { shape: TRUNK, color: '#fff4ec', size: [0.09, 0.68, 0.09], at: [0, 0.33, 0], shade: 0.35 },
      limb([0, 0.4, 0], [0.26, 0.66, 0.03], 0.036, '#f7e6de'), limb([0, 0.42, 0], [-0.26, 0.66, 0.03], 0.036, '#f7e6de'),
      ...range(5).map((i): Piece => ({ shape: PILL, color: '#f3dfd6', size: [0.03, 0.045, 0.027], at: [Math.cos(i * 1.256) * 0.085, 0.025, Math.sin(i * 1.256) * 0.085], turn: [Math.sin(i * 1.256) * 1.1, 0, -Math.cos(i * 1.256) * 1.1] })),
      ...crown.flatMap(([center, radius, colors]) => leafyBall(center, radius, open ? colors : ['#d4f0d6', '#e6f7e4', colors[1]!], Math.round(radius * 270), random, 0.115)),
      ...(open ? crown.map(([center, radius, colors], i): Piece => {
        const at = new Vector3(...center).add(new Vector3(0, -radius * 0.55, radius * 0.98))
        return { shape: DROP, color: colors[0]!, size: 0.06, at: [at.x, at.y - (i % 2) * 0.03, at.z], glow: 1.3 }
      }) : []),
    ], { size: open ? 1 : 0.7 }),
    // A small rainbow over the crown, ending in two clouds.
    ...(open ? [
      ...RAINBOW.map((color, i): Piece => ({ shape: ARCH(0.52 - i * 0.034), color, at: [0, 0.9, -0.05], glow: 1.12, shade: 0.05 })),
      ...cloudlet([-0.43, 0.88, -0.03], 0.13), ...cloudlet([0.43, 0.88, -0.03], 0.13),
      ...range(6).map((i): Piece => ({ shape: MEDIUM_BALL, color: '#ffffff', size: 0.014, at: [Math.cos(i * 1.05) * 0.5, 1.2 + (i % 3) * 0.1, 0.1], glow: 1.5 })),
    ] : []),
  ]
}
