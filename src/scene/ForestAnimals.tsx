import { useRef } from 'react'
import { MeshStandardMaterial, type Group } from 'three'
import { BALL } from './bake'
import { Ears, Eyes, Furry, Head, pulse, SkinWings, Solid, useLife } from './animalPieces'
import { dragon, piglet, raccoon, snail, squirrel } from './forestAnimalShapes'

/** The five animals of the autumn forest. */

const SIDES = [-1, 1]

function Snail() {
  const stalks = useRef<Group>(null)
  const shell = useRef<Group>(null)
  useLife((time) => {
    stalks.current?.children.forEach((stalk, i) => {
      const side = i ? 1 : -1
      stalk.rotation.set(Math.sin(time * 1.1 + i * 2) * 0.1, 0, -side * 0.2 + Math.sin(time * 0.9 + i * 1.6) * 0.1)
      // Pulls its eyes in now and then.
      stalk.scale.y = 1 - 0.45 * pulse(time + i * 0.25, 5.3, 0.7)
    })
    if (shell.current) shell.current.rotation.z = Math.sin(time * 1.2) * 0.035
  })
  return (
    <group>
      <Solid shape={snail.body} castShadow />
      <group ref={shell}><Solid shape={snail.shell} castShadow /></group>
      <Head at={[0, 0.4, 0.29]}>
        <Solid shape={snail.head} castShadow />
        <group ref={stalks}>
          {SIDES.map((side) => (
            <group key={side} position={[side * 0.082, 0.12, 0.02]}>
              <group scale={[side, 1, 1]}><Solid shape={snail.stalk} castShadow /></group>
              <group position={[side * 0.022, 0.23, 0]}><Eyes shape={snail.pupil} y={0} z={0.088} /></group>
            </group>
          ))}
        </group>
        <group position={[0, 0.148, -0.03]} rotation={[-0.12, 0, 0]}><Solid shape={snail.hat} castShadow /></group>
      </Head>
    </group>
  )
}

function Raccoon() {
  const tail = useRef<Group>(null)
  const arms = useRef<Group>(null)
  useLife((time) => {
    if (tail.current) tail.current.rotation.y = Math.sin(time * 1.5) * 0.12
    // Lifts its grapes to have a sniff.
    if (arms.current) arms.current.rotation.x = -0.14 * pulse(time, 4.9, 1.3)
  })
  return (
    <group>
      <Furry of={raccoon.body} />
      <group ref={tail}><Furry of={raccoon.tail} /></group>
      <group ref={arms} position={[0, 0.35, 0.04]}>
        {SIDES.map((side) => <Furry key={side} of={raccoon.arm} position={[side * 0.165, 0, 0]} rotation={[-1.0, 0, side * -0.62]} />)}
        <group position={[0, -0.13, 0.215]}><Solid shape={raccoon.snack} castShadow /></group>
      </group>
      <Head at={[0, 0.575, 0.025]}>
        <Furry of={raccoon.head} />
        <Solid shape={raccoon.face} />
        <Eyes shape={raccoon.eyes} y={0.022} />
        <Ears fur={raccoon.ear} inside={raccoon.earInside} at={[0.165, 0.13, -0.01]} lean={0.5} twitch={0.18} />
      </Head>
    </group>
  )
}

