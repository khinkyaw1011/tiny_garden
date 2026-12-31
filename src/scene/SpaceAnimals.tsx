import { useRef } from 'react'
import { MeshStandardMaterial, SphereGeometry, TorusGeometry, type Group } from 'three'
import { animal, ears, face, flap, look, type Part } from './animalKit'
import { ball, bead, blush, both, dot, eyes, grin, mouth, skinWings, tube } from './animalParts'
import { pulse, Solid, useLife } from './animalPieces'
import { bake, bakedMaterial, box, pick, PILL, range, STICK, THIN_STICK, type Piece } from './bake'
import { furry, shortFace } from './fur'
import type { Point } from './layout'
import { star } from './spacePlants'

/** The five animals of the faraway planet. */

const glass = new MeshStandardMaterial({ color: '#d9f0ff', emissive: '#9fd0ff', emissiveIntensity: 0.12, roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.27, depthWrite: false })
const BUBBLE = new SphereGeometry(1, 28, 20)
const shine = (at: Point, size: Point, turn: Point): Piece => ({ ...dot('#ffffff', size, at, turn), glow: 1.3 })

// ---------- Little alien ----------

const LIME = '#8fe07a'
const alien = animal(1.15,
  { solid: bake([dot(LIME, [0.125, 0.155, 0.115], [0, 0.215, 0]), dot('#d4f7b8', [0.085, 0.11, 0.05], [0, 0.205, 0.075]), ...both((side) => [dot(LIME, [0.05, 0.05, 0.055], [side * 0.06, 0.07, 0]), dot('#6fc45f', [0.058, 0.03, 0.082], [side * 0.066, 0.03, 0.03])]),
    // A belt with a star.
    { shape: new TorusGeometry(0.122, 0.02, 8, 30), color: '#7f6fe0', at: [0, 0.18, 0], turn: [Math.PI / 2, 0, 0], size: [1, 0.94, 1] }, ...star([0, 0.18, 0.138], 0.04)]) },
  { at: [0, 0.285, 0.02], live: (part, time) => part.children.forEach((arm, i) => { const wave = i ? pulse(time, 4, 1.8) : 0; arm.rotation.set(-0.15, 0, (i ? 1 : -1) * (0.4 + wave * (1.9 + Math.sin(time * 11) * 0.3))) }), parts: [-1, 1].map((side) => ({ at: [side * 0.115, 0, 0] as Point, solid: bake([dot(LIME, [0.029, 0.075, 0.029], [0, -0.06, 0]), ...[-1, 0, 1].map((i) => dot('#6fc45f', [0.0135, 0.022, 0.0135], [i * 0.021, -0.143 + Math.abs(i) * 0.008, 0], [0, 0, i * 0.4]))]) })) },
  {
    at: [0, 0.5, 0.02], live: look,
    solid: bake([dot(LIME, [0.215, 0.165, 0.165], [0, 0, 0]), grin('#4f8f4a', 0.045, -0.07, 0.018, 0.006, [{ size: [0.218, 0.168, 0.168], at: [0, 0, 0] }]), ...blush(0.145, -0.05, 0.118, 0.032), ...both((side) => dot('#b9f09f', [0.02, 0.014, 0.01], [side * 0.05, 0.135, 0.09]))]),
    parts: [
      { eyes: bake([...both((side) => [dot('#2f2a4a', [0.056, 0.066, 0.03], [side * 0.082, 0, 0.143], [0, side * 0.45, side * -0.25]), dot('#ffffff', 0.018, [side * 0.082 + 0.018, 0.026, 0.171]), dot('#a99fff', 0.0095, [side * 0.082 - 0.02, -0.028, 0.168])]), dot('#2f2a4a', [0.036, 0.04, 0.02], [0, 0.082, 0.137], [-0.45, 0, 0]), dot('#ffffff', 0.011, [0.011, 0.1, 0.149])]) },
      { at: [0, 0.14, 0], live: (part, time) => part.children.forEach((one, i) => { one.rotation.z = (i ? -1 : 1) * 0.28 + Math.sin(time * 3 + i * 2) * 0.12 }), parts: [-1, 1].map((side) => ({ at: [side * 0.075, 0, 0] as Point, solid: bake([{ shape: THIN_STICK, color: '#6fc45f', size: [0.0095, 0.13, 0.0095], at: [0, 0.06, 0] }, { ...dot('#ff8fd0', 0.03, [0, 0.14, 0]), glow: 1.35 }]) })) },
    ],
  },
)

