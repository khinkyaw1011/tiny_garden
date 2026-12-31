import { CatmullRomCurve3, ConeGeometry, ExtrudeGeometry, Shape, SphereGeometry, TorusGeometry, TubeGeometry, Vector3 } from 'three'
import { bake, BALL, MEDIUM_BALL, pick, PILL, range, THIN_STICK, type Piece } from './bake'
import { FUR_BALL, quill } from './fur'
import type { Point } from './layout'

/** Faces and other small parts that many animals share. */

export const INK = '#3b3038'
export const PINK = '#f7a8b4'
export const BLUSH = '#ffb3b8'
export const SIDES = [-1, 1] as const

export const ball = (color: string, size: number | Point, at: Point, turn?: Point): Piece => ({ shape: FUR_BALL, color, size, at, turn, shade: 0.2 })
const TUFT = new SphereGeometry(1, 9, 6)
/** A simpler ball, for woolly parts that are made of many. The fur hides its corners. */
export const tuft = (color: string, size: number | Point, at: Point, turn?: Point): Piece => ({ ...ball(color, size, at, turn), shape: TUFT })
export const dot = (color: string, size: number | Point, at: Point, turn?: Point): Piece => ({ shape: BALL, color, size, at, turn, shade: 0.12 })
/** Like `dot`, for small ones that come in rows. */
export const bead = (color: string, size: number | Point, at: Point, turn?: Point): Piece => ({ ...dot(color, size, at, turn), shape: MEDIUM_BALL })
export const both = (make: (side: number) => Piece | Piece[]) => SIDES.flatMap((side) => make(side))

export const tube = (color: string, points: Point[], radius: number): Piece => ({
  shape: new TubeGeometry(path(points), 16, radius, 6),
  color,
  shade: 0.2,
})

/** A pointed ear that stands on the origin. */
export const EAR = new ConeGeometry(1, 1, 12, 4).translate(0, 0.5, 0)
/** Short hair inside the ear, where the skin shows. */
export const earHair = (_: Vector3, out: Vector3) => (out.z > 0.5 ? 0.2 : 1)
/** A smooth line through the points. */
export const path = (points: Point[]) => new CatmullRomCurve3(points.map((p) => new Vector3(...p)))

/** A dark or pale band around a soft shape, for striped animals. `z` runs from -1 to 1 along the body. */
export const band = (color: string, [x, y, depth]: Point, at: Point, z: number, width: number, make = ball): Piece => {
  const ring = Math.sqrt(1 - z * z)
  return make(color, [x * ring + 0.007, y * ring + 0.007, width], [at[0], at[1], at[2] + z * depth])
}

/** Dot eyes with two small lights in them. Built around y = 0, so they can blink. */
export const eyes = (x: number, z: number, size: number) =>
  bake(both((side) => [
    dot(INK, [size, size * 1.15, size * 0.62], [side * x, 0, z], [0, side * 0.35, 0]),
    dot('#ffffff', size * 0.3, [side * x + size * 0.28, size * 0.42, z + size * 0.55]),
    dot('#ffffff', size * 0.15, [side * x - size * 0.3, -size * 0.38, z + size * 0.52]),
  ]))

export const SMILE = new TorusGeometry(1, 0.2, 6, 12, Math.PI)
/** The little "w" under the nose. */
export const mouth = (y: number, z: number, size: number): Piece[] =>
  both((side) => ({ shape: SMILE, color: '#8a5f63', size, at: [side * size * 0.95, y, z], turn: [0.25, 0, Math.PI] }))

/** A wide smile that lies on the front of one or more round shapes. */
export const grin = (color: string, width: number, y: number, rise: number, radius: number, balls: { size: Point; at: Point }[]): Piece =>
  tube(color, range(11).map((i): Point => {
    const x = (i / 5 - 1) * width
    const up = y + rise * (i / 5 - 1) ** 2
    const front = balls.map(({ size, at }) => at[2] + size[2] * Math.sqrt(Math.max(0, 1 - ((x - at[0]) / size[0]) ** 2 - ((up - at[1]) / size[1]) ** 2)))
    return [x, up, Math.max(...front)]
  }), radius)

