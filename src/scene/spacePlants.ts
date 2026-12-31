import { CylinderGeometry, TorusGeometry } from 'three'
import { BALL, CONE, LEAF, leafShape, LONG_LEAF, MEDIUM_BALL, pick, place, range, SMALL_BALL, STICK, TRUNK, type Piece } from './bake'
import { GEM } from './crystalPlants'
import { directions } from './fur'
import type { Point } from './layout'
import { bend, BROAD_LEAF, leaf, limb, RAY } from './plantParts'

/** The plants of the faraway planet. They shine. `open` is full bloom, otherwise the bud. */

const COSMIC = ['#6fd0c8', '#8fe4d4', '#5fb8c4']

/** A small star with five points that faces +z. */
export const star = (at: Point, size: number, color = '#ffe27a', turn: Point = [0, 0, 0], glow = 1.4): Piece[] => place([
  ...range(5).map((i): Piece => ({ shape: GEM, color, size: [0.26, 0.62, 0.17], at: [Math.sin(i * 1.2566) * 0.36, Math.cos(i * 1.2566) * 0.36, 0], turn: [0, 0, -i * 1.2566], glow, shade: 0.12 })), { shape: MEDIUM_BALL, color, size: [0.32, 0.32, 0.17], glow, shade: 0.1 },
], { at, size, turn })

/** A little rocket that stands on its fins. */
export const rocket = (at: Point, size: number, body: string, trim: string, turn: Point = [0, 0, 0], fire = true): Piece[] => place([
  { shape: BALL, color: body, size: [0.27, 0.62, 0.27], at: [0, 0.62, 0], shade: 0.2 }, { shape: BALL, color: trim, size: [0.165, 0.27, 0.165], at: [0, 1.03, 0] }, { shape: SMALL_BALL, color: '#ffe27a', size: 0.045, at: [0, 1.31, 0], glow: 1.3 },
  { shape: new TorusGeometry(0.105, 0.028, 6, 20), color: '#ffffff', at: [0, 0.72, 0.252], turn: [-0.08, 0, 0] }, { shape: BALL, color: '#7fdcff', size: [0.1, 0.1, 0.035], at: [0, 0.72, 0.245], glow: 1.2 },
  ...range(4).map((i): Piece => ({ shape: BALL, color: trim, size: [0.045, 0.22, 0.15], at: [Math.sin(i * 1.57 + 0.785) * 0.25, 0.2, Math.cos(i * 1.57 + 0.785) * 0.25], turn: [0, i * 1.57 + 0.785, 0] })), { shape: STICK, color: '#b9b4cc', size: [0.13, 0.1, 0.13], at: [0, 0.06, 0] },
  ...(fire ? [{ shape: CONE, color: '#ff9a3d', size: [0.12, 0.34, 0.12], at: [0, -0.16, 0], turn: [Math.PI, 0, 0], glow: 1.5 } satisfies Piece, { shape: CONE, color: '#fff0a0', size: [0.065, 0.2, 0.065], at: [0, -0.1, 0.035], turn: [Math.PI, 0, 0], glow: 1.8 } satisfies Piece] : []),
], { at, size, turn })
export const rocketbud = (open: boolean): Piece[] => [
  ...range(open ? 12 : 8).map((i): Piece => ({ ...leaf(LONG_LEAF, pick(COSMIC, i), 0.01, i * 2.4, 0.9 - (i % 3) * 0.2, open ? 0.46 : 0.34, 0.03), glow: 1.05 })),
  ...(open ? ([[0, 0.55, 0, 0.42, '#fff6f0', '#ff6f61', 0], [0.29, 0.34, 0.09, 0.29, '#fff6f0', '#5fb0ff', -0.3], [-0.29, 0.4, 0.08, 0.3, '#fff6f0', '#ffb93d', 0.3]] as const) : ([[0, 0.36, 0, 0.17, '#e8f4ea', '#ffa99f', 0]] as const)).flatMap(([x, y, z, s, body, trim, lean]): Piece[] => [
    ...bend([[0, 0, 0], [x * 0.4, y * 0.6, z * 0.4], [x, y, z]], 0.022, COSMIC[2]!), ...range(7).map((i): Piece => ({ ...leaf(RAY, pick(['#ffd45e', '#ff9f5f'], i), 0, i * 0.898, -0.1, s * 0.75, s * 0.1), at: [x + Math.cos(i * 0.898) * s * 0.1, y, z - Math.sin(i * 0.898) * s * 0.1], glow: 1.15 })), ...rocket([x, y, z], s, body, trim, [0.1, 0, lean], false),
  ]),
]

