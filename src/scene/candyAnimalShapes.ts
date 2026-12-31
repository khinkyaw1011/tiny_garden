import { SphereGeometry, TorusGeometry } from 'three'
import { bake, box, pick, PILL, range, SMALL_BALL, type Piece } from './bake'
import { ball, band, bead, blush, both, dot, EAR, earHair, eyes, INK, mouth, PINK, SMILE, tube, tuft, whiskers } from './animalParts'
import { gumdropSweet, swirl } from './candyPlants'
import { directions, furry, shortFace } from './fur'
import type { Point } from './layout'

/** The shapes of the five candy animals. They face +z and stand on y = 0. */

const CREAM = '#fff4e2'

// ---------- Hamster ----------

const HONEY = '#f3b266'

export const hamster = {
  body: furry([
    ball(HONEY, [0.2, 0.2, 0.19], [0, 0.205, -0.02]), ball(CREAM, [0.155, 0.165, 0.1], [0, 0.185, 0.085]),
    ...both((side) => ball(HONEY, [0.085, 0.09, 0.115], [side * 0.125, 0.095, 0.0])),
    ball(CREAM, [0.035, 0.035, 0.04], [0, 0.13, -0.215]),
  ], { length: 0.042, density: 60 }),
  feet: bake(both((side) => [dot(PINK, [0.038, 0.022, 0.062], [side * 0.1, 0.024, 0.135]), ...[-1, 0, 1].map((toe) => bead('#ffc4cc', 0.0125, [side * 0.1 + toe * 0.02, 0.022, 0.194 - Math.abs(toe) * 0.008]))])),
  arm: furry([ball(HONEY, [0.043, 0.075, 0.046], [0, -0.05, 0])], { length: 0.024, density: 70 }),
  hand: bake([dot(PINK, 0.0235, [0, -0.118, 0.006])]),
  snack: bake(gumdropSweet([0, 0, 0], 0.085, '#ff7fa8')),
  head: furry([
    ball(HONEY, [0.225, 0.185, 0.185], [0, 0, 0]),
    // Cheeks full of sweets.
    ...both((side) => ball(CREAM, [0.118, 0.1, 0.105], [side * 0.125, -0.075, 0.062])), ball(CREAM, [0.075, 0.062, 0.085], [0, -0.055, 0.13]),
    ball(CREAM, [0.036, 0.1, 0.05], [0, 0.085, 0.145], [-0.5, 0, 0]),
  ], { length: 0.038, density: 62, hair: shortFace }),
  face: bake([
    dot('#ff8fa4', [0.021, 0.016, 0.015], [0, -0.03, 0.222]), ...mouth(-0.058, 0.215, 0.0155), box([0.021, 0.022, 0.009], '#ffffff', [0, -0.081, 0.207], undefined, 0.004),
    ...blush(0.158, -0.062, 0.139, 0.036), ...whiskers(0.1, -0.05, 0.19, 0.12),
  ]),
  eyes: eyes(0.088, 0.172, 0.034),
  ear: furry([ball(HONEY, [0.06, 0.064, 0.026], [0, 0.045, 0])], { length: 0.018, density: 74, hair: earHair }),
  earInside: bake([dot(PINK, [0.038, 0.042, 0.011], [0, 0.044, 0.024])]),
}

// ---------- Puppy ----------

const CARAMEL = '#d99455'

