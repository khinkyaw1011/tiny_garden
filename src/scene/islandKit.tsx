import { useFrame } from '@react-three/fiber'
import { useRef, type ComponentProps, type ReactNode } from 'react'
import { AdditiveBlending, CircleGeometry, Color, MeshStandardMaterial, ShaderMaterial, TorusGeometry, type BufferGeometry, type Group } from 'three'
import { BALL, bakedMaterial, box, pick, PILL, place, range, seededRandom, SMALL_BALL, STICK, type Piece } from './bake'
import { Boat, Clouds, Fence, Floating, Swaying } from './common'
import { isSmallDevice } from './device'
import { Drifting } from './Drifting'
import { directions } from './fur'
import { Lawn } from './Land'
import { onCircle, WATER_LEVEL, type Point } from './layout'
import { leaf, limb, PETAL } from './plantParts'

/** From level 11 on, every island is put together in the same way. Only its parts differ. */
export function IslandScene({ lawn, bare, blades = 15000, house, houseAt = [0, 0, -3.65], still, post, panel, trees, floating = [], drift, clouds, children }: {
  lawn: string[]
  /** Where no grass grows. Must be a constant. */
  bare?: [number, number, number][]
  blades?: number
  house: BufferGeometry
  houseAt?: Point
  /** Everything that never moves, in one shape. */
  still: BufferGeometry
  post: BufferGeometry
  panel: BufferGeometry
  trees: [BufferGeometry, Point][]
  floating?: [BufferGeometry, x: number, z: number][]
  drift?: Omit<ComponentProps<typeof Drifting>, 'count'> & { count: number }
  clouds?: MeshStandardMaterial
  children?: ReactNode
}) {
  const share = isSmallDevice() ? 0.48 : 1
  return (
    <group>
      <Lawn colors={lawn} bare={bare} count={Math.round(blades * share)} />
      <mesh geometry={house} material={bakedMaterial} position={houseAt} castShadow receiveShadow />
      <Fence post={post} panel={panel} />
      <mesh geometry={still} material={bakedMaterial} castShadow receiveShadow />
      {trees.map(([geometry, at]) => <Swaying key={at.join()} geometry={geometry} position={at} />)}
      <Boat />
      {floating.map(([geometry, x, z]) => <Floating key={`${x}/${z}`} geometry={geometry} position={[x, WATER_LEVEL + 0.06, z]} />)}
      {drift && <Drifting {...drift} count={Math.round(drift.count * share)} />}
      <Clouds material={clouds} />
      {children}
    </group>
  )
}

/** Moves a finished shape a little in every frame. */
export function Alive({ geometry, at, turn = [0, 0, 0], size = 1, move }: { geometry: BufferGeometry; at: Point; turn?: Point; size?: number; move: (group: Group, time: number) => void }) {
  const ref = useRef<Group>(null)
  useFrame(({ clock }) => { if (ref.current) move(ref.current, clock.elapsedTime) })
  return <group position={at} rotation={turn} scale={size}><group ref={ref}><mesh geometry={geometry} material={bakedMaterial} castShadow receiveShadow /></group></group>
}

const POOL = new CircleGeometry(1, 28).rotateX(-Math.PI / 2)
const pools = new Map<string, ShaderMaterial>()
const poolOf = (color: string) => {
  const made = pools.get(color) ?? new ShaderMaterial({
    transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { tint: { value: new Color(color) } },
    vertexShader: 'varying vec2 spot; void main() { spot = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform vec3 tint; varying vec2 spot; void main() { float near = max(0.0, 1.0 - length(spot)); gl_FragColor = vec4(tint, near * near * 0.55); }',
  })
  pools.set(color, made)
  return made
}
/** Where lamps throw light on the grass: x, z, size and colour. */
export const LightPools = ({ spots }: { spots: [number, number, number, string][] }) => spots.map(([x, z, size, color], i) => <mesh key={i} geometry={POOL} material={poolOf(color)} position={[x, 0.09 + i * 0.002, z]} scale={size} />)

/** Stars on the sky and on the water, for islands where it is always evening. */
export const Stars = ({ colors }: { colors: string[] }) => (
  <>
    <Drifting count={isSmallDevice() ? 120 : 260} colors={colors} size={150} speed={0} sway={0.02} shape="light" area={[48, 0.02, 48]} floor={WATER_LEVEL + 0.03} />
    <Drifting count={isSmallDevice() ? 60 : 130} colors={colors} size={650} speed={0} sway={0} shape="light" area={[130, 34, 3]} floor={-4} z={-48} />
  </>
)
export const duskCloud = (color: string, light: string) => new MeshStandardMaterial({ color, emissive: light, emissiveIntensity: 0.4, roughness: 1, envMapIntensity: 0.3 })

