import { LatheGeometry, SphereGeometry, TorusGeometry, Vector2, Vector3, type BufferGeometry } from 'three'
import { bake, BALL, CONE, LEAF, LONG_LEAF, pick, PILL, place, range, SMALL_BALL, SMALL_LEAF, STICK, type Piece } from './bake'
import { onCircle, type Point } from './layout'
import type { PlantId } from '../game/config'
import { coconut, hibiscus, pineapple, watermelon } from './beachPlants'
import { bend, BROAD_LEAF, GREENS, leaf, limb, PETAL, RAY, STEM, TURN } from './plantParts'
import { apple, corn, grapes, mushroom } from './forestPlants'
import { frostrose, holly, pine, snowdrop } from './snowPlants'
import { cottoncandy, cupcake, gumdrop, lollipop } from './candyPlants'
import { anemone, coralbush, pearlshell, seaweed } from './coralPlants'
import { aloe, cactus, datepalm, desertrose } from './desertPlants'
import { banana, cacao, dragonfruit, orchid } from './junglePlants'
import { cloudflower, crystalrose, rainbowtree, sunbloom } from './skyPlants'
import { lantern, moonbell, moontree, starflower } from './starPlants'
import { peartree, tomato, turnip, wheat } from './farmPlants'
import { bamboo, cherrytree, lotus, peony } from './blossomPlants'
import { baobab, daisy as sunDaisy, mango, protea } from './savannaPlants'
import { fern, firelily, ginkgo, pepper } from './dinoPlants'
import { bottlebrush, eucalyptus, waratah, wattle } from './bushPlants'
import { bluebell, clover, foxglove, lavender } from './lavenderPlants'
import { balloonplant, blocktree, buttonflower, pinwheel } from './toyPlants'
import { crystalfern, gemflower, geodetree, glowshroom } from './crystalPlants'
import { candleflower, ghostbell, spookytree, witchhat } from './spookyPlants'
import { cometbell, galaxytree, planetflower, rocketbud } from './spacePlants'

/** How every plant looks at every stage. Plants stand on y = 0 and face +z. */

const SEED_COLORS: Record<PlantId, string> = {
  carrot: '#e8a15f', tulip: '#d9869f', strawberry: '#e8736f', sunflower: '#5d4b45', pumpkin: '#fff0cf',
  watermelon: '#4a3a3a', hibiscus: '#c97b6a', pineapple: '#d9a441', coconut: '#94623f',
  snowdrop: '#f4efe0', holly: '#e2525c', frostrose: '#a9cdf8', pine: '#b98a5e',
  mushroom: '#f4e3cd', grapes: '#8a5bb5', corn: '#ffcf4d', apple: '#6b4436',
  moonbell: '#cfe4ff', lantern: '#ffa24d', starflower: '#ffe27a', moontree: '#b7a4ff',
  gumdrop: '#ff8fb8', lollipop: '#ff7fae', cupcake: '#8fd2ee', cottoncandy: '#ffc4de',
  banana: '#6b5a34', orchid: '#e58abb', dragonfruit: '#ff5f9a', cacao: '#7a4a30',
  cactus: '#79c48e', aloe: '#ff9a4d', desertrose: '#ff6f98', datepalm: '#a8502f',
  seaweed: '#4cc2a0', anemone: '#ff9ec4', coralbush: '#ff7a6b', pearlshell: '#fff4ee',
  cloudflower: '#f4f8ff', sunbloom: '#ffd447', crystalrose: '#a8d8ff', rainbowtree: '#bda2ff',
  turnip: '#f3e6f4', tomato: '#f4d9a0', wheat: '#e9c46a', peartree: '#6b4a36',
  bamboo: '#a9c46a', lotus: '#5a4a44', peony: '#c9506f', cherrytree: '#d9506a',
  daisy: '#ffd27a', protea: '#c46a7f', mango: '#e9b45a', baobab: '#7a5238',
  fern: '#6a8a4a', pepper: '#f6e0a0', firelily: '#ff7a3d', ginkgo: '#e9c25a',
  wattle: '#4a3a34', bottlebrush: '#c9484a', waratah: '#b8323f', eucalyptus: '#8aa58f',
  clover: '#8fc46a', lavender: '#8f78c9', bluebell: '#6f8fe0', foxglove: '#c46aa8',
  pinwheel: '#ff8f6a', buttonflower: '#5fb8d9', balloonplant: '#ff7f9a', blocktree: '#ffd04f',
  glowshroom: '#7fe3d6', gemflower: '#a98bff', crystalfern: '#7fd0ff', geodetree: '#c98bd9',
  candleflower: '#fff0cf', ghostbell: '#eef0ff', witchhat: '#8a5fc4', spookytree: '#ff9a3d',
  rocketbud: '#ff6f5a', planetflower: '#ffb86a', cometbell: '#8fd9ff', galaxytree: '#b88bff',
}

