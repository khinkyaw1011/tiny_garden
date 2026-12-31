import { SphereGeometry, TorusGeometry } from 'three'
import { bake, leafShape, pick, place, range, SMALL_BALL, type Piece } from './bake'
import { ball, bead, blush, both, dot, eyes, grin, INK, mouth, path, SMILE, tube, tuft, whiskers } from './animalParts'
import { clam } from './coralPlants'
import { directions, furry, shortFace } from './fur'
import type { Point } from './layout'

/** The shapes of the five sea animals. They face +z and stand on y = 0. */

const FIN = leafShape({ width: 0.75, droop: 0, fold: 0, steps: 6, point: 0.8 })

// ---------- Seal pup ----------

const SNOW = '#fdfbff'
const ICE = '#e8edf8'

export const seal = {
  body: furry([
    ball(SNOW, [0.2, 0.185, 0.25], [0, 0.2, -0.05]), ball(SNOW, [0.165, 0.175, 0.16], [0, 0.265, 0.11]), ball(ICE, [0.145, 0.13, 0.17], [0, 0.145, -0.25]), ball(ICE, [0.095, 0.085, 0.12], [0, 0.1, -0.39]),
  ], { length: 0.04, density: 60 }),
  tail: furry(both((side) => ball(ICE, [0.056, 0.022, 0.1], [side * 0.055, 0, -0.06], [0, side * -0.45, 0])), { length: 0.024, density: 68 }),
  /** A flipper that starts at the shoulder and reaches out along +x. */
  flipper: furry([ball(ICE, [0.115, 0.026, 0.066], [0.095, -0.03, 0.01], [0, -0.3, -0.32])], { length: 0.024, density: 68 }),
  nails: bake(range(4).map((i) => dot('#b9bfd2', [0.017, 0.007, 0.007], [0.19 - Math.abs(i - 1.2) * 0.008, -0.068, 0.0 + i * 0.022], [0, -0.3, -0.32]))),
  head: furry([
    ball(SNOW, [0.205, 0.185, 0.185], [0, 0, 0]), ...both((side) => ball(SNOW, [0.075, 0.06, 0.07], [side * 0.05, -0.062, 0.158])), ball(ICE, [0.05, 0.04, 0.05], [0, -0.1, 0.135]),
  ], { length: 0.034, density: 64, hair: shortFace }),
  face: bake([
    dot(INK, [0.031, 0.022, 0.02], [0, -0.032, 0.226]), dot('#ffffff', 0.0075, [0.01, -0.022, 0.242]), ...mouth(-0.066, 0.225, 0.017), ...whiskers(0.08, -0.065, 0.208, 0.12), ...blush(0.143, -0.052, 0.143, 0.034),
    ...both((side) => dot('#c9cede', [0.017, 0.011, 0.01], [side * 0.075, 0.095, 0.158], [0, side * 0.4, 0])),
  ]),
  /** Very big, very dark eyes. */
  eyes: eyes(0.09, 0.17, 0.045),
}

// ---------- Seahorse ----------

const GOLD = '#ffc24d'
const APRICOT = '#ff9f55'
const spine = path([[0, 0.22, 0.02], [0, 0.1, 0.045], [0, -0.03, 0.03], [0, -0.17, -0.035], [0, -0.29, -0.045], [0, -0.37, 0.02], [0, -0.375, 0.1], [0, -0.315, 0.135], [0, -0.27, 0.095], [0, -0.295, 0.055]])
const thickness = (t: number) => 0.045 + 0.085 * Math.exp(-(((t - 0.22) / 0.15) ** 2)) - t * 0.026