const BELT = new CylinderGeometry(1, 1, 1, 36)
/** A planet with a ring and craters. */
export const planet = (at: Point, size: number, colors: string[], ring: string | null, turn: Point = [0.35, 0, 0.3]): Piece[] => place([
  { shape: BALL, color: colors[0]!, size: 0.5, glow: 1.12, shade: 0.35 },
  // Soft belts around it.
  ...[-0.28, 0.02, 0.27].map((y, i): Piece => ({ shape: BELT, color: pick(colors, i + 1), size: [Math.sqrt(0.25 - y * y) + 0.006, 0.075 + (i % 2) * 0.04, Math.sqrt(0.25 - y * y) + 0.006], at: [0, y, 0], glow: 1.1, shade: 0.3 })),
  ...(ring ? [0.72, 0.84].map((r, i): Piece => ({ shape: new TorusGeometry(r, 0.042, 6, 44), color: i ? '#ffffff' : ring, turn: [Math.PI / 2, 0, 0], size: [1, 1, 0.35], glow: 1.2 })) : []),
], { at, size, turn })
export const planetflower = (open: boolean): Piece[] => {
  const top = open ? 0.8 : 0.5
  return [
    ...bend([[0, 0, 0], [0.03, top * 0.4, 0], [0, top - 0.1, 0]], 0.026, COSMIC[2]!), ...range(open ? 9 : 6).map((i): Piece => ({ ...leaf(BROAD_LEAF, pick(COSMIC, i), 0.05 + i * 0.035, i * 2.4, 0.45, 0.34, 0.02), glow: 1.05 })),
    ...(open
      ? [...range(10).map((i): Piece => ({ ...leaf(LEAF, pick(['#b58cff', '#d0b0ff'], i), top - 0.12, i * 0.628, 0.35, 0.33, 0.03), glow: 1.12 })), ...planet([0, top + 0.12, 0.02], 0.42, ['#ff9f6a', '#ffb98a', '#ff8a5f', '#ffd0a4'], '#ffe08f'), limb([0, 0.28, 0], [0.31, 0.46, 0.1], 0.016, COSMIC[2]!), ...planet([0.31, 0.53, 0.1], 0.23, ['#6fb8ff', '#9fd4ff', '#5f9ff0', '#b9e4ff'], null), limb([0, 0.24, 0], [-0.31, 0.42, 0.12], 0.016, COSMIC[2]!), ...planet([-0.31, 0.48, 0.12], 0.21, ['#ff8fc4', '#ffb3da', '#f574b0', '#ffd0e8'], '#e6d0ff')]
      : [...planet([0, top, 0], 0.18, ['#d9c4a9', '#e8d6bf', '#c9b094', '#f4e6d4'], null), ...range(5).map((i): Piece => ({ ...leaf(LEAF, '#b58cff', top - 0.12, i * 1.256, 0.9, 0.16, 0.03), glow: 1.1 }))]),
  ]
}

