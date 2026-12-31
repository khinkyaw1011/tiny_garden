import { TorusGeometry } from 'three'
import { BALL, bake, bakedMaterial, box, CONE, MEDIUM_BALL, pick, PILL, place, range, STICK, type Piece } from './bake'
import { cake, fluff, gumdropSweet, SWEETS, swirl } from './candyPlants'
import { Boat, Clouds, Fence, Floating, jetty, PANEL_LENGTH, Swaying } from './common'
import { isSmallDevice } from './device'
import { Drifting } from './Drifting'
import { Lawn } from './Land'
import { onCircle, WATER_LEVEL, type Point } from './layout'
import { limb } from './plantParts'
import { alongShore, stonePath } from './scenery'

/** The sixth island: a gingerbread house in a garden of sweets, in a sea of strawberry milk. */
export default function Candy() {
  return (
    <group>
      <Lawn colors={LAWN} count={isSmallDevice() ? 7000 : 15000} />
      <mesh geometry={house} material={bakedMaterial} position={[0, 0, -3.65]} castShadow receiveShadow />
      <Fence post={caneShape} panel={panelShape} />
      <mesh geometry={stillLife} material={bakedMaterial} castShadow receiveShadow />
      <Swaying geometry={pinkTree} position={[-3.75, 0, -2.6]} />
      <Swaying geometry={blueTree} position={[3.6, 0, -2.85]} />
      <Swaying geometry={bigLolly} position={[4.75, 0, -0.75]} />
      <Boat />
      <Floating geometry={pinkDoughnut} position={[4.7, WATER_LEVEL + 0.05, 7.7]} />
      <Floating geometry={chocolateDoughnut} position={[-7.6, WATER_LEVEL + 0.05, 5.4]} />
      <Floating geometry={marshmallows} position={[-8.6, WATER_LEVEL + 0.05, -1.5]} />
      <Drifting count={isSmallDevice() ? 30 : 60} colors={SWEETS} size={90} speed={-0.35} sway={0.5} shape="leaf" />
      <Clouds />
    </group>
  )
}

const LAWN = ['#8fdcb8', '#a5e8c8', '#bdf0d8', '#9fe3d0']
const COOKIE = '#c98a56'
const DARK_COOKIE = '#a96c40'
const ICING = '#fffaf4'

const icingDrops = (from: Point, to: Point, count: number): Piece[] =>
  range(count).map((i): Piece => {
    const t = i / (count - 1)
    return { shape: BALL, color: ICING, size: [0.058, 0.07 + (i % 3) * 0.035, 0.05], at: [from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t - (i % 3) * 0.02, from[2] + (to[2] - from[2]) * t], shade: 0.1 }
  })

