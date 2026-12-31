import {
  CatmullRomCurve3,
  Color,
  ExtrudeGeometry,
  Float32BufferAttribute,
  LatheGeometry,
  MathUtils,
  Shape,
  SphereGeometry,
  TorusGeometry,
  Vector2,
  Vector3,
} from 'three'
import { bake, BALL, CONE, pick, PILL, place, range, SMALL_BALL, THIN_STICK, type Piece } from './bake'
import { birdWings, blush, both, dot, eyes, SMILE, tube } from './animalParts'
import { directions, feather, plumage, quill } from './fur'
import type { Point } from './layout'
import { bend } from './plantParts'

/** The shapes of the five beach animals. They face +z and stand on y = 0. */

const BACKWARDS = new Vector3(0, -0.45, -1).normalize()

// ---------- Turtle ----------

const SKIN = '#9ed68b'
const PALE_SKIN = '#c6ebaa'
const DOME = new SphereGeometry(1, 28, 10, 0, Math.PI * 2, 0, Math.PI / 2)
const SHELL_AT: Point = [0, 0.17, -0.06]
const SHELL: Point = [0.3, 0.27, 0.32]
/** A plate of the shell, lying on the dome in the direction `out`. */
const plate = (up: number, around: number, size: number, color: string): Piece[] => {
  const out = new Vector3(Math.sin(around) * Math.cos(up), Math.sin(up), Math.cos(around) * Math.cos(up))
  const at = (lift: number): Point => [SHELL_AT[0] + out.x * SHELL[0] * lift, SHELL_AT[1] + out.y * SHELL[1] * lift, SHELL_AT[2] + out.z * SHELL[2] * lift]
  const turn: Point = [Math.PI / 2 - up, around, 0]
  return place(
    [
      { shape: PLATE, color: '#c9e08a', size: [size, 0.05, size], shade: 0.1 },
      { shape: PLATE, color, size: [size * 0.8, 0.066, size * 0.8], shade: 0.1 },
      { shape: PLATE, color: '#8ccf86', size: [size * 0.42, 0.078, size * 0.42], shade: 0 },
    ],
    { at: at(0.93), turn },
  )
}
const PLATE = new SphereGeometry(1, 6, 8)

