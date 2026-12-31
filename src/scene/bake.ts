import {
  BufferAttribute,
  BufferGeometry,
  CapsuleGeometry,
  Color,
  ConeGeometry,
  CylinderGeometry,
  Euler,
  Float32BufferAttribute,
  Matrix4,
  MeshStandardMaterial,
  DoubleSide,
  Quaternion,
  SphereGeometry,
  Vector3,
} from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import type { Point } from './layout'

/**
 * Detailed models are written as lists of small coloured pieces, then baked
 * into one shape. A house with hundreds of pieces costs a single draw call.
 */
export interface Piece {
  shape: BufferGeometry
  color: string
  at?: Point
  turn?: Point | Quaternion
  size?: number | Point
  /** How much darker the underside is, 0 to 1. Fakes soft light from the sky. */
  shade?: number
  /** Lights the whole piece as if it faced this way. Makes a crown of leaves look soft and round. */
  facing?: Vector3
  /** Makes the colour this many times brighter, so it seems to shine at night. */
  glow?: number
}

/** The one material shared by everything that is baked. */
export const bakedMaterial = new MeshStandardMaterial({
  vertexColors: true,
  roughness: 0.78,
  side: DoubleSide,
})

const euler = new Euler()

/** Clouds and smoke glow a little, so they stay white underneath. */
export const cloudMaterial = new MeshStandardMaterial({
  color: '#ffffff',
  emissive: '#dcebf5',
  emissiveIntensity: 0.55,
  roughness: 1,
  envMapIntensity: 0.3,
})

function matrixOf({ at = [0, 0, 0], turn = [0, 0, 0], size = 1 }: Pick<Piece, 'at' | 'turn' | 'size'>) {
  const rotation = turn instanceof Quaternion ? turn : new Quaternion().setFromEuler(euler.set(...turn))
  const scale = typeof size === 'number' ? new Vector3(size, size, size) : new Vector3(...size)
  return new Matrix4().compose(new Vector3(...at), rotation, scale)
}

type Baked = BufferGeometry

export function bake(pieces: Piece[]): Baked {
  const tint = new Color()
  const parts = pieces.map((piece) => {
    const source = piece.shape
    const part = source.index ? source.toNonIndexed() : source.clone()
    for (const name of Object.keys(part.attributes)) {
      if (name !== 'position' && name !== 'normal' && name !== 'color') part.deleteAttribute(name)
    }
    part.applyMatrix4(matrixOf(piece))

    const normal = part.getAttribute('normal')
    if (piece.facing) {
      const { x, y, z } = piece.facing
      for (let i = 0; i < normal.count; i++) {
        const mixed = new Vector3().fromBufferAttribute(normal, i).multiplyScalar(0.3)
        mixed.set(mixed.x + x, mixed.y + y, mixed.z + z).normalize()
        normal.setXYZ(i, mixed.x, mixed.y, mixed.z)
      }
    }
    const own = part.getAttribute('color')
    const colors = new Float32Array(normal.count * 3)
    const shade = piece.shade ?? (piece.glow ? 0 : 0.28)
    tint.set(piece.color).multiplyScalar(piece.glow ?? 1)
    for (let i = 0; i < normal.count; i++) {
      const light = 1 - shade * (0.5 - normal.getY(i) * 0.5)
      colors[i * 3] = tint.r * light * (own ? own.getX(i) : 1)
      colors[i * 3 + 1] = tint.g * light * (own ? own.getY(i) : 1)
      colors[i * 3 + 2] = tint.b * light * (own ? own.getZ(i) : 1)
    }
    part.setAttribute('color', new BufferAttribute(colors, 3))
    return part
  })
  const baked = mergeGeometries(parts)
  parts.forEach((part) => part.dispose())
  return baked
}

/** Moves, turns or resizes a finished group of pieces. */
export function place(pieces: Piece[], where: Pick<Piece, 'at' | 'turn' | 'size'>): Piece[] {
  const outer = matrixOf(where)
  return pieces.map((piece) => ({
    ...piece,
    shape: (piece.shape.index ? piece.shape.toNonIndexed() : piece.shape.clone())
      .applyMatrix4(matrixOf(piece))
      .applyMatrix4(outer),
    at: undefined,
    turn: undefined,
    size: undefined,
  }))
}

/** The same numbers on every visit, so the island never rearranges itself. */
export function seededRandom(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
}