function Squirrel() {
  const tail = useRef<Group>(null)
  const arms = useRef<Group>(null)
  useLife((time) => {
    if (tail.current) tail.current.rotation.x = Math.sin(time * 1.6) * 0.05 + Math.sin(time * 18) * 0.06 * pulse(time, 3.9, 0.8)
    // Nibbles very fast.
    if (arms.current) arms.current.position.y = 0.33 + Math.sin(time * 22) * 0.006 * pulse(time, 3.1, 1.6)
  })
  return (
    <group>
      <Furry of={squirrel.body} />
      <group ref={tail}><Furry of={squirrel.tail} /></group>
      <group ref={arms} position={[0, 0.33, 0.04]}>
        {SIDES.map((side) => <Furry key={side} of={squirrel.arm} position={[side * 0.125, 0, 0.02]} rotation={[-1.15, 0, side * -0.6]} />)}
        <group position={[0, -0.035, 0.195]} rotation={[0, 0, 1.35]}><Solid shape={squirrel.snack} castShadow /></group>
      </group>
      <Head at={[0, 0.535, 0.03]}>
        <Furry of={squirrel.head} />
        <Solid shape={squirrel.face} />
        <Eyes shape={squirrel.eyes} y={0.028} />
        <Ears fur={squirrel.ear} inside={squirrel.earInside} at={[0.115, 0.135, -0.01]} lean={0.24} turn={0.15} />
      </Head>
    </group>
  )
}

function Piglet() {
  const tail = useRef<Group>(null)
  useLife((time) => {
    if (tail.current) tail.current.rotation.z = Math.sin(time * 13) * 0.6 * pulse(time, 2.7, 0.9)
  })
  return (
    <group>
      <Furry of={piglet.body} />
      <Solid shape={piglet.legs} castShadow />
      <Solid shape={piglet.scarf} castShadow />
      <group ref={tail} position={[0, 0.35, -0.28]}><Solid shape={piglet.tail} castShadow /></group>
      <Head at={[0, 0.53, 0.18]}>
        <Furry of={piglet.head} />
        <Solid shape={piglet.face} />
        <Eyes shape={piglet.eyes} y={0.035} />
        <Ears fur={piglet.ear} inside={piglet.earInside} at={[0.145, 0.15, -0.005]} lean={0.42} turn={0.25} twitch={0.2} />
      </Head>
    </group>
  )
}

const puff = new MeshStandardMaterial({ color: '#ffffff', emissive: '#fff1dc', emissiveIntensity: 0.5, roughness: 1 })
const PUFF_EVERY = 4.2

/** Too young for real fire: it only blows little rings of warm smoke. */
function Dragon() {
  const tail = useRef<Group>(null)
  const clouds = useRef<Group>(null)
  useLife((time) => {
    if (tail.current) tail.current.rotation.y = Math.sin(time * 1.3) * 0.14
    clouds.current?.children.forEach((cloud, i) => {
      const t = ((time % PUFF_EVERY) - 0.35 - i * 0.16) / 1.7
      const on = t > 0 && t < 1
      cloud.position.set((i % 2 ? 0.045 : -0.045) * (1 + (on ? t : 0) * 1.6), on ? t * t * 0.42 : 0, on ? t * 0.42 : 0)
      cloud.scale.setScalar(on ? Math.sin(t * Math.PI) ** 0.7 * (0.045 + t * 0.045) : 0.0001)
    })
  })
  return (
    <group scale={1.12}>
      <Solid shape={dragon.body} castShadow />
      <group ref={tail}><Solid shape={dragon.tail} castShadow /></group>
      {SIDES.map((side) => <group key={side} position={[side * 0.185, 0.385, 0.08]} rotation={[-0.75, 0, side * 0.35]}><Solid shape={dragon.arm} castShadow /></group>)}
      <SkinWings shapes={dragon.wings} at={[0, 0.4, -0.17]} apart={0.09} />
      <Head at={[0, 0.635, 0.04]}>
        <Solid shape={dragon.head} castShadow />
        <Solid shape={dragon.face} />
        <Eyes shape={dragon.eyes} y={0.045} />
        <group ref={clouds} position={[0, -0.01, 0.3]}>
          {[0, 1, 2, 3, 4, 5].map((i) => <mesh key={i} geometry={BALL} material={puff} scale={0} />)}
        </group>
      </Head>
    </group>
  )
}

export default { snail: Snail, raccoon: Raccoon, squirrel: Squirrel, piglet: Piglet, dragon: Dragon }
