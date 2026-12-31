import { useLayoutEffect, useRef } from 'react'
import { Color, Object3D, type BufferGeometry, type InstancedMesh, type Material } from 'three'
import type { Point } from './layout'

export interface Placement {
  position: Point
  rotationY?: number
  scale?: number | Point
  color?: string
}

/** Draws many copies of one shape in a single call. */
export function Copies({
  geometry,
  material,
  items,
  castShadow = false,
}: {
  geometry: BufferGeometry
  material: Material
  items: Placement[]
  castShadow?: boolean
}) {
  const ref = useRef<InstancedMesh>(null)
  useLayoutEffect(() => {
    const mesh = ref.current
    if (!mesh) return
    const dummy = new Object3D()
    const tint = new Color()
    items.forEach(({ position, rotationY = 0, scale = 1, color }, i) => {
      dummy.position.set(...position)
      dummy.rotation.set(0, rotationY, 0)
      if (typeof scale === 'number') dummy.scale.setScalar(scale)
      else dummy.scale.set(...scale)
      dummy.updateMatrix()
      mesh.setMatrixAt(i, dummy.matrix)
      if (color) mesh.setColorAt(i, tint.set(color))
    })
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
    mesh.computeBoundingSphere()
  }, [items])
  // The shape and material are shared and stay, but the list of positions belongs to this copy.
  useLayoutEffect(() => {
    const mesh = ref.current
    return () => void mesh?.dispose()
  }, [items])
  return <instancedMesh ref={ref} args={[geometry, material, items.length]} castShadow={castShadow} receiveShadow />
}