export const turtle = {
  shell: bake([
    { shape: DOME, color: '#6f9f57', size: SHELL, at: SHELL_AT, shade: 0.35 },
    { shape: BALL, color: '#f4e3ae', size: [0.285, 0.075, 0.3], at: [0, 0.165, -0.06], shade: 0.35 },
    { shape: new TorusGeometry(1, 0.11, 8, 36), color: '#b9d67c', size: [0.292, 0.312, 0.3], at: [0, 0.175, -0.06], turn: [Math.PI / 2, 0, 0], shade: 0.25 },
    ...plate(Math.PI / 2, 0, 0.115, '#5fae6a'),
    ...range(6).flatMap((i) => plate(0.86, (i / 6) * Math.PI * 2, 0.112, pick(['#58a566', '#66b56e'], i))),
    ...range(11).flatMap((i) => plate(0.3, ((i + 0.5) / 11) * Math.PI * 2, 0.082, pick(['#66b56e', '#58a566', '#74bf78'], i))),
    // A flower that landed on top.
    ...range(5).map((i): Piece => ({ shape: SMALL_BALL, color: '#ff8fa8', size: [0.034, 0.013, 0.027], at: [0.09 + Math.cos(i * 1.257) * 0.034, 0.455, -0.02 + Math.sin(i * 1.257) * 0.034], turn: [0, -i * 1.257, 0] })),
    dot('#ffe08a', 0.018, [0.09, 0.462, -0.02]),
  ]),
  body: bake([
    ...both((side) => [
      // Front flippers with a paler edge and a few spots.
      dot(SKIN, [0.15, 0.042, 0.082], [side * 0.29, 0.075, 0.14], [0, side * -0.55, side * -0.28]),
      dot(SKIN, [0.105, 0.04, 0.065], [side * 0.23, 0.055, -0.27], [0, side * 0.75, side * -0.2]),
      ...range(4).map((i) => dot('#7dbb70', [0.018 - (i % 2) * 0.005, 0.009, 0.015], [side * (0.25 + i * 0.03), 0.112 - i * 0.008, 0.15 + (i % 2) * 0.035 - i * 0.008])),
      ...range(3).map((i) => dot('#fff4dc', [0.012, 0.01, 0.017], [side * (0.375 + i * 0.012), 0.045, 0.255 - i * 0.045])),
    ]),
    { shape: CONE, color: SKIN, size: [0.035, 0.13, 0.028], at: [0, 0.12, -0.41], turn: [-Math.PI / 2 - 0.2, 0, 0] },
    { shape: PILL, color: SKIN, size: [0.085, 0.055, 0.082], at: [0, 0.235, 0.255], turn: [0.55, 0, 0] },
  ]),
  head: bake([
    dot(SKIN, [0.185, 0.17, 0.175], [0, 0, 0]),
    dot(PALE_SKIN, [0.135, 0.095, 0.11], [0, -0.055, 0.085]),
    dot('#86c678', [0.1, 0.035, 0.085], [0, 0.145, -0.02]),
    ...range(5).map((i) => dot('#7dbb70', 0.0135, [(i - 2) * 0.042, 0.158 - Math.abs(i - 2) * 0.012, 0.035 + (i % 2) * 0.03])),
    ...both((side) => dot('#6da565', 0.0075, [side * 0.018, -0.012, 0.192])),
    { shape: SMILE, color: '#5d8a58', size: [0.055, 0.03, 0.024], at: [0, -0.052, 0.183], turn: [0.3, 0, Math.PI] },
    ...blush(0.125, -0.04, 0.12, 0.032),
  ]),
  eyes: eyes(0.088, 0.153, 0.037),
}

// ---------- Flamingo ----------

const PINKS = ['#ff9fb8', '#ff8fac', '#ffb3c6']
const DEEP_PINKS = ['#ff7d9f', '#f76c92', '#ff8fac']
const LEG = '#f58ba3'
const neck = new CatmullRomCurve3(([[0, 0.62, 0.11], [0, 0.72, 0.23], [0, 0.86, 0.2], [0, 0.98, 0.09], [0, 1.1, 0.075], [0, 1.18, 0.12]] as Point[]).map((p) => new Vector3(...p)))

