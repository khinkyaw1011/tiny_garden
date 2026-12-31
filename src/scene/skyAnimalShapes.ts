import { Euler, Quaternion, TorusGeometry, Vector3 } from 'three'
import { bake, CONE, LEAF, leafShape, pick, PILL, range, THIN_STICK, type Piece } from './bake'
import { ball, bead, birdLegs, birdWings, blush, both, dot, eyes, INK, mouth, path, tuft } from './animalParts'
import { furry, plumage, quill, shortFace } from './fur'
import type { Point } from './layout'
import { limb } from './plantParts'
import { RAINBOW } from './skyPlants'

/** The shapes of the five animals of the rainbow sky. They face +z and stand on y = 0. */

const BACKWARDS = new Vector3(0, -0.45, -1).normalize()
const ORANGE = '#ff9f45'

// ---------- Chick ----------

const DOWN = '#ffe06b'

export const chick = {
  body: furry([ball(DOWN, [0.185, 0.165, 0.18], [0, 0.23, -0.02]), ball('#fff0a8', [0.125, 0.12, 0.08], [0, 0.215, 0.1]), ball(DOWN, [0.06, 0.055, 0.075], [0, 0.29, -0.185], [0.5, 0, 0])], { length: 0.046, density: 56 }),
  legs: bake(birdLegs(0.07, 0.09, ORANGE, 0.03)),
  /** A tiny wing that starts at the shoulder and hangs down. */
  wing: furry([ball('#ffd04f', [0.033, 0.095, 0.072], [0, -0.07, -0.01], [0.25, 0, 0]), ball('#ffd04f', [0.026, 0.045, 0.045], [0, -0.14, -0.045], [0.6, 0, 0])], { length: 0.03, density: 62 }),
  head: furry([ball(DOWN, [0.185, 0.175, 0.17], [0, 0, 0]), ...range(3).map((i) => tuft('#ffd04f', [0.016, 0.05, 0.018], [(i - 1) * 0.022, 0.185 - Math.abs(i - 1) * 0.012, 0.0], [0, 0, (1 - i) * 0.5]))], { length: 0.038, density: 60, hair: shortFace }),
  face: bake([{ shape: CONE, color: ORANGE, size: [0.036, 0.062, 0.026], at: [0, -0.022, 0.198], turn: [Math.PI / 2 + 0.12, 0, 0] }, { shape: CONE, color: '#f08a35', size: [0.027, 0.042, 0.016], at: [0, -0.043, 0.186], turn: [Math.PI / 2 + 0.35, 0, 0] }, ...blush(0.122, -0.042, 0.132, 0.034)]),
  eyes: eyes(0.079, 0.156, 0.033),
  /** A piece of eggshell that it still wears as a hat. */
  shell: bake([dot('#fffaf0', [0.112, 0.082, 0.112], [0, 0.03, 0]), ...range(9).map((i): Piece => ({ shape: CONE, color: '#fffaf0', size: [0.036, 0.05, 0.014], at: [Math.cos(i * 0.698) * 0.104, 0.002, Math.sin(i * 0.698) * 0.104], turn: [Math.PI, Math.PI / 2 - i * 0.698, 0] })), ...range(7).map((i) => bead(pick(RAINBOW, i), 0.015, [Math.cos(i * 2.4) * (0.03 + i * 0.01), 0.108 - i * 0.007, Math.sin(i * 2.4) * (0.03 + i * 0.01)]))]),
}

// ---------- Panda ----------

const MILK = '#fffdf8'
const COAL = '#4d4652'