// ---------- Space jellyfish ----------

const TENTACLES = 9
const strand = bake(range(9).map((i): Piece => ({ ...dot(pick(['#ff9fe0', '#c4a4ff', '#8fd4ff'], i), [0.018 - i * 0.0012, 0.022, 0.018 - i * 0.0012], [Math.sin(i * 0.9) * 0.016, -i * 0.034, 0]), glow: 1.3 })))
const dome = new SphereGeometry(1, 30, 14, 0, Math.PI * 2, 0, Math.PI * 0.56)
const jelly = new MeshStandardMaterial({ color: '#d9a4ff', emissive: '#a45fe8', emissiveIntensity: 0.55, roughness: 0.25, transparent: true, opacity: 0.72, side: 2 })
function Drifter() {
  const bell = useRef<Group>(null)
  const strands = useRef<Group>(null)
  useLife((time) => {
    // It opens and closes like an umbrella.
    const breath = Math.sin(time * 2.4)
    bell.current?.scale.set(1 + breath * 0.06, 1 - breath * 0.08, 1 + breath * 0.06)
    strands.current?.children.forEach((one, i) => { one.rotation.set(Math.sin(time * 1.6 + i) * 0.16, 0, Math.cos(time * 1.4 + i * 1.7) * 0.16) })
  })
  return (
    <group>
      <group ref={bell}>
        <mesh geometry={dome} material={jelly} scale={[0.25, 0.235, 0.25]} castShadow />
        <Solid shape={jellyBody} castShadow />
      </group>
      <group ref={strands}>{range(TENTACLES).map((i) => { const a = (i / TENTACLES) * Math.PI * 2; return <group key={i} position={[Math.cos(a) * 0.165, -0.035, Math.sin(a) * 0.165]}><Solid shape={strand} /></group> })}</group>
    </group>
  )
}
const jellyBody = bake([
  { ...dot('#ffc9f0', [0.165, 0.13, 0.165], [0, 0.03, 0]), glow: 1.1 }, ...range(14).map((i): Piece => { const a = i * 0.449; return { ...dot(i % 2 ? '#ffd0f4' : '#b9d4ff', 0.032, [Math.cos(a) * 0.243, -0.042, Math.sin(a) * 0.243]), glow: 1.2 } }),
  ...range(4).map((i): Piece => ({ ...dot('#fff0a6', 0.02 + (i % 2) * 0.008, [Math.sin(i * 1.7) * 0.11, 0.19 - i * 0.012, 0.03 + Math.cos(i * 1.7) * 0.07]), glow: 1.4 })), ...star([0, 0.26, 0], 0.055),
])
const jellyfish = animal(1.35, { node: <Drifter /> }, { at: [0, 0.035, 0.012], eyes: eyes(0.075, 0.225, 0.031) }, { solid: bake([...blush(0.13, -0.005, 0.2, 0.026), ...mouth(0.004, 0.238, 0.016)]) })

// ---------- Moon rover ----------