const seed = (id: PlantId): Piece[] => [
  { shape: BALL, color: '#9a6a4d', size: [0.25, 0.09, 0.24] },
  ...range(9).map((i): Piece => ({ shape: SMALL_BALL, color: pick(['#8b5e43', '#ab7a5a', '#7d543c'], i), at: onCircle(i * 0.7, 0.2 + (i % 3) * 0.03, 0.02), size: 0.045 + (i % 3) * 0.012 })),
  { shape: BALL, color: SEED_COLORS[id], size: [0.075, 0.115, 0.06], at: [0, 0.125, 0], turn: [0.15, 0, 0.35] },
  { shape: SMALL_BALL, color: '#ffffff', size: [0.014, 0.024, 0.01], at: [-0.045, 0.165, 0.052] },
]

const sprout = (): Piece[] => [
  { shape: BALL, color: '#9a6a4d', size: [0.2, 0.06, 0.2] },
  ...bend([[0, 0, 0], [0.015, 0.12, 0], [0, 0.24, 0]], 0.028, STEM),
  leaf(LEAF, '#8ed079', 0.23, 0.4, 0.55, 0.32),
  leaf(LEAF, '#78c266', 0.23, 0.4 + Math.PI, 0.55, 0.32),
  leaf(SMALL_LEAF, '#a9dd92', 0.24, 2, 0.95, 0.15),
]

// ---------- Carrot ----------

const carrotRoot = new LatheGeometry(
  range(22).map((i) => {
    const t = i / 21
    const body = 0.255 * Math.min(1, (t * 1.25 + 0.02) ** 0.62) * (t > 0.88 ? Math.sqrt(1 - ((t - 0.88) / 0.12) ** 2 * 0.86) : 1)
    return new Vector2(body + Math.sin(i * 2.1) * 0.006, t * 0.78 - 0.2)
  }),
  24,
)

function frond(angle: number, lean: number, height: number): Piece[] {
  const spot = (t: number): Point => {
    const out = 0.05 + lean * t * t
    return [Math.cos(angle) * out, 0.52 + height * t, -Math.sin(angle) * out]
  }
  return [
    ...bend([0, 0.25, 0.5, 0.75, 1].map(spot), 0.02, STEM),
    ...range(14).map((i) => {
      const t = 0.25 + (i / 14) * 0.75
      return { shape: SMALL_LEAF, color: pick(GREENS, i), at: spot(t), turn: [0, angle + (i % 2 ? 1.1 : -1.1), 0.35] as Point, size: 0.17 * (1.2 - t * 0.5) }
    }),
    { shape: SMALL_LEAF, color: GREENS[2]!, at: spot(1), turn: [0, angle, 0.5], size: 0.14 },
  ]
}

const carrot = (open: boolean): Piece[] =>
  place(
    [
      { shape: carrotRoot, color: '#ff9440', shade: 0.35 },
      ...range(7).map((i): Piece => ({ shape: PILL, color: '#e67a28', size: [0.008, 0.02 + (i % 3) * 0.008, 0.006], at: onCircle(i * 0.95, 0.243, 0.16 + (i % 4) * 0.09), turn: [0, i * 0.95, Math.PI / 2] })),
      ...range(open ? 8 : 5).flatMap((i) => frond(i * 0.85, 0.12 + (i % 3) * 0.07, 0.42 + (i % 2) * 0.1)),
      ...(open
        ? [0.4, 2.3, 4.1, 5.4].flatMap((angle, n): Piece[] => {
            const top: Point = [Math.cos(angle) * 0.17, 1.12 + (n % 2) * 0.1, -Math.sin(angle) * 0.17]
            return [
              limb([0, 0.55, 0], top, 0.014, STEM),
              ...range(11).map((i): Piece => {
                const ring = Math.sqrt(i / 11) * 0.105
                return { shape: SMALL_BALL, color: i % 4 ? '#ffffff' : '#fff3c4', size: 0.034, at: [top[0] + Math.cos(i * 2.4) * ring, top[1] + 0.03 - ring * 0.25, top[2] + Math.sin(i * 2.4) * ring] }
              }),
            ]
          })
        : []),
    ],
    { size: open ? 1 : 0.62 },
  )

