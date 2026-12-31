import { lazy, type ComponentType, type LazyExoticComponent } from 'react'
import type { IslandId } from '../game/config'
import { Land } from './Land'
import { Sea } from './Sea'
import { THEMES } from './themes'

/** Each island is only loaded and built when the player first goes there. */
const SCENES: Record<IslandId, LazyExoticComponent<ComponentType>> = {
  meadow: lazy(() => import('./Meadow')),
  beach: lazy(() => import('./Beach')),
  snow: lazy(() => import('./Snow')),
  forest: lazy(() => import('./Forest')),
  star: lazy(() => import('./Star')),
  candy: lazy(() => import('./Candy')),
  jungle: lazy(() => import('./Jungle')),
  desert: lazy(() => import('./Desert')),
  coral: lazy(() => import('./Coral')),
  sky: lazy(() => import('./Sky')),
  farm: lazy(() => import('./Farm')),
  blossom: lazy(() => import('./Blossom')),
  savanna: lazy(() => import('./Savanna')),
  dino: lazy(() => import('./Dino')),
  bush: lazy(() => import('./Bush')),
  lavender: lazy(() => import('./Lavender')),
  toy: lazy(() => import('./Toy')),
  crystal: lazy(() => import('./Crystal')),
  spooky: lazy(() => import('./Spooky')),
  space: lazy(() => import('./Space')),
}

export function Island({ id }: { id: IslandId }) {
  const Scene = SCENES[id]
  return (
    // The shapes are shared and kept, so sailing back is quick. That is why nothing is freed here.
    <group dispose={null}>
      <Sea colors={THEMES[id].sea} />
      <Land ground={THEMES[id].ground} />
      <Scene />
    </group>
  )
}
