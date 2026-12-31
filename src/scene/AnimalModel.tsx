import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from 'react'
import type { AnimalId } from '../game/config'

/** The animals of an island are only loaded and built when one of them is needed. */
function group<Id extends AnimalId>(load: () => Promise<{ default: Record<Id, ComponentType> }>, ids: readonly Id[]) {
  return Object.fromEntries(
    ids.map((id) => [id, lazy(() => load().then((module) => ({ default: module.default[id] })))]),
  ) as Record<Id, LazyExoticComponent<ComponentType>>
}

const MODELS: Record<AnimalId, LazyExoticComponent<ComponentType>> = {
  ...group(() => import('./MeadowAnimals'), ['bunny', 'butterfly', 'hedgehog', 'bird', 'mouse', 'fox']),
  ...group(() => import('./BeachAnimals'), ['turtle', 'flamingo', 'parrot', 'crab', 'dolphin']),
  ...group(() => import('./SnowAnimals'), ['penguin', 'reindeer', 'bear', 'owl', 'yeti']),
  ...group(() => import('./ForestAnimals'), ['snail', 'raccoon', 'squirrel', 'piglet', 'dragon']),
  ...group(() => import('./StarAnimals'), ['lamb', 'bat', 'cat', 'axolotl', 'unicorn']),
  ...group(() => import('./CandyAnimals'), ['hamster', 'puppy', 'bee', 'alpaca', 'gummybear']),
  ...group(() => import('./JungleAnimals'), ['monkey', 'frog', 'toucan', 'sloth', 'tiger']),
  ...group(() => import('./DesertAnimals'), ['camel', 'gecko', 'meerkat', 'fennec', 'elephant']),
  ...group(() => import('./CoralAnimals'), ['seal', 'seahorse', 'octopus', 'otter', 'whale']),
  ...group(() => import('./SkyAnimals'), ['chick', 'panda', 'peacock', 'swan', 'phoenix']),
  ...group(() => import('./FarmAnimals'), ['goat', 'hen', 'cow', 'pony', 'ducks']),
  ...group(() => import('./BlossomAnimals'), ['redpanda', 'crane', 'fawn', 'tanuki', 'koi']),
  ...group(() => import('./SavannaAnimals'), ['zebra', 'giraffe', 'hippo', 'lion', 'rhino']),
  ...group(() => import('./DinoAnimals'), ['triceratops', 'stegosaurus', 'pterosaur', 'longneck', 'trex']),
  ...group(() => import('./BushAnimals'), ['wombat', 'kookaburra', 'kangaroo', 'koala', 'platypus']),
  ...group(() => import('./LavenderAnimals'), ['ladybug', 'caterpillar', 'dragonfly', 'beetle', 'firefly']),
  ...group(() => import('./ToyAnimals'), ['rubberduck', 'teddy', 'balloondog', 'rockinghorse', 'robot']),
  ...group(() => import('./CrystalAnimals'), ['mole', 'salamander', 'armadillo', 'chinchilla', 'golem']),
  ...group(() => import('./SpookyAnimals'), ['spider', 'crow', 'skunk', 'monster', 'ghost']),
  ...group(() => import('./SpaceAnimals'), ['alien', 'jellyfish', 'rover', 'guineapig', 'stardragon']),
}

/** Animals face +z and stand on y = 0. The shapes are shared, so nothing is freed when one leaves. */
export function AnimalModel({ id }: { id: AnimalId }) {
  const Model = MODELS[id]
  return (
    <group dispose={null}>
      <Suspense fallback={null}>
        <Model />
      </Suspense>
    </group>
  )
}