export const whiskers = (x: number, y: number, z: number, length: number): Piece[] =>
  both((side) => [-0.22, 0, 0.22].map((tilt): Piece => ({
    shape: THIN_STICK, color: '#fffaf4', size: [0.0032, length, 0.0032],
    at: [side * (x + length * 0.42), y + tilt * length * 0.5, z], turn: [0, side * 0.35, side * (-Math.PI / 2 + tilt)],
  })))

export const blush = (x: number, y: number, z: number, size: number): Piece[] =>
  both((side) => dot(BLUSH, [size, size * 0.6, size * 0.4], [side * x, y, z], [0, side * 0.6, 0]))

function wing(side: number, long: string[], middle: string[], short: string[]) {
  const pieces: Piece[] = []
  const heading = side > 0 ? 0 : Math.PI
  // Feathers fan out from the shoulder: outward at the tip, backward near the body.
  const row = (count: number, length: number, colors: string[], lift: number, reach: number, spread: number) =>
    range(count).forEach((i) => {
      const t = i / (count - 1)
      pieces.push(quill(pick(colors, i), [side * (0.015 + t * reach), lift, 0.035 - t * 0.02], [0, heading + side * (1.45 - t * spread), 0], length * (0.72 + t * 0.38), 0.72))
    })
  row(9, 0.235, long, 0, 0.1, 1.2)
  for (const layer of SIDES) {
    row(8, 0.16, middle, layer * 0.008, 0.095, 1.2)
    row(7, 0.095, short, layer * 0.015, 0.09, 1.2)
  }
  pieces.push({ shape: PILL, color: middle[0]!, size: [0.02, 0.032, 0.02], at: [side * 0.06, 0, 0.035], turn: [0, 0, Math.PI / 2] })
  return bake(pieces)
}

/** A left and a right wing, with three rows of feathers from long to short. */
export const birdWings = (long: string[], middle: string[], short: string[]) =>
  [wing(-1, long, middle, short), wing(1, long, middle, short)] as const

/** A wing of thin skin between long fingers. It stands upright, and the shoulder is the origin. */
function skinWing(side: number, skin: string, bone: string) {
  const outline = new Shape()
  outline.moveTo(0, 0.02)
  outline.quadraticCurveTo(0.08, 0.17, 0.27, 0.23)
  outline.quadraticCurveTo(0.27, 0.12, 0.35, 0.06)
  outline.quadraticCurveTo(0.27, 0.04, 0.27, -0.06)
  outline.quadraticCurveTo(0.19, -0.03, 0.15, -0.12)
  outline.quadraticCurveTo(0.08, -0.06, 0, -0.08)
  outline.closePath()
  const shape = new ExtrudeGeometry(outline, { depth: 0.008, bevelEnabled: true, bevelSize: 0.005, bevelThickness: 0.004, bevelSegments: 1, curveSegments: 8 })
  const finger = (x: number, y: number, up: number) => [
    tube(bone, [[0, 0, 0.004], [side * x * 0.5, y * 0.5 + up, 0.004], [side * x, y, 0.004]], 0.0125),
    dot(bone, 0.0145, [side * x, y, 0.004]),
  ]
  return bake([
    // The left wing is the same shape turned around, so its faces stay the right way out.
    { shape, color: skin, at: [0, 0, side > 0 ? 0 : 0.008], turn: [0, side > 0 ? 0 : Math.PI, 0], shade: 0.15 },
    ...finger(0.27, 0.23, 0.045), ...finger(0.35, 0.06, 0.035), ...finger(0.27, -0.06, 0.02), ...finger(0.15, -0.12, 0.01),
  ])
}

export const skinWings = (skin: string, bone: string) => [skinWing(-1, skin, bone), skinWing(1, skin, bone)] as const

/** Thin legs with three toes each. */
export const birdLegs = (x: number, height: number, color: string, z = 0.02): Piece[] =>
  both((side) => [
    { shape: THIN_STICK, color, size: [0.0145, height, 0.0145], at: [side * x, height / 2 + 0.012, z] } satisfies Piece,
    ...[-0.5, 0, 0.5].map((angle): Piece => ({ shape: PILL, color, size: [0.0125, 0.02, 0.011], at: [side * x + Math.sin(angle) * 0.037, 0.013, z + Math.cos(angle) * 0.037], turn: [Math.PI / 2, 0, -angle] })),
  ])
