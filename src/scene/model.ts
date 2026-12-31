import { useLoader } from '@react-three/fiber'
import type { BufferGeometry, Mesh } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { furFrom, type Fur } from './fur'

/**
 * An animal that was sculpted in Blender, see the folder `blender`. The parts
 * in `furry` get hair, the others are used as they are. Every animal is
 * prepared once and shared by all visitors of its kind.
 */
export function modelOf<Furry extends string, Smooth extends string>(
  file: string,
  furry: readonly Furry[],
  _smooth: readonly Smooth[],
  hair: { length: number; density: number },
) {
  type Parts = Record<Furry, Fur> & Record<Smooth, BufferGeometry>
  let parts: Parts | undefined
  return function useParts(): Parts {
    const { scene } = useLoader(GLTFLoader, file)
    parts ??= Object.fromEntries(
      scene.children.map((part) => {
        const shape = (part as Mesh).geometry
        return [part.name, furry.includes(part.name as Furry) ? furFrom(shape, hair) : shape]
      }),
    ) as Parts
    return parts
  }
}
