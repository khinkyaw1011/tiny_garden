import { useRef } from 'react'
import { MathUtils, MeshBasicMaterial, SphereGeometry, Vector3, type BufferGeometry, type Group } from 'three'
import { animal, look, type Part } from './animalKit'
import { ball, blush, both, dot, eyes, grin, INK, tube } from './animalParts'
import { Solid, useLife } from './animalPieces'
import { bake, CONE, leafShape, pick, range, type Piece } from './bake'
import { furry } from './fur'
import type { Point } from './layout'

/** The five animals of the lavender hills. They are all very small, seen from close by. */

const feelers = (x: number, color: string, tip: string): Piece[] => both((side) => [tube(color, [[side * x * 0.5, 0.08, 0.02], [side * x * 0.9, 0.17, 0.03], [side * x * 1.5, 0.215, 0.06]], 0.0075), dot(tip, 0.022, [side * x * 1.5, 0.22, 0.062])])
const smile = (color: string, width: number, y: number, size: Point, at: Point = [0, 0, 0]): Piece => grin(color, width, y, 0.02, 0.005, [{ size, at }])
const six = (color: string, x: number, zs: number[], y = 0.13): Piece[] => both((side) => zs.map((z, i) => tube(color, [[side * x * 0.6, y, z], [side * x * 1.12, y * 0.95, z + (i - 1) * 0.03], [side * x * 1.3, 0.012, z + (i - 1) * 0.05]], 0.0135)))

/** Wing covers that open while the insect is in the air. */
function WingCovers({ at, open, halves }: { at: Point; open: number; halves: BufferGeometry[] }) {
  const ref = useRef<Group>(null)
  const last = useRef(new Vector3())
  const spread = useRef(0)
  useLife((time, delta) => {
    if (!ref.current) return
    spot.setFromMatrixPosition(ref.current.matrixWorld)
    const moving = spot.distanceTo(last.current) > delta * 0.05
    last.current.copy(spot)
    spread.current = MathUtils.damp(spread.current, moving ? 1 : 0, 7, delta)
    ref.current.children.forEach((half, i) => { half.rotation.set(-0.35 * spread.current, 0, (i ? 1 : -1) * (spread.current * open + Math.sin(time * 40) * 0.08 * spread.current)) })
  })
  return <group ref={ref} position={at}>{halves.map((shape, i) => <group key={i}><Solid shape={shape} castShadow /></group>)}</group>
}
const spot = new Vector3()

// ---------- Ladybug ----------

const half = (side: number) => bake([
  dot('#ef4a42', [0.105, 0.165, 0.2], [side * 0.088, 0, 0]), dot('#ef4a42', [0.175, 0.15, 0.185], [side * 0.022, -0.008, 0]),
  ...([[0.12, 0.6, 0.45, 0.034], [0.09, 0.75, -0.25, 0.038], [0.17, 0.25, 0.05, 0.034], [0.13, 0.3, -0.62, 0.03]] as const).map(([x, up, z, s]) => { const ring = Math.sqrt(Math.max(0, 1 - ((x - 0.088) / 0.105) ** 2 - z * z)); return dot(INK, [s, s, s], [side * (x + 0.004), Math.max(up * 0.1, ring * 0.158) - 0.008, z * 0.2]) }),
])
const ladyWing = leafShape({ width: 0.5, droop: 0.05, fold: 0.05, steps: 5, point: 0.6 })
const ladybug = animal(1.3,
  { solid: bake([dot('#3f3640', [0.165, 0.08, 0.195], [0, 0.135, -0.02]), ...six('#3f3640', 0.14, [0.09, -0.02, -0.13], 0.11), ...both((side): Piece => ({ shape: ladyWing, color: '#e6f4ff', size: [0.24, 0.1, 0.24], at: [side * 0.02, 0.2, 0.02], turn: [0, side * 0.35 + Math.PI / 2, 0.05] }))]) },
  { node: <WingCovers at={[0, 0.17, -0.02]} open={0.95} halves={[half(-1), half(1)]} /> },
  { at: [0, 0.205, 0.175], live: look, solid: bake([dot('#3f3640', [0.118, 0.11, 0.1], [0, 0, 0]), ...both((side) => dot('#fffaf4', [0.05, 0.056, 0.03], [side * 0.052, 0.012, 0.075])), dot('#ffd9c4', [0.075, 0.045, 0.045], [0, -0.05, 0.062]), smile('#b5605a', 0.032, -0.056, [0.075, 0.045, 0.045], [0, -0.05, 0.062]), ...blush(0.062, -0.045, 0.08, 0.02), ...feelers(0.06, '#3f3640', '#ef4a42')]), parts: [{ eyes: eyes(0.05, 0.1, 0.025), at: [0, 0.012, 0] }] },
)