// ---------- Tulip ----------

function tulipFlower(at: Point, size: number, color: string, tip: string): Piece[] {
  return place(
    [
      { shape: BALL, color, size: [0.13, 0.13, 0.13], at: [0, 0.08, 0] },
      ...range(3).map((i) => leaf(PETAL, tip, 0, (i / 3) * TURN + 0.5, 1.4, 0.42, 0.075)),
      ...range(3).map((i) => leaf(PETAL, color, -0.01, (i / 3) * TURN + 1.55, 1.25, 0.4, 0.09)),
      ...range(4).map((i): Piece => ({ shape: SMALL_BALL, color: '#ffd36b', size: [0.018, 0.04, 0.018], at: onCircle(i * 1.57, 0.04, 0.24) })),
    ],
    { at, size, turn: [0.12, 0, 0] },
  )
}

const tulip = (open: boolean): Piece[] => [
  ...bend([[0, 0, 0], [0.02, 0.25, 0], [0.01, 0.5, 0.01], [0, open ? 0.74 : 0.62, 0.02]], 0.036, STEM),
  leaf(LONG_LEAF, '#62b356', 0, 0.4, 1.05, 0.72),
  leaf(LONG_LEAF, '#78c266', 0, 2.6, 1.0, 0.66),
  leaf(LONG_LEAF, '#6cbb5c', 0, 4.6, 1.15, 0.6),
  ...(open
    ? [
        ...tulipFlower([0, 0.72, 0.02], 1.05, '#ff7fa6', '#ff9dbb'),
        limb([0.02, 0.02, 0], [0.27, 0.46, 0.12], 0.026, STEM),
        ...tulipFlower([0.27, 0.45, 0.12], 0.66, '#ff9dbb', '#ffbdd0'),
      ]
    : [
        { shape: BALL, color: '#a5cf78', size: [0.085, 0.15, 0.085], at: [0, 0.72, 0.02] } satisfies Piece,
        { shape: BALL, color: '#ff9dbb', size: [0.055, 0.08, 0.055], at: [0, 0.81, 0.02] } satisfies Piece,
      ]),
]

// ---------- Strawberry ----------

const berryShape = new LatheGeometry(
  range(12).map((i) => {
    const t = i / 11
    return new Vector2(Math.sin(Math.PI * t ** 0.72) ** 0.85 * 0.135 * (0.65 + t * 0.4) + 0.001, t * 0.27 - 0.27)
  }),
  18,
)

function berry(at: Point, size: number, ripe = true): Piece[] {
  return place(
    [
      { shape: berryShape, color: ripe ? '#f4525c' : '#d9e6a0', shade: 0.4 },
      ...range(20).map((i): Piece => {
        const y = -0.05 - (i % 5) * 0.043
        const radius = [0.125, 0.132, 0.117, 0.093, 0.06][i % 5]!
        return { shape: SMALL_BALL, color: '#ffe08a', size: [0.0085, 0.014, 0.0085], at: onCircle((i / 20) * TURN * 4.2, radius, y) }
      }),
      ...range(6).map((i) => leaf(SMALL_LEAF, '#62b356', 0, (i / 6) * TURN, -0.1, 0.13)),
    ],
    { at, size, turn: [0.1, at[0] * 9, 0.12] },
  )
}

const daisy = (at: Point, size: number): Piece[] =>
  place(
    [
      ...range(5).map((i) => leaf(PETAL, '#ffffff', 0, (i / 5) * TURN, 0.12, 0.17)),
      { shape: BALL, color: '#ffce4f', size: [0.05, 0.035, 0.05], at: [0, 0.025, 0] },
    ],
    { at, size, turn: [0.45, 0, 0] },
  )

