import {
  Float32BufferAttribute,
  InstancedBufferGeometry,
  MathUtils,
  Matrix4,
  MeshStandardMaterial,
  Quaternion,
  SphereGeometry,
  Vector3,
  type BufferGeometry,
} from 'three'
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js'
import { bake, leafShape, type Piece } from './bake'
import { isSmallDevice } from './device'
import type { Point } from './layout'

/**
 * Fur is drawn as thin layers around the body. Each layer keeps only small
 * dots, which get smaller further out, so together they look like hairs.
 */
const LAYERS = isSmallDevice() ? 6 : 10

export interface Fur {
  /** The solid body under the hair. */
  body: BufferGeometry
  layers: BufferGeometry
  material: MeshStandardMaterial
}

/** Round shape for furry parts. It is drawn once per layer, so it stays simple. The hair hides the corners. */
export const FUR_BALL = new SphereGeometry(1, 14, 10)

const materials = new Map<string, MeshStandardMaterial>()

/** `combed` fur lies along the `_comb` direction of every point. Only models from Blender have one. */
function furMaterial(length: number, density: number, combed = false) {
  const key = `${length}/${density}/${combed}`
  let material = materials.get(key)
  if (material) return material
  material = new MeshStandardMaterial({ vertexColors: true, roughness: 0.95 })
  if (combed) material.defines = { ...material.defines, COMBED: '' }
  material.onBeforeCompile = (shader) => {
    shader.uniforms.hairLength = { value: length }
    shader.uniforms.hairDensity = { value: density }
    shader.uniforms.hairLayers = { value: LAYERS }
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        #ifdef COMBED
          attribute float _hair;
          attribute vec3 _comb;
          // Stored as half its length, see pack() in blender/toolkit.py.
          #define hair (_hair * 2.0)
        #else
          attribute float hair;
        #endif
        uniform float hairLength, hairLayers;
        varying float height;
        varying vec3 skinSpot;`,
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        height = float(gl_InstanceID + 1) / hairLayers;
        skinSpot = position;
        #ifdef COMBED
          // Hairs start upright and bend over the way they are combed.
          transformed += (normal * (height - 0.3 * height * height) + _comb * height * height * 0.95) * hairLength * hair;
        #else
          // Grow outwards, then sink a little so the hair looks soft and heavy.
          transformed += normal * hairLength * hair * height;
          transformed.y -= hairLength * hair * height * height * 0.4;
        #endif`,
      )
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float hairDensity;
        varying float height;
        varying vec3 skinSpot;`,
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        // The grid is tilted and every hair is nudged, so no rows show.
        vec3 grid = mat3(0.36, 0.48, -0.8, -0.8, 0.6, 0.0, 0.48, 0.64, 0.6) * skinSpot * hairDensity;
        vec3 cell = floor(grid);
        float luck = fract(sin(dot(cell, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
        vec3 nudge = fract(luck * vec3(17.13, 31.71, 53.37)) * 0.44 - 0.22;
        float reach = mix(0.55, 1.0, luck);
        if (length(fract(grid) - 0.5 - nudge) > 0.8 * (1.0 - height / reach)) discard;
        diffuseColor.rgb *= mix(0.8, 1.1, height) * mix(0.93, 1.05, luck);`,
      )
  }
  materials.set(key, material)
  return material
}

/** Turns pieces into a furry shape. `hair` can shorten the fur in places, from 0 to 1. */
export function furry(
  pieces: Piece[],
  { length = 0.04, density = 62, hair = () => 1 }: { length?: number; density?: number; hair?: (spot: Vector3, out: Vector3) => number } = {},
): Fur {
  const body = mergeVertices(bake(pieces), 1e-4)
  const position = body.getAttribute('position')
  const normal = body.getAttribute('normal')
  const spot = new Vector3()
  const out = new Vector3()
  const lengths = Array.from({ length: position.count }, (_, i) =>
    hair(spot.fromBufferAttribute(position, i), out.fromBufferAttribute(normal, i)),
  )
  const layers = new InstancedBufferGeometry()
  layers.setIndex(body.getIndex())
  for (const name of ['position', 'normal', 'color']) layers.setAttribute(name, body.getAttribute(name))
  layers.setAttribute('hair', new Float32BufferAttribute(lengths, 1))
  layers.instanceCount = LAYERS
  return { body, layers, material: furMaterial(length, density) }
}