export const flamingo = {
  legs: bake([
    // One leg on the ground, the other tucked up.
    ...bend([[0.055, 0, 0.01], [0.055, 0.25, -0.02], [0.05, 0.5, 0.01]], 0.0165, LEG),
    dot('#e87791', 0.025, [0.055, 0.25, -0.02]),
    ...[-0.5, 0, 0.5].map((angle): Piece => ({ shape: PILL, color: '#e87791', size: [0.0125, 0.021, 0.0095], at: [0.055 + Math.sin(angle) * 0.045, 0.012, 0.015 + Math.cos(angle) * 0.045], turn: [Math.PI / 2, 0, -angle] })),
    ...bend([[-0.055, 0.5, 0.01], [-0.065, 0.33, 0.13], [-0.045, 0.33, -0.06]], 0.0165, LEG),
    dot('#e87791', 0.025, [-0.065, 0.33, 0.13]),
    ...[-0.35, 0, 0.35].map((angle): Piece => ({ shape: PILL, color: '#e87791', size: [0.0115, 0.017, 0.009], at: [-0.045 + Math.sin(angle) * 0.02, 0.31, -0.085], turn: [0.35, 0, angle] })),
  ]),
  body: bake([
    dot(PINKS[1]!, [0.155, 0.145, 0.215], [0, 0.58, -0.03], [0.12, 0, 0]),
    ...plumage({
      center: [0, 0.58, -0.03], radius: [0.16, 0.15, 0.22], flow: BACKWARDS, size: 0.105, count: 250,
      color: (out, i) => pick(out.z < -0.45 ? DEEP_PINKS : PINKS, i),
    }),
    // Folded wings and a fluffy tail.
    ...both((side) => range(16).map((i) => quill(pick(i % 3 ? DEEP_PINKS : PINKS, i), [side * (0.15 - (i % 4) * 0.008), 0.665 - (i % 4) * 0.045, 0.07 - Math.floor(i / 4) * 0.055], [side * 0.5, Math.PI / 2 + side * 0.08, -0.22], 0.17, 0.9))),
    ...range(9).map((i) => quill(pick(DEEP_PINKS, i), [(i - 4) * 0.016, 0.615, -0.2], [0, Math.PI / 2 + (i - 4) * 0.12, 0.1 - Math.abs(i - 4) * 0.06], 0.17, 0.8)),
  ]),
  neck: bake([
    ...range(15).map((i) => {
      const t = i / 14
      return dot(pick(PINKS, i), 0.062 - Math.sin(t * Math.PI * 0.75) * 0.018, neck.getPoint(t).toArray())
    }),
    ...range(120).map((i): Piece => {
      const t = i / 120
      const angle = i * 2.39996
      const middle = neck.getPoint(t)
      const reach = 0.06 - Math.sin(t * Math.PI * 0.75) * 0.018
      const down = neck.getTangent(t).multiplyScalar(-1)
      const out = new Vector3(Math.cos(angle), 0, Math.sin(angle)).addScaledVector(down, -down.dot(new Vector3(Math.cos(angle), 0, Math.sin(angle)))).normalize()
      return feather(pick(PINKS, i), middle.addScaledVector(out, reach), down, out, 0.052)
    }),
  ]),
  head: bake([
    dot(PINKS[0]!, [0.108, 0.1, 0.115], [0, 0, 0]),
    ...plumage({ center: [0, 0, 0], radius: [0.108, 0.1, 0.115], flow: BACKWARDS, size: 0.055, count: 120, color: (_, i) => pick(PINKS, i) }).filter(({ facing }) => {
      const { x, y, z } = facing!
      return z < 0.15 || Math.hypot(Math.abs(x) - 0.62, y - 0.1) > 0.34 && Math.hypot(x, y + 0.2) > 0.4
    }),
    ...range(3).map((i) => quill(pick(DEEP_PINKS, i), [0, 0.09, 0.0 - i * 0.015], [0, Math.PI / 2 + (i - 1) * 0.25, 1.0 - i * 0.2], 0.085, 0.45)),
    // The bent beak: pale first, dark at the tip.
    ...bend([[0, -0.012, 0.09], [0, -0.022, 0.155], [0, -0.055, 0.195]], 0.046, '#fff0dc'),
    dot('#fff0dc', [0.04, 0.038, 0.04], [0, -0.03, 0.17]),
    ...bend([[0, -0.052, 0.193], [0, -0.098, 0.205]], 0.036, '#4a3b44'),
    dot('#4a3b44', [0.024, 0.02, 0.022], [0, -0.1, 0.204]),
    ...blush(0.078, -0.028, 0.072, 0.02),
  ]),
  eyes: eyes(0.066, 0.079, 0.0235),
}

// ---------- Parrot ----------

const REDS = ['#ff6b5e', '#f9594f', '#ff7f6e']
const YELLOWS = ['#ffd34d', '#ffc93a']
const BLUES = ['#4aa3e0', '#3d92d2', '#5fb4ea']
const GREENS = ['#5cc47a', '#4db56c']

