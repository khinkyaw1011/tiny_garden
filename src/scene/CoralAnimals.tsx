import { useRef } from 'react'
import { MathUtils, type Group } from 'three'
import { Ears, Eyes, Furry, Head, pulse, Solid, useLife } from './animalPieces'
import { octopus, otter, seahorse, seal, whale } from './coralAnimalShapes'

/** The five animals of the coral bay. */

const SIDES = [-1, 1]

function Seal() {
  const flippers = useRef<Group>(null)
  const tail = useRef<Group>(null)
  useLife((time) => {
    // Claps with its flippers.
    const clap = pulse(time, 4.6, 1.6) * (0.55 + 0.45 * Math.sin(time * 14))
    flippers.current?.children.forEach((flipper) => { flipper.rotation.set(0, -clap * 0.75, clap * 0.3) })
    if (tail.current) tail.current.rotation.x = 0.1 + Math.sin(time * 2.1) * 0.2
  })
  return (
    <group scale={1.12}>
      <Furry of={seal.body} />
      <group ref={tail} position={[0, 0.09, -0.46]}><Furry of={seal.tail} /></group>
      <group ref={flippers}>
        {SIDES.map((side) => (
          <group key={side} position={[side * 0.14, 0.135, 0.12]}>
            <group scale={[side, 1, 1]}><Furry of={seal.flipper} /><Solid shape={seal.nails} /></group>
          </group>
        ))}
      </group>
      <Head at={[0, 0.475, 0.2]}>
        <Furry of={seal.head} />
        <Solid shape={seal.face} />
        <Eyes shape={seal.eyes} y={0.028} />
      </Head>
    </group>
  )
}

/** Hovers, as if the air were water. */
function Seahorse() {
  const body = useRef<Group>(null)
  const fin = useRef<Group>(null)
  useLife((time) => {
    body.current?.rotation.set(Math.sin(time * 1.4) * 0.08, 0, Math.sin(time * 1.1) * 0.05)
    if (fin.current) fin.current.rotation.y = Math.sin(time * 19) * 0.35
  })
  return (
    <group ref={body} scale={1.15}>
      <Solid shape={seahorse.body} castShadow />
      <group ref={fin}><Solid shape={seahorse.fin} /></group>
      <Head at={[0, 0.31, 0.055]}>
        <Solid shape={seahorse.head} castShadow />
        <Eyes shape={seahorse.eyes} y={0.025} />
      </Head>
    </group>
  )
}

const ARMS = Array.from({ length: 8 }, (_, i) => (i + 0.5) * (Math.PI / 4))

function Octopus() {
  const arms = useRef<Group>(null)
  const head = useRef<Group>(null)
  useLife((time) => {
    const breath = Math.sin(time * 1.9)
    head.current?.scale.set(1 - breath * 0.018, 1 + breath * 0.025, 1 - breath * 0.018)
    arms.current?.children.forEach((arm, i) => {
      // One arm at the front waves hello.
      const wave = i === 0 ? pulse(time, 4.3, 1.8) : 0
      arm.rotation.set(Math.sin(time * 1.5 + i * 1.9) * 0.06 - wave * 1.05, ARMS[i]! + Math.sin(time * 1.1 + i * 2.3) * 0.09 + wave * (0.35 + Math.sin(time * 11) * 0.22), 0, 'YXZ')
    })
  })
  return (
    <group scale={1.08}>
      <group ref={arms} position={[0, 0.155, 0]}>
        {ARMS.map((angle) => <group key={angle}><group position={[0, 0, 0.09]}><Solid shape={octopus.arm} castShadow /></group></group>)}
      </group>
      <group ref={head} position={[0, 0.29, 0]}>
        <Solid shape={octopus.head} castShadow />
        <Eyes shape={octopus.eyes} y={0.05} />
        <group position={[0.07, 0.355, -0.01]} rotation={[0.05, 0, -0.28]}><Solid shape={octopus.hat} castShadow /></group>
      </group>
    </group>
  )
}

