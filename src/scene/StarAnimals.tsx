import { useRef } from 'react'
import type { Group } from 'three'
import { Ears, Eyes, Furry, Head, pulse, SkinWings, Solid, useLife } from './animalPieces'
import { axolotl, bat, cat, lamb, unicorn } from './starAnimalShapes'

/** The five animals of the starry island. */

const SIDES = [-1, 1]

function Lamb() {
  const tail = useRef<Group>(null)
  const body = useRef<Group>(null)
  useLife((time) => {
    if (tail.current) tail.current.rotation.y = Math.sin(time * 14) * 0.5 * pulse(time, 3.1, 1)
    // Its wool is so light that it rises a little with every breath.
    body.current?.scale.setScalar(1 + Math.sin(time * 1.6) * 0.014)
  })
  return (
    <group scale={1.08}>
      <group ref={body}><Furry of={lamb.body} /></group>
      <Solid shape={lamb.legs} castShadow />
      <Solid shape={lamb.bell} castShadow />
      <group ref={tail} position={[0, 0.4, -0.29]}><Furry of={lamb.tail} /></group>
      <Head at={[0, 0.555, 0.17]}>
        <Furry of={lamb.head} />
        <Furry of={lamb.wool} />
        <Solid shape={lamb.face} />
        <Eyes shape={lamb.eyes} y={0.015} />
        <Ears fur={lamb.ear} inside={lamb.earInside} at={[0.13, 0.03, 0.0]} lean={1.65} turn={0.2} twitch={0.3} />
      </Head>
    </group>
  )
}

function Bat() {
  return (
    <group scale={1.12}>
      <Furry of={bat.body} />
      <Solid shape={bat.feet} castShadow />
      <SkinWings shapes={bat.wings} at={[0, 0.26, -0.07]} apart={0.1} />
      <Head at={[0, 0.455, 0.02]}>
        <Furry of={bat.head} />
        <Solid shape={bat.face} />
        <Eyes shape={bat.eyes} y={0.022} />
        <Ears fur={bat.ear} inside={bat.earInside} at={[0.115, 0.1, -0.01]} lean={0.36} turn={0.2} twitch={0.2} />
      </Head>
    </group>
  )
}

function Cat() {
  const tail = useRef<Group>(null)
  useLife((time) => {
    if (tail.current) tail.current.rotation.set(0, Math.sin(time * 1.2) * 0.1, Math.sin(time * 1.7) * 0.05)
  })
  return (
    <group>
      <Furry of={cat.body} />
      <Solid shape={cat.collar} castShadow />
      <group ref={tail}><Furry of={cat.tail} /></group>
      <Head at={[0, 0.555, 0.035]}>
        <Furry of={cat.head} />
        <Solid shape={cat.face} />
        <Eyes shape={cat.eyes} y={0.018} />
        <Ears fur={cat.ear} inside={cat.earInside} at={[0.13, 0.115, -0.01]} lean={0.3} turn={0.15} twitch={0.22} />
      </Head>
    </group>
  )
}

/** Side to side, where each gill starts and how far it leans out. */
const GILLS = SIDES.flatMap((side) => [0.75, 1.25, 1.75].map((lean, i) => ({ side, lean, at: [side * 0.2, 0.085 - i * 0.055, -0.04 - i * 0.012] as const })))

function Axolotl() {
  const tail = useRef<Group>(null)
  const gills = useRef<Group>(null)
  useLife((time) => {
    if (tail.current) tail.current.rotation.y = Math.sin(time * 1.8) * 0.13
    gills.current?.children.forEach((gill, i) => {
      const { side, lean } = GILLS[i]!
      gill.rotation.z = -side * (lean + Math.sin(time * 1.9 + i * 0.7) * 0.07 + 0.24 * pulse(time + (i % 3) * 0.1, 3.8, 0.6))
    })
  })
  return (
    <group scale={1.2}>
      <Solid shape={axolotl.body} castShadow />
      <group ref={tail}><Solid shape={axolotl.tail} castShadow /></group>
      <Head at={[0, 0.27, 0.23]}>
        <Solid shape={axolotl.head} castShadow />
        <Eyes shape={axolotl.eyes} y={0.032} />
        <group ref={gills}>
          {GILLS.map(({ at, side, lean }, i) => <group key={i} position={[...at]} rotation={[0, 0, -side * lean]}><Solid shape={axolotl.gill} castShadow /></group>)}
        </group>
      </Head>
    </group>
  )
}

function Unicorn() {
  const tail = useRef<Group>(null)
  const sparks = useRef<Group>(null)
  useLife((time) => {
    if (tail.current) tail.current.rotation.set(Math.sin(time * 1.1) * 0.06, 0, Math.sin(time * 1.7) * 0.2)
    // Little stars that circle around the horn.
    sparks.current?.children.forEach((spark, i) => {
      const angle = time * 0.9 + (i / 4) * Math.PI * 2
      spark.position.set(Math.cos(angle) * 0.27, Math.sin(time * 1.4 + i * 1.9) * 0.07, Math.sin(angle) * 0.27)
      spark.rotation.z = time + i
      spark.scale.setScalar(0.034 * (0.7 + 0.5 * Math.sin(time * 2.6 + i * 1.7)))
    })
  })
  return (
    <group scale={1.06}>
      <Furry of={unicorn.body} />
      <Solid shape={unicorn.legs} castShadow />
      <Solid shape={unicorn.marks} />
      <Furry of={unicorn.mane} />
      <group ref={tail} position={[0, 0.48, -0.28]}><Furry of={unicorn.tail} /></group>
      <Head at={[0, 0.8, 0.26]}>
        <Furry of={unicorn.head} />
        <Furry of={unicorn.fringe} />
        <Solid shape={unicorn.face} />
        <Eyes shape={unicorn.eyes} y={0.022} />
        <Ears fur={unicorn.ear} inside={unicorn.earInside} at={[0.115, 0.12, -0.02]} lean={0.35} turn={0.15} />
        <group position={[0, 0.145, 0.085]} rotation={[0.35, 0, 0]}><Solid shape={unicorn.horn} castShadow /></group>
        <group ref={sparks} position={[0, 0.34, 0.09]}>
          {[0, 1, 2, 3].map((i) => <group key={i} scale={0.03}><Solid shape={unicorn.spark} /></group>)}
        </group>
      </Head>
    </group>
  )
}

export default { lamb: Lamb, bat: Bat, cat: Cat, axolotl: Axolotl, unicorn: Unicorn }
