import { Fragment, useRef, type ReactNode } from 'react'
import { MathUtils, type BufferGeometry, type Group } from 'three'
import { ball, blush, both, dot, mouth } from './animalParts'
import { Ears, Eyes, Furry, pulse, shiny, Solid, useLife } from './animalPieces'
import { BALL, type Piece } from './bake'
import { furry, type Fur } from './fur'
import type { Point } from './layout'
import { paint } from './parts'
import { limb } from './plantParts'

/** From level 11 on, an animal is a list of parts. A part can move, and carry other parts with it. */
export interface Part {
  fur?: Fur
  solid?: BufferGeometry
  /** Like `solid`, for things made of rubber, glass or metal. */
  gloss?: BufferGeometry
  /** Eyes that blink. They are built around y = 0, so give them their height with `at`. */
  eyes?: BufferGeometry
  /** Anything that is not one of the shapes above, such as twitching ears. */
  node?: ReactNode
  at?: Point
  turn?: Point
  size?: number | Point
  /** Called for every frame. Only change what differs from `at`, `turn` and `size`. */
  live?: (part: Group, time: number) => void
  parts?: Part[]
}

const Shapes = ({ part }: { part: Part }) => (
  <>
    {part.fur && <Furry of={part.fur} />}
    {part.solid && <Solid shape={part.solid} castShadow />}
    {part.gloss && <mesh geometry={part.gloss} material={shiny} castShadow receiveShadow />}
    {part.eyes && <Eyes shape={part.eyes} y={0} />}
    {part.node}
    {part.parts?.map((inner, i) => <Fragment key={i}>{inner.live ? <Moving part={inner} live={inner.live} /> : <Resting part={inner} />}</Fragment>)}
  </>
)

const Resting = ({ part }: { part: Part }) => <group position={part.at} rotation={part.turn} scale={part.size}><Shapes part={part} /></group>

function Moving({ part, live }: { part: Part; live: NonNullable<Part['live']> }) {
  const ref = useRef<Group>(null)
  useLife((time) => { if (ref.current) live(ref.current, time) })
  return <group ref={ref} position={part.at} rotation={part.turn} scale={part.size}><Shapes part={part} /></group>
}

/** Makes a component out of the parts. */
export const animal = (size: number, ...parts: Part[]) => {
  const whole: Part = { size, parts }
  return () => <Resting part={whole} />
}

/** Swings around one axis, for tails and leaves. */
export const sway = (axis: 'x' | 'y' | 'z', amount: number, speed: number, rest = 0): Part['live'] => (part, time) => { part.rotation[axis] = rest + Math.sin(time * speed) * amount }
/** A head that looks around a little. */
export const look: Part['live'] = (part, time) => { part.rotation.set(Math.sin(time * 1.1) * 0.03, Math.sin(time * 0.6) * 0.16, Math.sin(time * 0.8) * 0.05) }
/** Hops on the spot now and then. */
export const hops = (height: number, every: number): Part['live'] => (part, time) => { part.position.y = height * pulse(time, every, 0.45) }
/** A left and a right copy that flap against each other. `rest` is how far they are open. */
export const flap = (amount: number, speed: number, rest = 0): Part['live'] => (part, time) => {
  part.children.forEach((wing, i) => { wing.rotation.z = (i ? 1 : -1) * (rest + Math.sin(time * speed) * amount) })
}

/** Four legs that end in hooves. */
export const fourLegs = (color: string, hoof: string, x: number, [front, back]: [number, number], height: number, radius = 0.036): Piece[] =>
  both((side) => [front, back].flatMap((z): Piece[] => [limb([side * x * 0.94, height, z], [side * x, 0.05, z + 0.004], radius, color), dot(hoof, [radius * 1.3, 0.034, radius * 1.45], [side * x, 0.032, z + 0.008])]))

/** Four soft feet, made to be part of a furry body. */
export const fourPaws = (color: string, x: number, [front, back]: [number, number], size: Point = [0.056, 0.1, 0.062]): Piece[] =>
  both((side) => [front, back].flatMap((z): Piece[] => [ball(color, size, [side * x, size[1] * 0.95, z]), ball(color, [size[0] * 1.04, 0.036, size[2] * 1.2], [side * x, 0.036, z + 0.022])]))

/** Patches of another colour that lie on a round body. Each is a direction from its middle, with a size. */
export const patches = (color: string, size: Point, at: Point, where: [x: number, y: number, z: number, size: number][], make = ball): Piece[] =>
  where.map(([x, y, z, r]) => {
    const far = Math.hypot(x, y, z)
    const spot = (n: number, axis: 0 | 1 | 2) => at[axis] + (n / far) * (size[axis] - r * 0.84)
    return make(color, r, [spot(x, 0), spot(y, 1), spot(z, 2)])
  })

