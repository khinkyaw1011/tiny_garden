import type { ThreeElements } from '@react-three/fiber'
import { ConeGeometry, MeshStandardMaterial, SphereGeometry } from 'three'

/**
 * Small building blocks for plain, single-colour things. Shapes and materials
 * are shared. Detailed things are made in bake.ts, and animals in animalShapes.ts.
 */
const sphere = new SphereGeometry(1, 24, 18)
const cone = new ConeGeometry(1, 1, 20)

const materials = new Map<string, MeshStandardMaterial>()

export function paint(color: string): MeshStandardMaterial {
  let material = materials.get(color)
  if (!material) {
    material = new MeshStandardMaterial({ color, roughness: 0.85 })
    materials.set(color, material)
  }
  return material
}

type PartProps = Omit<ThreeElements['mesh'], 'geometry' | 'material' | 'scale'> & {
  color: string
  /** Radius per axis for balls, otherwise [radius, height, radius]. */
  size: number | [number, number, number]
}

const part = (geometry: SphereGeometry | ConeGeometry) =>
  function Part({ color, size, ...props }: PartProps) {
    return (
      <mesh geometry={geometry} material={paint(color)} scale={size} castShadow receiveShadow {...props} />
    )
  }

export const Ball = part(sphere)
export const Cone = part(cone)
