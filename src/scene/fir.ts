import { CONE, leafShape, pick, range, seededRandom, STICK, type Piece } from './bake'
import { leaf, TURN } from './plantParts'

const BOUGH = leafShape({ width: 0.4, droop: 0.55, fold: 0.22, steps: 4, point: 0.9 })
const FIR_GREENS = ['#4c9a7c', '#5aa988', '#418b70', '#69b795']
const SNOW = ['#ffffff', '#f1f7ff', '#e6f0fc']

/** The radius of a fir at a height from 0 to 1. Used to hang things on it. */
export const firRadius = (radius: number, t: number) => radius * (1 - t * 0.9)

/** A fir made of tiers of boughs. `snow` is how much of each bough is covered, 0 to 1. */
export function fir({ height, radius, tiers, snow, seed }: { height: number; radius: number; tiers: number; snow: number; seed: number }): Piece[] {
  const random = seededRandom(seed)
  const foot = height * 0.14
  const pieces: Piece[] = [
    { shape: STICK, color: '#94705a', size: [radius * 0.15, foot * 2, radius * 0.15], at: [0, foot, 0] },
    { shape: CONE, color: '#3d8168', size: [radius * 0.66, height - foot, radius * 0.66], at: [0, foot + (height - foot) / 2, 0], shade: 0.5 },
  ]
  range(tiers).forEach((tier) => {
    const t = tier / tiers
    const y = foot + (height - foot) * (t * 0.93 + 0.07)
    const reach = firRadius(radius, t)
    const count = Math.round(9 + (reach / radius) * 9)
    for (const layer of [0, 1]) {
      range(count).forEach((i) => {
        const angle = ((i + layer * 0.5 + random() * 0.3) / count) * TURN + tier
        const size = reach * (layer ? 0.82 : 1) * (0.9 + random() * 0.2)
        const tilt = -0.28 - random() * 0.12
        const from = reach * 0.1
        pieces.push({ ...leaf(BOUGH, pick(FIR_GREENS, random() * 4), y + layer * reach * 0.13, angle, tilt, size, from), shade: 0.45 })
        // A shorter bough bends down sooner, so the snow is tipped up to lie on top.
        if (random() < snow) pieces.push({ ...leaf(BOUGH, pick(SNOW, random() * 3), y + layer * reach * 0.13 + reach * 0.03, angle, tilt + 0.27, size * (0.6 + random() * 0.14), from), shade: 0.18 })
      })
    }
  })
  pieces.push(...range(6).map((i) => leaf(BOUGH, snow > 0.4 ? SNOW[i % 3]! : pick(FIR_GREENS, i), height * 0.97, (i / 6) * TURN, 0.9, radius * 0.24)))
  return pieces
}