export const puppy = {
  body: furry([
    ball(CREAM, [0.165, 0.215, 0.165], [0, 0.23, -0.03]), ball('#fffaf0', [0.115, 0.14, 0.075], [0, 0.27, 0.09]),
    ball(CARAMEL, [0.125, 0.11, 0.09], [-0.055, 0.27, -0.125]),
    ...both((side) => [ball(side > 0 ? CARAMEL : CREAM, [0.095, 0.105, 0.135], [side * 0.12, 0.11, -0.04]), ball(CREAM, [0.052, 0.135, 0.057], [side * 0.075, 0.155, 0.11]), ball('#fffaf0', [0.057, 0.038, 0.072], [side * 0.077, 0.037, 0.142]), ball('#fffaf0', [0.05, 0.036, 0.066], [side * 0.165, 0.036, 0.085])]),
  ], { length: 0.036, density: 62 }),
  toes: bake(both((side) => [-1, 0, 1].map((toe) => bead('#e9c7a4', [0.006, 0.013, 0.008], [side * 0.077 + toe * 0.02, 0.045, 0.232 - Math.abs(toe) * 0.009])))),
  tail: furry(range(9).map((i) => tuft(i > 6 ? '#fffaf0' : CARAMEL, 0.046 - i * 0.0018, [0, Math.sin(i * 0.22) * 0.13 + i * 0.008, -i * 0.021 + (i / 8) ** 2 * 0.03])), { length: 0.036, density: 58 }),
  head: furry([
    ball(CREAM, [0.215, 0.195, 0.19], [0, 0, 0]),
    // A caramel patch over one eye.
    ball(CARAMEL, [0.108, 0.112, 0.09], [0.1, 0.045, 0.105], [0, 0.4, 0]), ball(CARAMEL, [0.14, 0.09, 0.14], [-0.07, 0.115, -0.05]),
    ball('#fffaf0', [0.105, 0.078, 0.105], [0, -0.07, 0.145]), ...both((side) => ball('#fffaf0', [0.062, 0.055, 0.06], [side * 0.05, -0.085, 0.18])),
  ], { length: 0.03, density: 66, hair: shortFace }),
  face: bake([
    dot(INK, [0.037, 0.028, 0.025], [0, -0.03, 0.253]), dot('#ffffff', 0.0085, [0.011, -0.017, 0.272]),
    ...mouth(-0.085, 0.256, 0.0195), { shape: PILL, color: '#ff8fa4', size: [0.023, 0.014, 0.01], at: [0, -0.122, 0.245], turn: [0.35, 0, 0] },
    ...blush(0.158, -0.05, 0.132, 0.033),
  ]),
  eyes: eyes(0.093, 0.183, 0.036),
  ear: furry([ball(CARAMEL, [0.072, 0.125, 0.036], [0, 0.1, 0]), ball('#c4803f', [0.06, 0.065, 0.032], [0, 0.165, 0])], { length: 0.03, density: 64 }),
  earInside: bake([dot('#e9b98c', [0.03, 0.05, 0.008], [0, 0.11, 0.02])]),
  collar: bake([
    { shape: new TorusGeometry(0.128, 0.02, 8, 28), color: '#6fd0b8', at: [0, 0.402, 0.015], turn: [Math.PI / 2 + 0.2, 0, 0] }, ...swirl([0, 0.35, 0.165], 0.043, '#ff7fa8', '#ffffff'),
  ]),
}

// ---------- Honey bee ----------

const SUNNY = '#ffc93f'
const COCOA = '#6b4a3a'
const BEE: Point = [0.17, 0.165, 0.25]
const BEE_AT: Point = [0, 0, -0.17]

export const bee = {
  body: furry([ball(SUNNY, BEE, BEE_AT), ...[0.38, -0.12, -0.6].map((z) => band(COCOA, BEE, BEE_AT, z, 0.036)), ball(COCOA, [0.07, 0.07, 0.05], [0, 0, -0.4]), ball('#fff0c4', [0.12, 0.1, 0.07], [0, 0.02, 0.09])], { length: 0.034, density: 62 }),
  sting: bake([{ shape: EAR, color: COCOA, size: [0.017, 0.07, 0.017], at: [0, 0, -0.43], turn: [-Math.PI / 2, 0, 0] }]),
  legs: bake(both((side) => [0.0, -0.12, -0.24].flatMap((z) => [tube(COCOA, [[side * 0.09, -0.11, z], [side * 0.115, -0.165, z + 0.01], [side * 0.095, -0.205, z + 0.03]], 0.012), bead(COCOA, 0.017, [side * 0.095, -0.208, z + 0.032])]))),
  head: furry([ball(SUNNY, [0.185, 0.17, 0.165], [0, 0, 0]), ball('#ffe39a', [0.13, 0.105, 0.07], [0, -0.035, 0.105])], { length: 0.026, density: 68, hair: shortFace }),
  face: bake([{ shape: SMILE, color: '#8a5a44', size: [0.034, 0.026, 0.02], at: [0, -0.045, 0.178], turn: [0.25, 0, Math.PI] }, ...blush(0.125, -0.045, 0.121, 0.033)]),
  eyes: eyes(0.078, 0.154, 0.036),
  feeler: bake([tube(COCOA, [[0, 0, 0], [0.012, 0.08, 0.02], [0.045, 0.13, 0.05]], 0.0095), dot(SUNNY, 0.026, [0.047, 0.135, 0.052])]),
  /** A wing of thin glass that starts at the origin. */
  wing: bake([
    { ...dot('#d3efff', [0.17, 0.009, 0.11], [0.17, 0, 0]), glow: 1.1 }, { ...dot('#e6f7ff', [0.11, 0.008, 0.07], [0.12, -0.004, -0.115], [0, 0.45, 0]), glow: 1.1 },
    ...[-0.35, 0, 0.35].map((turn) => tube('#8cc4e6', [[0.02, 0.008, 0], [0.15, 0.012, -turn * 0.1], [0.27, 0.008, -turn * 0.2]], 0.004)),
  ]),
}