/** A window with a frame and a cross. It faces +z. */
export const pane = ([x, y, z]: Point, [w, h]: [number, number], frame: string, light = '#cfeaf7', glow?: number, turn = 0): Piece[] => place([
  { ...box([w, h, 0.02], light, [0, 0, 0], undefined, 0.01), glow }, box([w + 0.08, 0.045, 0.05], frame, [0, h / 2, 0.01], undefined, 0.014), box([w + 0.12, 0.05, 0.08], frame, [0, -h / 2, 0.02], undefined, 0.014),
  ...[-0.5, 0.5].map((s) => box([0.045, h, 0.05], frame, [s * w, 0, 0.01], undefined, 0.014)), box([0.022, h, 0.03], frame, [0, 0, 0.012], undefined, 0.006), box([w, 0.022, 0.03], frame, [0, 0, 0.012], undefined, 0.006),
], { at: [x, y, z], turn: [0, turn, 0] })
/** A round window. */
export const porthole = (at: Point, radius: number, frame: string, light = '#cfeaf7', glow?: number, turn: Point = [0, 0, 0]): Piece[] => place([
  { shape: BALL, color: light, size: [radius, radius, 0.03], glow }, { shape: new TorusGeometry(radius, radius * 0.17, 8, 26), color: frame },
], { at, turn })
/** A door of boards with a knob. It stands on `at` and faces +z. */
export const door = (at: Point, [w, h]: [number, number], wood: string, frame: string, round = false): Piece[] => place([
  box([w, h, 0.05], wood, [0, h / 2, 0], undefined, 0.02), ...(round ? [{ shape: BALL, color: wood, size: [w / 2, w * 0.42, 0.026], at: [0, h, 0] } satisfies Piece, { shape: new TorusGeometry(w / 2 + 0.02, 0.03, 8, 20, Math.PI), color: frame, size: [1, 0.86, 1], at: [0, h, 0.01] } satisfies Piece] : [box([w + 0.12, 0.06, 0.07], frame, [0, h + 0.02, 0.01], undefined, 0.02)]),
  ...[-1, 1].map((s) => box([0.055, h, 0.07], frame, [s * (w / 2 + 0.02), h / 2, 0.01], undefined, 0.02)), ...[-1, 1].map((s) => box([0.008, h * 0.92, 0.012], frame, [s * w * 0.17, h / 2, 0.024], undefined, 0.003)), { shape: BALL, color: '#ffd45e', size: 0.024, at: [w * 0.33, h * 0.48, 0.045] },
], { at })
/** Steps in front of a door. */
export const steps = (z: number, width: number, colors: string[]): Piece[] => range(2).map((i) => box([width - i * 0.12, 0.07, 0.2], pick(colors, i), [0, 0.03 + i * 0.045, z - i * 0.12], undefined, 0.025))
/** Rows of round tiles on a sloping side. The slope starts at `at` and rises away from the viewer. */
export const tiles = (at: Point, width: number, length: number, slope: number, colors: string[], turn = 0): Piece[] => {
  const across = Math.round(width / 0.15)
  const rows = Math.round(length / 0.13)
  return place(range(rows).flatMap((row) => range(across + (row % 2)).map((i): Piece => ({ shape: BALL, color: pick(colors, i * 3 + row * 5), size: [0.084, 0.022, 0.1], at: [(i - (across - 1 + (row % 2)) / 2) * 0.15, Math.sin(slope) * row * 0.13, -Math.cos(slope) * row * 0.13], turn: [slope - 0.12, 0, 0], shade: 0.35 }))), { at, turn: [0, turn, 0] })
}

/** Flowers along the inside of the fence. */
export function flowerRing(colors: string[], stem: string, { count = 46, seed = 71, size = 0.085, glow }: { count?: number; seed?: number; size?: number; glow?: number } = {}): Piece[] {
  const random = seededRandom(seed)
  return range(count).flatMap((i): Piece[] => {
    const at = onCircle(0.4 + (i / count) * 5.8, 4.8 + random() * 0.65)
    const tall = 0.13 + random() * 0.07
    return [limb(at, [at[0], tall, at[2]], 0.01, stem), ...range(5).map((n) => ({ ...leaf(PETAL, pick(colors, i), 0, n * 1.256, 0.3, size), at: [at[0], tall, at[2]] as Point, glow })), { shape: SMALL_BALL, color: '#ffe9a0', size: size * 0.29, at: [at[0], tall + 0.018, at[2]], glow }]
  })
}
/** A round barrel of boards. */
export const barrel = (at: Point, size: number, wood: string[], hoop: string): Piece[] => place([
  ...range(12).map((i): Piece => ({ shape: PILL, color: pick(wood, i), size: [0.075, 0.13, 0.04], at: [Math.sin(i * 0.5236) * 0.24, 0.27, Math.cos(i * 0.5236) * 0.24], turn: [0, i * 0.5236, 0] })), { shape: STICK, color: wood[0]!, size: [0.24, 0.5, 0.24], at: [0, 0.27, 0] },
  ...[0.13, 0.41].map((y): Piece => ({ shape: new TorusGeometry(0.262, 0.02, 6, 26), color: hoop, at: [0, y, 0], turn: [Math.PI / 2, 0, 0], size: [1, 1, 1.6] })),
], { at, size })
/** Many small dots spread over a ball, such as leaves of a hedge or stars. */
export const dusted = (at: Point, [x, y, z]: Point, colors: string[], count: number, size: number, glow?: number): Piece[] => directions(count).map((out, i): Piece => ({ shape: SMALL_BALL, color: pick(colors, i * 7), size, at: [at[0] + out.x * x, at[1] + out.y * y, at[2] + out.z * z], glow }))