export const parrot = {
  body: bake([
    dot(REDS[1]!, [0.15, 0.17, 0.155], [0, 0.26, -0.02]),
    ...plumage({
      center: [0, 0.26, -0.02], radius: [0.155, 0.175, 0.16], flow: BACKWARDS, size: 0.095, count: 230,
      color: (out, i) => pick(out.z > 0.3 && Math.abs(out.x) < 0.55 && out.y < 0.35 ? YELLOWS : REDS, i),
    }),
    // A long tail in all colours.
    ...range(9).map((i) => quill(pick([BLUES[1]!, REDS[1]!, YELLOWS[0]!, REDS[0]!, BLUES[0]!], i), [(i - 4) * 0.012, 0.22 + (i % 2) * 0.008, -0.12], [0, Math.PI / 2 + (i - 4) * 0.055, -0.18], 0.44 - Math.abs(i - 4) * 0.045, 0.34)),
    ...both((side) => [
      { shape: THIN_STICK, color: '#8d8794', size: [0.0145, 0.1, 0.0145], at: [side * 0.062, 0.065, 0.02] } as Piece,
      ...[-0.45, 0.05, 0.5].map((angle): Piece => ({ shape: PILL, color: '#8d8794', size: [0.0125, 0.017, 0.011], at: [side * 0.062 + Math.sin(angle) * 0.036, 0.013, 0.02 + Math.cos(angle) * 0.036], turn: [Math.PI / 2, 0, -angle] })),
    ]),
  ]),
  head: bake([
    dot(REDS[0]!, [0.2, 0.195, 0.19], [0, 0, 0]),
    ...plumage({ center: [0, 0, 0], radius: [0.205, 0.2, 0.195], flow: BACKWARDS, size: 0.082, count: 300, color: (_, i) => pick(REDS, i) }).filter(({ facing }) => {
      const { x, y, z } = facing!
      return z < 0.25 || (Math.hypot(Math.abs(x) - 0.5, y - 0.06) > 0.42 && Math.hypot(x, y + 0.12) > 0.34)
    }),
    // White cheeks with thin stripes of red.
    ...both((side) => [
      dot('#fff7ec', [0.084, 0.088, 0.05], [side * 0.103, 0.0, 0.135], [0, side * 0.58, 0]),
      ...range(3).map((i) => dot('#ff8d80', [0.026, 0.0045, 0.006], [side * (0.138 + i * 0.001), -0.032 - i * 0.017, 0.166 - i * 0.004], [0, side * 0.72, 0])),
    ]),
    ...range(4).map((i) => quill(pick([REDS[1]!, YELLOWS[0]!], i), [0, 0.18, 0.02 - i * 0.022], [0, Math.PI / 2 + (i - 1.5) * 0.14, 1.0 - i * 0.18], 0.16 - i * 0.012, 0.42)),
  ]),
  face: bake([
    // A strong hooked beak.
    ...bend([[0, 0.022, 0.175], [0, 0.012, 0.235], [0, -0.03, 0.27], [0, -0.09, 0.262]], 0.058, '#fff0d6'),
    dot('#fff0d6', [0.056, 0.05, 0.055], [0, 0.004, 0.205]),
    dot('#ffe4bd', [0.042, 0.043, 0.045], [0, -0.016, 0.243]),
    dot('#4a3b44', [0.034, 0.03, 0.034], [0, -0.062, 0.21]),
    ...blush(0.15, -0.075, 0.118, 0.028),
  ]),
  eyes: eyes(0.104, 0.182, 0.033),
  wings: birdWings(BLUES, [...GREENS, ...YELLOWS.slice(0, 1)], REDS),
}

// ---------- Crab ----------

const SHELL_RED = '#ff7a5c'
const LIGHT_RED = '#ff9a7d'
const TIP = '#fff0dc'

