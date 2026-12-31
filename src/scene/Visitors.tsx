import { useFrame, useThree } from '@react-three/fiber'
import { useMemo, useRef, useState } from 'react'
import { CatmullRomCurve3, MathUtils, Vector3, type Group } from 'three'
import { ANIMALS, type AnimalId } from '../game/config'
import { gardenOf, TRAVEL_MS, visitorsOf, type Visitor } from '../game/logic'
import { useGarden } from '../game/store'
import { AnimalModel } from './AnimalModel'
import { FENCE_RADIUS, plotPosition, PLOT_SPACING, WATER_LEVEL, type Point } from './layout'

/** Every animal on this island, including those on their way home. */
export function Visitors() {
  const garden = useGarden((s) => gardenOf(s.game))
  const island = useGarden((s) => s.game.island)
  const here = useMemo(() => visitorsOf(garden, island), [garden, island])
  const [known, setKnown] = useState<Visitor[]>(here)

  // Add newcomers, but keep animals whose plant was harvested until they have left.
  const arrived = here.filter((visitor) => !known.some((k) => k.key === visitor.key))
  if (arrived.length > 0) setKnown([...known, ...arrived])

  return known.map((visitor) => (
    <VisitingAnimal
      key={visitor.key}
      visitor={visitor}
      leaving={!here.some((h) => h.key === visitor.key)}
      onGone={() => setKnown((all) => all.filter((k) => k.key !== visitor.key))}
    />
  ))
}

const ahead = new Vector3()
/** Heavy or sleepy animals sway along, the others hop. */
const PLODS: AnimalId[] = [
  'fox', 'yeti', 'bear', 'reindeer', 'flamingo', 'snail', 'dragon', 'unicorn', 'axolotl',
  'alpaca', 'gummybear', 'sloth', 'tiger', 'camel', 'gecko', 'elephant', 'seal', 'octopus', 'panda', 'peacock',
  'cow', 'pony', 'tanuki', 'giraffe', 'hippo', 'rhino', 'triceratops', 'stegosaurus', 'longneck', 'trex', 'wombat', 'koala', 'platypus',
  'caterpillar', 'beetle', 'teddy', 'rockinghorse', 'robot', 'mole', 'salamander', 'armadillo', 'golem', 'spider', 'monster', 'rover',
]
/** These stay in the air next to the flower. The other flyers land on the grass in front of it. */
const HOVERS: AnimalId[] = ['butterfly', 'bee', 'seahorse', 'phoenix', 'dragonfly', 'firefly', 'ghost', 'jellyfish', 'stardragon']
const HOP_HEIGHT = 0.16

function VisitingAnimal({ visitor, leaving, onGone }: { visitor: Visitor; leaving: boolean; onGone: () => void }) {
  const ref = useRef<Group>(null)
  /** 0 is off the island, 1 is next to the plant. */
  const progress = useRef(0)
  const { moves } = ANIMALS[visitor.animal]
  const tall = useThree(({ size }) => size.width < size.height)
  const path = useMemo(() => pathFor(visitor, tall), [visitor, tall])

  useFrame(({ clock }, delta) => {
    const group = ref.current
    if (!group) return

    if (leaving) {
      progress.current -= (delta * 1000) / TRAVEL_MS
      if (progress.current <= 0) {
        group.visible = false
        onGone()
        return
      }
    } else {
      // Arrivals follow the saved time, so they match the album exactly.
      progress.current = MathUtils.clamp((Date.now() - visitor.startsAt) / TRAVEL_MS, 0, 1)
    }

    const p = progress.current
    const moving = p < 1
    path.getPointAt(p, group.position)
    group.visible = p > 0
    group.scale.setScalar(MathUtils.smoothstep(p, 0, 0.12))

    const time = clock.elapsedTime + (visitor.plot ?? 0)
    if (moves === 'fly') group.position.y += Math.sin(time * 3) * (HOVERS.includes(visitor.animal) || moving ? 0.06 : 0)
    else if (moving && moves === 'walk' && !PLODS.includes(visitor.animal)) group.position.y += Math.abs(Math.sin(p * Math.PI * 11)) * HOP_HEIGHT
    else if (moves === 'walk') group.rotation.z = moving ? Math.sin(p * 40) * 0.05 : 0

    // Look where it is going, then turn to the front so its face can be seen.
    let heading = moves === 'swim' ? (tall ? Math.PI / 2 : 0.45) : visitor.plot === null ? 0.35 : -0.35
    if (moving) {
      path.getTangentAt(p, ahead)
      if (leaving) ahead.negate()
      heading = Math.atan2(ahead.x, ahead.z)
    }
    const turn = MathUtils.euclideanModulo(heading - group.rotation.y + Math.PI, Math.PI * 2) - Math.PI
    group.rotation.y += turn * (1 - Math.exp(-delta * 9))
  })

  return (
    <group ref={ref} visible={false}>
      <AnimalModel id={visitor.animal} />
    </group>
  )
}

function pathFor({ animal, plot }: Visitor, tall: boolean): CatmullRomCurve3 {
  // Swimmers stay where the screen shows open sea: beside the island, or behind it on tall screens.
  if (ANIMALS[animal].moves === 'swim') {
    return tall
      ? curve([[-16, WATER_LEVEL, -13], [-8, WATER_LEVEL, -13.5], [0.2, WATER_LEVEL, -10.9]])
      : curve([[-13, WATER_LEVEL, -15], [-11.5, WATER_LEVEL, -8], [-9.1, WATER_LEVEL, 1.6]])
  }

  const flies = ANIMALS[animal].moves === 'fly'
  // A secret flyer circles down to the open grass in front.
  if (plot === null && flies) return curve([[-9, 6, -3], [-5.5, 4, 3], [-3.4, 2.4, 5.2], [-1.7, 0.85, 4.05]])

  const gate: Point = [0, 0, FENCE_RADIUS + 0.25]
  if (plot === null) return curve([gate, [-0.4, 0, 5], [-1, 0, 4.5], [-1.7, 0, 4.05]])

  const [x, , z] = plotPosition(plot)
  if (flies) {
    const side = x < 0 ? -1 : 1
    const rest: Point = HOVERS.includes(animal) ? [x + 0.45, animal === 'butterfly' ? 1 : 0.85, z + (animal === 'butterfly' ? 0.4 : 0.6)] : [x + 0.38, 0, z + 0.85]
    return curve([[side * 9, 5, z - 5], [side * 5, 3.6, z - 1], [x + side * 1.2, 1.9, z + 0.7], rest])
  }
  // Walkers use the grass lanes between the plots.
  const lane = x + PLOT_SPACING / 2
  const front = z + PLOT_SPACING / 2
  const stops: Point[] = [gate, [lane * 0.4, 0, 4.7], [lane, 0, 3.6]]
  if (front < 3) stops.push([lane, 0, front + 0.3])
  stops.push([x + 0.38, 0, front])
  return curve(stops)
}

const curve = (points: Point[]) =>
  new CatmullRomCurve3(points.map((p) => new Vector3(...p)), false, 'centripetal')
