import { animal, ears, face, fourPaws, look, sway } from './animalKit'
import { ball, band, bead, blush, both, dot, eyes, grin, INK, tube, tuft, whiskers } from './animalParts'
import { pulse } from './animalPieces'
import { bake, BALL, pick, range, STICK, type Piece } from './bake'
import { cluster, GEM, ICE } from './crystalPlants'
import { directions, furry, shortFace } from './fur'
import type { Point } from './layout'

/** The five animals of the crystal cave. */

// ---------- Mole ----------

const VELVET = '#6f6480'
const mole = animal(1.2,
  { fur: furry([ball(VELVET, [0.185, 0.19, 0.175], [0, 0.215, -0.02]), ball('#8d819e', [0.13, 0.14, 0.08], [0, 0.2, 0.095])], { length: 0.022, density: 78 }), solid: bake(both((side) => [dot('#f7a8b4', [0.05, 0.024, 0.07], [side * 0.09, 0.024, 0.11]), ...[-1, 0, 1].map((i) => bead('#f7a8b4', [0.013, 0.013, 0.022], [side * 0.09 + i * 0.026, 0.02, 0.175 - Math.abs(i) * 0.01]))])) },
  // Big hands for digging.
  { at: [0, 0.29, 0.08], live: (part, time) => part.children.forEach((hand, i) => { hand.rotation.set(-0.5 + Math.sin(time * 9 + i * Math.PI) * 0.35 * pulse(time, 4.5, 2), 0, (i ? 1 : -1) * 0.55) }), parts: [-1, 1].map((side) => ({ at: [side * 0.135, 0, 0] as Point, solid: bake([dot(VELVET, [0.035, 0.055, 0.035], [0, -0.03, 0]), dot('#f7a8b4', [0.062, 0.058, 0.026], [0, -0.1, 0.012]), ...range(4).map((i) => dot('#fff3ea', [0.0105, 0.03, 0.0105], [(i - 1.5) * 0.03, -0.158 + Math.abs(i - 1.5) * 0.01, 0.016], [0, 0, (i - 1.5) * 0.18]))]) })) },
  {
    at: [0, 0.445, 0.06], live: look,
    fur: furry([ball(VELVET, [0.155, 0.14, 0.145], [0, 0, 0]), ball('#8d819e', [0.066, 0.055, 0.09], [0, -0.035, 0.135])], { length: 0.02, density: 78, hair: shortFace }),
    solid: bake([dot('#ff8fa4', [0.036, 0.03, 0.03], [0, -0.022, 0.228]), dot('#ffffff', 0.0085, [0.012, -0.008, 0.25]), ...face(INK, -0.03, 0.205, [0.105, -0.03, 0.107]).slice(2, 4), ...blush(0.105, -0.03, 0.107, 0.028), ...whiskers(0.05, -0.04, 0.185, 0.09),
      // A yellow helmet with a lamp.
      dot('#ffcf3f', [0.152, 0.105, 0.146], [0, 0.085, -0.015]), { shape: STICK, color: '#f2b92e', size: [0.17, 0.014, 0.165], at: [0, 0.078, -0.005] }, { shape: STICK, color: '#6b6474', size: [0.04, 0.036, 0.04], at: [0, 0.135, 0.12], turn: [Math.PI / 2 - 0.2, 0, 0] }, { ...dot('#fffbd9', [0.032, 0.032, 0.014], [0, 0.139, 0.139]), glow: 1.8 }]),
    parts: [{ eyes: eyes(0.063, 0.128, 0.021), at: [0, 0.022, 0] }],
  },
)

// ---------- Salamander ----------