function Otter() {
  const tail = useRef<Group>(null)
  const arms = useRef<Group>(null)
  useLife((time) => {
    if (tail.current) tail.current.rotation.y = Math.sin(time * 1.4) * 0.12
    // Shakes the shell to hear the pearl.
    if (arms.current) arms.current.rotation.x = -0.12 * pulse(time, 4.1, 1.4) * (1 + Math.sin(time * 20) * 0.5)
  })
  return (
    <group scale={1.08}>
      <Furry of={otter.body} />
      <Solid shape={otter.feet} castShadow />
      <group ref={tail}><Furry of={otter.tail} /></group>
      <group ref={arms} position={[0, 0.385, 0.04]}>
        {SIDES.map((side) => <Furry key={side} of={otter.arm} position={[side * 0.135, 0, 0.01]} rotation={[-1.05, 0, side * -0.5]}><Solid shape={otter.hand} castShadow /></Furry>)}
        <group position={[0, -0.12, 0.2]} rotation={[0.35, 0, 0]}><Solid shape={otter.snack} castShadow /></group>
      </group>
      <Head at={[0, 0.605, 0.025]}>
        <Furry of={otter.head} />
        <Solid shape={otter.face} />
        <Eyes shape={otter.eyes} y={0.03} />
        <Ears fur={otter.ear} inside={otter.earInside} at={[0.158, 0.075, -0.01]} lean={0.95} turn={0.2} twitch={0.25} />
      </Head>
    </group>
  )
}

const SPRAY_EVERY = 4.8
const DROPS = 22

/** Floats at the surface, sprays a fountain and slaps the water with its tail. */
function Whale() {
  const swimmer = useRef<Group>(null)
  const tail = useRef<Group>(null)
  const flippers = useRef<Group>(null)
  const spray = useRef<Group>(null)
  useLife((time) => {
    const now = time % SPRAY_EVERY
    swimmer.current?.position.set(0, Math.sin(time * 1.3) * 0.05 + 0.12, 0)
    if (swimmer.current) swimmer.current.rotation.set(Math.sin(time * 1.3 + 0.8) * 0.06 - 0.12 * pulse(time, SPRAY_EVERY, 1.6), 0, Math.sin(time * 0.9) * 0.04)
    if (tail.current) tail.current.rotation.x = Math.sin(time * 1.9) * 0.22 + 0.5 * pulse(time + 1.6, SPRAY_EVERY, 1.1)
    flippers.current?.children.forEach((flipper, i) => { flipper.rotation.z = (i ? 1 : -1) * Math.sin(time * 1.9 + 0.6) * 0.3 })
    spray.current?.children.forEach((drop, i) => {
      const t = MathUtils.clamp((now - 0.3 - (i % 8) * 0.08) / 1.15, 0, 1)
      const angle = i * 2.4
      const reach = 0.12 + (i % 5) * 0.075
      drop.position.set(Math.cos(angle) * reach * t * 1.5, t * 3.3 * (1 - t * 0.86), Math.sin(angle) * reach * t * 1.5)
      drop.scale.setScalar(t > 0 && t < 1 ? 0.024 + 0.026 * Math.sin(t * Math.PI) : 0.0001)
    })
  })
  return (
    <group scale={1.75}>
      <group ref={swimmer}>
        <Solid shape={whale.body} castShadow />
        <Eyes shape={whale.eyes} y={0.055} />
        <group ref={tail} position={[0, 0.2, -0.74]}><Solid shape={whale.tail} castShadow /></group>
        <group ref={flippers} position={[0, -0.09, 0.14]}>
          {SIDES.map((side) => <group key={side} position={[side * 0.35, 0, 0]}><group scale={[side, 1, 1]}><Solid shape={whale.flipper} castShadow /></group></group>)}
        </group>
        <group ref={spray} position={[0, 0.38, 0.1]}>
          {Array.from({ length: DROPS }, (_, i) => <group key={i} scale={0}><Solid shape={whale.drop} /></group>)}
        </group>
      </group>
    </group>
  )
}

export default { seal: Seal, seahorse: Seahorse, octopus: Octopus, otter: Otter, whale: Whale }