export const crab = {
  body: bake([
    dot(SHELL_RED, [0.27, 0.165, 0.2], [0, 0.23, 0]),
    dot(LIGHT_RED, [0.235, 0.09, 0.165], [0, 0.31, 0.005]),
    dot('#ffd9bf', [0.21, 0.095, 0.15], [0, 0.17, 0.04]),
    ...directions(60).filter((out) => out.y > 0.45 && out.z < 0.7).map((out, i) => dot(pick(['#ffc0a4', '#ffb094'], i), 0.0125 + (i % 3) * 0.004, [out.x * 0.24, 0.31 + out.y * 0.09, out.z * 0.17])),
    ...both((side) => range(3).map((i): Piece => ({ shape: CONE, color: TIP, size: [0.016, 0.045, 0.016], at: [side * (0.245 + i * 0.008), 0.275 - i * 0.04, 0.075 - i * 0.045], turn: [0, 0, side * -1.2] }))),
    { shape: SMILE, color: '#a8443a', size: [0.05, 0.04, 0.026], at: [0, 0.2, 0.198], turn: [0.15, 0, Math.PI] },
    ...blush(0.125, 0.215, 0.158, 0.034),
  ]),
  /** Three bent legs for one side. */
  legs: ([-1, 1] as const).map((side) => bake(range(3).flatMap((i): Piece[] => {
    const z = 0.075 - i * 0.095
    const reach = 0.4 - Math.abs(i - 1) * 0.02
    const knee: Point = [side * reach, 0.2, z * 1.7]
    const foot: Point = [side * (reach + 0.075), 0.005, z * 2.1]
    return [
      ...bend([[side * 0.2, 0.19, z], knee], 0.034, SHELL_RED),
      dot(LIGHT_RED, 0.036, knee),
      ...bend([knee, [side * (reach + 0.05), 0.09, z * 1.95], foot], 0.028, LIGHT_RED),
      dot(TIP, [0.015, 0.02, 0.015], foot),
    ]
  }))),
  /** An arm that reaches forward. The claw is added at its end. */
  arms: ([-1, 1] as const).map((side) => bake([
    ...bend([[0, 0, 0], [side * 0.12, 0.02, 0.07], [side * 0.15, 0.12, 0.12]], 0.04, SHELL_RED),
    dot(LIGHT_RED, 0.045, [side * 0.12, 0.02, 0.07]),
  ])),
  /** The two halves of a claw, hinged at the bottom. */
  pincers: ([-1, 1] as const).map((half) => bake([
    ...(half < 0 ? [dot(SHELL_RED, [0.082, 0.09, 0.062], [0, 0.055, 0])] : []),
    dot(SHELL_RED, [0.042, 0.095, 0.05], [half * 0.048, 0.145, 0], [0, 0, half * 0.06]),
    dot(LIGHT_RED, [0.03, 0.06, 0.04], [half * 0.052, 0.17, 0.018], [0, 0, half * 0.02]),
    { shape: CONE, color: TIP, size: [0.027, 0.075, 0.033], at: [half * 0.031, 0.245, 0], turn: [0, 0, half * 0.55] },
    ...range(3).map((i): Piece => ({ shape: CONE, color: TIP, size: [0.011, 0.02, 0.011], at: [half * 0.012, 0.12 + i * 0.036, 0], turn: [0, 0, half * 1.57] })),
  ])),
  stalks: bake(both((side) => [...bend([[side * 0.075, 0.27, 0.12], [side * 0.085, 0.42, 0.14]], 0.022, LIGHT_RED), dot(LIGHT_RED, 0.06, [side * 0.088, 0.45, 0.137])])),
  eyes: eyes(0.09, 0.185, 0.039),
}

// ---------- Dolphin ----------

const SEA_BLUE = '#6fb1de'
const DEEP_BLUE = '#5597cb'
const CREAM = '#f6fbff'