/** Nose, smile and cheeks, for a snout whose tip is at `z`. */
export const face = (nose: string, y: number, z: number, [cx, cy, cz]: Point, size = 1): Piece[] => [
  dot(nose, [0.031 * size, 0.022 * size, 0.02 * size], [0, y, z]), dot('#ffffff', 0.007 * size, [0.01, y + 0.01 * size, z + 0.015 * size]),
  ...mouth(y - 0.034 * size, z - 0.01, 0.016 * size), ...blush(cx, cy, cz, 0.032),
]
/** Two nostrils and a smile, for animals with a big soft muzzle. */
export const muzzle = (y: number, z: number, apart: number, [cx, cy, cz]: Point): Piece[] => [
  ...both((side) => dot('#8a5f63', [0.011, 0.015, 0.008], [side * apart, y, z], [0, side * 0.35, 0])), ...mouth(y - 0.045, z - 0.004, 0.017), ...blush(cx, cy, cz, 0.032),
]

/** A plump body that sits upright, with its feet to the front. */
export const sitting = (coat: string, belly: string, feet: string, length = 0.04): Fur => furry([
  ball(coat, [0.195, 0.21, 0.178], [0, 0.225, -0.02]), ball(coat, [0.15, 0.09, 0.14], [0, 0.37, -0.01]), ball(belly, [0.135, 0.15, 0.09], [0, 0.22, 0.1]),
  ...both((side) => ball(feet, [0.07, 0.066, 0.115], [side * 0.14, 0.072, 0.08], [0, side * 0.35, 0])),
], { length, density: 60 })
/** Pads under the feet of `sitting`. */
export const soles = (color: string): Piece[] => both((side) => [dot(color, [0.034, 0.032, 0.013], [side * 0.182, 0.066, 0.206], [0, side * 0.35, 0]), ...[-1, 0, 1].map((toe) => dot(color, 0.0115, [side * 0.182 + toe * 0.026, 0.11 - Math.abs(toe) * 0.008, 0.198]))])
/** Two arms at the shoulders of `sitting`. */
export const arms = (color: string, live?: Part['live'], hand = color): Part => {
  const arm = furry([ball(color, [0.054, 0.108, 0.058], [0, -0.085, 0]), ball(hand, 0.047, [0, -0.165, 0.006])], { length: 0.03, density: 64 })
  return { at: [0, 0.37, 0.03], live, parts: [-1, 1].map((side) => ({ fur: arm, at: [side * 0.165, 0, 0.01], turn: [-0.95, 0, -side * 0.42] })) }
}

/** A pair of ears that twitch. */
export const ears = (props: Parameters<typeof Ears>[0]): Part => ({ node: <Ears {...props} /> })

const LEAP_EVERY = 4.2
const LEAP_SECONDS = 1.7
const DROPS = 9

/** Something that leaps out of the sea in an arc. `tail` beats all the time. */
export function Leaping({ size, tail, tailAt, wag = 'x', children }: { size: number; tail: BufferGeometry; tailAt: Point; wag?: 'x' | 'y'; children: ReactNode }) {
  const swimmer = useRef<Group>(null)
  const fin = useRef<Group>(null)
  const splash = useRef<Group>(null)
  useLife((time) => {
    if (!swimmer.current || !fin.current || !splash.current) return
    fin.current.rotation[wag] = Math.sin(time * 9) * 0.35
    const now = time % LEAP_EVERY
    const t = now / LEAP_SECONDS
    const leaping = t < 1
    // Along the arc first, then a calm loop back below the surface.
    const back = MathUtils.smoothstep((now - LEAP_SECONDS) / (LEAP_EVERY - LEAP_SECONDS), 0, 1)
    const along = leaping ? t : 1 - back
    swimmer.current.position.set(0, leaping ? Math.sin(t * Math.PI) * 1.5 - 0.42 : -0.42 - Math.sin(back * Math.PI) * 0.35, (along - 0.5) * 2.7)
    swimmer.current.rotation.x = leaping ? -Math.cos(t * Math.PI) * 1.0 : 1.0 - back * 2.0
    swimmer.current.visible = leaping || back < 0.12 || back > 0.88
    // Drops fly up where it leaves the water and where it dives in.
    const since = [now - 0.12, now - LEAP_SECONDS + 0.12]
    splash.current.children.forEach((drop, i) => {
      const dive = i >= DROPS
      const age = since[dive ? 1 : 0]! / 0.75
      const up = age > 0 && age < 1 ? age : 0
      const angle = i * 2.4
      const speed = 0.16 + (i % 3) * 0.1
      drop.position.set(Math.cos(angle) * speed * up * 2.2, up * 2.6 * (1 - up) * (0.55 + (i % 4) * 0.16), (dive ? 1.15 : -1.15) + Math.sin(angle) * speed * up * 2.2)
      drop.scale.setScalar(Math.sin(up * Math.PI) * 0.06 + 0.0001)
    })
  })
  return (
    <group>
      <group ref={swimmer} scale={size}>
        {children}
        <group ref={fin} position={tailAt}><Solid shape={tail} castShadow /></group>
      </group>
      <group ref={splash}>
        {Array.from({ length: DROPS * 2 }, (_, i) => <mesh key={i} geometry={BALL} material={paint('#e9fbff')} scale={0} />)}
      </group>
    </group>
  )
}
