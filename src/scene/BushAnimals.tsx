import { Vector3 } from 'three'
import { animal, arms, ears, face, fourPaws, hops, look, sitting, soles, sway } from './animalKit'
import { ball, bead, birdLegs, birdWings, blush, both, dot, EAR, eyes, grin, INK, tuft } from './animalParts'
import { FoldingWings, pulse } from './animalPieces'
import { bake, CONE, LONG_LEAF, pick, range, type Piece } from './bake'
import { furry, plumage, quill, shortFace } from './fur'
import type { Point } from './layout'

/** The five animals of the koala woods. */

// ---------- Wombat ----------

const COCOA = '#a67f63'
const wombat = animal(1.18,
  { fur: furry([ball(COCOA, [0.21, 0.185, 0.25], [0, 0.245, -0.07]), ball(COCOA, [0.17, 0.165, 0.13], [0, 0.26, 0.09]), ball('#c9a688', [0.14, 0.09, 0.19], [0, 0.145, -0.03]), ...fourPaws('#8f6a52', 0.12, [0.1, -0.2], [0.058, 0.075, 0.066])], { length: 0.045, density: 58 }), solid: bake(both((side) => [0.1, -0.2].flatMap((z) => [-1, 0, 1].map((i) => bead('#f3e2d4', [0.009, 0.009, 0.016], [side * 0.12 + i * 0.026, 0.02, z + 0.1]))))) },
  {
    at: [0, 0.385, 0.18], live: (part, time) => part.rotation.set(pulse(time, 5, 1.6) * (0.3 + Math.sin(time * 15) * 0.07), Math.sin(time * 0.6) * 0.16, 0),
    fur: furry([ball(COCOA, [0.175, 0.145, 0.145], [0, 0, 0]), ball('#bb957a', [0.115, 0.075, 0.075], [0, -0.045, 0.105])], { length: 0.036, density: 62, hair: shortFace }),
    solid: bake([dot('#6b4f4a', [0.054, 0.036, 0.026], [0, -0.012, 0.178]), ...both((side) => bead(INK, [0.009, 0.011, 0.007], [side * 0.02, -0.016, 0.2])), dot('#ffffff', 0.008, [0.018, 0.01, 0.196]), ...face('#6b4f4a', -0.03, 0.172, [0.125, -0.035, 0.108]).slice(2)]),
    parts: [{ eyes: eyes(0.092, 0.132, 0.026), at: [0, 0.03, 0] }, ears({ fur: furry([ball(COCOA, [0.046, 0.05, 0.022], [0, 0.034, 0])], { length: 0.026, density: 66 }), inside: bake([dot('#e6b5a8', [0.024, 0.028, 0.008], [0, 0.034, 0.02])]), at: [0.115, 0.105, -0.01], lean: 0.5 })],
  },
)

// ---------- Kookaburra ----------

const BACKWARDS = new Vector3(0, -0.55, -1).normalize()
const BROWN = ['#8a6048', '#a0725a', '#74503e']
const laugh = (time: number) => pulse(time, 6, 2) * Math.abs(Math.sin(time * 15))
const kookaburra = animal(1.22,
  { solid: bake([
    dot('#fff6e8', [0.13, 0.155, 0.135], [0, 0.23, 0]), ...plumage({ center: [0, 0.23, 0], radius: [0.135, 0.16, 0.14], flow: BACKWARDS, size: 0.08, count: 110, color: (out, i) => (out.z > -0.1 ? pick(['#fffaf0', '#f6e8d6'], i) : pick(BROWN, i)) }),
    ...range(7).map((i) => quill(pick(['#c9785a', '#f0e0cc'], i), [(i - 3) * 0.014, 0.15, -0.1], [0, Math.PI / 2 + (i - 3) * 0.08, -0.45], 0.24, 0.7)), ...birdLegs(0.05, 0.08, '#c9a06a', 0.02),
  ]) },
  { node: <group scale={1.35}><FoldingWings shapes={birdWings(['#5f4a44', '#74503e'], ['#5fc4e8', '#8a6048', '#7fd4f0'], BROWN)} at={[0, 0.19, 0.03]} apart={0.09} /></group> },
  {
    at: [0, 0.425, 0.03], live: (part, time) => part.rotation.set(-pulse(time, 6, 2) * 0.4, Math.sin(time * 0.7) * 0.2 * (1 - pulse(time, 6, 2)), 0),
    solid: bake([dot('#fff6e8', [0.128, 0.115, 0.125], [0, 0, 0]), ...plumage({ center: [0, 0, 0], radius: [0.13, 0.117, 0.127], flow: BACKWARDS, size: 0.06, count: 64, color: (out, i) => (out.y > 0.62 ? pick(BROWN, i) : '#fffaf0') }), ...both((side) => dot('#8a6048', [0.03, 0.026, 0.085], [side * 0.108, 0.005, 0.03], [0, side * -0.25, 0])), dot('#5f5358', [0.044, 0.028, 0.1], [0, -0.002, 0.16]), { shape: CONE, color: '#5f5358', size: [0.042, 0.075, 0.026], at: [0, -0.004, 0.27], turn: [Math.PI / 2 + 0.08, 0, 0] }, ...blush(0.09, -0.035, 0.085, 0.025)]),
    parts: [{ at: [0, -0.022, 0.08], live: (part, time) => { part.rotation.x = laugh(time) * 0.6 }, solid: bake([dot('#d9b48f', [0.036, 0.015, 0.105], [0, -0.008, 0.09]), dot('#f29aa6', [0.024, 0.009, 0.07], [0, 0.003, 0.08])]) }, { eyes: eyes(0.071, 0.105, 0.026), at: [0, 0.032, 0] }],
  },
)

