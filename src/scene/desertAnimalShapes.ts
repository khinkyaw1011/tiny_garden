import { SphereGeometry, TorusGeometry } from 'three'
import { bake, box, pick, PILL, range, SMALL_BALL, type Piece } from './bake'
import { ball, bead, blush, both, dot, EAR, earHair, eyes, grin, INK, mouth, path, PINK, tube, tuft, whiskers } from './animalParts'
import { directions, furry, shortFace } from './fur'
import type { Point } from './layout'
import { bend } from './plantParts'

/** The shapes of the five desert animals. They face +z and stand on y = 0. */

// ---------- Camel ----------

const DUNE = '#e2ad6e'
const DUNE_DARK = '#c08a4e'
const DUNE_LIGHT = '#f8dcae'

export const camel = {
  body: furry([
    ball(DUNE, [0.185, 0.165, 0.27], [0, 0.44, -0.07]),
    // One soft hump with a tuft on it.
    ball(DUNE, [0.12, 0.15, 0.135], [0, 0.6, -0.09]), ball(DUNE_DARK, [0.065, 0.055, 0.07], [0, 0.735, -0.09]),
    ball(DUNE, [0.09, 0.11, 0.12], [0, 0.45, 0.2], [0.5, 0, 0]), ball(DUNE, [0.078, 0.17, 0.082], [0, 0.62, 0.285], [0.12, 0, 0]), ball(DUNE_DARK, [0.05, 0.13, 0.045], [0, 0.56, 0.35], [0.15, 0, 0]),
    ...both((side) => [ball(DUNE, [0.075, 0.12, 0.09], [side * 0.1, 0.36, -0.215]), ball(DUNE, [0.062, 0.11, 0.07], [side * 0.09, 0.35, 0.09])]),
  ], { length: 0.026, density: 72 }),
  legs: bake(both((side) => [0.1, -0.22].flatMap((z): Piece[] => [...bend([[side * 0.095, 0.33, z], [side * 0.097, 0.19, z + 0.008], [side * 0.097, 0.06, z]], 0.037, DUNE), dot(DUNE, 0.042, [side * 0.097, 0.19, z + 0.008]), dot('#a87744', [0.052, 0.032, 0.062], [side * 0.097, 0.03, z + 0.012])]))),
  /** A woven blanket with tassels. */
  blanket: bake([
    ...range(8).flatMap((i) => both((side) => range(5).map((row): Piece => { const angle = side * (0.62 + row * 0.27); return box([0.058, 0.014, 0.036], pick(['#e2674f', '#ffd45e', '#3f9fc4', '#fff3d6'], (i % 2) + row), [Math.sin(angle) * 0.21, 0.44 + Math.cos(angle) * 0.19, -0.215 + i * 0.035], [0, 0, -angle], 0.004) }))),
    ...both((side) => range(8).map((i) => bead('#ffd45e', 0.014, [side * 0.212, 0.405, -0.215 + i * 0.035]))),
  ]),
  tail: furry([...range(6).map((i) => tuft(DUNE, 0.021, [0, -i * 0.028, -0.01 - i * 0.004])), tuft(DUNE_DARK, [0.034, 0.05, 0.034], [0, -0.19, -0.03])], { length: 0.02, density: 66 }),
  head: furry([
    ball(DUNE, [0.135, 0.13, 0.145], [0, 0, 0]), ball(DUNE_LIGHT, [0.098, 0.083, 0.115], [0, -0.05, 0.14]), ...both((side) => ball(DUNE_LIGHT, [0.05, 0.05, 0.055], [side * 0.043, -0.068, 0.2])),
    ...range(5).map((i) => tuft(DUNE_DARK, [0.035, 0.05, 0.036], [(i - 2) * 0.03, 0.128 - Math.abs(i - 2) * 0.012, 0.01], [0, 0, (2 - i) * 0.3])),
  ], { length: 0.024, density: 74, hair: shortFace }),
  face: bake([
    ...both((side) => dot('#9c6a48', [0.013, 0.008, 0.007], [side * 0.032, -0.022, 0.25], [0, 0, side * 0.5])), ...mouth(-0.075, 0.254, 0.0185), ...blush(0.105, -0.045, 0.132, 0.027),
    ...both((side) => range(3).map((i) => tube(INK, [[side * (0.092 + i * 0.012), 0.052 - i * 0.012, 0.126 - i * 0.009], [side * (0.12 + i * 0.012), 0.072 - i * 0.014, 0.125 - i * 0.012]], 0.0045))),
  ]),
  eyes: eyes(0.078, 0.133, 0.029),
  ear: furry([ball(DUNE, [0.035, 0.05, 0.022], [0, 0.04, 0])], { length: 0.016, density: 78, hair: earHair }),
  earInside: bake([dot(PINK, [0.02, 0.031, 0.008], [0, 0.04, 0.019])]),
}

