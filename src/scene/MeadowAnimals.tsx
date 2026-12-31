import { useRef } from 'react'
import type { BufferGeometry, Group } from 'three'
import { Ears, Eyes, FoldingWings, Furry, Head, pulse, Solid, useLife } from './animalPieces'
import { bake, box } from './bake'
import type { Point } from './layout'
import { modelOf } from './model'
import birdFile from './models/bird.glb?url'
import bunnyFile from './models/bunny.glb?url'
import butterflyFile from './models/butterfly.glb?url'
import foxFile from './models/fox.glb?url'
import hedgehogFile from './models/hedgehog.glb?url'
import mouseFile from './models/mouse.glb?url'

/** The six animals of the green meadow. They were sculpted in Blender. */

const useBunny = modelOf(bunnyFile, ['body', 'head', 'tail', 'ear'], ['face', 'nose', 'eyes'], { length: 0.036, density: 78 })
const useMouse = modelOf(mouseFile, ['body', 'head', 'ear'], ['paws', 'seed', 'tail', 'face', 'nose', 'eyes'], { length: 0.03, density: 88 })
const useHedgehog = modelOf(hedgehogFile, ['body', 'head', 'ear'], ['coat', 'fringe', 'claws', 'strawberry', 'leaf', 'face', 'nose', 'eyes'], { length: 0.032, density: 80 })
const useBird = modelOf(birdFile, ['body', 'head'], ['tail', 'legs', 'crest', 'wingLeft', 'wingRight', 'face', 'eyes'], { length: 0.028, density: 84 })
const useButterfly = modelOf(butterflyFile, ['body', 'head'], ['legs', 'wingLeft', 'wingRight', 'face', 'eyes'], { length: 0.024, density: 95 })
const useFox = modelOf(foxFile, ['body', 'paws', 'tail', 'head', 'ear'], ['face', 'nose'], { length: 0.045, density: 66 })

/** A nose that sniffs in short bursts. */
function Nose({ shape, at }: { shape: BufferGeometry; at: Point }) {
  const ref = useRef<Group>(null)
  useLife((time) => {
    const sniff = Math.sin(time * 26) * pulse(time, 2.3, 1.1)
    if (!ref.current) return
    ref.current.position.y = at[1] + sniff * 0.0035
    ref.current.scale.set(1 + sniff * 0.05, 1 - sniff * 0.07, 1)
  })
  return <group ref={ref} position={at}><Solid shape={shape} /></group>
}

/** Slow breathing for a body that stands on the ground. */
function useBreath(speed = 2.4) {
  const ref = useRef<Group>(null)
  useLife((time) => {
    const breath = Math.sin(time * speed)
    ref.current?.scale.set(1 + breath * 0.008, 1 + breath * 0.004, 1 + breath * 0.012)
  })
  return ref
}

function Bunny() {
  const bunny = useBunny()
  const body = useBreath()
  const tail = useRef<Group>(null)
  useLife((time) => {
    if (tail.current) tail.current.rotation.y = Math.sin(time * 14) * 0.3 * pulse(time, 3.1, 0.8)
  })
  return (
    <group>
      <group ref={body}><Furry of={bunny.body} /></group>
      <group ref={tail} position={[0, 0.17, -0.17]}>
        <Furry of={bunny.tail} position={[0, 0, -0.03]} />
      </group>
      <Head at={[0, 0.545, 0.03]}>
        <Furry of={bunny.head} />
        <Solid shape={bunny.face} />
        <Nose shape={bunny.nose} at={[0, -0.043, 0.2324]} />
        <Eyes shape={bunny.eyes} y={0.035} />
        <Ears fur={bunny.ear} at={[0.098, 0.18, -0.015]} lean={0.17} />
      </Head>
    </group>
  )
}

function Mouse() {
  const mouse = useMouse()
  const body = useBreath(3)
  const tail = useRef<Group>(null)
  const seed = useRef<Group>(null)
  useLife((time) => {
    if (tail.current) tail.current.rotation.y = Math.sin(time * 1.7) * 0.22
    // Turns the seed a little while it nibbles.
    if (seed.current) seed.current.rotation.z = 0.2 + Math.sin(time * 9) * 0.12 * pulse(time, 4.1, 1.6)
  })
  return (
    <group>
      <group ref={body}><Furry of={mouse.body} /></group>
      <Solid shape={mouse.paws} />
      <group ref={seed} position={[0, 0.222, 0.216]} rotation={[0.15, 0, 0.2]}><Solid shape={mouse.seed} /></group>
      <group ref={tail} position={[0, 0.08, -0.13]}>
        <Solid shape={mouse.tail} castShadow />
      </group>
      <Head at={[0, 0.465, 0.03]}>
        <Furry of={mouse.head} />
        <Solid shape={mouse.face} />
        <Nose shape={mouse.nose} at={[0, -0.046, 0.2866]} />
        <Eyes shape={mouse.eyes} y={0.03} />
        <Ears fur={mouse.ear} at={[0.165, 0.1, -0.02]} lean={0.62} twitch={0.12} />
      </Head>
    </group>
  )
}