const wheel = bake([{ shape: new TorusGeometry(0.066, 0.034, 10, 24), color: '#5a5670' }, ...range(10).map((i) => box([0.026, 0.02, 0.078], '#777290', [Math.cos(i * 0.628) * 0.098, Math.sin(i * 0.628) * 0.098, 0], [0, 0, i * 0.628], 0.006)), { shape: STICK, color: '#ffc93d', size: [0.04, 0.05, 0.04], turn: [Math.PI / 2, 0, 0] }, ...range(5).map((i) => bead('#ffffff', 0.0095, [Math.cos(i * 1.256) * 0.024, Math.sin(i * 1.256) * 0.024, 0.026]))])
const roll: Part['live'] = (part, time) => { part.rotation.z = -(time * 1.1 + Math.sin(time * 1.1)) }
const rover = animal(1.12,
  ...sides((side) => [0.15, -0.02, -0.19].map((z): Part => ({ at: [side * 0.175, 0.112, z], turn: [0, Math.PI / 2, 0], parts: [{ live: roll, solid: wheel }] }))),
  { solid: bake([box([0.27, 0.12, 0.42], '#f7f4ff', [0, 0.215, -0.02], undefined, 0.045, 3), box([0.28, 0.03, 0.43], '#ff8a5f', [0, 0.19, -0.02], undefined, 0.012), ...both((side): Piece[] => [{ ...dot('#fff2b0', [0.028, 0.028, 0.014], [side * 0.085, 0.215, 0.192]), glow: 1.6 }, tube('#8a86a4', [[side * 0.13, 0.16, 0.15], [side * 0.145, 0.2, 0.06], [side * 0.13, 0.16, -0.02]], 0.0125)]),
    // A sun panel and a box of moon stones.
    box([0.34, 0.014, 0.19], '#3f5fae', [0, 0.35, -0.14], [-0.22, 0, 0], 0.005), ...range(8).map((i) => box([0.076, 0.006, 0.084], '#6f94e8', [((i % 4) - 1.5) * 0.082, 0.36 + (i < 4 ? 0.0095 : -0.0095), -0.14 + (i < 4 ? 0.044 : -0.044) * -1], [-0.22, 0, 0], 0.002)), { shape: STICK, color: '#8a86a4', size: [0.016, 0.1, 0.016], at: [0, 0.3, -0.14] }, ...range(4).map((i): Piece => ({ ...dot(pick(['#b9a4ff', '#8fe4ff', '#ffd27a'], i), 0.03, [-0.045 + i * 0.03, 0.285, 0.04 + (i % 2) * 0.03]), glow: 1.15 }))]) },
  // The camera is its face.
  { at: [0, 0.27, 0.11], live: (part, time) => part.rotation.set(Math.sin(time * 0.9) * 0.1, Math.sin(time * 0.6) * 0.4, pulse(time, 5, 1.2) * 0.22), parts: [
    { solid: bake([{ shape: STICK, color: '#8a86a4', size: [0.02, 0.2, 0.02], at: [0, 0.09, 0] }, ...range(3).map((i): Piece => ({ shape: new TorusGeometry(0.024, 0.0075, 6, 16), color: '#5a5670', at: [0, 0.05 + i * 0.045, 0], turn: [Math.PI / 2, 0, 0] })), box([0.27, 0.15, 0.13], '#f7f4ff', [0, 0.25, 0], undefined, 0.05, 3), ...both((side): Piece[] => [{ shape: STICK, color: '#5a5670', size: [0.052, 0.03, 0.052], at: [side * 0.066, 0.258, 0.07], turn: [Math.PI / 2, 0, 0] }, dot('#ffb3c8', [0.018, 0.011, 0.008], [side * 0.102, 0.206, 0.064])]), box([0.05, 0.012, 0.01], '#8a86a4', [0, 0.203, 0.066], undefined, 0.004), { shape: THIN_STICK, color: '#8a86a4', size: [0.007, 0.1, 0.007], at: [0.1, 0.365, 0] }, { ...dot('#ff6f8a', 0.02, [0.1, 0.42, 0]), glow: 1.5 }]) },
    { at: [0, 0.258, 0], eyes: bake(both((side) => [{ ...dot('#4fc4f4', [0.04, 0.04, 0.02], [side * 0.066, 0, 0.082]), glow: 1.1 }, dot('#2a3a66', [0.022, 0.024, 0.014], [side * 0.066, 0, 0.096]), dot('#ffffff', 0.01, [side * 0.066 + 0.01, 0.012, 0.108])])) },
  ] },
)
function sides<T>(make: (side: number) => T[]): T[] { return [...make(-1), ...make(1)] }

// ---------- Space guinea pig ----------