const house = (() => {
  const [halfWidth, halfDepth, wall] = [0.98, 0.72, 1.12]
  const peak = 2.08
  const slope = Math.atan2(peak - wall, halfWidth + 0.22)
  const length = Math.hypot(peak - wall, halfWidth + 0.22) + 0.06
  const pieces: Piece[] = [
    box([2.3, 0.12, 1.8], '#ffd9e6', [0, 0.05, 0], undefined, 0.05),
    box([halfWidth * 2, wall, halfDepth * 2], COOKIE, [0, wall / 2 + 0.08, 0], undefined, 0.05),
    // The gable, built from boards that get shorter.
    ...range(10).map((i) => box([halfWidth * 2 * (1 - (i + 0.4) / 10), (peak - wall) / 10 + 0.02, halfDepth * 2 - 0.02], COOKIE, [0, wall + 0.1 + (i + 0.5) * ((peak - wall) / 10), 0], undefined, 0.01)),
  ]
  for (const side of [-1, 1]) {
    // Roof of chocolate with rows of sweets on it.
    const roof: Piece[] = [
      box([length, 0.1, 1.86], '#8a5238', [0, 0, 0], undefined, 0.04),
      box([length + 0.03, 0.05, 1.92], ICING, [0, 0.06, 0], undefined, 0.025),
      ...range(4).flatMap((row) => range(7).map((n): Piece => ({ shape: BALL, color: pick(SWEETS, row * 2 + n), size: [0.1, 0.055, 0.1], at: [-length / 2 + 0.2 + row * (length - 0.4) / 3, 0.095, -0.78 + n * 0.26], shade: 0.2 }))),
    ]
    pieces.push(...place(roof, { at: [side * (halfWidth + 0.22) / 2, (wall + peak) / 2 + 0.12, 0], turn: [0, 0, -side * slope] }))
    pieces.push(...icingDrops([side * (halfWidth + 0.24), wall + 0.1, 0.93], [side * 0.05, peak + 0.13, 0.93], 14))
    // Candy canes hold up the corners.
    range(9).forEach((i) => pieces.push({ shape: STICK, color: i % 2 ? '#ff5f7e' : '#ffffff', size: [0.075, 0.125, 0.075], at: [side * halfWidth, 0.16 + i * 0.12, halfDepth + 0.02] }))
    // Round windows of sugar glass.
    pieces.push(
      { shape: BALL, color: '#ffe89a', size: [0.19, 0.19, 0.05], at: [side * 0.62, 0.74, halfDepth], glow: 1.1 },
      { shape: new TorusGeometry(0.2, 0.036, 8, 24), color: ICING, at: [side * 0.62, 0.74, halfDepth + 0.03] },
      box([0.37, 0.026, 0.03], ICING, [side * 0.62, 0.74, halfDepth + 0.045], undefined, 0.008), box([0.026, 0.37, 0.03], ICING, [side * 0.62, 0.74, halfDepth + 0.045], undefined, 0.008),
      ...range(3).flatMap((i) => gumdropSweet([side * 0.62 + (i - 1) * 0.15, 0.46, halfDepth + 0.07], 0.08, pick(SWEETS, i + (side > 0 ? 3 : 0)))),
      box([0.5, 0.05, 0.14], ICING, [side * 0.62, 0.44, halfDepth + 0.05], undefined, 0.02),
    )
  }
  pieces.push(
    // Door of chocolate squares under a rainbow of sweets.
    box([0.5, 0.78, 0.07], '#7a4630', [0, 0.47, halfDepth + 0.01], undefined, 0.04),
    ...range(6).map((i) => box([0.17, 0.18, 0.04], '#94583c', [i % 2 ? 0.105 : -0.105, 0.24 + Math.floor(i / 2) * 0.22, halfDepth + 0.045], undefined, 0.02)),
    { shape: BALL, color: '#ffd45e', size: 0.032, at: [0.19, 0.48, halfDepth + 0.075] },
    ...range(11).map((i): Piece => ({ shape: BALL, color: pick(SWEETS, i), size: 0.058, at: [-Math.cos((i / 10) * Math.PI) * 0.33, 0.8 + Math.sin((i / 10) * Math.PI) * 0.27, halfDepth + 0.04] })),
    ...swirl([0, 1.52, halfDepth + 0.03], 0.19, '#ff7fae'),
    ...range(7).map((i): Piece => ({ shape: BALL, color: ICING, size: [0.13, 0.1, 0.13], at: [0, peak + 0.16, -0.78 + i * 0.26], shade: 0.1 })),
    // Chimney with a curl of cream.
    box([0.26, 0.6, 0.26], DARK_COOKIE, [0.55, 1.98, -0.3], undefined, 0.03),
    ...range(3).map((i): Piece => ({ shape: BALL, color: ICING, size: [0.2 - i * 0.05, 0.09, 0.2 - i * 0.05], at: [0.55, 2.3 + i * 0.09, -0.3], shade: 0.15 })),
    box([0.7, 0.07, 0.3], '#ffb8d0', [0, 0.08, 1.02], undefined, 0.03),
  )
  return bake(pieces)
})()

