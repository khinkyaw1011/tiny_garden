import { BALL, LEAF, LONG_LEAF, MEDIUM_BALL, pick, place, range, SMALL_BALL, STICK, type Piece } from './bake'
import { crownOf, ON_CROWN, youngTree } from './farmPlants'
import { directions } from './fur'
import type { Point } from './layout'
import { bend, BROAD_LEAF, leaf, limb, PETAL, TURN } from './plantParts'

/** The plants of the blossom garden. `open` is full bloom, otherwise the bud. */

/** One bamboo cane with rings and leaves. */
export const cane = ([x, y, z]: Point, height: number, radius: number, seed: number, greens = ['#8cc45f', '#a3d474', '#7ab652']): Piece[] => {
  const joints = Math.max(3, Math.round(height / (radius * 6)))
  return [
    ...range(joints).flatMap((i): Piece[] => [
      { shape: STICK, color: pick(greens, i + seed), size: [radius * (1 - i * 0.03), height / joints, radius * (1 - i * 0.03)], at: [x, y + (i + 0.5) * (height / joints), z] },
      { shape: STICK, color: '#d9eaa8', size: [radius * 1.18, radius * 0.4, radius * 1.18], at: [x, y + (i + 1) * (height / joints), z] },
    ]),
    ...range(joints * 2).map((i): Piece => ({ ...leaf(LONG_LEAF, pick(['#6fbf5f', '#8dd078', '#5aad52'], i), 0, i * 2.4 + seed, i % 2 ? 0.35 : 0.75, radius * 9), at: [x, y + height * (0.45 + (i / (joints * 2)) * 0.56), z] })),
  ]
}
export const bamboo = (open: boolean): Piece[] => [
  ...(open ? ([[0, 0, 1.12, 0.05], [0.2, 0.1, 0.92, 0.042], [-0.2, 0.08, 0.99, 0.044], [0.07, -0.2, 1.05, 0.04], [-0.14, -0.15, 0.78, 0.036], [0.26, -0.1, 0.66, 0.034]] as const) : ([[0, 0, 0.62, 0.044], [0.17, 0.09, 0.44, 0.036], [-0.16, 0.07, 0.5, 0.036]] as const)).flatMap(([x, z, h, r], i) => cane([x, 0, z], h, r, i)),
  // Fresh shoots at the foot, and small white flowers.
  ...range(3).map((i): Piece => ({ shape: MEDIUM_BALL, color: pick(['#c9a66a', '#d9bd84'], i), size: [0.04, 0.09, 0.04], at: [Math.cos(i * 2.1 + 0.7) * 0.32, 0.05, Math.sin(i * 2.1 + 0.7) * 0.3] })),
  ...(open ? range(9).flatMap((i): Piece[] => { const at: Point = [Math.cos(i * 2.4) * 0.27, 0.55 + (i % 5) * 0.12, Math.sin(i * 2.4) * 0.2 + 0.08]; return [...range(4).map((n) => ({ ...leaf(PETAL, '#fff4c9', 0, n * 1.57, 0.3, 0.075), at })), { shape: SMALL_BALL, color: '#ffc94a', size: 0.018, at: [at[0], at[1] + 0.015, at[2]] }] }) : []),
]

/** A lotus flower that opens upwards. */
export const lotusFlower = (at: Point, size: number, tints = ['#ff9fc4', '#ffb9d4', '#ffd3e4']): Piece[] => place([
  ...range(3).flatMap((ring) => range(9 - ring).map((i) => leaf(PETAL, pick(tints, ring), ring * 0.05, (i + ring / 2) * (TURN / (9 - ring)), 0.35 + ring * 0.42, 0.62 - ring * 0.09, 0.05))),
  { shape: STICK, color: '#ffe07a', size: [0.14, 0.14, 0.14], at: [0, 0.16, 0] }, ...range(12).map((i): Piece => ({ shape: SMALL_BALL, color: '#ffb52e', size: 0.03, at: [Math.cos(i * 0.524) * 0.17, 0.25, Math.sin(i * 0.524) * 0.17] })),
], { at, size })
export const lotus = (open: boolean): Piece[] => [
  // A small pond in the soil.
  { shape: STICK, color: '#5fc4cf', size: [0.44, 0.03, 0.42], at: [0, 0.012, 0], glow: 1.05 }, { shape: STICK, color: '#93e2de', size: [0.3, 0.036, 0.28], at: [0, 0.012, 0], glow: 1.05 },
  ...range(18).map((i): Piece => ({ shape: MEDIUM_BALL, color: pick(['#d8cfc8', '#c4bab6', '#e6dfd6'], i), size: [0.05, 0.035, 0.044], at: [Math.cos(i * 0.349) * 0.45, 0.025, Math.sin(i * 0.349) * 0.43] })),
  ...(open ? ([[0.24, 0.16, 0.16], [-0.26, 0.1, 0.15], [0.05, -0.28, 0.15], [-0.08, 0.31, 0.11]] as const) : ([[0.2, 0.14, 0.12], [-0.22, 0.05, 0.12]] as const)).flatMap(([x, z, r], i): Piece[] => [{ shape: STICK, color: pick(['#6fc07a', '#86cf8a'], i), size: [r, 0.014, r], at: [x, 0.04, z] }, ...range(6).map((n) => limb([x, 0.049, z], [x + Math.cos(n * 1.05 + i) * r * 0.85, 0.049, z + Math.sin(n * 1.05 + i) * r * 0.85], 0.004, '#a9e0a0'))]),
  ...(open
    ? [...bend([[0, 0, 0], [0.02, 0.24, 0], [0, 0.46, 0.03]], 0.024, '#79c07f'), ...lotusFlower([0, 0.45, 0.03], 0.62), ...bend([[0.1, 0, 0.1], [0.24, 0.17, 0.18], [0.27, 0.27, 0.2]], 0.017, '#79c07f'), ...lotusFlower([0.27, 0.26, 0.2], 0.32, ['#ffc4dc', '#ffd8e8', '#ffeaf3']), ...bend([[-0.1, 0, 0.05], [-0.25, 0.2, 0.08], [-0.29, 0.34, 0.1]], 0.017, '#79c07f'), ...lotusFlower([-0.29, 0.33, 0.1], 0.3, ['#ffffff', '#fff3f8', '#ffe6f0'])]
    : [...bend([[0, 0, 0], [0.02, 0.2, 0], [0, 0.36, 0]], 0.022, '#79c07f'), { shape: BALL, color: '#ffa9c9', size: [0.085, 0.14, 0.085], at: [0, 0.47, 0] } satisfies Piece, ...range(5).map((i) => leaf(LEAF, '#8ed79a', 0.36, i * 1.256, 1.2, 0.17, 0.04))]),
]

