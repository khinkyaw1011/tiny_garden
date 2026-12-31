import { useRef } from 'react'
import type { Group } from 'three'
import { Ears, Eyes, Furry, Head, pulse, Solid, useLife } from './animalPieces'
import { camel, elephant, fennec, gecko, meerkat } from './desertAnimalShapes'

/** The five animals of the golden desert. */

const SIDES = [-1, 1]

function Camel() {
  const tail = useRef<Group>(null)
  const jaw = useRef<Group>(null)
  useLife((time) => {
    if (tail.current) tail.current.rotation.z = Math.sin(time * 2.2) * 0.35
    // Chews slowly from side to side.
    if (jaw.current) jaw.current.position.set(Math.sin(time * 4.2) * 0.006, Math.cos(time * 4.2) * 0.004, 0)
  })
  return (
    <group scale={1.08}>
      <Furry of={camel.body} />
      <Solid shape={camel.legs} castShadow />
      <Solid shape={camel.blanket} castShadow />
      <group ref={tail} position={[0, 0.5, -0.335]}><Furry of={camel.tail} /></group>
      <Head at={[0, 0.84, 0.32]}>
        <Furry of={camel.head} />
        <group ref={jaw}><Solid shape={camel.face} /></group>
        <Eyes shape={camel.eyes} y={0.032} />
        <Ears fur={camel.ear} inside={camel.earInside} at={[0.105, 0.085, -0.04]} lean={0.75} turn={0.2} twitch={0.3} />
      </Head>
    </group>
  )
}

function Gecko() {
  const tail = useRef<Group>(null)
  const tongue = useRef<Group>(null)
  useLife((time) => {
    if (tail.current) tail.current.rotation.y = Math.sin(time * 1.9) * 0.12
    // The tongue flicks out in a moment.
    tongue.current?.scale.set(1, 1, 0.001 + pulse(time, 3.3, 0.45))
  })
  return (
    <group scale={1.35}>
      <Solid shape={gecko.body} castShadow />
      <group ref={tail}><Solid shape={gecko.tail} castShadow /></group>
      <Head at={[0, 0.215, 0.215]}>
        <Solid shape={gecko.head} castShadow />
        <Eyes shape={gecko.eyes} y={0.085} />
        <group ref={tongue} position={[0, -0.05, 0.185]}><Solid shape={gecko.tongue} /></group>
      </Head>
    </group>
  )
}

function Meerkat() {
  const head = useRef<Group>(null)
  const body = useRef<Group>(null)
  useLife((time) => {
    // Always on the lookout: a quick turn, then it holds still.
    const step = Math.floor(time / 1.5)
    const look = (n: number) => Math.sin(n * 12.9898) * 0.65
    const t = Math.min(1, (time / 1.5 - step) * 5)
    if (head.current) head.current.rotation.y = look(step - 1) + (look(step) - look(step - 1)) * t * t * (3 - 2 * t)
    if (body.current) body.current.scale.y = 1 + 0.045 * pulse(time, 4.7, 1.5)
  })
  return (
    <group ref={body}>
      <group scale={1.2}>
        <Furry of={meerkat.body} />
        <Furry of={meerkat.tail} />
        {SIDES.map((side) => <Furry key={side} of={meerkat.arm} position={[side * 0.115, 0.43, 0.03]} rotation={[-0.75, 0, side * -0.42]}><Solid shape={meerkat.hand} castShadow /></Furry>)}
        <group ref={head} position={[0, 0.63, 0.015]}>
          <Furry of={meerkat.head} />
          <Solid shape={meerkat.face} />
          <Eyes shape={meerkat.eyes} y={0.026} />
          <Ears fur={meerkat.ear} inside={meerkat.earInside} at={[0.137, 0.035, -0.01]} lean={1.1} turn={0.2} twitch={0.2} />
        </group>
      </group>
    </group>
  )
}

function Fennec() {
  const tail = useRef<Group>(null)
  useLife((time) => {
    if (tail.current) tail.current.rotation.set(0, Math.sin(time * 1.6) * 0.1, Math.sin(time * 2.1) * 0.05)
  })
  return (
    <group scale={1.08}>
      <Furry of={fennec.body} />
      <Solid shape={fennec.scarf} castShadow />
      <group ref={tail}><Furry of={fennec.tail} /></group>
      <Head at={[0, 0.505, 0.03]}>
        <Furry of={fennec.head} />
        <Solid shape={fennec.face} />
        <Eyes shape={fennec.eyes} y={0.022} />
        <Ears fur={fennec.ear} inside={fennec.earInside} at={[0.112, 0.085, -0.01]} lean={0.46} turn={0.2} twitch={0.22} />
      </Head>
    </group>
  )
}

const SPLASH_EVERY = 5
const DROPS = 16

/** Sprays itself with water. The trunk swaps between two bends, so both stay simple shapes. */
function Elephant() {
  const ears = useRef<Group>(null)
  const down = useRef<Group>(null)
  const up = useRef<Group>(null)
  const drops = useRef<Group>(null)
  useLife((time) => {
    ears.current?.children.forEach((ear, i) => { ear.rotation.y = (i ? -1 : 1) * (0.42 + Math.sin(time * 1.8) * 0.17 + 0.3 * pulse(time, 3.7, 0.7)) })
    const now = time % SPLASH_EVERY
    const lifted = now < 2.4
    if (down.current && up.current) {
      down.current.visible = !lifted
      up.current.visible = lifted
      down.current.rotation.y = Math.sin(time * 1.3) * 0.16
      // Rises with a small bounce.
      up.current.rotation.x = 0.35 * Math.exp(-now * 7) * Math.cos(now * 16) + 0.35 * Math.max(0, now - 2.2) * 5
    }
    drops.current?.children.forEach((drop, i) => {
      const t = (now - 0.35 - i * 0.055) / 0.95
      const on = t > 0 && t < 1
      const angle = i * 2.4
      const reach = 0.1 + (i % 4) * 0.055
      drop.position.set(Math.cos(angle) * reach * t, t * 2.0 * (1 - t * 0.86), Math.sin(angle) * reach * t - t * 0.14)
      drop.scale.setScalar(on ? 0.02 + 0.014 * Math.sin(t * Math.PI) : 0.0001)
    })
  })
  return (
    <group scale={1.12}>
      <Solid shape={elephant.body} castShadow />
      <Solid shape={elephant.carpet} castShadow />
      <Head at={[0, 0.595, 0.17]}>
        <Solid shape={elephant.head} castShadow />
        <Eyes shape={elephant.eyes} y={0.022} />
        <group ref={ears}>
          {SIDES.map((side) => <group key={side} position={[side * 0.165, 0.045, -0.03]}><group scale={[side, 1, 1]}><Solid shape={elephant.ear} castShadow /></group></group>)}
        </group>
        <group ref={down}><Solid shape={elephant.trunkDown} castShadow /></group>
        <group ref={up} visible={false}><Solid shape={elephant.trunkUp} castShadow /></group>
        <group ref={drops} position={[0, 0.215, 0.3]}>
          {Array.from({ length: DROPS }, (_, i) => <group key={i} scale={0}><Solid shape={elephant.drop} /></group>)}
        </group>
      </Head>
    </group>
  )
}

export default { camel: Camel, gecko: Gecko, meerkat: Meerkat, fennec: Fennec, elephant: Elephant }