const TOFFEE = '#e0a05f'
const WHITE = '#f7f6fc'
const guineapig = animal(1.15,
  // A soft white suit.
  { solid: bake([dot(WHITE, [0.19, 0.2, 0.175], [0, 0.215, -0.01]), ...both((side) => [dot(WHITE, [0.075, 0.066, 0.105], [side * 0.115, 0.066, 0.055]), dot('#ff8a5f', [0.078, 0.03, 0.108], [side * 0.115, 0.032, 0.06])]), box([0.15, 0.1, 0.03], '#cdd6f0', [0, 0.23, 0.162], [-0.05, 0, 0], 0.014), ...range(3).map((i): Piece => ({ ...dot(pick(['#ff6f61', '#ffd04f', '#6fcf7a'], i), 0.0145, [-0.042 + i * 0.042, 0.248, 0.182]), glow: 1.25 })), box([0.09, 0.016, 0.012], '#5fb0ff', [0, 0.205, 0.18], undefined, 0.005), box([0.2, 0.2, 0.09], '#cdd6f0', [0, 0.27, -0.18], undefined, 0.035, 2), ...both((side): Piece => ({ shape: PILL, color: '#ff8a5f', size: [0.03, 0.05, 0.03], at: [side * 0.05, 0.28, -0.245] })), { shape: new TorusGeometry(0.13, 0.026, 8, 30), color: '#ff8a5f', at: [0, 0.365, 0.015], turn: [Math.PI / 2, 0, 0] }]) },
  { at: [0, 0.3, 0.03], live: (part, time) => part.children.forEach((arm, i) => { const wave = i ? pulse(time, 5, 1.8) : 0; arm.rotation.set(-0.5 - wave * 0.3, 0, (i ? 1 : -1) * (0.4 + wave * (1.5 + Math.sin(time * 10) * 0.25))) }), parts: [-1, 1].map((side) => ({ at: [side * 0.17, 0, 0] as Point, solid: bake([dot(WHITE, [0.045, 0.08, 0.045], [0, -0.05, 0]), { shape: new TorusGeometry(0.038, 0.011, 6, 18), color: '#ff8a5f', at: [0, -0.105, 0], turn: [Math.PI / 2, 0, 0] }, dot('#cdd6f0', 0.042, [0, -0.135, 0.004])]) })) },
  {
    at: [0, 0.525, 0.03], live: look,
    fur: furry([ball(TOFFEE, [0.15, 0.13, 0.135], [0, 0, 0]), ball('#ffffff', [0.05, 0.1, 0.06], [0, 0.02, 0.088]), ...both((side) => ball(side > 0 ? '#ffffff' : TOFFEE, [0.062, 0.05, 0.055], [side * 0.05, -0.055, 0.092])), ...range(3).map((i) => ball('#ffffff', [0.018, 0.034, 0.018], [(i - 1) * 0.026, 0.128, 0.03], [0, 0, (1 - i) * 0.4]))], { length: 0.03, density: 64, hair: shortFace }),
    solid: bake(face('#f08f9c', -0.026, 0.153, [0.1, -0.04, 0.102], 0.85)),
    parts: [{ eyes: eyes(0.074, 0.115, 0.027), at: [0, 0.02, 0] }, ears({ fur: furry([ball(TOFFEE, [0.042, 0.036, 0.016], [0, 0.026, 0])], { length: 0.014, density: 76 }), inside: bake([dot('#f9bccb', [0.025, 0.021, 0.006], [0, 0.026, 0.015])]), at: [0.115, 0.07, 0], lean: 1.0 })],
  },
  { at: [0, 0.54, 0.03], node: <mesh geometry={BUBBLE} material={glass} scale={0.235} renderOrder={2} />, solid: bake([shine([-0.13, 0.12, 0.148], [0.022, 0.05, 0.008], [-0.5, -0.65, -0.55]), shine([-0.165, 0.045, 0.158], [0.012, 0.018, 0.006], [-0.2, -0.8, -0.3])]) },
)

// ---------- Star dragon ----------