export const panda = {
  body: furry([
    ball(MILK, [0.205, 0.215, 0.185], [0, 0.225, -0.02]), ball(COAL, [0.19, 0.075, 0.165], [0, 0.365, -0.015]), ball(MILK, 0.045, [0, 0.12, -0.2]),
    ...both((side) => ball(COAL, [0.082, 0.08, 0.135], [side * 0.145, 0.088, 0.075], [0, side * 0.35, 0])),
  ], { length: 0.04, density: 60 }),
  soles: bake(both((side) => [dot('#e9c4c0', [0.036, 0.034, 0.014], [side * 0.196, 0.08, 0.222], [0, side * 0.35, 0]), ...[-1, 0, 1].map((toe) => bead('#e9c4c0', 0.0125, [side * 0.196 + toe * 0.027, 0.128 - Math.abs(toe) * 0.008, 0.213]))])),
  arm: furry([ball(COAL, [0.058, 0.115, 0.062], [0, -0.09, 0])], { length: 0.032, density: 64 }),
  /** Bamboo with a few leaves. */
  snack: bake([
    ...range(3).map((i): Piece => ({ shape: PILL, color: pick(['#9fd46a', '#8bc85a'], i), size: [0.019, 0.04, 0.019], at: [0, -0.1 + i * 0.1, 0] })), ...[-0.05, 0.05].map((y): Piece => ({ shape: new TorusGeometry(0.019, 0.005, 6, 14), color: '#78b04c', at: [0, y, 0], turn: [Math.PI / 2, 0, 0] })),
    ...range(4).map((i): Piece => ({ shape: LEAF, color: pick(['#7cc45a', '#a3da74'], i), size: 0.14, at: [0, 0.07 + i * 0.026, 0], turn: [0, i * 1.7, 0.5] })),
  ]),
  head: furry([
    ball(MILK, [0.235, 0.2, 0.195], [0, 0, 0]), ...both((side) => [ball(COAL, [0.066, 0.055, 0.045], [side * 0.098, 0.012, 0.155], [0, side * 0.45, side * -0.55]), ball(MILK, [0.09, 0.075, 0.07], [side * 0.135, -0.075, 0.08])]), ball('#fff6ec', [0.078, 0.055, 0.065], [0, -0.062, 0.165]),
  ], { length: 0.036, density: 62, hair: shortFace }),
  face: bake([dot(INK, [0.032, 0.023, 0.02], [0, -0.034, 0.236]), dot('#ffffff', 0.007, [0.01, -0.024, 0.251]), ...mouth(-0.069, 0.226, 0.017), ...blush(0.158, -0.055, 0.147, 0.034)]),
  eyes: eyes(0.092, 0.202, 0.029),
  ear: furry([ball(COAL, [0.07, 0.07, 0.036], [0, 0.045, 0])], { length: 0.026, density: 66 }),
  earInside: bake([dot('#776d7c', [0.036, 0.038, 0.009], [0, 0.043, 0.033])]),
}

// ---------- Peacock ----------

const BLUES = ['#2f7fd6', '#3b92e0', '#2a6fc4']
const TEALS = ['#3fc0a8', '#56cfae', '#34ab9c']
const PLUME = leafShape({ width: 0.42, droop: 0.05, fold: 0.1, steps: 7, point: 0.55 })

export const peacock = {
  body: bake([
    dot(BLUES[0]!, [0.145, 0.155, 0.185], [0, 0.28, -0.03]),
    ...plumage({ center: [0, 0.28, -0.03], radius: [0.15, 0.16, 0.19], flow: BACKWARDS, size: 0.085, count: 230, color: (out, i) => pick(out.z < -0.15 ? TEALS : BLUES, i) }),
    // The neck.
    ...range(8).map((i) => { const t = i / 7; return dot(BLUES[i % 2]!, [0.088 - t * 0.028, 0.055, 0.085 - t * 0.026], [0, 0.36 + t * 0.21, 0.09 + Math.sin(t * Math.PI) * 0.035]) }),
    ...range(6).flatMap((row) => range(9).map((i) => { const t = row / 5; const angle = ((i + (row % 2) / 2) / 9) * Math.PI * 2; const reach = 0.09 - t * 0.028; return quill(pick([...BLUES, '#4fa8e8'], i + row), [Math.sin(angle) * reach, 0.42 + t * 0.17, 0.09 + Math.sin(t * Math.PI) * 0.035 + Math.cos(angle) * reach * 0.95], [0, angle - Math.PI / 2, -1.35], 0.075, 0.9) })),
    ...birdLegs(0.062, 0.14, '#c9a27a'),
  ]),
  head: bake([
    dot(BLUES[1]!, [0.13, 0.125, 0.125], [0, 0, 0]), ...plumage({ center: [0, 0, 0], radius: [0.133, 0.128, 0.128], flow: BACKWARDS, size: 0.058, count: 150, color: (_, i) => pick(BLUES, i) }).filter(({ facing }) => facing!.z < 0.25 || Math.hypot(Math.abs(facing!.x) - 0.5, facing!.y - 0.05) > 0.5),
    ...both((side) => dot('#ffffff', [0.05, 0.054, 0.026], [side * 0.066, 0.008, 0.093], [0, side * 0.6, 0])),
    { shape: CONE, color: '#ffd07a', size: [0.024, 0.068, 0.021], at: [0, -0.02, 0.15], turn: [Math.PI / 2 + 0.2, 0, 0] }, ...blush(0.095, -0.045, 0.085, 0.022),
    // The little crown.
    ...range(5).flatMap((i): Piece[] => { const angle = (i - 2) * 0.32; const tip: Point = [Math.sin(angle) * 0.125, 0.105 + Math.cos(angle) * 0.115, -0.03]; return [limb([Math.sin(angle) * 0.03, 0.11, -0.012], tip, 0.0045, '#3b92e0'), dot(pick(['#56e0c0', '#ffd45e'], i), 0.0175, tip)] }),
  ]),
  eyes: eyes(0.07, 0.112, 0.024),
  /** The wheel of feathers. Built upright around the origin, so it can open and close. */
  fan: range(3).map((row) => bake(range(13 - row * 2).flatMap((i): Piece[] => {
    const count = 13 - row * 2
    const angle = ((i - (count - 1) / 2) / (count - 1)) * (3.35 - row * 0.25)
    const long = 0.66 - row * 0.15
    const back = -0.03 + row * 0.02
    const spot = (reach: number, front: number): Point => [Math.sin(angle) * reach, Math.cos(angle) * reach, back + front]
    return [
      { shape: PLUME, color: pick([...TEALS, '#6fdab4'], i + row), size: [long, long * 0.5, long * 0.72], at: [0, 0, back], turn: new Quaternion().setFromEuler(new Euler(Math.PI / 2, 0, Math.PI / 2 - angle, 'ZYX')), shade: 0.15 },
      dot('#ffd45e', [0.052, 0.06, 0.006], spot(long * 0.86, 0.018), [0, 0, -angle]), dot('#3fd0c0', [0.037, 0.043, 0.006], spot(long * 0.855, 0.024), [0, 0, -angle]), dot('#3a50b8', [0.022, 0.026, 0.006], spot(long * 0.845, 0.03), [0, 0, -angle]),
    ]
  }))),
}