/** A ball of many soft petals. */
export const puffFlower = (at: Point, size: number, tints: string[], turn: Point = [0.4, 0, 0]): Piece[] => place([
  { shape: BALL, color: tints[0]!, size: 0.5, at: [0, 0.3, 0] },
  ...directions(58).filter((out) => out.y > -0.45).map((out, i): Piece => ({ ...leaf(PETAL, pick(tints, i), 0.3 + out.y * 0.34, -Math.atan2(out.z, out.x), 0.55 + out.y * 0.75, 0.56, 0.3 * Math.hypot(out.x, out.z)), shade: 0.4 })),
  ...range(7).map((i): Piece => ({ shape: SMALL_BALL, color: '#ffe07a', size: 0.05, at: [Math.cos(i * 2.4) * 0.09, 0.86, Math.sin(i * 2.4) * 0.09] })),
], { at, size, turn })
export const peony = (open: boolean): Piece[] => {
  const top = open ? 0.6 : 0.42
  return [
    ...bend([[0, 0, 0], [0.03, top * 0.5, 0], [0, top, 0.02]], 0.03, '#6fb368'), ...range(open ? 13 : 8).map((i) => leaf(i % 2 ? BROAD_LEAF : LEAF, pick(['#5fae5c', '#74c06c', '#89cd7f'], i), 0.06 + i * 0.03, i * 2.4, 0.42, 0.4 - i * 0.012, 0.02)),
    ...(open
      ? [...puffFlower([0, top - 0.06, 0.04], 0.36, ['#ff7fa9', '#ff9dbd', '#ffb8d0']), limb([0, 0.25, 0], [0.29, 0.42, 0.12], 0.02, '#6fb368'), ...puffFlower([0.29, 0.38, 0.13], 0.23, ['#ffd0e0', '#ffe2ec', '#fff2f6'], [0.5, 0, -0.35]), limb([0, 0.22, 0], [-0.28, 0.36, 0.14], 0.02, '#6fb368'), ...puffFlower([-0.28, 0.32, 0.15], 0.22, ['#e8588a', '#f5749e', '#ff93b6'], [0.5, 0, 0.35])]
      : [{ shape: BALL, color: '#f77fa8', size: 0.115, at: [0, top + 0.07, 0.02] } satisfies Piece, ...range(6).map((i) => leaf(LEAF, '#7cc46f', top, i * 1.05, 1.0, 0.17, 0.04))]),
  ]
}

export const cherrytree = (open: boolean): Piece[] => place([
  ...youngTree('#8a6258'), ...crownOf(open ? ['#ffb9d2', '#ffcbe0', '#ffdcea', '#ffa9c7'] : ['#c9e09a', '#dcebb4', '#ffd3e2'], 61, 0.115),
  ...ON_CROWN.flatMap((at): Piece[] => [...range(5).map((n) => ({ ...leaf(PETAL, open ? '#fff2f7' : '#ffb9d2', 0, n * TURN / 5, 0.35, open ? 0.105 : 0.07), at })), { shape: SMALL_BALL, color: '#ff7fa6', size: 0.022, at: [at[0], at[1] + 0.02, at[2] + 0.01] }]),
  // Petals that already lie on the soil.
  ...(open ? range(14).map((i): Piece => ({ ...leaf(PETAL, pick(['#ffc4da', '#ffdfeb'], i), 0.02, i, 0.02, 0.07), at: [Math.cos(i * 2.4) * (0.16 + (i % 5) * 0.07), 0.02, Math.sin(i * 2.4) * (0.16 + (i % 5) * 0.07)] })) : []),
], { size: open ? 1.02 : 0.72 })
