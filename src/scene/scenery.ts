import { BALL, box, pick, range, seededRandom, STICK, type Piece } from './bake'
import { rocks } from './common'
import { onCircle, shoreRadius, WATER_LEVEL, type Point } from './layout'

/** Small scenery that the later islands share, each in its own colours. */

/** Round stones from the plots to the gate. */
export function stonePath(colors: string[], top?: string): Piece[] {
  const random = seededRandom(41)
  return range(9).flatMap((i): Piece[] => {
    const at: Point = [(i % 2 ? 0.13 : -0.13) + (random() - 0.5) * 0.06, 0.008, 3.62 + i * 0.34]
    const size = 0.19 + random() * 0.04
    return [
      { shape: STICK, color: pick(colors, i), size: [size * 1.15, 0.05, size], at, turn: [0, random() * 3, 0] },
      ...(top ? [{ shape: BALL, color: top, size: [size * 0.95, 0.022, size * 0.82], at: [at[0], 0.032, at[2]], shade: 0.05 } satisfies Piece] : []),
    ]
  })
}

/** Boards from the plots to the gate. */
export function boardPath(colors: string[]): Piece[] {
  const random = seededRandom(43)
  return range(12).map((i) => box([0.78, 0.04, 0.19], pick(colors, random() * 3), [(random() - 0.5) * 0.05, 0.012, 3.55 + i * 0.245], [0, (random() - 0.5) * 0.09, 0], 0.016))
}

/** Something small every few steps along the water's edge. The gate stays free. */
export function alongShore(count: number, make: (at: Point, i: number) => Piece[], inland = 0.45): Piece[] {
  const random = seededRandom(29)
  return range(count).flatMap((i) => {
    const angle = 0.35 + (i / count) * (Math.PI * 2 - 0.7)
    return make(onCircle(angle, shoreRadius(angle) - inland - random() * 0.3, -0.24), i)
  })
}

/** Heaps of rock that stand in the shallow water. */
export const shoreRocks = (colors: string[]): Piece[] =>
  ([[0.8, 1.2], [1.9, 1], [2.75, 1.4], [3.9, 1.1], [4.75, 1.3]] as const).flatMap(([angle, size]) =>
    rocks(onCircle(angle, shoreRadius(angle) + 0.12, WATER_LEVEL - 0.05), size, Math.round(angle * 10), colors))