/** A tall tree with a striped trunk and a crown of spun sugar. */
const sugarTree = (colors: string[][], berries: string[]): Piece[] => [
  ...range(12).map((i): Piece => ({ shape: STICK, color: i % 2 ? berries[0]! : ICING, size: [0.17 - i * 0.005, 0.125, 0.17 - i * 0.005], at: [0, 0.06 + i * 0.12, 0] })),
  limb([0, 0.95, 0], [0.5, 1.5, 0.08], 0.075, ICING), limb([0, 1.02, 0], [-0.5, 1.52, 0.08], 0.075, berries[0]!),
  ...fluff([0, 2.0, 0], 0.62, colors[0]!), ...fluff([0.6, 1.65, 0.08], 0.44, colors[1]!), ...fluff([-0.6, 1.68, 0.06], 0.44, colors[2]!), ...fluff([0.02, 1.55, 0.4], 0.38, colors[0]!),
  ...range(13).map((i): Piece => ({ shape: MEDIUM_BALL, color: pick(berries, i), size: 0.075, at: [-0.85 + i * 0.142, 1.68 + Math.sin(i * 1.9) * 0.4, 0.55 - Math.abs(i - 6) * 0.03] })),
]
const PINK = ['#ffb9d8', '#ffc9e2', '#ffd9ec']
const BLUE = ['#b0d9ff', '#c5e4ff', '#d8edff']
const LILAC = ['#dcc2ff', '#e8d5ff', '#f0e3ff']
const pinkTree = bake(sugarTree([PINK, LILAC, PINK], ['#ff7fae', '#ffd166', '#ffffff']))
const blueTree = bake(sugarTree([BLUE, PINK, LILAC], ['#6fb8f0', '#ffd166', '#ff9cc4']))
const bigLolly = bake([
  ...range(10).map((i): Piece => ({ shape: STICK, color: ICING, size: [0.055, 0.15, 0.055], at: [0, 0.07 + i * 0.14, 0] })),
  ...swirl([0, 1.75, 0], 0.5, '#8fd8c0', ICING, [0, -0.5, 0]),
])

const doughnut = (color: string) => bake(place([
  { shape: new TorusGeometry(0.34, 0.17, 12, 28), color: '#e8b57c', shade: 0.35 },
  { shape: new TorusGeometry(0.34, 0.165, 12, 28), color, at: [0, 0, 0.035], size: [1, 1, 0.92] },
  ...range(26).map((i): Piece => {
    const reach = 0.34 + Math.sin(i * 2.1) * 0.09
    return { shape: PILL, color: pick(['#fff3c0', '#8fdcc0', '#9cc8ff', '#ffffff'], i), size: [0.014, 0.022, 0.014], at: [Math.cos(i * 0.242) * reach, Math.sin(i * 0.242) * reach, 0.19 - Math.abs(Math.sin(i * 2.1)) * 0.025], turn: [0, 0, i * 1.3] }
  }),
], { turn: [-Math.PI / 2, 0, 0] }))
const pinkDoughnut = doughnut('#ff9cc4')
const chocolateDoughnut = doughnut('#8a5a44')
const marshmallows = bake([[0, 0, 0, '#ffffff'], [0.42, 0.02, 0.15, '#ffd6e6'], [0.12, 0.01, 0.46, '#fff3c9']].map(([x, y, z, color], i): Piece => ({ shape: STICK, color: color as string, size: [0.2, 0.26, 0.2], at: [x as number, y as number, z as number], turn: [0.3 * i, 0, 0.35], shade: 0.15 })))

const caneShape = bake([
  ...range(6).map((i): Piece => ({ shape: STICK, color: i % 2 ? '#ff6b8a' : '#ffffff', size: [0.055, 0.115, 0.055], at: [0, 0.055 + i * 0.11, 0] })),
  ...gumdropSweet([0, 0.65, 0], 0.115, '#ffd166'),
])
const panelShape = bake([
  ...[0.22, 0.44].map((y): Piece => ({ shape: PILL, color: ICING, size: [0.032, PANEL_LENGTH / 4 + 0.02, 0.032], at: [0, y, 0], turn: [0, 0, Math.PI / 2] })),
  ...range(4).map((i): Piece => ({ shape: BALL, color: pick(['#ff9cc4', '#8fdcc0', '#9cc8ff', '#c9a4ff'], i), size: [0.075, 0.075, 0.045], at: [(i - 1.5) * PANEL_LENGTH * 0.23, 0.33, 0] })),
])