// ---------- Kangaroo ----------

const FAWN = '#d9976a'
const joeyHead = furry([ball(FAWN, [0.058, 0.054, 0.052], [0, 0, 0]), ball('#fff0dc', [0.03, 0.024, 0.03], [0, -0.014, 0.04]), ...both((side): Piece => ({ shape: EAR, color: FAWN, size: [0.017, 0.055, 0.011], at: [side * 0.03, 0.04, 0], turn: [0, 0, side * -0.35] }))], { length: 0.016, density: 78, hair: shortFace })
const kangaroo = animal(1.08, { live: hops(0.12, 3.2), parts: [
  { fur: furry([
    ball(FAWN, [0.16, 0.18, 0.165], [0, 0.265, -0.05]), ball(FAWN, [0.115, 0.15, 0.1], [0, 0.45, 0.005]), ball('#fff0dc', [0.1, 0.135, 0.07], [0, 0.265, 0.075]), ball('#fff0dc', [0.07, 0.1, 0.05], [0, 0.46, 0.065]),
    ...both((side) => [ball(FAWN, [0.068, 0.105, 0.1], [side * 0.13, 0.17, -0.01]), ball('#c98458', [0.044, 0.036, 0.135], [side * 0.135, 0.036, 0.07])]),
  ], { length: 0.024, density: 74 }) },
  // The tail rests on the ground.
  { at: [0, 0.18, -0.18], live: sway('y', 0.16, 1.6), fur: furry(range(8).map((i) => ball(FAWN, 0.066 - i * 0.0055, [0, -0.1 * Math.sin(i * 0.3), -i * 0.05])), { length: 0.02, density: 76 }) },
  // A baby looks out of the pouch.
  { solid: bake([dot('#e8b48c', [0.098, 0.085, 0.045], [0, 0.225, 0.12]), dot('#8a5f4a', [0.075, 0.018, 0.028], [0, 0.302, 0.132])]) },
  { at: [0, 0.345, 0.142], live: (part, time) => { part.position.y = 0.345 - pulse(time, 6.5, 1.6) * 0.085; part.rotation.y = Math.sin(time * 1.3) * 0.3 }, fur: joeyHead, solid: bake([dot(INK, [0.011, 0.008, 0.007], [0, -0.007, 0.069]), ...both((side) => bead(INK, 0.0105, [side * 0.026, 0.008, 0.045]))]) },
  { at: [0, 0.5, 0.06], live: sway('x', 0.12, 2), parts: [-1, 1].map((side) => ({ at: [side * 0.1, 0, 0] as Point, turn: [-0.75, 0, side * -0.22] as Point, fur: furry([ball(FAWN, [0.03, 0.075, 0.032], [0, -0.06, 0]), ball('#c98458', 0.029, [0, -0.13, 0.004])], { length: 0.016, density: 76 }) })) },
  {
    at: [0, 0.665, 0.045], live: look,
    fur: furry([ball(FAWN, [0.12, 0.112, 0.118], [0, 0, 0]), ball(FAWN, [0.068, 0.06, 0.09], [0, -0.035, 0.1]), ball('#fff0dc', [0.06, 0.036, 0.065], [0, -0.066, 0.105])], { length: 0.02, density: 76, hair: shortFace }),
    solid: bake(face(INK, -0.022, 0.188, [0.09, -0.03, 0.08], 0.95)),
    parts: [{ eyes: eyes(0.068, 0.1, 0.028), at: [0, 0.022, 0] }, ears({ fur: furry([ball(FAWN, [0.044, 0.1, 0.02], [0, 0.09, 0])], { length: 0.02, density: 72 }), inside: bake([dot('#f9cdb8', [0.025, 0.068, 0.007], [0, 0.092, 0.02])]), at: [0.068, 0.085, -0.02], lean: 0.38 })],
  },
] })

// ---------- Koala ----------