// ---------- Caterpillar ----------

const GREEN = ['#9fd85a', '#b9e673']
const BOOTS = ['#ff7f6a', '#ffc93d', '#5fb8f0', '#b58cf2', '#ff9fc4']
const caterpillar = animal(1.12,
  ...range(6).map((i): Part => {
    const size = 0.118 - i * 0.007
    const at: Point = [Math.sin(i * 0.95) * 0.05, 0.15 - i * 0.005, 0.08 - i * 0.145]
    return {
      at, live: (part, time) => { part.position.y = at[1] + Math.max(0, Math.sin(time * 3.4 - i * 0.95)) * 0.05 },
      fur: furry([ball(GREEN[i % 2]!, size, [0, 0, 0])], { length: 0.024, density: 64 }),
      solid: bake([dot('#ffe27a', [size * 0.3, 0.016, size * 0.3], [0, size * 0.98, 0]), ...both((side) => [dot('#ffe27a', [0.012, size * 0.24, size * 0.24], [side * size * 0.98, 0.01, 0]), dot(GREEN[0]!, [0.022, 0.045, 0.022], [side * size * 0.6, -size * 0.88, 0]), dot(pick(BOOTS, i), [0.034, 0.03, 0.045], [side * size * 0.62, -0.118, 0.012])])]),
    }
  }),
  {
    at: [0, 0.31, 0.2], live: look, fur: furry([ball('#ffcf6a', [0.158, 0.148, 0.145], [0, 0, 0])], { length: 0.016, density: 78, hair: (_, out) => (out.z > 0.3 ? 0.25 : 1) }),
    solid: bake([...both((side) => [tube('#8a6a3a', [[side * 0.05, 0.13, 0], [side * 0.075, 0.21, 0.01], [side * 0.12, 0.25, 0.03]], 0.0085), dot('#ff7f6a', 0.027, [side * 0.125, 0.257, 0.032])]), dot('#ff9f5a', [0.024, 0.02, 0.018], [0, -0.012, 0.15]), smile('#a8603f', 0.05, -0.062, [0.162, 0.152, 0.149]), ...blush(0.105, -0.035, 0.105, 0.03)]),
    parts: [{ eyes: eyes(0.065, 0.13, 0.031), at: [0, 0.03, 0] }],
  },
)

// ---------- Dragonfly ----------