const stillLife = bake([
  ...jetty({ planks: ['#e8b98a', '#dca676', '#f0c89c'], beam: '#c98a56', post: '#ff8fb0', cap: ICING }),
  ...stonePath(['#d99c66', '#c98a56', '#e6b07c'], '#ffd3e2'),
  // A giant cupcake with two small ones.
  ...cake([4.15, 0, 1.0], 0.52, '#7cc7ee', '#ffb8d4'),
  ...cake([3.55, 0, 2.05], 0.28, '#ffb87a', '#fff3d6'),
  ...cake([4.35, 0, 2.15], 0.25, '#8fdcc0', '#d9c0ff'),
  // Gumdrops like bushes.
  ...([[-1.95, -4.75, 0.55, 0], [-2.5, -4.5, 0.38, 1], [2.2, -4.8, 0.55, 3], [2.75, -4.45, 0.36, 2], [-4.8, -0.95, 0.5, 4], [-4.6, -0.3, 0.32, 5], [3.4, -4.1, 0.4, 0]] as const).flatMap(([x, z, size, color]) => gumdropSweet([x, 0, z], size, SWEETS[color]!)),
  // A jar of sweets, with a few that rolled out.
  ...place([
    { shape: STICK, color: '#dff4ff', size: [0.42, 0.7, 0.42], at: [0, 0.36, 0], shade: 0.1 },
    ...range(46).map((i): Piece => ({ shape: MEDIUM_BALL, color: pick(SWEETS, i), size: 0.085, at: [Math.cos(i * 2.4) * 0.39, 0.1 + (i / 46) * 0.55, Math.sin(i * 2.4) * 0.39] })),
    { shape: STICK, color: '#ff8fb0', size: [0.36, 0.13, 0.36], at: [0, 0.78, 0] }, { shape: BALL, color: '#ff8fb0', size: 0.1, at: [0, 0.89, 0] },
  ], { at: [-4.2, 0, 1.0] }),
  ...range(9).map((i): Piece => ({ shape: BALL, color: pick(SWEETS, i), size: 0.085, at: [-3.75 + Math.cos(i * 2.4) * (0.15 + i * 0.05), 0.07, 1.6 + Math.sin(i * 2.4) * (0.15 + i * 0.05)] })),
  ...place([
    // Ice cream that stands in its cone.
    { shape: CONE, color: '#e3aa68', size: [0.3, 0.8, 0.3], at: [0, 0.38, 0], turn: [Math.PI, 0, 0] },
    ...range(3).map((i): Piece => ({ shape: BALL, color: pick(['#fff0c4', '#ffb3cd', '#a8e4cf'], i), size: 0.3 - i * 0.03, at: [i === 1 ? 0.05 : -0.02, 0.88 + i * 0.32, 0] })),
    { shape: BALL, color: '#e8364f', size: 0.09, at: [0, 1.82, 0] },
    { shape: STICK, color: '#ffd3e2', size: [0.4, 0.1, 0.4], at: [0, 0.03, 0] },
  ], { at: [-3.95, 0, 2.65], turn: [0.04, 0, 0.08] }),
  // Small sweets on the grass.
  ...range(22).map((i): Piece => ({ shape: BALL, color: pick(SWEETS, i), size: [0.055, 0.045, 0.055], at: onCircle(0.4 + i * 0.262, 4.95 + (i % 3) * 0.28, 0.03) })),
  ...alongShore(22, (at, i) => i % 3 ? [{ shape: BALL, color: pick(SWEETS, i), size: [0.11, 0.075, 0.11], at: [at[0], at[1] + 0.05, at[2]] }] : gumdropSweet(at, 0.2, pick(SWEETS, i / 3))),
  ...alongShore(5, (at, i) => place([
    ...range(6).map((n): Piece => ({ shape: STICK, color: n % 2 ? '#ff6b8a' : '#ffffff', size: [0.05, 0.13, 0.05], at: [0, n * 0.125, 0] })),
    ...range(8).map((n): Piece => ({ shape: BALL, color: n % 2 ? '#ff6b8a' : '#ffffff', size: 0.052, at: [0.14 - Math.cos((n / 7) * Math.PI) * 0.14, 0.7 + Math.sin((n / 7) * Math.PI) * 0.14, 0] })),
  ], { at: [at[0], at[1], at[2]], turn: [0.1, i, 0.15], size: 1.25 }), 0.2),
])