const FLAME = '#ff8f4a'
const salBody: Point[] = [[0, 0.115, 0.1], [0, 0.12, -0.03], [0, 0.115, -0.16]]
const spots = (list: [number, number, number, number][]): Piece[] => list.map(([x, y, z, s]): Piece => ({ ...dot('#5fe0f0', [s, s * 0.45, s], [x, y, z], [0, 0, -x * 5]), glow: 1.25 }))
const salamander = animal(1.35,
  { gloss: bake([...salBody.map((at, i) => dot(FLAME, [0.098 - i * 0.004, 0.082, 0.11], at)), dot('#ffe0a8', [0.075, 0.05, 0.2], [0, 0.082, -0.02]), ...spots([[0.04, 0.188, 0.06, 0.022], [-0.035, 0.196, -0.02, 0.026], [0.042, 0.19, -0.1, 0.023], [-0.045, 0.182, -0.17, 0.019], [-0.05, 0.176, 0.1, 0.016]]), ...both((side) => [0.09, -0.16].flatMap((z) => [tube(FLAME, [[side * 0.07, 0.1, z], [side * 0.15, 0.1, z + 0.02], [side * 0.165, 0.02, z + 0.045]], 0.021), ...[-1, 0, 1].map((i) => dot('#ffab6f', [0.0135, 0.01, 0.024], [side * 0.168 + i * 0.021, 0.012, z + 0.072 - Math.abs(i) * 0.009]))]))]) },
  { at: [0, 0.115, -0.24], live: sway('y', 0.38, 2.2), gloss: bake([...range(9).map((i) => dot(FLAME, [0.066 - i * 0.0062, 0.06 - i * 0.0055, 0.05], [Math.sin(i * 0.35) * 0.05, -i * 0.007, -i * 0.045])), ...spots([[0.01, 0.052, -0.06, 0.016], [0.035, 0.036, -0.15, 0.0135], [0.045, 0.02, -0.24, 0.011]])]) },
  {
    at: [0, 0.215, 0.215], live: look,
    gloss: bake([dot(FLAME, [0.138, 0.098, 0.12], [0, 0, 0]), dot('#ffe0a8', [0.118, 0.05, 0.1], [0, -0.045, 0.02]), ...both((side) => [dot(FLAME, 0.046, [side * 0.075, 0.068, 0.045]), ...blush(0.108, -0.015, 0.078, 0.026)]), grin('#a8553a', 0.085, -0.032, 0.026, 0.0055, [{ size: [0.14, 0.1, 0.122], at: [0, 0, 0] }]), ...spots([[0.0, 0.098, 0.0, 0.021], [-0.055, 0.08, -0.05, 0.015], [0.05, 0.083, -0.055, 0.017]]),
      // Feathery gills.
      ...both((side) => range(3).map((i): Piece => ({ ...dot(pick(['#5fe0f0', '#8ff0f4'], i), [0.05, 0.013, 0.018], [side * 0.152, 0.03 - i * 0.03, -0.045], [0, side * 0.5, side * (0.5 - i * 0.45)]), glow: 1.15 })))]),
    parts: [{ eyes: eyes(0.077, 0.082, 0.028), at: [0, 0.075, 0] }],
  },
)

// ---------- Armadillo ----------