const GAUZE = leafShape({ width: 0.3, droop: 0.02, fold: 0.03, steps: 8, point: 0.55 })
const gauze = (side: number, back: boolean) => {
  const turn: Point = [0, side > 0 ? (back ? 0.32 : -0.14) : Math.PI - (back ? 0.32 : -0.14), 0]
  return bake([{ shape: GAUZE, color: back ? '#c9f0ff' : '#e0f7ff', size: [0.42, 0.2, 0.36], turn, glow: 1.05 }, ...[-0.25, 0.25].map((a): Piece => tube('#8fcfe8', [[0, 0.004, 0], [side * 0.2, 0.012, a * 0.14 + (back ? -0.065 : 0.03)], [side * 0.38, 0.008, a * 0.1 + (back ? -0.13 : 0.055)]], 0.0028)), dot('#5fa9d9', [0.026, 0.008, 0.012], [side * 0.365, 0.01, back ? -0.115 : 0.05])])
}
const beat = (offset: number): Part['live'] => (part, time) => { part.children.forEach((wing, i) => { wing.rotation.z = (i ? 1 : -1) * (0.16 + Math.sin(time * 34 + offset) * 0.42) }) }
const dragonfly = animal(1.5, { live: (part, time) => part.rotation.set(-0.12 + Math.sin(time * 1.6) * 0.06, 0, Math.sin(time * 1.2) * 0.06), parts: [
  { fur: furry([ball('#5fb8e0', [0.078, 0.08, 0.1], [0, 0, 0])], { length: 0.022, density: 70 }), solid: bake(six('#3f6f94', 0.055, [0.04, 0, -0.04], -0.05)) },
  { at: [0, 0, -0.08], live: (part, time) => part.rotation.set(Math.sin(time * 1.9) * 0.1, Math.sin(time * 1.4) * 0.14, 0), solid: bake([...range(9).map((i) => dot(pick(['#4fa0dc', '#7fd4e8', '#5fc4c4'], i), [0.037 - i * 0.0018, 0.037 - i * 0.0018, 0.04], [0, 0.004 * i, -0.02 - i * 0.052])), ...both((side) => dot('#4fa0dc', [0.012, 0.009, 0.03], [side * 0.014, 0.038, -0.49], [0, side * -0.3, 0]))]) },
  { at: [0, 0.055, 0.025], live: beat(0), parts: [-1, 1].map((side) => ({ at: [side * 0.03, 0, 0.02] as Point, solid: gauze(side, false) })) },
  { at: [0, 0.055, -0.035], live: beat(1.4), parts: [-1, 1].map((side) => ({ at: [side * 0.03, 0, 0] as Point, solid: gauze(side, true) })) },
  { at: [0, 0.035, 0.115], live: look, solid: bake([dot('#7fd4e8', [0.09, 0.08, 0.075], [0, 0, 0]), ...both((side) => dot('#5f8fe0', [0.056, 0.062, 0.05], [side * 0.07, 0.03, 0.02])), dot('#f4fbff', [0.06, 0.038, 0.035], [0, -0.032, 0.05]), smile('#4a7fa0', 0.03, -0.034, [0.06, 0.04, 0.037], [0, -0.032, 0.05]), ...blush(0.055, -0.025, 0.062, 0.016), ...both((side) => tube('#3f6f94', [[side * 0.02, 0.07, 0.03], [side * 0.032, 0.115, 0.045], [side * 0.05, 0.135, 0.07]], 0.0045))]), parts: [{ eyes: eyes(0.072, 0.063, 0.027), at: [0, 0.032, 0] }] },
] })

// ---------- Beetle ----------

const JADE = ['#3fb88f', '#5fd0a4', '#2f9f94']
const beetle = animal(1.28,
  { gloss: bake([dot('#2f5f58', [0.165, 0.09, 0.22], [0, 0.14, -0.05]), ...both((side) => [dot(JADE[0]!, [0.105, 0.145, 0.205], [side * 0.075, 0.18, -0.07], [0, side * -0.05, 0]), ...range(3).map((i) => tube(JADE[1]!, [[side * (0.05 + i * 0.045), 0.315 - i * i * 0.012 - 0.008, 0.06], [side * (0.055 + i * 0.047), 0.327 - i * i * 0.012 - 0.004, -0.07], [side * (0.045 + i * 0.04), 0.285 - i * i * 0.012, -0.2]], 0.0055))]), dot(JADE[2]!, [0.15, 0.115, 0.095], [0, 0.2, 0.115]), ...six('#2f5f58', 0.15, [0.1, -0.03, -0.16], 0.12)]) },
  {
    at: [0, 0.225, 0.225], live: look,
    gloss: bake([dot(JADE[0]!, [0.115, 0.105, 0.1], [0, 0, 0]), dot('#fff3dc', [0.078, 0.05, 0.045], [0, -0.045, 0.062]), smile('#8a6a4a', 0.036, -0.05, [0.078, 0.05, 0.045], [0, -0.045, 0.062]), ...blush(0.075, -0.03, 0.075, 0.021),
      // The big horn with two tips.
      ...range(9).map((i) => { const t = i / 8; return dot(JADE[2]!, 0.032 - t * 0.014, [0, 0.085 + t * 0.15, 0.045 + Math.sin(t * 2.4) * 0.075]) }), ...both((side) => ({ shape: CONE, color: JADE[2]!, size: [0.016, 0.075, 0.016], at: [side * 0.032, 0.262, 0.105], turn: [0.35, 0, side * -0.75] } satisfies Piece))]),
    parts: [{ eyes: eyes(0.057, 0.088, 0.027), at: [0, 0.022, 0] }],
  },
)

