import { Vector3 } from 'three'
import { BALL, leafShape, pick, pointing, range, SMALL_BALL, type Piece } from './bake'
import type { Point } from './layout'
import { limb } from './plantParts'

const LEAFLET = leafShape({ width: 0.2, droop: 0.3, fold: 0.25, steps: 3, point: 0.8 })
const FROND_GREENS = ['#4fae6a', '#64bf74', '#7bcf82', '#58b56d']
const SIDES = [-1, 1]

/** One feathery leaf that arches out of the top of a palm. */
function frond(from: Point, angle: number, length: number, lift: number, leaflets: number, tone: number): Piece[] {
  const out = new Vector3(Math.cos(angle), 0, -Math.sin(angle))
  const across = new Vector3(-out.z, 0, out.x)
  const spot = (t: number) =>
    new Vector3(...from).addScaledVector(out, length * t * (1 - t * 0.12)).add(new Vector3(0, length * (lift * t - 0.95 * t * t), 0))
  const steps = 6
  return [
    ...range(steps).map((i) => limb(spot(i / steps).toArray(), spot((i + 1) / steps).toArray(), length * 0.022 * (1.15 - i / steps), '#8cc06b')),
    ...range(leaflets).flatMap((i) => {
      const t = 0.14 + (i / (leaflets - 1)) * 0.86
      const along = spot(Math.min(1, t + 0.02)).sub(spot(t - 0.02)).normalize()
      return SIDES.map((side): Piece => ({
        shape: LEAFLET,
        color: pick(FROND_GREENS, i + tone),
        at: spot(t).toArray(),
        turn: pointing(along.clone().multiplyScalar(0.45 + t * 0.7).addScaledVector(across, side).add(new Vector3(0, -0.28 - t * 0.25, 0))),
        size: length * (0.2 + 0.26 * Math.sin(Math.PI * (0.18 + t * 0.72))),
        shade: 0.32,
      }))
    }),
  ]
}

export function palm({ height, lean, radius, fronds, length, leaflets, nuts }: {
  height: number
  /** How far the top is to the side of the foot. */
  lean: number
  radius: number
  fronds: number
  length: number
  leaflets: number
  nuts: number
}): Piece[] {
  const spot = (t: number): Point => [lean * t * t, height * t, 0]
  const top = spot(1)
  const rings = Math.max(6, Math.round(height * 7))
  return [
    // Every ring is a little wider at the top, like the scars of old leaves.
    ...range(rings).map((i) => limb(spot((i + 1) / rings), spot(i / rings), radius * (1.12 - (i / rings) * 0.4), pick(['#c9a178', '#bb9169', '#d3ae86'], i))),
    { shape: BALL, color: '#8cc06b', size: radius * 1.25, at: top },
    ...range(fronds).flatMap((i) => frond([top[0], top[1] + radius * 0.6, top[2]], i * 2.39996, length * (0.92 + (i % 3) * 0.08), i < fronds * 0.35 ? 1.25 : 0.72, leaflets, i)),
    ...range(nuts).flatMap((i): Piece[] => {
      const angle = 0.6 + (i / Math.max(1, nuts)) * Math.PI * 2
      const at: Point = [top[0] + Math.cos(angle) * radius * 1.7, top[1] - radius * 0.75, Math.sin(angle) * radius * 1.7]
      return [
        { shape: BALL, color: pick(['#a5714a', '#94623f'], i), size: [radius * 1.15, radius * 1.25, radius * 1.15], at },
        ...range(3).map((n): Piece => ({ shape: SMALL_BALL, color: '#5f3d2a', size: radius * 0.17, at: [at[0] + Math.cos(angle + (n - 1) * 0.3) * radius * 1.1, at[1] - radius * 0.25 + (n === 1 ? radius * 0.38 : 0), at[2] + Math.sin(angle + (n - 1) * 0.3) * radius * 1.1] })),
      ]
    }),
  ]
}
