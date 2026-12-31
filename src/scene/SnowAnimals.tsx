import { useRef } from 'react'
import type { Group } from 'three'
import { Ears, Eyes, FoldingWings, Furry, Head, pulse, Solid, useLife } from './animalPieces'
import { bear, owl, penguin, reindeer, yeti } from './snowAnimalShapes'

/** The five animals of the snowy hill. */

const SIDES = [-1, 1]

function Penguin() {
  const flippers = useRef<Group>(null)
  useLife((time) => {
    // Flaps with excitement now and then.
    const flap = Math.sin(time * 16) * 0.35 * pulse(time, 4.7, 1.1) + 0.5 * pulse(time, 4.7, 1.1)
    flippers.current?.children.forEach((flipper, i) => { flipper.rotation.z = (i ? 1 : -1) * (0.3 + flap + Math.sin(time * 1.4) * 0.04) })
  })
  return (
    <group>
      <Furry of={penguin.body} />
      <Solid shape={penguin.feet} castShadow />
      <group ref={flippers}>
        {SIDES.map((side) => <Furry key={side} of={penguin.flipper} position={[side * 0.185, 0.41, 0]} />)}
      </group>
      <Solid shape={penguin.scarf} castShadow />
      <Head at={[0, 0.605, 0.015]}>
        <Furry of={penguin.head} />
        <Solid shape={penguin.face} />
        <Eyes shape={penguin.eyes} y={0.022} />
      </Head>
    </group>
  )
}

function Reindeer() {
  const tail = useRef<Group>(null)
  useLife((time) => {
    if (tail.current) tail.current.rotation.z = Math.sin(time * 15) * 0.5 * pulse(time, 3.4, 0.9)
  })
  return (
    <group>
      <Furry of={reindeer.body} />
      <Solid shape={reindeer.legs} castShadow />
      <Solid shape={reindeer.collar} />
      <group ref={tail} position={[0, 0.54, -0.29]}><Furry of={reindeer.tail} /></group>
      <Head at={[0, 0.84, 0.27]}>
        <Furry of={reindeer.head} />
        <Solid shape={reindeer.face} castShadow />
        <Eyes shape={reindeer.eyes} y={0.03} />
        <Ears fur={reindeer.ear} inside={reindeer.earInside} at={[0.145, 0.06, -0.01]} lean={1.2} turn={0.2} />
      </Head>
    </group>
  )
}

function Bear() {
  const arms = useRef<Group>(null)
  useLife((time) => {
    arms.current?.children.forEach((arm, i) => { arm.rotation.x = -0.75 + Math.sin(time * 1.5 + i * 2.6) * 0.14 })
  })
  return (
    <group>
      <Furry of={bear.body} />
      <Solid shape={bear.pads} />
      <group ref={arms}>
        {SIDES.map((side) => <Furry key={side} of={bear.arm} position={[side * 0.185, 0.385, 0.045]} rotation={[-0.75, 0, side * 0.12]} />)}
      </group>
      <Solid shape={bear.scarf} castShadow />
      <Head at={[0, 0.605, 0.02]}>
        <Furry of={bear.head} />
        <Solid shape={bear.face} />
        <Eyes shape={bear.eyes} y={0.038} />
        <Ears fur={bear.ear} inside={bear.earInside} at={[0.165, 0.135, -0.01]} lean={0.55} twitch={0.14} />
      </Head>
    </group>
  )
}

function Owl() {
  const head = useRef<Group>(null)
  useLife((time) => {
    // Owls turn their heads much further than others.
    if (head.current) head.current.rotation.y = Math.sin(time * 0.5) ** 3 * 0.75
  })
  return (
    <group>
      <Solid shape={owl.body} castShadow />
      <FoldingWings shapes={owl.wings} at={[0, 0.34, 0.02]} apart={0.17} speed={11} />
      <group ref={head} position={[0, 0.575, 0.015]}>
        <Solid shape={owl.head} castShadow />
        <Solid shape={owl.face} />
        <Eyes shape={owl.eyes} y={0.008} />
      </group>
    </group>
  )
}

function Yeti() {
  const wave = useRef<Group>(null)
  const shy = useRef<Group>(null)
  useLife((time) => {
    // One arm waves, the other one stays close to its cheek.
    if (wave.current) wave.current.rotation.z = 2.55 + Math.sin(time * 6) * 0.28 * (0.35 + 0.65 * Math.max(0, Math.sin(time * 0.9)))
    if (shy.current) shy.current.rotation.x = -1.95 + Math.sin(time * 1.3) * 0.08
  })
  return (
    <group scale={1.12}>
      <Furry of={yeti.body} />
      <Furry of={yeti.feet} />
      <Solid shape={yeti.toes} />
      <group ref={wave} position={[0.27, 0.56, 0.02]} rotation={[0, 0, 2.55]}>
        <Furry of={yeti.arm} /><Solid shape={yeti.hand} />
      </group>
      <group ref={shy} position={[-0.27, 0.55, 0.06]} rotation={[-1.95, 0, 0.35]}>
        <Furry of={yeti.arm} /><Solid shape={yeti.hand} />
      </group>
      <Head at={[0, 0.8, 0.045]}>
        <Furry of={yeti.head} />
        <Solid shape={yeti.face} />
        <Eyes shape={yeti.eyes} y={0.03} />
      </Head>
    </group>
  )
}

export default { penguin: Penguin, reindeer: Reindeer, bear: Bear, owl: Owl, yeti: Yeti }
