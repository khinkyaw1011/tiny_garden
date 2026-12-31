import { useRef } from 'react'
import type { Group } from 'three'
import { Leaping } from './animalKit'
import { Eyes, FoldingWings, Head, pulse, Solid, useLife } from './animalPieces'
import { crab, dolphin, flamingo, parrot, turtle } from './beachAnimalShapes'

/** The five animals of the sunny beach. */

function Turtle() {
  const head = useRef<Group>(null)
  useLife((time) => {
    // Now and then it pulls its head halfway into the shell.
    const hide = pulse(time, 9, 1.6)
    head.current?.position.set(0, 0.36 - hide * 0.07, 0.33 - hide * 0.12)
  })
  return (
    <group>
      <Solid shape={turtle.shell} castShadow />
      <Solid shape={turtle.body} castShadow />
      <group ref={head}>
        <Head at={[0, 0, 0]}>
          <Solid shape={turtle.head} castShadow />
          <Eyes shape={turtle.eyes} y={0.035} />
        </Head>
      </group>
    </group>
  )
}

function Flamingo() {
  const body = useRef<Group>(null)
  useLife((time) => {
    if (body.current) body.current.rotation.z = Math.sin(time * 0.9) * 0.025
  })
  return (
    <group ref={body}>
      <Solid shape={flamingo.legs} castShadow />
      <Solid shape={flamingo.body} castShadow />
      <Solid shape={flamingo.neck} castShadow />
      <Head at={[0, 1.21, 0.14]}>
        <Solid shape={flamingo.head} castShadow />
        <Eyes shape={flamingo.eyes} y={0.018} />
      </Head>
    </group>
  )
}

function Parrot() {
  return (
    <group>
      <Solid shape={parrot.body} castShadow />
      <FoldingWings shapes={parrot.wings} at={[0, 0.31, 0.03]} apart={0.14} speed={16} />
      <Head at={[0, 0.555, 0.02]}>
        <Solid shape={parrot.head} castShadow />
        <Solid shape={parrot.face} />
        <Eyes shape={parrot.eyes} y={0.025} />
      </Head>
    </group>
  )
}

const SIDES = [-1, 1]

function Crab() {
  const legs = useRef<Group>(null)
  const arms = useRef<Group>(null)
  const body = useRef<Group>(null)
  useLife((time) => {
    if (body.current) body.current.position.x = Math.sin(time * 1.6) * 0.03
    legs.current?.children.forEach((side, i) => { side.rotation.z = Math.sin(time * 6 + i * 2) * 0.035 })
    arms.current?.children.forEach((arm, i) => {
      arm.rotation.z = Math.sin(time * 1.6 + i * 2.2) * 0.12
      const snap = 0.14 + 0.2 * Math.max(pulse(time + i * 1.7, 3.4, 0.25), pulse(time + i * 1.7 - 0.35, 3.4, 0.25))
      const claw = arm.children[1]!
      claw.children.forEach((half, n) => { half.rotation.z = (n ? -1 : 1) * snap })
    })
  })
  return (
    <group ref={body}>
      <Solid shape={crab.body} castShadow />
      <group ref={legs}>{crab.legs.map((shape, i) => <group key={i}><Solid shape={shape} castShadow /></group>)}</group>
      <group ref={arms}>
        {SIDES.map((side, i) => (
          <group key={side} position={[side * 0.2, 0.25, 0.09]}>
            <Solid shape={crab.arms[i]!} castShadow />
            <group position={[side * 0.15, 0.13, 0.12]} rotation={[0.1, side * 0.25, side * -0.2]}>
              {crab.pincers.map((shape, half) => <group key={half}><Solid shape={shape} castShadow /></group>)}
            </group>
          </group>
        ))}
      </group>
      <Solid shape={crab.stalks} castShadow />
      <Eyes shape={crab.eyes} y={0.455} />
    </group>
  )
}

function Dolphin() {
  return (
    <Leaping size={1.55} tail={dolphin.tail} tailAt={[0, -0.03, -0.62]}>
      <Solid shape={dolphin.body} castShadow />
      <group position={[0, 0.02, 0.44]}>
        <Solid shape={dolphin.head} castShadow />
        <Eyes shape={dolphin.eyes} y={0.03} />
      </group>
    </Leaping>
  )
}

export default { turtle: Turtle, flamingo: Flamingo, parrot: Parrot, crab: Crab, dolphin: Dolphin }
