import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { Mesh } from 'three'
import type { Plant } from '../game/logic'
import { bakedMaterial } from './bake'
import { plantShape } from './plantShapes'

const BOUNCE_SECONDS = 0.9

/** The plant at its current stage, with a small bounce whenever the stage changes. */
export function PlantModel({ plant }: { plant: Plant }) {
  const ref = useRef<Mesh>(null)
  const shown = useRef(plant.stage)
  const age = useRef(plant.stage === 0 ? 0 : BOUNCE_SECONDS)

  useFrame(({ clock }, delta) => {
    const mesh = ref.current
    if (!mesh) return
    if (shown.current !== plant.stage) {
      shown.current = plant.stage
      age.current = 0
    }
    age.current = Math.min(BOUNCE_SECONDS, age.current + delta)
    const t = age.current / BOUNCE_SECONDS
    const wobble = Math.sin(t * Math.PI * 4) * (1 - t) ** 2 * 0.35
    mesh.scale.set(1 - wobble * 0.6, 1 + wobble, 1 - wobble * 0.6)
    mesh.rotation.z = Math.sin(clock.elapsedTime * 1.3 + mesh.id) * 0.03
  })

  return (
    <mesh ref={ref} geometry={plantShape(plant.id, plant.stage)} material={bakedMaterial} castShadow receiveShadow />
  )
}
