import { LatheGeometry, MeshStandardMaterial, Vector2, Vector3 } from 'three'
import { animal, arms, ears, face, flap, fourPaws, hops, look, sway, type Part } from './animalKit'
import { ball, bead, birdLegs, birdWings, blush, both, dot, eyes, grin, INK, tuft } from './animalParts'
import { FoldingWings, pulse } from './animalPieces'
import { bake, CONE, pick, range, type Piece } from './bake'
import { furry, plumage, quill, shortFace } from './fur'
import type { Point } from './layout'
import { hat, lanternPumpkin } from './spookyPlants'

/** The five animals of the spooky manor. Nobody has to be afraid of them. */

// ---------- Fluffy spider ----------

const PLUM = '#8a6fc9'
const leg = furry([ball(PLUM, [0.024, 0.09, 0.024], [0, 0.055, 0], [0, 0, 0]), ball('#c9b3f2', [0.026, 0.026, 0.026], [0, 0.14, 0])], { length: 0.024, density: 62 })
const shin = furry([ball(PLUM, [0.02, 0.105, 0.02], [0, -0.09, 0]), ball('#ffb35f', [0.03, 0.024, 0.036], [0, -0.18, 0.006])], { length: 0.02, density: 66 })
const spider = animal(1.22,
  // Four legs on each side, knees up.
  { at: [0, 0.2, -0.02], live: (part, time) => part.children.forEach((one, i) => { const wave = i === 4 ? pulse(time, 5, 1.8) : 0; one.rotation.x = Math.sin(time * 4 + i * 1.9) * 0.05 - wave * 0.9 }), parts: range(8).map((i): Part => { const side = i < 4 ? -1 : 1; const turn = 0.75 - (i % 4) * 0.5; return { turn: [0, side > 0 ? -turn : Math.PI + turn, 0], parts: [{ at: [0.11, 0, 0], turn: [0, 0, -0.95], fur: leg }, { at: [0.225, 0.08, 0], turn: [0, 0, 0.28], size: [1, 1.32, 1], fur: shin }] } }) },
  { fur: furry([ball(PLUM, [0.165, 0.155, 0.165], [0, 0.27, -0.13]), ...range(3).map((i) => ball('#c9b3f2', [0.036, 0.022, 0.03], [(i - 1) * 0.07, 0.405 - Math.abs(i - 1) * 0.022, -0.12]))], { length: 0.05, density: 52 }) },
  {
    at: [0, 0.27, 0.09], live: look, fur: furry([ball(PLUM, [0.155, 0.145, 0.135], [0, 0, 0]), ...range(5).map((i) => tuft('#a78be0', [0.018, 0.045, 0.018], [(i - 2) * 0.03, 0.145 - Math.abs(i - 2) * 0.012, 0], [0, 0, (2 - i) * 0.3]))], { length: 0.034, density: 62, hair: shortFace }),
    solid: bake([...both((side) => [bead('#ffffff', 0.024, [side * 0.066, 0.094, 0.1]), bead(INK, 0.0135, [side * 0.067, 0.096, 0.12])]), grin('#4f3a7c', 0.042, -0.055, 0.022, 0.006, [{ size: [0.16, 0.15, 0.14], at: [0, 0, 0] }]), ...both((side): Piece => ({ shape: CONE, color: '#ffffff', size: [0.0095, 0.022, 0.0095], at: [side * 0.022, -0.066, 0.13], turn: [Math.PI, 0, 0] })), ...blush(0.105, -0.035, 0.098, 0.028)]),
    parts: [{ eyes: eyes(0.05, 0.12, 0.034), at: [0, 0.018, 0] }],
  },
)

// ---------- Crow ----------

