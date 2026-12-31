import { Vector3, type BufferGeometry } from 'three'
import { leafShape, THIN_STICK, type Piece } from './bake'
import type { Point } from './layout'

/** Leaves and stems that several plants share. */

export const GREENS = ['#62b356', '#78c266', '#8ed079']
export const STEM = '#6ab35a'
export const TURN = Math.PI * 2

export const PETAL = leafShape({ width: 0.72, droop: 0.55, fold: 0.05, steps: 6, point: 1.3 })
export const RAY = leafShape({ width: 0.34, droop: 0.2, fold: 0.12, steps: 4, point: 1.2 })
export const BROAD_LEAF = leafShape({ width: 0.95, droop: 0.4, fold: 0.18, steps: 6, point: 0.8 })

/** A leaf or petal at `angle` around the stem, `from` the middle. `tilt` lifts its tip. */
export const leaf = (shape: BufferGeometry, color: string, y: number, angle: number, tilt: number, size: number, from = 0): Piece => ({
  shape,
  color,
  at: [Math.cos(angle) * from, y, -Math.sin(angle) * from],
  turn: [0, angle, tilt],
  size,
})

/** A round stick between two points. */
export function limb(from: Point, to: Point, radius: number, color: string): Piece {
  const a = new Vector3(...from)
  const b = new Vector3(...to)
  const side = b.clone().sub(a)
  const flat = Math.hypot(side.x, side.z)
  return {
    shape: THIN_STICK,
    color,
    at: a.clone().add(b).multiplyScalar(0.5).toArray(),
    size: [radius, side.length() * 1.06, radius],
    // Lean by the slope around z, then swing to the right heading around y.
    turn: [0, -Math.atan2(side.z, side.x), -Math.atan2(flat, side.y)],
  }
}

/** A bent stem through several points. */
export function bend(points: Point[], radius: number, color: string): Piece[] {
  return points.slice(1).map((point, i) => limb(points[i]!, point, radius * (1 - i * 0.08), color))
}