// ---------- Gecko ----------

const MINT = '#8fd98a'
const BUTTER = '#ffeeb0'
const swirl = path([[0, 0.09, -0.2], [0.04, 0.07, -0.35], [0.19, 0.055, -0.43], [0.32, 0.05, -0.34], [0.3, 0.05, -0.22], [0.2, 0.05, -0.23], [0.2, 0.05, -0.29]])

export const gecko = {
  body: bake([
    dot(MINT, [0.125, 0.095, 0.24], [0, 0.125, -0.03]), dot(BUTTER, [0.108, 0.07, 0.21], [0, 0.1, 0.0]),
    ...directions(120).filter((out) => out.y > 0.35).map((out, i) => bead(pick(['#ffb056', '#5fbf78', '#ffd76a'], i), 0.01 + (i % 3) * 0.004, [out.x * 0.123, 0.127 + out.y * 0.094, -0.03 + out.z * 0.237])),
    ...both((side) => ([[0.11, 0.35], [-0.16, -0.35]] as const).flatMap(([z, turn]) => {
      const foot: Point = [side * 0.24, 0.02, z + turn * 0.17]
      return [tube(MINT, [[side * 0.08, 0.12, z], [side * 0.18, 0.12, z + turn * 0.02], foot], 0.029), ...range(5).flatMap((toe) => {
        const angle = (toe - 2) * 0.55 + (turn > 0 ? 0.25 : 0.75)
        const tip: Point = [foot[0] + side * Math.sin(angle) * 0.056, 0.012, foot[2] + Math.cos(angle) * 0.056]
        return [tube(MINT, [foot, tip], 0.0095), dot(BUTTER, [0.0165, 0.01, 0.0165], tip)]
      })]
    })),
  ]),
  tail: bake([
    ...range(34).map((i) => { const t = i / 33; return dot(Math.floor(i / 3) % 3 === 2 ? '#ffb056' : MINT, 0.062 * (1 - t) ** 0.8 + 0.013, swirl.getPoint(t).toArray()) }),
  ]),
  head: bake([
    dot(MINT, [0.18, 0.13, 0.165], [0, 0, 0]), dot(MINT, [0.135, 0.085, 0.12], [0, -0.025, 0.095]), dot(BUTTER, [0.15, 0.065, 0.15], [0, -0.055, 0.045]),
    ...both((side) => dot(MINT, [0.074, 0.08, 0.072], [side * 0.118, 0.075, 0.05])),
    grin('#4d8f58', 0.108, -0.045, 0.034, 0.0058, [{ size: [0.18, 0.13, 0.165], at: [0, 0, 0] }, { size: [0.135, 0.085, 0.12], at: [0, -0.025, 0.095] }, { size: [0.15, 0.065, 0.15], at: [0, -0.055, 0.045] }]),
    ...both((side) => [dot('#4d8f58', [0.0065, 0.0055, 0.005], [side * 0.022, 0.014, 0.206]), dot('#ffb3a0', [0.03, 0.02, 0.011], [side * 0.14, -0.026, 0.128], [0, side * 0.8, 0])]),
    ...directions(60).filter((out) => out.y > 0.5 && Math.abs(out.x) < 0.45).map((out, i) => bead(pick(['#ffb056', '#5fbf78'], i), 0.0105, [out.x * 0.178, out.y * 0.128, out.z * 0.163])),
  ]),
  eyes: bake(both((side) => [
    dot('#ffd45e', [0.057, 0.06, 0.03], [side * 0.13, 0, 0.1], [0, side * 0.5, 0]), dot(INK, [0.032, 0.05, 0.02], [side * 0.139, 0, 0.12], [0, side * 0.5, 0]),
    dot('#ffffff', 0.0145, [side * 0.139 + 0.015, 0.021, 0.134]), dot('#ffffff', 0.0065, [side * 0.139 - 0.012, -0.018, 0.136]),
  ])),
  /** The tongue, that reaches along +z. */
  tongue: bake([tube('#ff7f95', [[0, 0, 0], [0, 0.0, 0.07], [0, 0.018, 0.13]], 0.0125), dot('#ff7f95', [0.02, 0.012, 0.022], [0, 0.021, 0.135])]),
}