const PLATE = ['#c9a9b8', '#b893a6']
const armBody: [Point, Point] = [[0.18, 0.175, 0.24], [0, 0.235, -0.06]]
const armadillo = animal(1.25,
  { solid: bake([dot('#f7dcd0', [0.15, 0.12, 0.2], [0, 0.17, -0.05]), dot(PLATE[0]!, ...armBody), ...range(9).map((i) => band(PLATE[i % 2]!, [0.186, 0.181, 0.24], armBody[1], -0.8 + i * 0.2, 0.026, dot)), ...range(9).flatMap((i) => { const z = -0.8 + i * 0.2; const r = Math.sqrt(1 - z * z); return range(5).map((n) => { const a = (n - 2) * 0.5 + (i % 2) * 0.12; return bead('#f3dbe2', 0.012, [Math.sin(a) * 0.196 * r, 0.235 + Math.cos(a) * 0.191 * r, -0.06 + z * 0.24]) }) }), ...fourPaws('#e6b9ae', 0.1, [0.08, -0.17], [0.046, 0.075, 0.052])]) },
  { at: [0, 0.17, -0.28], live: sway('y', 0.3, 2), solid: bake(range(7).map((i) => dot(PLATE[i % 2]!, [0.046 - i * 0.0055, 0.044 - i * 0.005, 0.032], [0, -i * 0.012, -i * 0.036]))) },
  {
    at: [0, 0.31, 0.19], live: look,
    solid: bake([dot('#f0c9bd', [0.112, 0.105, 0.112], [0, 0, 0]), dot('#f0c9bd', [0.055, 0.05, 0.1], [0, -0.03, 0.115]), dot(PLATE[0]!, [0.092, 0.05, 0.095], [0, 0.07, -0.005], [0.15, 0, 0]), ...range(6).map((i) => bead('#f3dbe2', 0.0115, [((i % 3) - 1) * 0.04, 0.118 - (i % 3 === 1 ? 0 : 0.008), 0.035 - Math.floor(i / 3) * 0.05])), ...face('#c9707f', -0.022, 0.21, [0.085, -0.025, 0.075], 0.9)]),
    parts: [{ eyes: eyes(0.063, 0.098, 0.026), at: [0, 0.018, 0] }, ears({ fur: furry([ball('#e6b9ae', [0.034, 0.066, 0.015], [0, 0.058, 0])], { length: 0.004, density: 90 }), inside: bake([dot('#f7a8b4', [0.019, 0.044, 0.006], [0, 0.058, 0.014])]), at: [0.07, 0.075, -0.035], lean: 0.45 })],
  },
)

// ---------- Chinchilla ----------

const SMOKE = '#a3abc9'
const chinchilla = animal(1.2,
  { fur: furry([ball(SMOKE, [0.195, 0.2, 0.185], [0, 0.215, -0.03]), ball('#f7f6fb', [0.135, 0.14, 0.09], [0, 0.19, 0.09]), ...both((side) => ball(SMOKE, [0.075, 0.085, 0.1], [side * 0.13, 0.105, 0.02]))], { length: 0.05, density: 56 }), solid: bake(both((side) => dot('#f7b9c4', [0.036, 0.022, 0.068], [side * 0.105, 0.024, 0.13], [0, side * 0.2, 0]))) },
  { at: [0, 0.16, -0.19], live: sway('y', 0.3, 1.7), fur: furry(range(6).map((i) => tuft(i > 3 ? '#7f88ab' : SMOKE, [0.06, 0.062, 0.05], [0.02 * i, 0.02 + i * i * 0.0105, -0.03 - Math.sin(i * 0.42) * 0.12])), { length: 0.056, density: 48 }) },
  // It holds a blue crystal like a nut.
  { at: [0, 0.235, 0.205], live: (part, time) => { part.position.y = 0.235 + Math.sin(time * 14) * 0.005 * pulse(time, 3.5, 1.6) }, solid: bake([{ shape: GEM, color: '#7fd8ff', size: [0.032, 0.052, 0.032], glow: 1.3 }, ...both((side) => dot('#f7b9c4', [0.018, 0.016, 0.024], [side * 0.036, 0, -0.004]))]) },
  {
    at: [0, 0.435, 0.05], live: look,
    fur: furry([ball(SMOKE, [0.155, 0.142, 0.145], [0, 0, 0]), ...both((side) => ball('#f7f6fb', [0.055, 0.046, 0.05], [side * 0.045, -0.055, 0.105]))], { length: 0.034, density: 62, hair: shortFace }),
    solid: bake([...face('#f08fa4', -0.024, 0.168, [0.11, -0.04, 0.108], 0.85), ...whiskers(0.075, -0.045, 0.14, 0.14)]),
    parts: [{ eyes: eyes(0.079, 0.126, 0.03), at: [0, 0.024, 0] }, ears({ fur: furry([ball(SMOKE, [0.078, 0.088, 0.02], [0, 0.07, 0])], { length: 0.016, density: 76 }), inside: bake([dot('#f9bccb', [0.054, 0.063, 0.008], [0, 0.07, 0.019])]), at: [0.105, 0.105, -0.02], lean: 0.6, turn: 0.15 })],
  },
)