const strawberry = (open: boolean): Piece[] => {
  const stems = open ? 11 : 7
  return [
    ...range(stems).flatMap((i): Piece[] => {
      const angle = i * 2.4
      const reach = 0.16 + (i / stems) * 0.22
      const y = 0.46 - (i / stems) * 0.24
      const tip: Point = [Math.cos(angle) * reach, y, -Math.sin(angle) * reach]
      return [
        limb([0, 0, 0], tip, 0.014, STEM),
        ...[-0.95, 0, 0.95].map((side): Piece => ({ shape: BROAD_LEAF, color: pick(GREENS, i), at: tip, turn: [0, angle + side, 0.1], size: 0.2 })),
      ]
    }),
    ...(open
      ? [
          ...([[0.36, 0.3, 0.26], [-0.33, 0.3, 0.32], [0.03, 0.31, 0.43], [0.43, 0.29, -0.14], [-0.44, 0.29, -0.06]] as Point[]).flatMap((at, i) => [
            limb([0, 0.28, 0], [at[0] * 0.98, at[1] + 0.01, at[2] * 0.98], 0.011, STEM),
            ...berry(at, i === 2 ? 1.05 : 0.92),
          ]),
          ...daisy([-0.08, 0.55, 0.12], 1),
          ...daisy([0.2, 0.5, -0.05], 0.8),
        ]
      : [...daisy([0.05, 0.5, 0.1], 0.6), ...berry([-0.2, 0.26, 0.22], 0.5, false)]),
  ]
}

// ---------- Sunflower ----------

function sunflowerHead(at: Point, size: number): Piece[] {
  // Built flat and facing up, then tipped forward.
  return place(
    [
      ...range(8).map((i) => leaf(LEAF, '#6cbb5c', -0.05, (i / 8) * TURN + 0.2, -0.05, 0.3)),
      ...range(17).map((i) => leaf(RAY, '#ffb52e', -0.01, (i / 17) * TURN + 0.18, 0.05, 0.31, 0.16)),
      ...range(17).map((i) => leaf(RAY, '#ffd04a', 0.02, (i / 17) * TURN, 0.24, 0.27, 0.15)),
      { shape: BALL, color: '#7b5140', size: [0.205, 0.075, 0.205], at: [0, 0.01, 0] },
      ...range(70).map((i): Piece => {
        const ring = Math.sqrt((i + 0.5) / 70) * 0.195
        const angle = i * 2.39996
        return { shape: SMALL_BALL, color: ring < 0.09 ? '#a8713f' : i % 2 ? '#5d3d33' : '#8d5f45', size: 0.0155, at: [Math.cos(angle) * ring, 0.085 - ring * ring * 1.5, Math.sin(angle) * ring] }
      }),
    ],
    { at, size, turn: [1.05, 0, 0.08] },
  )
}

const sunflower = (open: boolean): Piece[] => {
  const top = open ? 1.18 : 1.05
  return [
    ...bend([[0, 0, 0], [0.025, 0.35, 0], [0, 0.7, -0.02], [-0.01, top - 0.1, -0.03], [0, top, 0.02]], 0.046, STEM),
    ...[[0.18, 0.3], [0.36, 2.7], [0.54, 4.6], [0.7, 1.2], [0.84, 3.6]].map(([y, angle], i) =>
      leaf(BROAD_LEAF, pick(GREENS, i), y!, angle!, 0.35, 0.4 - i * 0.035, 0.03)),
    ...(open
      ? sunflowerHead([0, top + 0.04, 0.07], 1.02)
      : place(
          [
            { shape: BALL, color: '#6cbb5c', size: [0.13, 0.12, 0.13] },
            ...range(9).map((i) => leaf(LEAF, pick(GREENS, i), 0, (i / 9) * TURN, 1.15, 0.24, 0.08)),
            ...range(8).map((i) => leaf(RAY, '#ffc53d', 0.08, (i / 8) * TURN, 1.3, 0.2, 0.05)),
          ],
          { at: [0, top + 0.05, 0.04], turn: [0.4, 0, 0] },
        )),
  ]
}

// ---------- Pumpkin ----------

const pumpkinBody = (() => {
  const shape = new SphereGeometry(1, 72, 24)
  const position = shape.getAttribute('position')
  const spot = new Vector3()
  for (let i = 0; i < position.count; i++) {
    spot.fromBufferAttribute(position, i)
    const rib = 0.86 + 0.14 * Math.abs(Math.cos(Math.atan2(spot.z, spot.x) * 4.5)) ** 0.7
    const around = Math.hypot(spot.x, spot.z)
    const dimple = Math.exp(-around * around * 9) * 0.28 * Math.sign(spot.y)
    position.setXYZ(i, spot.x * rib, spot.y * (0.94 + rib * 0.06) - dimple, spot.z * rib)
  }
  shape.computeVertexNormals()
  return shape
})()

