import { useFrame, type ThreeElements } from '@react-three/fiber'
import { useRef, useState, type ReactNode } from 'react'
import { MathUtils, MeshStandardMaterial, Vector3, type BufferGeometry, type Group } from 'three'
import { bakedMaterial } from './bake'
import type { Fur } from './fur'
import type { Point } from './layout'

/** Moving parts that many animals share. */

export const shiny = new MeshStandardMaterial({ vertexColors: true, roughness: 0.22 })

export function Furry({ of, ...props }: { of: Fur } & ThreeElements['group']) {
  return (
    <group {...props}>
      <mesh geometry={of.body} material={bakedMaterial} castShadow receiveShadow />
      <mesh geometry={of.layers} material={of.material} receiveShadow />
      {props.children}
    </group>
  )
}

export const Solid = ({ shape, castShadow = false }: { shape: BufferGeometry; castShadow?: boolean }) => (
  <mesh geometry={shape} material={bakedMaterial} castShadow={castShadow} receiveShadow />
)

/** Seconds, with a different start for each animal so they never move in step. */
export function useLife(update: (time: number, delta: number) => void) {
  const [offset] = useState(() => Math.random() * 20)
  useFrame(({ clock }, delta) => update(clock.elapsedTime + offset, delta))
}

/** A short pulse from 0 to 1 and back, once every `every` seconds. */
export const pulse = (time: number, every: number, length: number) => {
  const t = (time % every) / length
  return t < 1 ? Math.sin(t * Math.PI) : 0
}

export function Eyes({ shape, y, z = 0 }: { shape: BufferGeometry; y: number; z?: number }) {
  const ref = useRef<Group>(null)
  useLife((time) => {
    if (ref.current) ref.current.scale.y = 1 - 0.92 * pulse(time, 3.7, 0.18)
  })
  return (
    <group ref={ref} position={[0, y, z]}>
      <mesh geometry={shape} material={shiny} />
    </group>
  )
}

/** A head that looks around a little. */
export function Head({ at, children }: { at: Point; children: ReactNode }) {
  const ref = useRef<Group>(null)
  useLife((time) => {
    ref.current?.rotation.set(Math.sin(time * 1.1) * 0.03, Math.sin(time * 0.6) * 0.16, Math.sin(time * 0.8) * 0.05)
  })
  return <group ref={ref} position={at}>{children}</group>
}

/** Two ears that twitch now and then. `lean` tips them outwards. */
export function Ears({ fur, inside, at, lean, turn = 0, twitch = 0.25 }: { fur: Fur; inside?: BufferGeometry; at: Point; lean: number; turn?: number; twitch?: number }) {
  const ref = useRef<Group>(null)
  useLife((time) => {
    ref.current?.children.forEach((ear, i) => {
      const side = i ? 1 : -1
      ear.rotation.z = -side * (lean + twitch * pulse(time + i * 1.3, 4.3, 0.35))
    })
  })
  return (
    <group ref={ref}>
      {[-1, 1].map((side) => (
        <Furry key={side} of={fur} position={[side * at[0], at[1], at[2]]} rotation={[0, side * turn, -side * lean]}>
          {inside && <Solid shape={inside} />}
        </Furry>
      ))}
    </group>
  )
}

const spot = new Vector3()

/** Wings that flap while the bird moves and fold against its body when it has landed. */
export function FoldingWings({ shapes, at, apart, speed = 19 }: { shapes: readonly BufferGeometry[]; at: Point; apart: number; speed?: number }) {
  const wings = useRef<Group>(null)
  const last = useRef(new Vector3())
  /** 0 is folded, 1 is spread. */
  const open = useRef(0)
  useLife((time, delta) => {
    const group = wings.current
    if (!group) return
    // Flap while moving, fold the wings when settled.
    spot.setFromMatrixPosition(group.matrixWorld)
    const moving = spot.distanceTo(last.current) > delta * 0.05
    last.current.copy(spot)
    open.current = MathUtils.damp(open.current, moving ? 1 : 0, 9, delta)
    const folded = 1 - open.current
    group.children.forEach((wing, i) => {
      const side = i ? 1 : -1
      wing.rotation.set(
        -1.3 * folded,
        side * 1.32 * folded,
        side * (Math.sin(time * speed) * 0.75 * open.current + 0.12 * open.current - 0.1 * folded),
        'YZX',
      )
    })
  })
  return (
    <group ref={wings} position={at}>
      {shapes.map((shape, i) => (
        <group key={i} position={[i ? apart : -apart, 0, 0]}>
          <Solid shape={shape} castShadow />
        </group>
      ))}
    </group>
  )
}

/** Upright wings of skin. They beat fast on the way and only sway once the animal has arrived. */
export function SkinWings({ shapes, at, apart }: { shapes: readonly BufferGeometry[]; at: Point; apart: number }) {
  const wings = useRef<Group>(null)
  const last = useRef(new Vector3())
  const effort = useRef(0)
  useLife((time, delta) => {
    const group = wings.current
    if (!group) return
    spot.setFromMatrixPosition(group.matrixWorld)
    const moving = spot.distanceTo(last.current) > delta * 0.05
    last.current.copy(spot)
    effort.current = MathUtils.damp(effort.current, moving ? 1 : 0, 6, delta)
    const open = 0.38 + Math.sin(time * 2.2) * 0.13 * (1 - effort.current) + Math.sin(time * 17) * 0.55 * effort.current
    group.children.forEach((wing, i) => { wing.rotation.y = (i ? 1 : -1) * open })
  })
  return (
    <group ref={wings} position={at}>
      {shapes.map((shape, i) => <group key={i} position={[i ? apart : -apart, 0, 0]}><Solid shape={shape} castShadow /></group>)}
    </group>
  )
}