export const range = (count: number) => Array.from({ length: count }, (_, i) => i)
export const pick = <T,>(items: readonly T[], at: number): T => items[Math.floor(at) % items.length]!

// Unit shapes. "Small" ones have few triangles because they are used by the hundred.
export const BALL = new SphereGeometry(1, 20, 14)
export const MEDIUM_BALL = new SphereGeometry(1, 12, 8)
export const SMALL_BALL = new SphereGeometry(1, 8, 6)
export const STICK = new CylinderGeometry(1, 1, 1, 12)
export const THIN_STICK = new CylinderGeometry(0.8, 1, 1, 6)
export const TRUNK = new CylinderGeometry(0.62, 1, 1, 12, 4)
export const CONE = new ConeGeometry(1, 1, 16)
export const PILL = new CapsuleGeometry(1, 2, 4, 10)

/** A leaf or petal along +x, 1 unit long, with a folded middle and a gentle droop. */
export function leafShape({ width = 0.5, droop = 0.35, fold = 0.1, steps = 5, point = 1 } = {}): BufferGeometry {
  const positions: number[] = []
  const index: number[] = []
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const half = (width / 2) * Math.sin(Math.PI * Math.min(1, t ** point * 0.94 + 0.06)) ** 0.8
    const y = droop * (t - t * t * 1.35)
    positions.push(t, y + fold * half, -half, t, y - fold * half, 0, t, y + fold * half, half)
    if (i === 0) continue
    const a = (i - 1) * 3
    const b = i * 3
    index.push(a, a + 1, b, a + 1, b + 1, b, a + 1, a + 2, b + 1, a + 2, b + 2, b + 1)
  }
  const shape = new BufferGeometry()
  shape.setAttribute('position', new Float32BufferAttribute(positions, 3))
  shape.setIndex(index)
  shape.computeVertexNormals()
  return shape
}

export const LEAF = leafShape()
export const SMALL_LEAF = leafShape({ width: 0.55, steps: 2, fold: 0.25 })
export const LONG_LEAF = leafShape({ width: 0.24, droop: 0.5, steps: 7 })

const UP = new Vector3(0, 1, 0)

/** Covers a ball with leaves that point outwards. This is what makes trees look fluffy. */
export function leafyBall(center: Point, radius: Point | number, colors: string[], count: number, random: () => number, leaf = 0.2): Piece[] {
  const [rx, ry, rz] = typeof radius === 'number' ? [radius, radius, radius] : radius
  const pieces: Piece[] = [{ shape: BALL, color: colors[0]!, at: center, size: [rx * 0.94, ry * 0.94, rz * 0.94], shade: 0.5 }]
  for (let i = 0; i < count; i++) {
    const y = 1 - 2 * ((i + 0.5) / count)
    const angle = i * 2.39996 + random() * 0.4
    const ring = Math.sqrt(1 - y * y)
    const out = new Vector3(Math.cos(angle) * ring, y, Math.sin(angle) * ring)
    const turn = new Quaternion()
      .setFromUnitVectors(UP, out)
      .multiply(new Quaternion().setFromEuler(euler.set(0, random() * Math.PI * 2, 0.15 + random() * 0.45)))
    pieces.push({
      shape: SMALL_LEAF,
      color: pick(colors, random() * colors.length),
      at: [center[0] + out.x * rx * 0.93, center[1] + out.y * ry * 0.93, center[2] + out.z * rz * 0.93],
      turn,
      size: leaf * (0.75 + random() * 0.5),
      shade: 0.45,
      facing: out,
    })
  }
  return pieces
}

/** A box with softly rounded edges. */
export const box = (size: Point, color: string, at: Point, turn?: Point, radius = 0.03, detail = 1): Piece => ({
  shape: new RoundedBoxGeometry(...size, detail, Math.min(radius, ...size.map((s) => s / 2.01))),
  color,
  at,
  turn,
})

/** Turns a leaf so it points along `heading`, with its upper side towards `up`. */
export function pointing(heading: Vector3, up: Vector3 = UP): Quaternion {
  const x = heading.clone().normalize()
  const z = new Vector3().crossVectors(x, up)
  if (z.lengthSq() < 1e-6) z.set(0, 0, 1)
  z.normalize()
  return new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(x, new Vector3().crossVectors(z, x), z))
}