export const seahorse = {
  body: bake([
    ...range(46).map((i): Piece => { const t = i / 45; return { ...dot(Math.floor(i / 2) % 2 ? GOLD : '#ffcf6b', [thickness(t), thickness(t) * 0.9, thickness(t) * 1.08], spine.getPoint(t).toArray()), shade: 0.2 } }),
    // A pale belly with ridges, and small points along the back.
    ...range(9).map((i) => { const t = 0.06 + i * 0.042; const at = spine.getPoint(t); return dot('#fff0c2', [thickness(t) * 0.78, 0.0165, 0.03], [0, at.y, at.z + thickness(t) * 0.9]) }),
    ...range(13).map((i) => { const t = 0.04 + i * 0.055; const at = spine.getPoint(t); const along = spine.getTangent(t); const reach = thickness(t) * 1.02; return bead(APRICOT, 0.024 - i * 0.0009, [0, at.y - along.z * -reach * 0.95, at.z + along.y * reach]) }),
  ]),
  /** The fin on its back. It ripples. */
  fin: bake(range(6).map((i): Piece => ({ shape: FIN, color: pick(['#ffd9a0', '#ffc98a'], i), size: [0.15, 0.05, 0.07], at: [0, 0.05 - i * 0.027, -0.06], turn: [0, Math.PI / 2, 0.55 - i * 0.24], glow: 1.05, shade: 0.05 }))),
  head: bake([
    { ...dot(GOLD, [0.128, 0.122, 0.128], [0, 0, 0]), shade: 0.18 }, ...range(6).map((i) => dot(GOLD, [0.056 - i * 0.0035, 0.055 - i * 0.004, 0.04], [0, -0.032 - i * 0.003, 0.1 + i * 0.027])), dot('#ffd98a', [0.047, 0.045, 0.022], [0, -0.049, 0.247]), dot('#c9703a', [0.02, 0.016, 0.008], [0, -0.05, 0.266]),
    // A small crown.
    ...range(5).map((i) => { const angle = (i - 2) * 0.42; return tube(APRICOT, [[Math.sin(angle) * 0.07, 0.095, -0.01], [Math.sin(angle) * 0.115, 0.165 - Math.abs(i - 2) * 0.013, -0.022]], 0.016) }), ...range(5).map((i) => { const angle = (i - 2) * 0.42; return bead('#fff0c2', 0.02, [Math.sin(angle) * 0.117, 0.17 - Math.abs(i - 2) * 0.013, -0.022]) }),
    ...both((side) => [dot('#ffab96', [0.026, 0.018, 0.012], [side * 0.092, -0.045, 0.082], [0, side * 0.8, 0]), { shape: FIN, color: '#ffd9a0', size: [0.105, 0.05, 0.08], at: [side * 0.1, -0.015, -0.03], turn: [Math.PI / 2 - 0.3, side > 0 ? 0.5 : Math.PI - 0.5, 0], glow: 1.05, shade: 0.05 } satisfies Piece]),
  ]),
  eyes: eyes(0.075, 0.092, 0.032),
}

// ---------- Octopus ----------

const LILAC = '#c79bf2'
const LILAC_LIGHT = '#e3cbfb'
const SOFT = new SphereGeometry(1, 28, 20)