// ---------- Little golem ----------

const STONE = ['#8f94ab', '#a2a7bd', '#7f849c']
const stone = (size: Point, at: Point, seed: number): Piece[] => [dot(STONE[seed % 3]!, size, at), ...directions(16).map((out, i) => dot(pick(STONE, i + seed), [size[0] * 0.34, size[1] * 0.32, size[2] * 0.34], [at[0] + out.x * size[0] * 0.8, at[1] + out.y * size[1] * 0.8, at[2] + out.z * size[2] * 0.8], [i, i * 2, i * 3])).filter((_, i) => i % 3 !== 1)]
const light = (time: number) => 1 + pulse(time, 4, 1.6) * 0.18
const golem = animal(1.12,
  { solid: bake([...stone([0.2, 0.185, 0.165], [0, 0.29, 0], 0), ...both((side) => stone([0.078, 0.075, 0.09], [side * 0.1, 0.072, 0.02], 1)),
    // Moss on its shoulders.
    ...both((side) => directions(14).filter((out) => out.y > 0).map((out, i) => bead(pick(['#7fc48a', '#9fdc9a'], i), 0.026, [side * 0.12 + out.x * 0.07, 0.43 + out.y * 0.02, out.z * 0.075]))),
    ...cluster([0.05, 0.4, -0.12], 0.24, ['#8fe4ff', '#b7a4ff'], 5, 1.3)]) },
  { at: [0, 0.3, 0.165], live: (part, time) => part.scale.setScalar(light(time)), solid: bake([{ shape: BALL, color: '#d9f6ff', size: [0.052, 0.06, 0.02], glow: 1.3 }, { shape: GEM, color: '#7fe6ff', size: [0.045, 0.06, 0.035], at: [0, 0, 0.018], glow: 1.55 }]) },
  { at: [0, 0.39, 0], live: (part, time) => part.children.forEach((arm, i) => { arm.rotation.set(Math.sin(time * 1.4 + i * 2) * 0.16, 0, (i ? 1 : -1) * (0.3 + (i ? pulse(time, 6, 2) * (1.7 + Math.sin(time * 9) * 0.25) : 0))) }), parts: [-1, 1].map((side) => ({ at: [side * 0.2, 0, 0] as Point, solid: bake([...stone([0.055, 0.075, 0.055], [0, -0.05, 0], 2), ...stone([0.072, 0.07, 0.07], [side * 0.012, -0.17, 0.012], 0)]) })) },
  {
    at: [0, 0.555, 0.025], live: look,
    solid: bake([...stone([0.15, 0.125, 0.13], [0, 0, 0], 1).filter((_, i) => i === 0 || i % 2 === 0), dot('#b9bdd0', [0.125, 0.1, 0.06], [0, -0.006, 0.088]), ...both((side): Piece[] => [{ ...dot('#8ff4ff', [0.028, 0.034, 0.014], [side * 0.053, 0.012, 0.142]), glow: 1.5 }, { ...dot('#ffffff', [0.0095, 0.011, 0.006], [side * 0.053 + 0.009, 0.026, 0.153]), glow: 1.4 }, dot('#ffb3c8', [0.022, 0.012, 0.01], [side * 0.087, -0.026, 0.127])]), grin('#5f647c', 0.032, -0.044, 0.014, 0.0055, [{ size: [0.127, 0.102, 0.062], at: [0, -0.006, 0.088] }]), ...cluster([0, 0.105, -0.01], 0.17, ICE, 6, 1.35)]),
  },
)

export default { mole, salamander, armadillo, chinchilla, golem }
