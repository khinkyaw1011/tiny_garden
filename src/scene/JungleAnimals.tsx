import { useRef } from 'react'
import type { Group } from 'three'
import { Ears, Eyes, FoldingWings, Furry, Head, pulse, Solid, useLife } from './animalPieces'
import { frog, monkey, sloth, tiger, toucan } from './jungleAnimalShapes'

/** The five animals of the wild jungle. */

function Monkey() {
  const tail = useRef<Group>(null)
  const waving = useRef<Group>(null)
  useLife((time) => {
    if (tail.current) tail.current.rotation.set(0, Math.sin(time * 1.5) * 0.14, Math.sin(time * 1.1) * 0.05)
    // Scratches its head now and then.
    const up = pulse(time, 5.2, 1.8)
    waving.current?.rotation.set(-0.55 - up * 0.35, 0, -0.45 - up * 1.95 + Math.sin(time * 16) * 0.09 * up)
  })
  return (
    <group scale={1.08}>
      <Furry of={monkey.body} />
      <Solid shape={monkey.feet} castShadow />
      <group ref={tail}><Furry of={monkey.tail} /></group>
      <Furry of={monkey.arm} position={[0.135, 0.35, 0.02]} rotation={[-1.05, 0, -0.35]}><Solid shape={monkey.hand} castShadow /></Furry>
      <group position={[0.085, 0.265, 0.215]} rotation={[0.3, 0.2, -0.15]}><Solid shape={monkey.snack} castShadow /></group>
      <group ref={waving} position={[-0.14, 0.35, 0.02]}><Furry of={monkey.arm}><Solid shape={monkey.hand} castShadow /></Furry></group>
      <Head at={[0, 0.555, 0.03]}>
        <Furry of={monkey.head} />
        <Solid shape={monkey.face} />
        <Eyes shape={monkey.eyes} y={0.03} />
        <Ears fur={monkey.ear} inside={monkey.earInside} at={[0.175, 0.02, 0]} lean={1.45} turn={0.2} twitch={0.2} />
      </Head>
    </group>
  )
}

function Frog() {
  const throat = useRef<Group>(null)
  const head = useRef<Group>(null)
  useLife((time) => {
    // Sings with a throat like a balloon.
    const song = pulse(time, 3.6, 1.5) * (0.75 + 0.25 * Math.sin(time * 13))
    throat.current?.scale.set(1 + song * 0.35, 1 + song * 0.75, 1 + song * 0.75)
    if (head.current) head.current.rotation.x = -song * 0.12
  })
  return (
    <group scale={1.18}>
      <Solid shape={frog.body} castShadow />
      <group ref={head} position={[0, 0.29, 0.075]}>
        <group ref={throat} position={[0, -0.095, 0.075]}><Solid shape={frog.throat} castShadow /></group>
        <Solid shape={frog.head} castShadow />
        <Eyes shape={frog.eyes} y={0.128} />
        <group position={[-0.165, 0.175, 0.0]} rotation={[-0.35, -0.5, 0.2]}><Solid shape={frog.flower} castShadow /></group>
      </group>
    </group>
  )
}

function Toucan() {
  return (
    <group scale={1.06}>
      <Solid shape={toucan.body} castShadow />
      <FoldingWings shapes={toucan.wings} at={[0, 0.32, 0.03]} apart={0.145} speed={15} />
      <Head at={[0, 0.55, 0.02]}>
        <Solid shape={toucan.head} castShadow />
        <Solid shape={toucan.face} castShadow />
        <Eyes shape={toucan.eyes} y={0.03} />
      </Head>
    </group>
  )
}

function Sloth() {
  const arm = useRef<Group>(null)
  const head = useRef<Group>(null)
  useLife((time) => {
    // Waves too, only very slowly.
    const up = 0.5 - 0.5 * Math.cos(time * 0.55)
    arm.current?.rotation.set(-0.35, 0, -0.35 - up * 2.1 + Math.sin(time * 1.6) * 0.16 * up)
    head.current?.rotation.set(Math.sin(time * 0.4) * 0.04, Math.sin(time * 0.3) * 0.14, Math.sin(time * 0.45) * 0.13)
  })
  return (
    <group scale={1.08}>
      <Furry of={sloth.body} />
      <Solid shape={sloth.claws} castShadow />
      <Furry of={sloth.arm} position={[0.175, 0.35, 0.03]} rotation={[-0.55, 0, 0.18]}><Solid shape={sloth.nails} castShadow /></Furry>
      <group ref={arm} position={[-0.175, 0.35, 0.03]}><Furry of={sloth.arm}><Solid shape={sloth.nails} castShadow /></Furry></group>
      <group ref={head} position={[0, 0.555, 0.045]}>
        <Furry of={sloth.head} />
        <Solid shape={sloth.face} />
        <Eyes shape={sloth.eyes} y={0.012} />
      </group>
    </group>
  )
}

function Tiger() {
  const tail = useRef<Group>(null)
  const body = useRef<Group>(null)
  useLife((time) => {
    if (tail.current) tail.current.rotation.set(0, Math.sin(time * 1.4) * 0.12, Math.sin(time * 1.9) * 0.05)
    // Purrs so loudly that all of it shakes.
    if (body.current) body.current.position.x = Math.sin(time * 70) * 0.0028 * pulse(time, 4.4, 2.6)
  })
  return (
    <group scale={1.16}>
      <group ref={body}>
        <Furry of={tiger.body} />
        <Solid shape={tiger.collar} castShadow />
        <group ref={tail}><Furry of={tiger.tail} /></group>
        <Head at={[0, 0.565, 0.04]}>
          <Furry of={tiger.head} />
          <Solid shape={tiger.face} />
          <Eyes shape={tiger.eyes} y={0.026} />
          <Ears fur={tiger.ear} inside={tiger.earInside} at={[0.145, 0.13, -0.01]} lean={0.5} turn={0.15} twitch={0.2} />
        </Head>
      </group>
    </group>
  )
}

export default { monkey: Monkey, frog: Frog, toucan: Toucan, sloth: Sloth, tiger: Tiger }