// ---------- Alpaca ----------

const FLEECE = ['#ffd6e6', '#ffe6f0', '#ffc9de']
const SKIN = '#fff1ea'

const woolly = (at: Point, [x, y, z]: Point, count: number, size: number, keep: (y: number) => boolean = () => true): Piece[] => [
  ball('#ffdbe8', [x, y, z], at),
  ...directions(count).filter((out) => keep(out.y)).map((out, i) => tuft(pick(FLEECE, i), size * (0.88 + (i % 4) * 0.08), [at[0] + out.x * x * 0.97, at[1] + out.y * y * 0.97, at[2] + out.z * z * 0.97])),
]

export const alpaca = {
  body: furry([
    ...woolly([0, 0.43, -0.07], [0.19, 0.165, 0.245], 34, 0.082), ...woolly([0, 0.68, 0.145], [0.1, 0.21, 0.1], 20, 0.066),
    ...both((side) => [0.1, -0.2].map((z) => tuft(FLEECE[0]!, [0.072, 0.11, 0.076], [side * 0.105, 0.265, z]))),
  ], { length: 0.032, density: 58 }),
  legs: bake(both((side) => [0.1, -0.2].flatMap((z): Piece[] => [{ shape: PILL, color: SKIN, size: [0.038, 0.06, 0.038], at: [side * 0.105, 0.115, z], shade: 0.2 }, dot('#c9a0a6', [0.043, 0.03, 0.05], [side * 0.105, 0.03, z + 0.008])]))),
  tail: furry([ball(FLEECE[1]!, [0.06, 0.075, 0.055], [0, 0, 0])], { length: 0.04, density: 56 }),
  head: furry([ball(SKIN, [0.13, 0.135, 0.135], [0, 0, 0]), ball('#fffaf6', [0.083, 0.068, 0.095], [0, -0.055, 0.12])], { length: 0.014, density: 88, hair: shortFace }),
  wool: furry([...woolly([0, 0.115, -0.02], [0.115, 0.095, 0.105], 24, 0.057, (y) => y > -0.3), ...both((side) => tuft(FLEECE[2]!, [0.045, 0.07, 0.05], [side * 0.115, -0.02, -0.01]))], { length: 0.032, density: 58 }),
  face: bake([
    dot('#c98b92', [0.026, 0.018, 0.014], [0, -0.032, 0.21]), ...mouth(-0.06, 0.206, 0.0145), ...blush(0.095, -0.045, 0.103, 0.028),
    // Long lashes.
    ...both((side) => [0, 1].map((i) => tube(INK, [[side * (0.088 + i * 0.012), 0.032 - i * 0.012, 0.118 - i * 0.008], [side * (0.112 + i * 0.012), 0.047 - i * 0.012, 0.115 - i * 0.012]], 0.0042))),
  ]),
  eyes: eyes(0.071, 0.122, 0.027),
  ear: furry([{ shape: EAR, color: '#ffe0ea', size: [0.036, 0.135, 0.024], shade: 0.15 }], { length: 0.018, density: 76, hair: earHair }),
  earInside: bake([{ shape: EAR, color: PINK, size: [0.02, 0.09, 0.009], at: [0, 0.015, 0.019], turn: [-0.1, 0, 0], shade: 0 }]),
  /** Bright pompoms on a string. */
  scarf: bake([
    { shape: new TorusGeometry(0.128, 0.013, 8, 26), color: '#8fd8c4', at: [0, 0.565, 0.135], turn: [Math.PI / 2 + 0.25, 0, 0] },
    ...range(7).map((i) => bead(pick(['#ff7fa8', '#ffd45e', '#8fd0ff', '#b58cff'], i), 0.03, [Math.sin((i - 3) * 0.42) * 0.15, 0.545 - Math.cos((i - 3) * 0.42) * 0.045, 0.135 + Math.cos((i - 3) * 0.42) * 0.15])),
  ]),
}