export const octopus = {
  head: bake([
    { shape: SOFT, color: LILAC, size: [0.25, 0.25, 0.23], at: [0, 0.13, -0.02], shade: 0.18 }, { shape: SOFT, color: LILAC, size: [0.2, 0.15, 0.19], at: [0, -0.05, 0.02], shade: 0.18 },
    { shape: SMILE, color: '#8355b5', size: [0.042, 0.032, 0.022], at: [0, -0.042, 0.206], turn: [0.1, 0, Math.PI] },
    ...both((side) => dot('#ff9fc4', [0.038, 0.025, 0.013], [side * 0.142, -0.02, 0.157], [0, side * 0.7, 0])),
    ...directions(60).filter((out) => out.y > 0.35 && out.z < 0.7).map((out, i) => bead(i % 2 ? '#b081e3' : LILAC_LIGHT, 0.012 + (i % 3) * 0.006, [out.x * 0.247, 0.13 + out.y * 0.247, -0.02 + out.z * 0.227])),
  ]),
  eyes: eyes(0.086, 0.188, 0.043),
  /** One arm that starts at the origin, reaches along +z and curls up at the tip. */
  arm: (() => {
    const line = path([[0, 0.04, 0], [0, 0.0, 0.12], [0, -0.085, 0.2], [0, -0.115, 0.3], [0, -0.07, 0.385], [0, 0.005, 0.375], [0, 0.01, 0.325]])
    return bake([
      ...range(24).map((i): Piece => { const t = i / 23; return dot(LILAC, 0.062 * (1 - t * 0.68), line.getPoint(t).toArray()) }),
      // Suckers on the pale side.
      ...range(8).flatMap((i) => both((side) => { const t = 0.42 + i * 0.066; const at = line.getPoint(t); const along = line.getTangent(t); const reach = 0.062 * (1 - t * 0.68); return bead('#ffe3f2', 0.0145 - i * 0.0009, [side * reach * 0.42, at.y + along.z * reach * 0.92, at.z - along.y * reach * 0.92]) })),
    ])
  })(),
  /** A sailor hat. */
  hat: bake([{ shape: new TorusGeometry(0.088, 0.027, 10, 28), color: '#ffffff', at: [0, 0.018, 0], turn: [Math.PI / 2, 0, 0], shade: 0.1 }, dot('#ffffff', [0.088, 0.055, 0.088], [0, 0.03, 0]), { shape: new TorusGeometry(0.114, 0.007, 6, 30), color: '#4f7fd0', at: [0, 0.02, 0], turn: [Math.PI / 2, 0, 0] }, dot('#ff7f8f', 0.021, [0, 0.092, 0])]),
}

// ---------- Sea otter ----------

const COCOA = '#96694c'
const OAT = '#f0dcc0'
const paddle = path([[0, 0.08, -0.15], [0.09, 0.055, -0.27], [0.24, 0.05, -0.31], [0.38, 0.055, -0.25]])

export const otter = {
  body: furry([
    ball(COCOA, [0.16, 0.235, 0.15], [0, 0.26, -0.02]), ball('#b98a68', [0.11, 0.18, 0.07], [0, 0.25, 0.095]), ...both((side) => ball(COCOA, [0.08, 0.09, 0.115], [side * 0.105, 0.1, 0.01])),
  ], { length: 0.034, density: 66 }),
  feet: bake(both((side) => [dot('#6d4a3a', [0.052, 0.022, 0.085], [side * 0.115, 0.024, 0.125], [0, side * 0.25, 0]), ...[-1, 0, 1].map((toe) => bead('#6d4a3a', [0.017, 0.015, 0.024], [side * 0.133 + toe * 0.029, 0.021, 0.2 - Math.abs(toe) * 0.012]))])),
  tail: furry(range(14).map((i) => tuft(COCOA, [0.062 - i * 0.0024, 0.042 - i * 0.0014, 0.055], paddle.getPoint(i / 13).toArray())), { length: 0.028, density: 66 }),
  arm: furry([ball(COCOA, [0.043, 0.095, 0.047], [0, -0.075, 0])], { length: 0.024, density: 70 }),
  hand: bake([dot('#6d4a3a', [0.03, 0.03, 0.032], [0, -0.16, 0.006])]),
  snack: bake(clam([0, 0, 0], 0.12, 0.55, '#ffc4d8', true)),
  head: furry([
    ball(COCOA, [0.19, 0.17, 0.17], [0, 0, 0]), ball(OAT, [0.165, 0.125, 0.115], [0, -0.03, 0.085]), ...both((side) => ball(OAT, [0.07, 0.056, 0.062], [side * 0.05, -0.057, 0.16])),
  ], { length: 0.03, density: 68, hair: shortFace }),
  face: bake([
    dot(INK, [0.036, 0.027, 0.021], [0, -0.022, 0.224]), dot('#ffffff', 0.0075, [0.011, -0.011, 0.24]), ...mouth(-0.062, 0.222, 0.0175), ...whiskers(0.075, -0.06, 0.208, 0.13), ...blush(0.133, -0.047, 0.142, 0.03),
  ]),
  eyes: eyes(0.084, 0.178, 0.03),
  ear: furry([ball(COCOA, [0.036, 0.037, 0.022], [0, 0.022, 0])], { length: 0.017, density: 76 }),
  earInside: bake([dot('#d9a88c', [0.019, 0.02, 0.008], [0, 0.021, 0.018])]),
}