const tendril = (at: Point, turn: Point): Piece[] =>
  range(3).map((i) => ({ shape: new TorusGeometry(0.055 - i * 0.012, 0.009, 5, 14, Math.PI * 1.6), color: '#8ed079', at: [at[0] + i * 0.03, at[1] + i * 0.03, at[2]] as Point, turn }))

const pumpkin = (open: boolean): Piece[] => [
  ...range(open ? 8 : 6).flatMap((i): Piece[] => {
    const angle = i * 0.8 + 0.3
    const reach = 0.3 + (i % 2) * 0.1
    const tip: Point = [Math.cos(angle) * reach, 0.16 + (i % 3) * 0.05, -Math.sin(angle) * reach]
    return [limb([0, 0.02, 0], tip, 0.018, STEM), { shape: BROAD_LEAF, color: pick(GREENS, i), at: tip, turn: [0, angle, 0.02], size: 0.3 }]
  }),
  ...place(
    [
      { shape: pumpkinBody, color: open ? '#ff9a3d' : '#b6cf76', size: [0.4, 0.31, 0.4], shade: 0.45 },
      ...bend([[0, 0.2, 0], [0.01, 0.31, 0], [0.05, 0.4, 0.02], [0.12, 0.44, 0.03]], 0.055, '#7d9a4f'),
      { shape: STICK, color: '#a9bf74', size: [0.045, 0.03, 0.045], at: [0.135, 0.445, 0.035], turn: [0, 0, -1.1] },
    ],
    open ? { at: [0, 0.32, 0], turn: [0.06, 0.3, 0.05] } : { at: [0.03, 0.17, 0.06], size: 0.46 },
  ),
  ...tendril([0.3, 0.36, 0.3], [0, 0.5, 0]),
  ...(open
    ? place(
        [
          { shape: CONE, color: '#ffc13d', size: [0.075, 0.14, 0.075], turn: [Math.PI, 0, 0], at: [0, -0.03, 0] },
          ...range(5).map((i) => leaf(PETAL, '#ffcf52', 0.02, (i / 5) * TURN, 0.4, 0.17, 0.04)),
          { shape: SMALL_BALL, color: '#fff0a8', size: 0.028, at: [0, 0.05, 0] },
        ],
        { at: [-0.27, 0.58, 0.22], turn: [0.6, 0, 0.35] },
      )
    : []),
]

const GROWN: Record<PlantId, (open: boolean) => Piece[]> = {
  carrot, tulip, strawberry, sunflower, pumpkin,
  watermelon, hibiscus, pineapple, coconut,
  snowdrop, holly, frostrose, pine,
  mushroom, grapes, corn, apple,
  moonbell, lantern, starflower, moontree,
  gumdrop, lollipop, cupcake, cottoncandy,
  banana, orchid, dragonfruit, cacao,
  cactus, aloe, desertrose, datepalm,
  seaweed, anemone, coralbush, pearlshell,
  cloudflower, sunbloom, crystalrose, rainbowtree,
  turnip, tomato, wheat, peartree,
  bamboo, lotus, peony, cherrytree,
  daisy: sunDaisy, protea, mango, baobab,
  fern, pepper, firelily, ginkgo,
  wattle, bottlebrush, waratah, eucalyptus,
  clover, lavender, bluebell, foxglove,
  pinwheel, buttonflower, balloonplant, blocktree,
  glowshroom, gemflower, crystalfern, geodetree,
  candleflower, ghostbell, witchhat, spookytree,
  rocketbud, planetflower, cometbell, galaxytree,
}
const cache = new Map<string, BufferGeometry>()

/** The finished shape. Each one is only built the first time it is needed. */
export function plantShape(id: PlantId, stage: number): BufferGeometry {
  const key = stage === 1 ? 'sprout' : `${id}-${stage}`
  let shape = cache.get(key)
  if (!shape) {
    shape = bake(stage === 0 ? seed(id) : stage === 1 ? sprout() : GROWN[id](stage === 3))
    cache.set(key, shape)
  }
  return shape
}