const ASH = '#aab2bd'
const koala = animal(1.15,
  { fur: sitting(ASH, '#f7f5f3', '#97a0ad', 0.046), solid: bake(soles('#6f6a74')) },
  arms(ASH, (part, time) => { part.position.y = 0.37 + Math.sin(time * 11) * 0.007 * pulse(time, 3.6, 2) }, '#97a0ad'),
  // A twig of eucalyptus.
  { at: [0.02, 0.31, 0.245], turn: [0.1, 0, -0.6], solid: bake([dot('#8a7a5a', [0.0085, 0.15, 0.0085], [0, 0, 0]), ...range(7).map((i): Piece => ({ shape: LONG_LEAF, color: pick(['#7fae98', '#93c9a6'], i), size: [0.17, 0.12, 0.26], at: [0, 0.02 + i * 0.019, 0], turn: [0, i * 2.4, 0.35] }))]) },
  {
    at: [0, 0.575, 0.035], live: look,
    fur: furry([ball(ASH, [0.2, 0.175, 0.17], [0, 0, 0]), ...both((side) => ball('#c4cad2', [0.075, 0.062, 0.055], [side * 0.075, -0.065, 0.115])), ball('#f7f5f3', [0.055, 0.035, 0.04], [0, -0.11, 0.115])], { length: 0.038, density: 60, hair: shortFace }),
    solid: bake([dot('#4a444e', [0.046, 0.064, 0.036], [0, -0.012, 0.177]), dot('#8a8490', [0.012, 0.02, 0.008], [0.014, 0.012, 0.208]), ...face(INK, -0.05, 0.172, [0.135, -0.045, 0.125]).slice(2)]),
    parts: [{ eyes: eyes(0.095, 0.153, 0.027), at: [0, 0.028, 0] }, ears({ fur: furry([ball(ASH, [0.092, 0.092, 0.04], [0, 0.05, 0]), ball('#f7f5f3', [0.056, 0.058, 0.02], [0, 0.045, 0.032])], { length: 0.05, density: 50 }), at: [0.155, 0.075, -0.01], lean: 0.95, turn: 0.15, twitch: 0.15 })],
  },
)

// ---------- Platypus ----------

const BARK = '#8f6650'
const dance = (time: number) => Math.sin(time * 5)
const platypus = animal(1.18, { live: (part, time) => { part.rotation.z = dance(time) * 0.08; part.position.y = Math.abs(dance(time)) * 0.03 }, parts: [
  { fur: furry([ball(BARK, [0.165, 0.2, 0.155], [0, 0.245, -0.01]), ball('#e6c4a0', [0.115, 0.15, 0.08], [0, 0.23, 0.085]), ...both((side) => ball(BARK, [0.055, 0.06, 0.06], [side * 0.085, 0.075, 0.02]))], { length: 0.03, density: 68 }), solid: bake(both((side) => [dot('#f2a03d', [0.06, 0.02, 0.085], [side * 0.095, 0.022, 0.09], [0, side * 0.3, 0]), ...[-1, 0, 1].map((i) => bead('#f2a03d', [0.022, 0.016, 0.03], [side * 0.12 + i * 0.036, 0.02, 0.16 - Math.abs(i) * 0.012]))])) },
  // The flat tail of a beaver.
  { at: [0, 0.12, -0.12], live: sway('x', 0.18, 5), fur: furry([ball('#74503f', [0.105, 0.028, 0.155], [0, 0, -0.12])], { length: 0.018, density: 74 }), solid: bake(range(9).map((i) => bead('#5f4033', [0.013, 0.007, 0.022], [((i % 3) - 1) * 0.045, 0.037, -0.07 - Math.floor(i / 3) * 0.05]))) },
  { at: [0, 0.35, 0.03], live: (part, time) => part.children.forEach((arm, i) => { arm.rotation.set(-0.5, 0, (i ? 1 : -1) * (0.95 + dance(time * 1.0 + i * 0.6) * 0.55)) }), parts: [-1, 1].map((side) => ({ at: [side * 0.13, 0, 0] as Point, fur: furry([ball(BARK, [0.036, 0.075, 0.038], [0, -0.065, 0])], { length: 0.022, density: 72 }), solid: bake([dot('#f2a03d', [0.04, 0.03, 0.018], [0, -0.145, 0.004])]) })) },
  {
    at: [0, 0.505, 0.035], live: look,
    fur: furry([ball(BARK, [0.158, 0.135, 0.145], [0, 0, 0]), ...both((side) => ball('#e6c4a0', [0.032, 0.024, 0.024], [side * 0.082, 0.07, 0.102])), tuft(BARK, [0.03, 0.035, 0.03], [0, 0.135, 0.01])], { length: 0.028, density: 68, hair: shortFace }),
    solid: bake([dot('#4a525f', [0.105, 0.03, 0.105], [0, -0.03, 0.175]), dot('#5f6977', [0.085, 0.022, 0.1], [0, -0.055, 0.165]), dot('#6f7a89', [0.115, 0.04, 0.03], [0, -0.028, 0.115]), ...both((side) => bead('#2f353f', [0.008, 0.006, 0.01], [side * 0.026, -0.0, 0.235])), grin('#2f353f', 0.075, -0.052, 0.014, 0.0045, [{ size: [0.107, 0.05, 0.107], at: [0, -0.042, 0.175] }]), ...blush(0.12, -0.02, 0.098, 0.028)]),
    parts: [{ eyes: eyes(0.077, 0.124, 0.027), at: [0, 0.035, 0] }],
  },
] })

export default { wombat, kookaburra, kangaroo, koala, platypus }