// ---------- Meerkat ----------

const FAWN = '#d9b184'
const FAWN_LIGHT = '#fbeacb'
const PATCH = '#6b4d3f'

export const meerkat = {
  body: furry([
    ball(FAWN, [0.125, 0.24, 0.12], [0, 0.31, -0.02]), ball(FAWN, [0.14, 0.14, 0.135], [0, 0.17, -0.02]), ball(FAWN_LIGHT, [0.09, 0.19, 0.065], [0, 0.29, 0.07]),
    ...both((side) => [ball(FAWN, [0.065, 0.1, 0.085], [side * 0.09, 0.11, 0.02]), ball(FAWN_LIGHT, [0.042, 0.03, 0.082], [side * 0.09, 0.03, 0.085])]),
    ...[0.4, 0.31, 0.22].map((y) => ball('#b98a5c', [0.085, 0.013, 0.03], [0, y, -0.12])),
  ], { length: 0.026, density: 70 }),
  tail: furry(range(16).map((i) => tuft(i > 12 ? PATCH : FAWN, 0.036 - i * 0.0011, [0.012 * i, 0.08 - Math.sin(i * 0.2) * 0.035, -0.12 - i * 0.02])), { length: 0.02, density: 70 }),
  arm: furry([ball(FAWN, [0.037, 0.1, 0.04], [0, -0.08, 0])], { length: 0.02, density: 74 }),
  hand: bake([dot(PATCH, [0.025, 0.028, 0.027], [0, -0.178, 0.006])]),
  head: furry([
    ball(FAWN, [0.158, 0.145, 0.145], [0, 0, 0]), ball(FAWN_LIGHT, [0.075, 0.058, 0.1], [0, -0.042, 0.12]), ...both((side) => ball(FAWN_LIGHT, [0.065, 0.055, 0.05], [side * 0.085, -0.055, 0.08])),
    // Dark patches keep the sun out of its eyes.
    ...both((side) => ball(PATCH, [0.052, 0.047, 0.036], [side * 0.076, 0.022, 0.112], [0, side * 0.5, side * -0.3])),
  ], { length: 0.021, density: 74, hair: shortFace }),
  face: bake([dot(INK, [0.022, 0.0175, 0.018], [0, -0.024, 0.219]), dot('#ffffff', 0.0055, [0.007, -0.016, 0.233]), ...mouth(-0.052, 0.205, 0.0135), ...blush(0.11, -0.04, 0.108, 0.024), ...whiskers(0.05, -0.045, 0.18, 0.075)]),
  eyes: eyes(0.074, 0.142, 0.027),
  ear: furry([ball(PATCH, [0.037, 0.036, 0.022], [0, 0.022, 0])], { length: 0.013, density: 80, hair: earHair }),
  earInside: bake([dot('#e9b99a', [0.02, 0.02, 0.008], [0, 0.021, 0.018])]),
}

// ---------- Desert fox ----------

const VANILLA = '#f9dfb0'
const MILK = '#fffaf0'
const sweep = path([[0.02, 0.08, -0.16], [0.16, 0.07, -0.29], [0.33, 0.085, -0.24], [0.41, 0.13, -0.08], [0.36, 0.17, 0.05]])

