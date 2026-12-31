import { GAME } from '../game/config'

/** Shared measurements, so the plots, fence and animal paths always line up. */
export const WATER_LEVEL = -0.42

/** Distance from the middle to the water's edge. It wobbles, so the beach looks natural. */
export const shoreRadius = (angle: number) =>
  7.5 + 0.22 * Math.sin(3 * angle + 0.8) + 0.15 * Math.sin(5 * angle + 2) + 0.07 * Math.sin(9 * angle)

/** The same curve for the water shader. Keep both in step. */
export const SHORE_GLSL = /* glsl */ `
  float shoreRadius(float a) {
    return 7.5 + 0.22 * sin(3.0 * a + 0.8) + 0.15 * sin(5.0 * a + 2.0) + 0.07 * sin(9.0 * a);
  }
`
export const FENCE_RADIUS = 5.75
/** Half the width of the gap in the fence, in radians. The gap faces the camera. */
export const GATE_HALF_ANGLE = 0.2

export const PLOT_SIZE = 1.2
export const PLOT_SPACING = 1.7
const PLOTS_CENTER_Z = 0.75
const COLUMNS = Math.sqrt(GAME.plotCount)

export type Point = [x: number, y: number, z: number]

export function plotPosition(index: number): Point {
  const column = (index % COLUMNS) - (COLUMNS - 1) / 2
  const row = Math.floor(index / COLUMNS) - (COLUMNS - 1) / 2
  return [column * PLOT_SPACING, 0, row * PLOT_SPACING + PLOTS_CENTER_Z]
}

/** A spot on a circle around the middle. Angle 0 is the gate. */
export const onCircle = (angle: number, radius: number, y = 0): Point => [
  Math.sin(angle) * radius,
  y,
  Math.cos(angle) * radius,
]

/** Whether grass and flowers may grow here, or something else already stands on this spot. */
export function isOpenGrass(x: number, z: number, margin = 0): boolean {
  if (Math.abs(x) < 1.35 + margin && z < -2.45 + margin && z > -4.75 - margin) return false // house
  if (Math.abs(x) < 0.42 + margin && z > 3.2) return false // path
  for (let i = 0; i < GAME.plotCount; i++) {
    const [px, , pz] = plotPosition(i)
    const reach = PLOT_SIZE / 2 + 0.1 + margin
    if (Math.abs(x - px) < reach && Math.abs(z - pz) < reach) return false
  }
  return true
}
