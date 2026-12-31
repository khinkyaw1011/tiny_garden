import { useRef } from 'react'
import type { Group } from 'three'
import { Ears, Eyes, FoldingWings, Furry, Head, pulse, Solid, useLife } from './animalPieces'
import { chick, panda, peacock, phoenix, swan } from './skyAnimalShapes'

/** The five animals of the rainbow sky. */

const SIDES = [-1, 1]

function Chick() {
  const wings = useRef<Group>(null)
  const body = useRef<Group>(null)
  useLife((time) => {
    // Tries to fly, but only hops.
    const hop = pulse(time, 3.4, 1.2)
    wings.current?.children.forEach((wing, i) => { wing.rotation.z = (i ? 1 : -1) * (0.18 + hop * (0.9 + Math.sin(time * 34) * 0.45)) })
    if (body.current) body.current.position.y = hop * Math.abs(Math.sin(time * 9)) * 0.06
  })
  return (
    <group ref={body}>
      <group scale={1.12}>
        <Furry of={chick.body} />
        <Solid shape={chick.legs} castShadow />
        <group ref={wings} position={[0, 0.295, 0]}>
          {SIDES.map((side) => <group key={side} position={[side * 0.175, 0, 0]}><Furry of={chick.wing} /></group>)}
        </group>
        <Head at={[0, 0.465, 0.05]}>
          <Furry of={chick.head} />
          <Solid shape={chick.face} />
          <Eyes shape={chick.eyes} y={0.025} />
          <group position={[-0.045, 0.145, -0.01]} rotation={[-0.08, 0, 0.3]}><Solid shape={chick.shell} castShadow /></group>
        </Head>
      </group>
    </group>
  )
}

function Panda() {
  const arms = useRef<Group>(null)
  useLife((time) => {
    // Munches on its bamboo.
    if (arms.current) arms.current.position.y = 0.36 + Math.sin(time * 13) * 0.007 * pulse(time, 3.5, 2)
  })
  return (
    <group scale={1.08}>
      <Furry of={panda.body} />
      <Solid shape={panda.soles} />
      <group ref={arms} position={[0, 0.36, 0.02]}>
        <Furry of={panda.arm} position={[-0.175, 0, 0.02]} rotation={[-1.1, 0, 0.55]} />
        <Furry of={panda.arm} position={[0.175, 0, 0.02]} rotation={[-0.95, 0, -0.45]} />
        <group position={[-0.045, -0.055, 0.225]} rotation={[0.1, 0, 0.5]}><Solid shape={panda.snack} castShadow /></group>
      </group>
      <Head at={[0, 0.575, 0.035]}>
        <Furry of={panda.head} />
        <Solid shape={panda.face} />
        <Eyes shape={panda.eyes} y={0.02} />
        <Ears fur={panda.ear} inside={panda.earInside} at={[0.165, 0.145, -0.01]} lean={0.6} turn={0.15} twitch={0.18} />
      </Head>
    </group>
  )
}

function Peacock() {
  const fan = useRef<Group>(null)
  useLife((time) => {
    // Shows its wheel, shakes it, and lets it sink for a moment.
    const rest = pulse(time, 8, 1.8)
    if (!fan.current) return
    fan.current.rotation.x = -0.2 - rest * 0.85
    fan.current.children.forEach((row, i) => {
      row.rotation.z = Math.sin(time * 26 + i * 2) * 0.012 * pulse(time + 2, 4, 1.4)
      row.scale.set(1 - rest * 0.55, 1 - rest * 0.12, 1)
    })
  })
  return (
    <group scale={1.08}>
      <group ref={fan} position={[0, 0.3, -0.15]}>
        {peacock.fan.map((shape, i) => <group key={i}><Solid shape={shape} castShadow /></group>)}
      </group>
      <Solid shape={peacock.body} castShadow />
      <Head at={[0, 0.66, 0.1]}>
        <Solid shape={peacock.head} castShadow />
        <Eyes shape={peacock.eyes} y={0.012} />
      </Head>
    </group>
  )
}

function Swan() {
  const neck = useRef<Group>(null)
  useLife((time) => {
    if (neck.current) neck.current.rotation.set(Math.sin(time * 0.9) * 0.035, Math.sin(time * 0.6) * 0.09, 0)
  })
  return (
    <group scale={1.15}>
      <Solid shape={swan.body} castShadow />
      <group scale={1.55}><FoldingWings shapes={swan.wings} at={[0, 0.2, 0.03]} apart={0.105} speed={10} /></group>
      <group ref={neck}>
        <Furry of={swan.neck} />
        <group position={[0, 0.825, 0.175]}>
          <Furry of={swan.head} />
          <Solid shape={swan.face} />
          <Solid shape={swan.crown} castShadow />
          <Eyes shape={swan.eyes} y={0.02} />
        </group>
      </group>
    </group>
  )
}

const SPARKS = 14

/** Hovers on beating wings while small sparks rise from its tail. */
function Phoenix() {
  const body = useRef<Group>(null)
  const wings = useRef<Group>(null)
  const tail = useRef<Group>(null)
  const sparks = useRef<Group>(null)
  useLife((time) => {
    const beat = Math.sin(time * 6.5)
    if (body.current) body.current.position.y = -beat * 0.03
    wings.current?.children.forEach((wing, i) => { wing.rotation.set(0, (i ? 1 : -1) * -0.12, (i ? 1 : -1) * (0.28 + beat * 0.52)) })
    tail.current?.rotation.set(0.55 + Math.sin(time * 1.7) * 0.12, Math.sin(time * 1.2) * 0.16, 0)
    sparks.current?.children.forEach((spark, i) => {
      const t = (time * 0.45 + i / SPARKS) % 1
      const angle = i * 2.4 + time * 0.5
      const reach = 0.24 + (i % 3) * 0.1
      spark.position.set(Math.cos(angle) * reach, -0.35 + t * 1.0, Math.sin(angle) * reach - 0.12)
      spark.scale.setScalar(Math.sin(t * Math.PI) * 0.018 + 0.0001)
    })
  })
  return (
    <group scale={1.25}>
      <group ref={body}>
        <Solid shape={phoenix.body} castShadow />
        <group ref={tail} position={[0, -0.05, -0.12]}><Solid shape={phoenix.tail} castShadow /></group>
        <group ref={wings} position={[0, 0.06, 0]}>
          {phoenix.wings.map((shape, i) => <group key={i} position={[i ? 0.115 : -0.115, 0, 0]}><group scale={1.6}><Solid shape={shape} castShadow /></group></group>)}
        </group>
        <Head at={[0, 0.255, 0.045]}>
          <Solid shape={phoenix.head} castShadow />
          <Solid shape={phoenix.face} />
          <Eyes shape={phoenix.eyes} y={0.022} />
        </Head>
      </group>
      <group ref={sparks}>
        {Array.from({ length: SPARKS }, (_, i) => <group key={i} scale={0}><Solid shape={phoenix.spark} /></group>)}
      </group>
    </group>
  )
}

export default { chick: Chick, panda: Panda, peacock: Peacock, swan: Swan, phoenix: Phoenix }