export const fennec = {
  body: furry([
    ball(VANILLA, [0.145, 0.195, 0.15], [0, 0.21, -0.03]), ball(MILK, [0.095, 0.13, 0.07], [0, 0.245, 0.08]),
    ...both((side) => [ball(VANILLA, [0.083, 0.095, 0.12], [side * 0.105, 0.1, -0.045]), ball(VANILLA, [0.043, 0.12, 0.048], [side * 0.063, 0.14, 0.1]), ball(MILK, [0.046, 0.032, 0.06], [side * 0.065, 0.032, 0.128])]),
  ], { length: 0.034, density: 64 }),
  tail: furry(range(18).map((i) => { const t = i / 17; return tuft(t > 0.8 ? '#8a6350' : VANILLA, 0.045 + Math.sin(Math.PI * Math.min(1, t * 0.85 + 0.08)) * 0.05, sweep.getPoint(t).toArray()) }), { length: 0.055, density: 50 }),
  head: furry([
    ball(VANILLA, [0.19, 0.165, 0.16], [0, 0, 0]), ...both((side) => ball(MILK, [0.092, 0.072, 0.075], [side * 0.1, -0.062, 0.075], [0, side * 0.5, 0])),
    ball(MILK, [0.058, 0.046, 0.1], [0, -0.05, 0.145]), ...both((side) => ball(MILK, [0.042, 0.03, 0.03], [side * 0.07, 0.072, 0.13])),
  ], { length: 0.03, density: 68, hair: shortFace }),
  face: bake([dot(INK, [0.024, 0.019, 0.019], [0, -0.032, 0.247]), dot('#ffffff', 0.006, [0.008, -0.023, 0.262]), ...mouth(-0.063, 0.226, 0.015), ...blush(0.13, -0.048, 0.127, 0.031), ...whiskers(0.075, -0.05, 0.195, 0.11)]),
  eyes: eyes(0.08, 0.151, 0.0345),
  /** Ears as big as its face, to keep cool. */
  ear: furry([{ shape: EAR, color: VANILLA, size: [0.108, 0.31, 0.044], shade: 0.12 }], { length: 0.024, density: 70, hair: earHair }),
  earInside: bake([{ shape: EAR, color: '#ffc4b8', size: [0.073, 0.235, 0.016], at: [0, 0.018, 0.037], turn: [-0.11, 0, 0], shade: 0 }, ...range(3).map((i) => dot(MILK, [0.014, 0.045, 0.008], [(i - 1) * 0.026, 0.05, 0.05], [0, 0, (1 - i) * 0.35]))]),
  scarf: bake([{ shape: new TorusGeometry(0.112, 0.026, 8, 26), color: '#3f9fc4', at: [0, 0.375, 0.01], turn: [Math.PI / 2 + 0.2, 0, 0], shade: 0.3 }, ...range(8).map((i) => bead('#ffd45e', 0.0115, [Math.sin((i - 3.5) * 0.4) * 0.137, 0.355 + Math.abs(i - 3.5) * 0.004, 0.012 + Math.cos((i - 3.5) * 0.4) * 0.132])), { shape: EAR, color: '#3f9fc4', size: [0.06, 0.12, 0.018], at: [0.03, 0.345, 0.145], turn: [Math.PI - 0.15, 0, 0.2], shade: 0.2 }]),
}

// ---------- Baby elephant ----------

const RAIN = '#a9bcd8'
const RAIN_DARK = '#93a7c6'
const SOFT = new SphereGeometry(1, 26, 18)
const skin = (color: string, size: number | Point, at: Point, turn?: Point): Piece => ({ shape: SOFT, color, size, at, turn, shade: 0.22 })
const crease = (at: Point, width: number, turn: Point = [0, 0, 0]): Piece => dot(RAIN_DARK, [width, 0.0045, 0.006], at, turn)

/** The bends of the trunk when it hangs down and when it is lifted. */
const trunk = (points: Point[]) => {
  const line = path(points)
  return bake([
    ...range(26).map((i) => { const t = i / 25; return skin(RAIN, [0.062 * (1 - t * 0.45), 0.062 * (1 - t * 0.45), 0.052], line.getPoint(t).toArray()) }),
    ...range(8).map((i): Piece => { const t = 0.12 + i * 0.1; const along = line.getTangent(t); return { shape: new TorusGeometry(0.0605 * (1 - t * 0.45), 0.0042, 5, 18), color: RAIN_DARK, at: line.getPoint(t).toArray(), turn: [-Math.asin(along.y), Math.atan2(along.x, along.z), 0] } }),
    dot('#ffc4cc', [0.03, 0.03, 0.018], line.getPoint(1).toArray(), [line.getTangent(1).y > 0 ? -1.1 : 0.7, 0, 0]),
  ])
}