const DEEP = '#6f6ff0'
const PINKISH = '#ffb3ee'
const SPARKS = 12
function Stardust() {
  const ref = useRef<Group>(null)
  useLife((time) => ref.current?.children.forEach((one, i) => {
    const t = (time * 0.35 + i / SPARKS) % 1
    const a = i * 2.4 + t * 2
    one.position.set(Math.cos(a) * (0.2 + t * 0.28), -0.15 - t * 0.35 + Math.sin(a) * 0.1, -0.25 - t * 0.3)
    one.scale.setScalar(Math.sin(t * Math.PI) * 0.06 + 0.0001)
    one.rotation.z = time * 2 + i
  }))
  return <group ref={ref}>{range(SPARKS).map((i) => <mesh key={i} geometry={spark} material={bakedMaterial} />)}</group>
}
const spark = bake(star([0, 0, 0], 0.5, '#fff0a6'))
const freckles = (count: number, [x, y, z]: Point, at: Point): Piece[] => range(count).map((i): Piece => { const a = i * 2.4; const up = 0.85 - (i / count) * 0.8; const r = Math.sqrt(1 - up * up); return { ...dot(pick(['#fff6c4', '#ffffff', '#b9e4ff'], i), 0.007 + (i % 3) * 0.004, [at[0] + Math.cos(a) * r * x, at[1] + up * y, at[2] + Math.sin(a) * r * z]), glow: 1.45 } })
const stardragon = animal(1.42, { live: (part, time) => { part.position.y = Math.sin(time * 2.1) * 0.03; part.rotation.set(0.08, 0, Math.sin(time * 1.1) * 0.08) }, parts: [
  { solid: bake([dot(DEEP, [0.135, 0.15, 0.145], [0, 0, 0]), dot(PINKISH, [0.095, 0.115, 0.07], [0, -0.012, 0.085]), ...freckles(22, [0.137, 0.152, 0.147], [0, 0, 0]), ...both((side) => [dot(DEEP, [0.032, 0.05, 0.034], [side * 0.105, 0.0, 0.085], [-0.6, 0, side * 0.3]), dot(DEEP, [0.046, 0.06, 0.055], [side * 0.075, -0.135, 0.03]), dot(PINKISH, [0.036, 0.022, 0.045], [side * 0.078, -0.185, 0.055])])]) },
  { at: [0, -0.06, -0.12], live: (part, time) => part.rotation.set(Math.sin(time * 1.5) * 0.12, Math.sin(time * 1.2) * 0.25, 0), solid: bake([...range(9).map((i) => dot(DEEP, 0.072 - i * 0.0062, [Math.sin(i * 0.42) * 0.05, -Math.sin(i * 0.38) * 0.1 + i * 0.006, -i * 0.044])), ...freckles(9, [0.06, 0.06, 0.16], [0.02, -0.03, -0.14]), ...star([0.0, 0.025, -0.42], 0.085, '#ffe27a')]) },
  { at: [0, 0.06, -0.075], live: flap(0.32, 5.2, -0.05), parts: skinWings('#b9a4ff', '#8f7ff4').map((shape, i) => ({ at: [i ? 0.06 : -0.06, 0, 0] as Point, size: 1.22, solid: shape })) },
  {
    at: [0, 0.225, 0.055], live: look,
    solid: bake([dot(DEEP, [0.142, 0.13, 0.132], [0, 0, 0]), dot('#8f8ff8', [0.092, 0.066, 0.08], [0, -0.04, 0.098]), ...freckles(12, [0.143, 0.131, 0.133], [0, 0, -0.01]), ...both((side) => [bead('#4a4ac4', [0.009, 0.01, 0.007], [side * 0.03, -0.018, 0.172]), ...range(4).map((i): Piece => ({ ...dot('#ffe9a0', 0.022 - i * 0.004, [side * (0.066 + i * 0.012), 0.12 + i * 0.026, -0.02 - i * 0.012]), glow: 1.15 })), dot('#b9a4ff', [0.055, 0.03, 0.014], [side * 0.155, 0.03, -0.04], [0, side * 0.4, side * 0.5])]), grin('#4a4ac4', 0.05, -0.065, 0.02, 0.0055, [{ size: [0.094, 0.068, 0.082], at: [0, -0.04, 0.098] }]), ...blush(0.108, -0.03, 0.09, 0.027), ...star([0, 0.075, 0.115], 0.034, '#fff0a6', [-0.55, 0, 0])]),
    parts: [{ eyes: eyes(0.077, 0.112, 0.03), at: [0, 0.022, 0] }],
  },
  { node: <Stardust /> },
] })

export default { alien, jellyfish, rover, guineapig, stardragon }