const NIGHT = ['#4a4560', '#575272', '#3f3a52']
const FLOW = new Vector3(0, -0.45, -1).normalize()
const crow = animal(1.2,
  { solid: bake([dot(NIGHT[0]!, [0.125, 0.15, 0.15], [0, 0.23, -0.01]), ...plumage({ center: [0, 0.23, -0.01], radius: [0.13, 0.155, 0.155], flow: FLOW, size: 0.085, count: 105, color: (_, i) => pick(NIGHT, i) }), ...range(7).map((i) => quill(pick(NIGHT, i), [(i - 3) * 0.014, 0.18, -0.12], [0, Math.PI / 2 + (i - 3) * 0.09, -0.3], 0.21, 0.75)), ...birdLegs(0.052, 0.09, '#8a7f94', 0.02)]) },
  { node: <group scale={1.35}><FoldingWings shapes={birdWings(NIGHT, ['#6a6590', '#575272'], NIGHT)} at={[0, 0.195, 0.025]} apart={0.088} /></group> },
  {
    at: [0, 0.425, 0.045], live: (part, time) => part.rotation.set(0, Math.sin(time * 0.8) * 0.25, pulse(time, 4, 1) * 0.35),
    solid: bake([dot(NIGHT[0]!, [0.112, 0.105, 0.11], [0, 0, 0]), ...plumage({ center: [0, 0, 0], radius: [0.114, 0.107, 0.112], flow: FLOW, size: 0.055, count: 56, color: (_, i) => pick(NIGHT, i) }), ...both((side) => dot('#d9d3ec', [0.036, 0.04, 0.022], [side * 0.057, 0.018, 0.09], [0, side * 0.5, 0])), { shape: CONE, color: '#ffb03d', size: [0.036, 0.13, 0.032], at: [0, -0.018, 0.165], turn: [Math.PI / 2 + 0.12, 0, 0] }, ...blush(0.082, -0.03, 0.07, 0.02), ...hat([0.01, 0.092, -0.015], 0.17, '#7f5fc4', '#ff9a3d', [-0.12, 0, -0.14])]),
    parts: [{ eyes: eyes(0.057, 0.106, 0.021), at: [0, 0.02, 0] }],
  },
)

// ---------- Skunk ----------

const BLACK = '#4b4654'
const skunk = animal(1.18,
  { fur: furry([ball(BLACK, [0.15, 0.145, 0.195], [0, 0.23, -0.05]), ball(BLACK, [0.12, 0.13, 0.1], [0, 0.26, 0.08]), ...both((side) => ball('#ffffff', [0.028, 0.026, 0.17], [side * 0.052, 0.355, -0.06])), ...fourPaws(BLACK, 0.085, [0.09, -0.16], [0.045, 0.08, 0.052])], { length: 0.034, density: 64 }) },
  // The tail is bigger than the skunk.
  { at: [0, 0.29, -0.2], live: (part, time) => part.rotation.set(Math.sin(time * 1.4) * 0.08, 0, Math.sin(time * 1.1) * 0.14), fur: furry([...range(8).map((i) => { const a = i * 0.33; return tuft(BLACK, [0.085 + Math.sin(a) * 0.035, 0.085, 0.07], [0, 0.02 + Math.sin(a * 0.72) * 0.42, -0.05 - Math.sin(a * 1.25) * 0.13]) }), ...range(8).map((i) => { const a = i * 0.33; return tuft('#ffffff', [0.036, 0.066, 0.04], [0, 0.04 + Math.sin(a * 0.72) * 0.435, -0.115 - Math.sin(a * 1.25) * 0.135]) }), tuft('#ffffff', [0.06, 0.055, 0.055], [0, 0.49, -0.045])], { length: 0.062, density: 46 }) },
  {
    at: [0, 0.42, 0.14], live: look,
    fur: furry([ball(BLACK, [0.14, 0.125, 0.13], [0, 0, 0]), ball('#ffffff', [0.03, 0.085, 0.06], [0, 0.065, 0.06], [-0.6, 0, 0]), ball('#6a6474', [0.058, 0.046, 0.07], [0, -0.04, 0.115])], { length: 0.03, density: 64, hair: shortFace }),
    solid: bake([...face('#ff9fb0', -0.024, 0.186, [0.098, -0.03, 0.095], 0.9), ...lanternPumpkin([0.088, 0.108, 0.035], 0.075, 0.3)]),
    parts: [{ eyes: eyes(0.071, 0.117, 0.027), at: [0, 0.02, 0] }, { solid: bake(both((side) => dot('#fffaf4', [0.0305, 0.0345, 0.006], [side * 0.071, 0.02, 0.113], [0, side * 0.45, 0]))) }, ears({ fur: furry([ball(BLACK, [0.042, 0.046, 0.022], [0, 0.03, 0])], { length: 0.022, density: 68 }), inside: bake([dot('#f7a8b4', [0.022, 0.026, 0.008], [0, 0.03, 0.02])]), at: [0.095, 0.092, -0.01], lean: 0.5 })],
  },
)

// ---------- Fluffy monster ----------