/** Fur for a model from Blender, which brings its own fur length and combing for every point. */
export function furFrom(body: BufferGeometry, { length = 0.04, density = 62 } = {}): Fur {
  const layers = new InstancedBufferGeometry()
  layers.setIndex(body.getIndex())
  for (const name of ['position', 'normal', 'color', '_hair', '_comb']) layers.setAttribute(name, body.getAttribute(name))
  layers.instanceCount = LAYERS
  return { body, layers, material: furMaterial(length, density, true) }
}

/** Short hair on the front of the face, so the eyes and nose stay clear. */
export const shortFace = (_: Vector3, out: Vector3) => 1 - 0.72 * MathUtils.smoothstep(out.z, 0.2, 0.75)

/** Evenly spread directions, like seeds on a sunflower. */
export function directions(count: number): Vector3[] {
  return Array.from({ length: count }, (_, i) => {
    const y = 1 - 2 * ((i + 0.5) / count)
    const ring = Math.sqrt(1 - y * y)
    return new Vector3(Math.cos(i * 2.39996) * ring, y, Math.sin(i * 2.39996) * ring)
  })
}

/** Darker along the shaft and paler at the edge and tip, so each feather stands out. */
const FEATHER = (() => {
  const shape = leafShape({ width: 0.62, droop: 0.12, fold: 0.12, steps: 3, point: 1.35 })
  const count = shape.getAttribute('position').count
  const colors = Array.from({ length: count }, (_, i) => {
    const t = Math.floor(i / 3) / (count / 3 - 1)
    const light = (i % 3 === 1 ? 0.8 : 1) + t * t * 0.16
    return [light, light, light]
  })
  shape.setAttribute('color', new Float32BufferAttribute(colors.flat(), 3))
  return shape
})()

/** One feather that starts at `at` and lies along `flow`, on a surface that faces `out`. */
export function feather(color: string, at: Vector3, flow: Vector3, out: Vector3, size: number): Piece {
  const lifted = flow.clone().addScaledVector(out, 0.16).normalize()
  const side = new Vector3().crossVectors(lifted, out).normalize()
  const top = new Vector3().crossVectors(side, lifted)
  return {
    shape: FEATHER,
    color,
    at: at.toArray(),
    turn: new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(lifted, top, side)),
    size,
    facing: out,
    shade: 0.3,
  }
}

/** Overlapping feathers over a ball, all lying in the direction of `flow`. */
export function plumage({ center, radius, flow, size, count, color }: {
  center: Point
  radius: Point
  flow: Vector3
  size: number
  count: number
  color: (out: Vector3, i: number) => string
}): Piece[] {
  return directions(count).map((out, i) => {
    const along = flow.clone().addScaledVector(out, -flow.dot(out))
    if (along.lengthSq() < 1e-3) along.set(0, 0, -1).addScaledVector(out, out.z)
    along.normalize()
    // Start a little upstream, so each feather covers its own spot.
    const at = new Vector3(...center).add(out.clone().multiply(new Vector3(...radius))).addScaledVector(along, -size * 0.4)
    return feather(color(out, i), at, along, out, size * (0.9 + (i % 4) * 0.07))
  })
}

/** A row of long feathers side by side, for wings and tails. */
export const quill = (color: string, at: Point, turn: Point, length: number, width = 1): Piece => ({
  shape: FEATHER, color, at, turn, size: [length, length * 0.6, length * width], shade: 0.18,
})