/** One smooth body along z, blue above and cream below. */
const dolphinBody = (() => {
  const outline = new CatmullRomCurve3(([
    [0.035, -0.64, 0], [0.052, -0.56, 0], [0.098, -0.4, 0], [0.155, -0.2, 0], [0.198, 0.02, 0], [0.208, 0.2, 0],
    [0.196, 0.38, 0], [0.16, 0.52, 0], [0.095, 0.605, 0], [0.0, 0.635, 0],
  ] as Point[]).map((p) => new Vector3(...p)))
  const shape = new LatheGeometry(outline.getPoints(52).map(({ x, y }) => new Vector2(Math.max(0, x), y)), 48)
  shape.rotateX(Math.PI / 2)
  const position = shape.getAttribute('position')
  const colors: number[] = []
  const [back, blue, cream, mixed] = [new Color(DEEP_BLUE), new Color(SEA_BLUE), new Color(CREAM), new Color()]
  for (let i = 0; i < position.count; i++) {
    const [x, y, z] = [position.getX(i), position.getY(i), position.getZ(i)]
    const height = y / Math.max(0.02, Math.hypot(x, y))
    // The cream belly is widest under the chin and ends before the tail.
    const edge = -0.42 - Math.max(0, 0.05 - z) * 1.1
    mixed.copy(blue).lerp(back, MathUtils.smoothstep(height, 0.55, 0.95) * MathUtils.smoothstep(0.45 - z, 0, 0.3))
    mixed.lerp(cream, MathUtils.smoothstep(edge - height, -0.05, 0.05))
    colors.push(mixed.r, mixed.g, mixed.b)
    // The tail end hangs a little lower.
    position.setY(i, y - Math.max(0, -0.1 - z) ** 2 * 0.12)
  }
  shape.setAttribute('color', new Float32BufferAttribute(colors, 3))
  shape.computeVertexNormals()
  return shape
})()

const finOutline = new Shape()
finOutline.moveTo(0.1, 0)
finOutline.quadraticCurveTo(0.03, 0.16, -0.12, 0.185)
finOutline.quadraticCurveTo(-0.06, 0.09, -0.09, 0)
/** A curved fin, 0.19 long and high. */
const FIN = new ExtrudeGeometry(finOutline, { depth: 0.008, bevelEnabled: true, bevelThickness: 0.014, bevelSize: 0.014, bevelSegments: 3, curveSegments: 10 }).translate(0, 0, -0.004)

/** Built along +z, with the middle of its body at the origin. */
export const dolphin = {
  body: bake([
    { shape: dolphinBody, color: '#ffffff', shade: 0.2 },
    { shape: FIN, color: DEEP_BLUE, at: [0, 0.175, -0.05], turn: [0, -Math.PI / 2, 0] },
    ...both((side) => [
      dot(DEEP_BLUE, [0.13, 0.021, 0.055], [side * 0.225, -0.095, 0.13], [0, side * 0.6, side * -0.5]),
    ]),
  ]),
  /** The tail beats up and down. Its origin is where it joins the body. */
  tail: bake([
    dot(SEA_BLUE, [0.062, 0.07, 0.12], [0, 0, -0.04]),
    ...both((side) => [
      dot(DEEP_BLUE, [0.13, 0.02, 0.062], [side * 0.095, 0.0, -0.165], [0, side * 0.55, 0]),
      dot(DEEP_BLUE, [0.055, 0.015, 0.03], [side * 0.185, 0, -0.225], [0, side * 0.85, 0]),
    ]),
  ]),
  head: bake([
    dot(SEA_BLUE, [0.073, 0.042, 0.115], [0, -0.03, 0.2]),
    dot(CREAM, [0.063, 0.033, 0.1], [0, -0.067, 0.185]),
    ...both((side) => tube('#4d7ea8', [[side * 0.012, -0.05, 0.311], [side * 0.06, -0.055, 0.235], [side * 0.094, -0.045, 0.16], [side * 0.118, -0.01, 0.125]], 0.0065)),
    ...blush(0.135, -0.02, 0.105, 0.03),
    dot('#4a86b8', [0.018, 0.006, 0.018], [0, 0.171, -0.03]),
  ]),
  eyes: eyes(0.128, 0.12, 0.032),
}