function Hedgehog() {
  const hedgehog = useHedgehog()
  const back = useRef<Group>(null)
  useLife((time) => {
    // The spines lift a little with every breath.
    back.current?.scale.setScalar(1 + Math.sin(time * 2) * 0.012)
  })
  return (
    <group>
      <group ref={back}>
        <Solid shape={hedgehog.coat} castShadow />
        <group position={[0.07, 0.625, -0.13]} rotation={[0.2, 0, -0.4]}><Solid shape={hedgehog.strawberry} castShadow /></group>
        <group position={[-0.13, 0.575, -0.16]} rotation={[0.3, 2.2, 0.4]}><Solid shape={hedgehog.leaf} castShadow /></group>
      </group>
      <Furry of={hedgehog.body} />
      <Solid shape={hedgehog.claws} />
      <Head at={[0, 0.3, 0.12]}>
        <Furry of={hedgehog.head} />
        <Solid shape={hedgehog.fringe} castShadow />
        <Solid shape={hedgehog.face} />
        <Nose shape={hedgehog.nose} at={[0, -0.02, 0.3171]} />
        <Eyes shape={hedgehog.eyes} y={0.03} />
        <Ears fur={hedgehog.ear} at={[0.155, 0.115, 0.05]} lean={0.6} turn={0.35} />
      </Head>
    </group>
  )
}

function Bird() {
  const bird = useBird()
  const tail = useRef<Group>(null)
  useLife((time) => {
    if (tail.current) tail.current.rotation.x = Math.sin(time * 16) * 0.16 * pulse(time, 2.7, 0.6)
  })
  return (
    <group>
      <Furry of={bird.body} />
      <Solid shape={bird.legs} />
      <group ref={tail} position={[0, 0.255, -0.185]}><Solid shape={bird.tail} castShadow /></group>
      <FoldingWings shapes={[bird.wingLeft, bird.wingRight]} at={[0, 0.27, 0.03]} apart={0.145} />
      <Head at={[0, 0.525, 0.025]}>
        <Furry of={bird.head} />
        <Solid shape={bird.crest} castShadow />
        <Solid shape={bird.face} />
        <Eyes shape={bird.eyes} y={0.025} />
      </Head>
    </group>
  )
}

function Butterfly() {
  const butterfly = useButterfly()
  const wings = useRef<Group>(null)
  useLife((time) => {
    wings.current?.children.forEach((wing, i) => {
      wing.rotation.y = (i ? -1 : 1) * (0.3 + Math.sin(time * 10) * 0.55)
    })
  })
  return (
    <group>
      <Furry of={butterfly.body} />
      <Solid shape={butterfly.legs} />
      <group position={[0, 0.26, 0.02]}>
        <Furry of={butterfly.head} />
        <Solid shape={butterfly.face} />
        <Eyes shape={butterfly.eyes} y={0.015} />
      </group>
      <group ref={wings} position={[0, 0.07, -0.045]}>
        <group><Solid shape={butterfly.wingLeft} castShadow /></group>
        <group><Solid shape={butterfly.wingRight} castShadow /></group>
      </group>
    </group>
  )
}

/** A small letter Z, for the sleep bubbles. */
const snore = bake([
  box([0.1, 0.022, 0.022], '#8a9ed6', [0, 0.045, 0], undefined, 0.01),
  box([0.125, 0.022, 0.022], '#8a9ed6', [0, 0, 0], [0, 0, 0.78], 0.01),
  box([0.1, 0.022, 0.022], '#8a9ed6', [0, -0.045, 0], undefined, 0.01),
])

/** The fox is always half asleep: closed eyes, slow breathing and a snore. */
function Fox() {
  const fox = useFox()
  const body = useRef<Group>(null)
  const head = useRef<Group>(null)
  const snores = useRef<Group>(null)
  useLife((time) => {
    const breath = Math.sin(time * 1.5)
    body.current?.scale.set(1 + breath * 0.02, 1 + breath * 0.04, 1 + breath * 0.02)
    if (head.current) head.current.position.y = 0.33 + breath * 0.008
    snores.current?.children.forEach((letter, i) => {
      const t = (time * 0.28 + i / 3) % 1
      letter.position.set(0.12 + t * 0.22 + Math.sin(t * 7) * 0.03, t * 0.5, 0)
      letter.rotation.z = Math.sin(t * 6 + i) * 0.25
      letter.scale.setScalar(Math.sin(t * Math.PI) * (0.6 + t * 0.7) + 0.001)
    })
  })
  return (
    <group>
      <group ref={body}>
        <Furry of={fox.body} />
      </group>
      <Furry of={fox.tail} />
      <Furry of={fox.paws} />
      <group ref={head} position={[-0.03, 0.33, 0.24]} rotation={[0.1, 0, 0.09]}>
        <Furry of={fox.head} />
        <Solid shape={fox.face} />
        <group position={[0, -0.048, 0.3606]}><Solid shape={fox.nose} /></group>
        <Ears fur={fox.ear} at={[0.15, 0.13, 0]} lean={0.26} turn={0.15} twitch={0.2} />
      </group>
      <group ref={snores} position={[0.08, 0.55, 0.25]}>
        {[0, 1, 2].map((i) => <group key={i}><Solid shape={snore} /></group>)}
      </group>
    </group>
  )
}

export default { bunny: Bunny, butterfly: Butterfly, hedgehog: Hedgehog, bird: Bird, mouse: Mouse, fox: Fox }