const TAIL = leafShape({ width: 0.3, droop: 0.5, fold: 0.1, steps: 7, point: 0.6 })
/** A star that pulls a long tail behind it. */
const comet = (at: Point, size: number, angle: number, tint: string[]): Piece[] => place([
  ...range(7).map((i): Piece => ({ ...leaf(TAIL, pick(tint, i), 0, Math.PI + (i - 3) * 0.13, 0.15 + (i % 2) * 0.12, 1.35 - Math.abs(i - 3) * 0.13, 0.05), glow: 1.3, shade: 0.05 })), ...star([0, 0, 0], 0.55, '#fff3b0', [0, Math.PI / 2 - 0.3, 0.2], 1.5),
], { at, size, turn: [0, angle, 0.35] })
export const cometbell = (open: boolean): Piece[] => [
  ...range(open ? 12 : 8).map((i): Piece => ({ ...leaf(LONG_LEAF, pick(COSMIC, i), 0.01, i * 2.4, 0.95 - (i % 3) * 0.2, open ? 0.48 : 0.34, 0.03), glow: 1.05 })),
  ...(open ? ([[0.06, 1.02, 0.1, 0.32, -0.6], [0.34, 0.74, 0.12, 0.25, -0.3], [-0.24, 0.84, 0.16, 0.26, -1.0], [-0.33, 0.5, 0.12, 0.2, -1.4], [0.18, 0.5, 0.31, 0.2, -0.8]] as const) : ([[0, 0.54, 0, 0.12, -0.6], [0.16, 0.42, 0.06, 0.09, -0.4]] as const)).flatMap(([x, y, z, s, a], i): Piece[] => [
    ...bend([[0, 0, 0], [x * 0.3, y * 0.6, z * 0.3], [x, y, z]], 0.016, COSMIC[2]!), ...comet([x, y, z], s, a, pick([['#8fd9ff', '#c4ecff'], ['#b79fff', '#d9ccff'], ['#ff9fd8', '#ffcdea']], i)),
  ]),
]

export const galaxytree = (open: boolean): Piece[] => place([
  { shape: TRUNK, color: '#6f5fae', size: [0.085, 0.66, 0.085], at: [0, 0.33, 0], shade: 0.3 }, ...range(6).map((i): Piece => ({ shape: MEDIUM_BALL, color: '#5f4f9c', size: [0.05, 0.03, 0.035], at: [Math.cos(i * 1.05) * 0.1, 0.02, Math.sin(i * 1.05) * 0.1], turn: [0, -i * 1.05, 0] })), limb([0, 0.42, 0], [0.24, 0.68, 0.03], 0.034, '#6f5fae'), limb([0, 0.45, 0], [-0.24, 0.7, 0.03], 0.034, '#6f5fae'),
  ...(open
    ? [
        // Two arms of stars turn around a bright middle.
        { shape: BALL, color: '#5a45a8', size: [0.27, 0.24, 0.25], at: [0, 0.9, 0], glow: 1.05 } satisfies Piece, ...directions(60).map((out, i): Piece => ({ shape: SMALL_BALL, color: pick(['#8f74e8', '#6f8fff', '#c48fff', '#ffffff'], i), size: 0.02 + (i % 4) * 0.009, at: [out.x * 0.275, 0.9 + out.y * 0.245, out.z * 0.255], glow: 1.35 })),
        ...place(range(2).flatMap((arm) => range(26).map((i): Piece => { const t = i / 25; const a = arm * Math.PI + t * 3.7; const r = 0.27 + t * 0.25; return { shape: MEDIUM_BALL, color: pick(arm ? ['#ff9fe0', '#ffc4ee', '#ffffff'] : ['#7fd8ff', '#b5e9ff', '#ffffff'], i), size: 0.05 * (1 - t * 0.7), at: [Math.cos(a) * r, Math.sin(i * 2.4) * 0.015, Math.sin(a) * r], glow: 1.4 } })), { at: [0, 0.9, 0], turn: [0.45, 0, 0.18] }),
        ...star([0, 1.24, 0], 0.16), ...star([0.3, 0.68, 0.12], 0.085, '#ffd0f0'), ...star([-0.3, 0.7, 0.12], 0.085, '#c4f0ff'), ...star([0.02, 0.62, 0.27], 0.07),
      ]
    : [[0, 0.84, 0, 0.17], [0.23, 0.72, 0.03, 0.12], [-0.23, 0.74, 0.03, 0.12]].flatMap(([x, y, z, s]): Piece[] => [{ shape: BALL, color: '#7f6fc4', size: s!, at: [x!, y!, z!] }, ...directions(16).map((out, i): Piece => ({ shape: SMALL_BALL, color: pick(['#c4b5ff', '#ffffff'], i), size: 0.016, at: [x! + out.x * s!, y! + out.y * s!, z! + out.z * s!], glow: 1.3 }))])),
], { size: open ? 1 : 0.8 })