// ---------- Little whale ----------

const OCEAN = '#6fa8e6'
const FOAM = '#f4faff'
const WHALE = new SphereGeometry(1, 32, 22)
/** The blue back and the white belly are two parts of one ball, so the line between them is clean. */
const BELLY_FROM = Math.PI * 0.57
const BACK = new SphereGeometry(1, 40, 18, 0, Math.PI * 2, 0, BELLY_FROM)
const BELLY = new SphereGeometry(1, 40, 14, 0, Math.PI * 2, BELLY_FROM, Math.PI - BELLY_FROM)
const TRUNK: Point = [0.42, 0.36, 0.56]
const MIDDLE: Point = [0, 0.02, 0.05]

export const whale = {
  body: bake([
    { shape: BACK, color: OCEAN, size: TRUNK, at: MIDDLE, shade: 0.12 }, { shape: BELLY, color: FOAM, size: TRUNK, at: MIDDLE, shade: 0.12 },
    ...range(9).map((i): Piece => { const t = i / 8; return { shape: WHALE, color: OCEAN, size: [0.27 * (1 - t * 0.72), 0.225 * (1 - t * 0.7), 0.13], at: [0, 0.03 + t * t * 0.17, -0.38 - t * 0.36], shade: 0.15 } }),
    // Folds under the chin.
    ...range(7).map((i) => tube('#c9dcf2', range(7).map((n): Point => { const x = (i - 3) * 0.078; const z = 0.1 + n * 0.062; const flat = 1 - (x / TRUNK[0]) ** 2 - ((z - MIDDLE[2]) / TRUNK[2]) ** 2; return [x, MIDDLE[1] - TRUNK[1] * Math.sqrt(Math.max(0.02, flat)), z] }), 0.0055)),
    ...directions(70).filter((out) => out.y > 0.45 && out.z < 0.6).map((out, i) => bead(i % 2 ? '#8fc0f2' : '#5b95d6', 0.012 + (i % 3) * 0.006, [out.x * 0.412, 0.02 + out.y * 0.352, 0.05 + out.z * 0.55])),
    dot('#4f86c4', [0.034, 0.012, 0.024], [0, 0.372, 0.1]),
    grin('#4f86c4', 0.3, -0.062, 0.035, 0.0085, [{ size: TRUNK, at: MIDDLE }]),
    ...both((side) => dot('#ff9fb4', [0.052, 0.034, 0.018], [side * 0.335, 0.0, 0.386], [0, side * 1.0, 0])),
  ]),
  tail: bake(both((side): Piece[] => [{ shape: FIN, color: OCEAN, size: [0.36, 0.1, 0.32], at: [0, 0, 0], turn: [0, side > 0 ? 0.55 : Math.PI - 0.55, 0.22], shade: 0.1 }, { shape: WHALE, color: OCEAN, size: [0.13, 0.028, 0.075], at: [side * 0.115, 0.02, -0.07], turn: [0, side * 0.55, side * 0.18] }])),
  flipper: bake([{ shape: WHALE, color: '#5f9ada', size: [0.18, 0.03, 0.095], at: [0.14, -0.045, -0.035], turn: [0, 0.4, -0.35], shade: 0.15 }]),
  /** On its sides, so each one is turned outwards. */
  eyes: bake(both((side) => place([dot(INK, [0.042, 0.05, 0.02], [0, 0, 0]), dot('#ffffff', 0.0135, [0.012, 0.019, 0.017]), dot('#ffffff', 0.0065, [-0.013, -0.018, 0.017])], { at: [side * 0.3, 0, 0.436], turn: [0, side * 0.92, 0] }))),
  drop: bake([{ shape: SMALL_BALL, color: '#dff6ff', size: 1, glow: 1.15 }]),
}
