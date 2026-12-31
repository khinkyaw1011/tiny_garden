import { useRef } from 'react'
import { MeshStandardMaterial, type Group } from 'three'
import { Ears, Eyes, Furry, Head, pulse, Solid, useLife } from './animalPieces'
import { alpaca, bee, gummybear, hamster, puppy } from './candyAnimalShapes'

/** The five animals of candy island. */

const SIDES = [-1, 1]

function Hamster() {
  const arms = useRef<Group>(null)
  useLife((time) => {
    // Nibbles very fast.
    if (arms.current) arms.current.position.y = 0.285 + Math.sin(time * 24) * 0.006 * pulse(time, 2.9, 1.7)
  })
  return (
    <group scale={1.05}>
      <Furry of={hamster.body} />
      <Solid shape={hamster.feet} castShadow />
      <group ref={arms} position={[0, 0.285, 0.05]}>
        {SIDES.map((side) => <Furry key={side} of={hamster.arm} position={[side * 0.125, 0, 0.03]} rotation={[-1.2, 0, side * -0.62]}><Solid shape={hamster.hand} /></Furry>)}
        <group position={[0, -0.075, 0.165]}><Solid shape={hamster.snack} castShadow /></group>
      </group>
      <Head at={[0, 0.48, 0.03]}>
        <Furry of={hamster.head} />
        <Solid shape={hamster.face} />
        <Eyes shape={hamster.eyes} y={0.025} />
        <Ears fur={hamster.ear} inside={hamster.earInside} at={[0.145, 0.125, -0.01]} lean={0.55} turn={0.2} twitch={0.25} />
      </Head>
    </group>
  )
}

function Puppy() {
  const tail = useRef<Group>(null)
  useLife((time) => {
    // Always happy: the tail never stops for long.
    if (tail.current) tail.current.rotation.set(0.25, Math.sin(time * 15) * (0.25 + 0.45 * pulse(time, 2.6, 1.6)), 0)
  })
  return (
    <group>
      <Furry of={puppy.body} />
      <Solid shape={puppy.toes} />
      <Solid shape={puppy.collar} castShadow />
      <group ref={tail} position={[0, 0.14, -0.18]}><Furry of={puppy.tail} /></group>
      <Head at={[0, 0.565, 0.04]}>
        <Furry of={puppy.head} />
        <Solid shape={puppy.face} />
        <Eyes shape={puppy.eyes} y={0.03} />
        <Ears fur={puppy.ear} inside={puppy.earInside} at={[0.165, 0.125, -0.005]} lean={2.55} turn={0.15} twitch={-0.35} />
      </Head>
    </group>
  )
}

const glass = new MeshStandardMaterial({ vertexColors: true, roughness: 0.15, transparent: true, opacity: 0.72, depthWrite: false })

function Bee() {
  const wings = useRef<Group>(null)
  const feelers = useRef<Group>(null)
  const body = useRef<Group>(null)
  useLife((time) => {
    wings.current?.children.forEach((wing, i) => { wing.rotation.z = (i ? 1 : -1) * (0.45 + Math.sin(time * 46) * 0.5) })
    feelers.current?.children.forEach((feeler, i) => { feeler.rotation.x = Math.sin(time * 2.3 + i * 1.4) * 0.16 })
    if (body.current) body.current.rotation.x = 0.12 + Math.sin(time * 2.1) * 0.06
  })
  return (
    <group ref={body} scale={1.1}>
      <Furry of={bee.body} />
      <Solid shape={bee.sting} castShadow />
      <Solid shape={bee.legs} castShadow />
      <group ref={wings} position={[0, 0.15, -0.07]}>
        {SIDES.map((side) => <group key={side} position={[side * 0.03, 0, 0]} scale={[side, 1, 1]}><mesh geometry={bee.wing} material={glass} castShadow /></group>)}
      </group>
      <Head at={[0, 0.045, 0.2]}>
        <Furry of={bee.head} />
        <Solid shape={bee.face} />
        <Eyes shape={bee.eyes} y={0.022} />
        <group ref={feelers}>
          {SIDES.map((side) => <group key={side} position={[side * 0.065, 0.145, 0.045]} scale={[side, 1, 1]}><Solid shape={bee.feeler} /></group>)}
        </group>
      </Head>
    </group>
  )
}

function Alpaca() {
  const tail = useRef<Group>(null)
  useLife((time) => {
    if (tail.current) tail.current.rotation.z = Math.sin(time * 11) * 0.4 * pulse(time, 3.3, 0.9)
  })
  return (
    <group>
      <Furry of={alpaca.body} />
      <Solid shape={alpaca.legs} castShadow />
      <Solid shape={alpaca.scarf} castShadow />
      <group ref={tail} position={[0, 0.5, -0.33]}><Furry of={alpaca.tail} /></group>
      <Head at={[0, 0.96, 0.185]}>
        <Furry of={alpaca.head} />
        <Furry of={alpaca.wool} />
        <Solid shape={alpaca.face} />
        <Eyes shape={alpaca.eyes} y={0.012} />
        <Ears fur={alpaca.ear} inside={alpaca.earInside} at={[0.095, 0.15, -0.03]} lean={0.3} turn={0.25} twitch={0.3} />
      </Head>
    </group>
  )
}

const jelly = new MeshStandardMaterial({ vertexColors: true, roughness: 0.12, transparent: true, opacity: 0.86, emissive: '#ff2f62', emissiveIntensity: 0.16 })

function GummyBear() {
  const body = useRef<Group>(null)
  const head = useRef<Group>(null)
  useLife((time) => {
    // Wobbles like a pudding, a little all the time and a lot now and then.
    const wobble = Math.sin(time * 9) * (0.012 + 0.055 * pulse(time, 3.2, 1.7))
    body.current?.scale.set(1 - wobble * 0.6, 1 + wobble, 1 - wobble * 0.6)
    head.current?.rotation.set(0, Math.sin(time * 0.7) * 0.14, wobble * 1.6)
  })
  return (
    <group ref={body} scale={1}>
      <group scale={1.12}>
        <mesh geometry={gummybear.body} material={jelly} castShadow receiveShadow />
        <group position={[0, 0.468, 0.165]}><Solid shape={gummybear.bow} castShadow /></group>
        <group ref={head} position={[0, 0.655, 0.015]}>
          <mesh geometry={gummybear.head} material={jelly} castShadow receiveShadow />
          <Solid shape={gummybear.face} />
          <Eyes shape={gummybear.eyes} y={0.025} />
        </group>
      </group>
    </group>
  )
}

export default { hamster: Hamster, puppy: Puppy, bee: Bee, alpaca: Alpaca, gummybear: GummyBear }