// ---------- Swan ----------

const WHITES = ['#ffffff', '#f7f8ff', '#eef2ff']
const curve = path([[0, 0.24, 0.13], [0, 0.36, 0.235], [0, 0.5, 0.225], [0, 0.62, 0.12], [0, 0.73, 0.1], [0, 0.8, 0.155]])

export const swan = {
  body: bake([
    dot('#ffffff', [0.185, 0.165, 0.265], [0, 0.23, -0.06]),
    ...plumage({ center: [0, 0.23, -0.06], radius: [0.19, 0.17, 0.27], flow: new Vector3(0, 0.12, -1).normalize(), size: 0.12, count: 230, color: (_, i) => pick(WHITES, i) }),
    // The tail points up.
    ...range(9).map((i) => quill(pick(WHITES, i), [(i - 4) * 0.02, 0.26 + (i % 2) * 0.012, -0.25], [0, Math.PI / 2 + (i - 4) * 0.1, 0.5], 0.23 - Math.abs(i - 4) * 0.012, 0.6)),
    ...birdLegs(0.075, 0.07, '#5b5566', 0.0), ...both((side) => dot('#5b5566', [0.043, 0.009, 0.045], [side * 0.075, 0.011, 0.035])),
  ]),
  neck: furry(range(26).map((i) => { const t = i / 25; return tuft('#fdfdff', 0.082 - t * 0.032 + (t > 0.9 ? 0.006 : 0), curve.getPoint(t).toArray()) }), { length: 0.02, density: 72 }),
  head: furry([ball('#ffffff', [0.105, 0.098, 0.115], [0, 0, 0])], { length: 0.016, density: 82, hair: shortFace }),
  face: bake([
    ...range(6).map((i) => dot(ORANGE, [0.042 - i * 0.003, 0.028 - i * 0.0028, 0.034], [0, -0.024 - i * 0.0045, 0.105 + i * 0.022])), dot(INK, [0.034, 0.027, 0.028], [0, -0.008, 0.099]), ...both((side) => dot(INK, [0.0045, 0.0035, 0.007], [side * 0.014, -0.012, 0.158])), dot('#e88a35', [0.021, 0.007, 0.012], [0, -0.052, 0.222]),
    ...blush(0.075, -0.034, 0.072, 0.02),
  ]),
  eyes: eyes(0.061, 0.09, 0.022),
  /** A wreath of small flowers in the colours of the rainbow. */
  crown: bake(range(10).flatMap((i) => { const angle = i * 0.628; const at: Point = [Math.cos(angle) * 0.068, 0.084, Math.sin(angle) * 0.068 - 0.012]; return [bead(pick(RAINBOW, i), 0.02, at), bead('#fff6cf', 0.0095, [at[0], at[1] + 0.017, at[2]])] })),
  wings: birdWings(WHITES, WHITES, ['#ffffff']),
}