// ---------- Gummy bear ----------

const JELLY = '#ff4f7b'
const JELLY_LIGHT = '#ff7f9f'
const SMOOTH = new SphereGeometry(1, 26, 18)
const jelly = (color: string, size: number | Point, at: Point, turn?: Point): Piece => ({ shape: SMOOTH, color, size, at, turn, shade: 0.12, glow: 1.08 })

export const gummybear = {
  body: bake([
    jelly(JELLY, [0.215, 0.235, 0.18], [0, 0.29, 0]), jelly(JELLY_LIGHT, [0.135, 0.15, 0.05], [0, 0.28, 0.148]),
    ...both((side) => [jelly(JELLY, [0.092, 0.1, 0.125], [side * 0.125, 0.095, 0.075]), jelly(JELLY_LIGHT, [0.054, 0.056, 0.024], [side * 0.128, 0.1, 0.19]), jelly(JELLY, [0.068, 0.11, 0.072], [side * 0.205, 0.36, 0.075], [-0.7, 0, side * 0.55])]),
    jelly(JELLY, 0.055, [0, 0.17, -0.185]),
    // A dusting of sugar.
    ...directions(110).filter((out) => out.z < 0.55).map((out): Piece => ({ shape: SMALL_BALL, color: '#fff3f7', size: 0.0085, at: [out.x * 0.216, 0.29 + out.y * 0.236, out.z * 0.181], glow: 1.2 })),
  ]),
  head: bake([
    jelly(JELLY, [0.21, 0.19, 0.18], [0, 0, 0]), ...both((side) => [jelly(JELLY, [0.082, 0.082, 0.05], [side * 0.148, 0.155, -0.01]), jelly(JELLY_LIGHT, [0.05, 0.05, 0.026], [side * 0.148, 0.156, 0.028])]),
    jelly(JELLY_LIGHT, [0.092, 0.072, 0.07], [0, -0.052, 0.147]),
    ...directions(80).filter((out) => out.z < 0.35).map((out): Piece => ({ shape: SMALL_BALL, color: '#fff3f7', size: 0.0085, at: [out.x * 0.211, out.y * 0.191, out.z * 0.181], glow: 1.2 })),
  ]),
  face: bake([
    dot('#a3163f', [0.027, 0.02, 0.016], [0, -0.022, 0.212]), { shape: SMILE, color: '#a3163f', size: [0.03, 0.022, 0.02], at: [0, -0.066, 0.21], turn: [0.25, 0, Math.PI] },
    ...both((side) => dot('#ffc4d3', [0.034, 0.022, 0.014], [side * 0.142, -0.032, 0.126], [0, side * 0.75, 0])),
    // Light that shines on the jelly.
    { ...dot('#ffffff', [0.036, 0.016, 0.008], [-0.082, 0.128, 0.127], [-0.55, -0.3, 0.45]), glow: 1.3 },
  ]),
  eyes: eyes(0.082, 0.163, 0.033),
  bow: bake([...both((side) => dot('#ffd45e', [0.062, 0.043, 0.022], [side * 0.058, 0, 0], [0, 0, side * 0.35])), dot('#ffb93d', 0.024, [0, 0, 0.012])]),
}
