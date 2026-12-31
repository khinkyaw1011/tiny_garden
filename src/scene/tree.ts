import { leafyBall, pick, PILL, place, range, seededRandom, SMALL_BALL, THIN_STICK, TRUNK, type Piece } from './bake'
import { onCircle, type Point } from './layout'

/** Trees and bushes that several islands share, each in its own colours. */

const BARK = ['#b48562', '#a67856', '#c0926d']

/** A round, leafy tree. `glow` makes the fruit shine. */
export function tree(leaves: string[], extras: string, seed: number, bark = BARK, glow?: number): Piece[] {
  const random = seededRandom(seed)
  const crown: [Point, number][] = [
    [[0, 1.75, 0], 0.66], [[0.5, 1.5, 0.16], 0.47], [[-0.5, 1.54, 0.12], 0.48],
    [[0.1, 1.45, 0.45], 0.45], [[-0.05, 1.5, -0.45], 0.46], [[0.12, 2.25, 0], 0.44], [[-0.28, 2.08, 0.2], 0.36],
  ]
  return [
    { shape: TRUNK, color: bark[0]!, size: [0.2, 1.4, 0.2], at: [0, 0.68, 0] },
    { shape: THIN_STICK, color: bark[1]!, size: [0.07, 0.6, 0.07], at: [0.22, 1.12, 0.05], turn: [0, 0, -0.75] },
    { shape: THIN_STICK, color: bark[1]!, size: [0.07, 0.6, 0.07], at: [-0.22, 1.14, 0.05], turn: [0, 0, 0.75] },
    ...range(6).map((i): Piece => ({ shape: PILL, color: pick(bark, i), size: [0.07, 0.09, 0.06], at: onCircle(i * 1.05, 0.2, 0.05), turn: [Math.cos(i * 1.05) * 1.1, 0, -Math.sin(i * 1.05) * 1.1] })),
    ...range(9).map((i): Piece => ({ shape: PILL, color: pick(bark, i + 1), size: [0.024, 0.07, 0.02], at: onCircle(i * 2.4, 0.165, 0.3 + (i % 5) * 0.14) })),
    ...crown.flatMap(([center, radius]) => leafyBall(center, radius, leaves, Math.round(radius * 230), random, 0.23)),
    ...range(16).map((i): Piece => {
      const [center, radius] = pick(crown, i)
      const angle = random() * Math.PI * 2
      return { shape: SMALL_BALL, color: extras, glow, size: 0.062, at: [center[0] + Math.cos(angle) * radius, center[1] - 0.05 + random() * 0.2, center[2] + Math.abs(Math.sin(angle)) * radius * 1.02] }
    }),
  ]
}

const BUSH = ['#6fb866', '#86ca73', '#9bd883']
export function bush(at: Point, size: number, berries: string, seed: number, leaves = BUSH, glow?: number): Piece[] {
  const random = seededRandom(seed)
  return place(
    [
      ...leafyBall([0, 0.27, 0], 0.4, leaves, 70, random, 0.2),
      ...leafyBall([0.36, 0.2, 0.1], 0.3, leaves, 48, random, 0.18),
      ...leafyBall([-0.34, 0.21, 0.08], 0.31, leaves, 48, random, 0.18),
      ...range(12).map((i): Piece => ({ shape: SMALL_BALL, color: berries, glow, size: 0.045, at: [-0.5 + i * 0.09, 0.28 + random() * 0.25, 0.3 + random() * 0.12] })),
    ],
    { at, size, turn: [0, seed, 0] },
  )
}