// ---------- Little phoenix ----------

const FIRE = ['#ff6a3d', '#ff7f45', '#f4553a']
const AMBER = ['#ffb03d', '#ffc24d', '#ff9f38']
const GOLD = ['#ffe07a', '#ffd45e', '#fff0a8']
const glow = (pieces: Piece[], strength = 1.25) => pieces.map((piece): Piece => ({ ...piece, glow: strength }))

export const phoenix = {
  /** Built around the origin, because it hovers. */
  body: bake([
    ...glow([dot(FIRE[0]!, [0.15, 0.17, 0.155], [0, 0, 0]), ...plumage({ center: [0, 0, 0], radius: [0.155, 0.175, 0.16], flow: BACKWARDS, size: 0.1, count: 230, color: (out, i) => pick(out.z > 0.3 && Math.abs(out.x) < 0.6 ? (out.y > 0.1 ? GOLD : AMBER) : FIRE, i) })], 1.15),
    ...both((side) => [{ shape: THIN_STICK, color: '#d98a3d', size: [0.013, 0.07, 0.013], at: [side * 0.06, -0.19, 0.0], turn: [0.6, 0, 0] } satisfies Piece, ...[-0.4, 0, 0.4].map((angle): Piece => ({ shape: PILL, color: '#d98a3d', size: [0.0115, 0.016, 0.0105], at: [side * 0.06 + Math.sin(angle) * 0.026, -0.228, -0.03 + Math.cos(angle) * 0.02], turn: [1.1, 0, -angle] }))]),
  ]),
  /** Long feathers of fire with golden eyes. They start at the origin and hang back. */
  tail: bake(glow(range(7).flatMap((i): Piece[] => {
    const side = (i - 3) * 0.15
    const long = 0.62 - Math.abs(i - 3) * 0.06
    const at = (t: number): Point => [Math.sin(side) * long * t, -t * 0.3 * long + Math.sin(t * 5) * 0.045, -Math.cos(side) * long * t]
    return [...range(9).map((n) => quill(pick([...FIRE, ...AMBER], n + i), at(n / 9), [0, Math.PI / 2 + side + (n % 2 ? 0.3 : -0.3), -0.3], 0.15 - n * 0.006, 0.55)), dot(GOLD[1]!, [0.036, 0.02, 0.046], at(1)), dot('#ff5a7a', [0.02, 0.024, 0.026], at(1))]
  }))),
  head: bake(glow([
    dot(FIRE[1]!, [0.165, 0.16, 0.155], [0, 0, 0]), ...plumage({ center: [0, 0, 0], radius: [0.17, 0.165, 0.16], flow: BACKWARDS, size: 0.075, count: 220, color: (_, i) => pick([...FIRE, AMBER[2]!], i) }).filter(({ facing }) => facing!.z < 0.25 || (Math.hypot(Math.abs(facing!.x) - 0.48, facing!.y - 0.02) > 0.45 && Math.hypot(facing!.x, facing!.y + 0.12) > 0.35)),
    ...both((side) => dot(GOLD[2]!, [0.066, 0.068, 0.034], [side * 0.08, -0.004, 0.115], [0, side * 0.55, 0])),
    // A crest of flames.
    ...range(6).map((i) => quill(pick([...GOLD, ...AMBER], i), [(i % 2 ? 0.012 : -0.012), 0.15 - i * 0.006, 0.05 - i * 0.026], [0, Math.PI / 2, 1.25 + i * 0.16], 0.2 - Math.abs(i - 2) * 0.018, 0.5)),
  ], 1.15)),
  face: bake([{ shape: CONE, color: '#ffc24d', size: [0.034, 0.082, 0.028], at: [0, -0.032, 0.19], turn: [Math.PI / 2 + 0.28, 0, 0] }, dot('#ffd98a', [0.033, 0.026, 0.03], [0, -0.018, 0.156]), ...blush(0.117, -0.052, 0.107, 0.028)]),
  eyes: eyes(0.084, 0.142, 0.032),
  wings: birdWings([...AMBER, GOLD[1]!], AMBER, FIRE),
  spark: bake([{ ...dot('#ffe9a0', 1, [0, 0, 0]), glow: 1.6 }]),
}