export const elephant = {
  body: bake([
    skin(RAIN, [0.225, 0.215, 0.27], [0, 0.35, -0.06]), skin('#c4d3e8', [0.17, 0.12, 0.2], [0, 0.245, -0.04]),
    ...both((side) => [0.09, -0.2].flatMap((z): Piece[] => [
      { shape: PILL, color: RAIN, size: [0.08, 0.075, 0.08], at: [side * 0.12, 0.14, z], shade: 0.25 }, ...range(3).map((i) => dot('#fff1f0', [0.021, 0.019, 0.012], [side * 0.12 + (i - 1) * 0.04, 0.03, z + 0.077 - Math.abs(i - 1) * 0.012], [0, (i - 1) * 0.5, 0])),
      crease([side * 0.12, 0.12, z + 0.078], 0.035), crease([side * 0.12, 0.15, z + 0.079], 0.028),
    ])),
    tube(RAIN_DARK, [[0, 0.4, -0.31], [0.02, 0.32, -0.37], [0.0, 0.23, -0.37]], 0.014), dot('#6f7f9e', [0.024, 0.036, 0.024], [0, 0.21, -0.37]),
  ]),
  /** A small carpet with bells. */
  carpet: bake([
    ...range(9).flatMap((i) => range(7).map((n): Piece => { const angle = (n - 3) * 0.27; return box([0.062, 0.012, 0.034], (i + n) % 2 ? '#ff7f8f' : i % 4 === 0 ? '#ffd45e' : '#7a6fd0', [Math.sin(angle) * 0.234, 0.35 + Math.cos(angle) * 0.224, -0.2 + i * 0.033], [0, 0, -angle], 0.004) })),
    ...both((side) => range(5).map((i): Piece => ({ ...bead('#ffd45e', 0.016, [side * 0.185, 0.475, -0.19 + i * 0.062]), glow: 1.1 }))),
  ]),
  head: bake([
    skin(RAIN, [0.205, 0.2, 0.18], [0, 0, 0]), ...both((side) => skin(RAIN, [0.085, 0.075, 0.08], [side * 0.095, -0.085, 0.09])),
    ...both((side) => [dot('#ffb3c0', [0.036, 0.024, 0.013], [side * 0.152, -0.055, 0.138], [0, side * 0.75, 0]), tube('#fffaf0', [[side * 0.08, -0.115, 0.14], [side * 0.092, -0.135, 0.185], [side * 0.092, -0.12, 0.222]], 0.0145)]),
    ...range(7).map((i) => tube('#7f8fae', [[(i - 3) * 0.02, 0.185, 0.0], [(i - 3) * 0.032, 0.235 + (i % 2) * 0.016, 0.012]], 0.0048)),
    crease([0, 0.095, 0.158], 0.045, [-0.5, 0, 0]), crease([0, 0.122, 0.144], 0.034, [-0.6, 0, 0]),
  ]),
  trunkDown: trunk([[0, -0.035, 0.13], [0, -0.075, 0.23], [0, -0.17, 0.265], [0, -0.25, 0.27], [0, -0.29, 0.325]]),
  trunkUp: trunk([[0, -0.035, 0.13], [0, -0.06, 0.245], [0, 0.0, 0.335], [0, 0.11, 0.345], [0, 0.2, 0.3]]),
  eyes: eyes(0.097, 0.157, 0.033),
  /** One ear that starts at the origin and reaches to +x. */
  ear: bake([
    { ...skin(RAIN, [0.15, 0.17, 0.028], [0.125, -0.02, 0]), shade: 0.12 }, { ...skin(RAIN, [0.105, 0.11, 0.026], [0.115, -0.115, 0]), shade: 0.12 },
    { ...skin('#ffc9d2', [0.118, 0.135, 0.012], [0.12, -0.025, 0.021]), shade: 0.05 }, { ...skin('#ffc9d2', [0.075, 0.082, 0.012], [0.112, -0.115, 0.018]), shade: 0.05 },
  ]),
  drop: bake([{ shape: SMALL_BALL, color: '#bfeaff', size: 1, glow: 1.15 }]),
}