const MINT = '#5fc9a8'
const monster = animal(1.14, { live: hops(0.05, 3.6), parts: [
  { fur: furry([ball(MINT, [0.215, 0.25, 0.195], [0, 0.31, 0]), ball(MINT, [0.2, 0.13, 0.19], [0, 0.17, 0]), ball('#a9ecd2', [0.13, 0.12, 0.07], [0, 0.185, 0.14]), ...both((side) => ball('#4fb596', [0.075, 0.045, 0.1], [side * 0.1, 0.045, 0.07]))], { length: 0.07, density: 42, hair: (spot, out) => (out.z > 0.45 && spot.y > 0.24 ? 0.28 : 1) }),
    solid: bake([...both((side) => [-1, 0, 1].map((i) => bead('#fff3dc', [0.013, 0.013, 0.02], [side * 0.1 + i * 0.042, 0.034, 0.18 - Math.abs(i) * 0.014]))), ...both((side): Piece[] => range(4).map((i) => dot(i % 2 ? '#ffc48a' : '#ffa95f', 0.036 - i * 0.0065, [side * (0.1 + i * 0.017), 0.535 + i * 0.032, 0]))),
      // A big smile with two teeth.
      dot('#5a3a5c', [0.088, 0.045, 0.03], [0, 0.29, 0.198], [0.1, 0, 0]), dot('#ff8fa4', [0.055, 0.02, 0.02], [0, 0.268, 0.215]), ...both((side) => dot('#ffffff', [0.0165, 0.021, 0.008], [side * 0.034, 0.32, 0.219])), ...blush(0.14, 0.33, 0.165, 0.034)]) },
  { at: [0, 0.435, 0], eyes: eyes(0.066, 0.196, 0.042) }, { solid: bake(both((side) => dot('#ffffff', [0.056, 0.062, 0.012], [side * 0.066, 0.435, 0.183], [0, side * 0.3, 0]))) },
  { ...arms(MINT, (part, time) => part.children.forEach((arm, i) => { arm.rotation.set(-0.5, 0, (i ? 1 : -1) * (0.85 + Math.sin(time * 3 + i) * 0.2 + pulse(time, 3.6, 1.4) * 0.8)) }), '#4fb596'), at: [0, 0.35, 0.02], size: [1.2, 1.05, 1.05] },
] })

// ---------- Friendly ghost ----------

const SHEET = new LatheGeometry([[0, 0.3], [0.09, 0.29], [0.17, 0.235], [0.205, 0.14], [0.21, 0], [0.225, -0.14], [0.265, -0.25]].map(([x, y]) => new Vector2(x, y)), 36)
{
  // The hem hangs in folds.
  const spot = SHEET.getAttribute('position')
  for (let i = 0; i < spot.count; i++) {
    const [x, y, z] = [spot.getX(i), spot.getY(i), spot.getZ(i)]
    const low = Math.max(0, 0.02 - y) / 0.27
    const wave = Math.cos(Math.atan2(z, x) * 7)
    spot.setXYZ(i, x * (1 + wave * 0.1 * low), y - wave * 0.035 * low, z * (1 + wave * 0.1 * low))
  }
  SHEET.computeVertexNormals()
}
const veil = new MeshStandardMaterial({ color: '#ffffff', emissive: '#b9b3ff', emissiveIntensity: 0.42, roughness: 0.9, transparent: true, opacity: 0.93, side: 2 })
const HAND = [-1, 1].map((side) => bake([dot('#ffffff', [0.085, 0.05, 0.045], [side * 0.045, 0, 0.02], [0, side * -0.4, 0])]))
const giggle = (time: number) => pulse(time, 5, 1.6)
const ghost = animal(1.5, { live: (part, time) => { part.rotation.set(0, Math.sin(time * 0.8) * 0.12, Math.sin(time * 1.4) * 0.07 + Math.sin(time * 22) * 0.03 * giggle(time)); part.scale.set(1, 1 + Math.sin(time * 1.9) * 0.03, 1) }, parts: [
  { node: <mesh geometry={SHEET} material={veil} castShadow /> },
  { at: [0, 0.05, 0.05], live: flap(0.28, 2.6, 0.35), parts: [-1, 1].map((side) => ({ at: [side * 0.19, 0, 0] as Point, node: <mesh geometry={HAND[side > 0 ? 1 : 0]} material={veil} castShadow /> })) },
  { at: [0, 0.13, 0], eyes: eyes(0.068, 0.192, 0.034) },
  { solid: bake([...blush(0.12, 0.075, 0.168, 0.03), dot('#6b4f7c', [0.034, 0.03, 0.012], [0, 0.055, 0.207]), dot('#ff9fb0', [0.02, 0.012, 0.01], [0, 0.041, 0.213])]) },
  { at: [0.075, 0.275, -0.01], turn: [0, 0, -0.3], live: sway('z', 0.05, 2, -0.3), solid: bake(hat([0, 0, 0], 0.24, '#7f5fc4', '#ff9a3d')) },
  // It carries a little pumpkin lamp.
  { at: [0.235, -0.12, 0.12], live: sway('z', 0.18, 2.1), solid: bake([dot('#8a7f94', [0.004, 0.05, 0.004], [0, 0.0, 0]), ...lanternPumpkin([0, -0.13, 0], 0.115)]) },
] })

export default { spider, crow, skunk, monster, ghost }