// ---------- Firefly ----------

const lamp = (part: Group, time: number) => part.scale.setScalar(1 + Math.sin(time * 3) * 0.07)
const MOTES = 8
const moteShape = new SphereGeometry(0.014, 8, 6)
const moteMaterial = new MeshBasicMaterial({ color: '#fff2a0', toneMapped: false })
/** Small lights that circle around it. */
function Motes() {
  const ref = useRef<Group>(null)
  useLife((time) => ref.current?.children.forEach((mote, i) => {
    const a = time * 0.8 + (i / MOTES) * Math.PI * 2
    mote.position.set(Math.cos(a) * (0.32 + (i % 3) * 0.06), Math.sin(time * 1.5 + i * 1.7) * 0.22, Math.sin(a) * 0.3)
    mote.scale.setScalar(0.6 + Math.sin(time * 4 + i * 2) * 0.4)
  }))
  return <group ref={ref}>{range(MOTES).map((i) => <mesh key={i} geometry={moteShape} material={moteMaterial} />)}</group>
}
const firefly = animal(1.45, { live: (part, time) => part.rotation.set(0.15, 0, Math.sin(time * 1.3) * 0.07), parts: [
  { fur: furry([ball('#7a5fb0', [0.095, 0.1, 0.085], [0, 0.02, 0])], { length: 0.03, density: 60 }), solid: bake(both((side) => [tube('#5f4a8a', [[side * 0.07, 0.03, 0.04], [side * 0.12, -0.01, 0.09], [side * 0.1, -0.045, 0.12]], 0.012), tube('#5f4a8a', [[side * 0.05, -0.05, 0.03], [side * 0.075, -0.12, 0.05], [side * 0.07, -0.16, 0.075]], 0.012)])) },
  { at: [0, -0.07, -0.06], live: lamp, solid: bake([{ ...dot('#ffe25a', [0.105, 0.13, 0.105], [0, -0.08, -0.03], [0.35, 0, 0]), glow: 1.7 }, ...range(3).map((i): Piece => ({ ...dot('#fff6b0', [0.108 - Math.abs(i - 1) * 0.013, 0.013, 0.108 - Math.abs(i - 1) * 0.013], [0, -0.035 - i * 0.05, -0.015 - i * 0.018], [0.35, 0, 0]), glow: 1.9 }))]) },
  { at: [0, 0.07, -0.045], live: beat(0), parts: [-1, 1].map((side) => ({ at: [side * 0.03, 0, 0] as Point, solid: bake([{ shape: ladyWing, color: '#e9e2ff', size: [0.3, 0.12, 0.3], turn: [0, side > 0 ? 0.25 : Math.PI - 0.25, 0.35], glow: 1.1 }, { shape: ladyWing, color: '#d4c8fa', size: [0.22, 0.1, 0.22], at: [0, -0.02, -0.02], turn: [0, side > 0 ? 0.55 : Math.PI - 0.55, 0.05], glow: 1.1 }]) })) },
  { at: [0, 0.175, 0.045], live: look, solid: bake([dot('#8f72c9', [0.128, 0.118, 0.112], [0, 0, 0]), dot('#ffe9d2', [0.098, 0.082, 0.05], [0, -0.012, 0.078]), smile('#a8605a', 0.036, -0.046, [0.098, 0.082, 0.05], [0, -0.012, 0.078]), ...blush(0.07, -0.028, 0.105, 0.021), ...both((side): Piece[] => [tube('#5f4a8a', [[side * 0.04, 0.1, 0.01], [side * 0.06, 0.175, 0.02], [side * 0.11, 0.21, 0.04]], 0.008), { ...dot('#ffe25a', 0.026, [side * 0.115, 0.215, 0.042]), glow: 1.6 }])]), parts: [{ eyes: eyes(0.047, 0.122, 0.026), at: [0, 0.005, 0] }] },
  { node: <Motes /> },
] })

export default { ladybug, caterpillar, dragonfly, beetle, firefly }
