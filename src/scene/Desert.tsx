import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import { ConeGeometry, SphereGeometry, TorusGeometry, type Group } from 'three'
import { BALL, bake, bakedMaterial, box, CONE, LONG_LEAF, MEDIUM_BALL, pick, PILL, place, range, seededRandom, SMALL_BALL, STICK, type Piece } from './bake'
import { Boat, Clouds, Fence, Floating, jetty, PANEL_LENGTH, rocks, Swaying } from './common'
import type { Placement } from './Copies'
import { cactusArm, cactusFlower, dates } from './desertPlants'
import { isSmallDevice } from './device'
import { Drifting } from './Drifting'
import { bumps, Grass } from './Land'
import { FENCE_RADIUS, isOpenGrass, onCircle, WATER_LEVEL, type Point } from './layout'
import { palm } from './palm'
import { bend, leaf, limb, TURN } from './plantParts'
import { alongShore, shoreRocks, stonePath } from './scenery'

/** The eighth island: a clay house with a blue dome, an oasis and a small pyramid. */
export default function Desert() {
  return (
    <group>
      <DryGrass />
      <mesh geometry={house} material={bakedMaterial} position={[0, 0, -3.65]} castShadow receiveShadow />
      <Fence post={postShape} panel={panelShape} />
      <mesh geometry={stillLife} material={bakedMaterial} castShadow receiveShadow />
      <Swaying geometry={tallPalm} position={[-3.95, 0, -2.75]} />
      <Swaying geometry={smallPalm} position={[-4.75, 0, -1.6]} />
      <mesh geometry={bigCactus} material={bakedMaterial} position={[3.75, 0, -2.65]} castShadow receiveShadow />
      <Swaying geometry={smallPalm} position={[4.95, 0, -1.35]} />
      <Flames />
      <Boat />
      <Floating geometry={pot} position={[4.7, WATER_LEVEL + 0.02, 7.7]} />
      <Floating geometry={pot} position={[-7.6, WATER_LEVEL + 0.02, 5.4]} />
      <Drifting count={isSmallDevice() ? 24 : 46} colors={['#ffe9b8', '#ffd98a', '#fff4d6']} size={70} speed={0.06} sway={1.4} shape="light" area={[18, 4, 18]} floor={0.1} />
      <Clouds />
    </group>
  )
}

const CLAY = '#efc08c'
const CLAY_DARK = '#d99f68'
const BLUE = '#3f8fc4'
const GOLD = '#ffcf5a'
const DOME = new SphereGeometry(1, 30, 12, 0, TURN, 0, Math.PI / 2)
const PYRAMID = new ConeGeometry(1, 1, 4, 1)

/** An opening with a round top. */
const arch = (at: Point, width: number, height: number, frame: string, inside: string, glow?: number): Piece[] =>
  place([
    box([width + 0.13, height, 0.06], frame, [0, height / 2, 0], undefined, 0.02), { shape: BALL, color: frame, size: [(width + 0.13) / 2, width * 0.72, 0.03], at: [0, height, 0] },
    box([width, height, 0.06], inside, [0, height / 2, 0.02], undefined, 0.01), { shape: BALL, color: inside, size: [width / 2, width * 0.58, 0.03], at: [0, height, 0.02], glow },
  ], { at })

const house = bake([
  box([2.3, 0.1, 1.7], CLAY_DARK, [0, 0.05, 0], undefined, 0.04),
  box([1.9, 1.12, 1.35], CLAY, [0, 0.62, 0], undefined, 0.12, 3),
  box([2.0, 0.11, 1.45], CLAY_DARK, [0, 1.18, 0], undefined, 0.05),
  ...range(9).map((i) => box([0.13, 0.13, 0.13], CLAY, [-0.92 + i * 0.23, 1.27, 0.64], undefined, 0.03)),
  ...[-1, 1].flatMap((side) => range(5).map((i) => box([0.13, 0.13, 0.13], CLAY, [side * 0.92, 1.27, -0.6 + i * 0.25], undefined, 0.03))),
  // The dome with golden ribs.
  { shape: STICK, color: CLAY, size: [0.66, 0.2, 0.58], at: [0, 1.31, -0.05] }, { shape: DOME, color: BLUE, size: [0.68, 0.72, 0.6], at: [0, 1.4, -0.05], shade: 0.3 },
  ...range(8).flatMap((i) => bend(range(7).map((n): Point => { const up = (n / 6) * Math.PI * 0.49; return [Math.cos(i * 0.785) * Math.cos(up) * 0.69, 1.4 + Math.sin(up) * 0.73, -0.05 + Math.sin(i * 0.785) * Math.cos(up) * 0.61] }), 0.02, GOLD)),
  { shape: BALL, color: GOLD, size: 0.09, at: [0, 2.16, -0.05] }, { shape: CONE, color: GOLD, size: [0.045, 0.32, 0.045], at: [0, 2.37, -0.05] },
  // Two towers with little blue hats.
  ...[-1, 1].flatMap((side): Piece[] => [
    { shape: STICK, color: CLAY, size: [0.24, 1.75, 0.24], at: [side * 1.02, 0.9, 0.42] }, { shape: STICK, color: CLAY_DARK, size: [0.28, 0.08, 0.28], at: [side * 1.02, 1.74, 0.42] },
    { shape: DOME, color: BLUE, size: [0.26, 0.34, 0.26], at: [side * 1.02, 1.78, 0.42] }, { shape: BALL, color: GOLD, size: 0.05, at: [side * 1.02, 2.15, 0.42] },
    { shape: BALL, color: '#ffe08a', size: [0.075, 0.12, 0.04], at: [side * 1.02, 1.42, 0.645], glow: 1.15 },
    ...range(8).map((i): Piece => ({ shape: SMALL_BALL, color: pick([BLUE, GOLD], i), size: 0.032, at: [side * 1.02 + Math.sin(i * 0.785) * 0.245, 1.12, 0.42 + Math.cos(i * 0.785) * 0.245] })),
    ...arch([side * 0.56, 0.5, 0.68], 0.24, 0.24, '#fff0d2', '#ffdf90', 1.1),
    box([0.42, 0.04, 0.1], '#fff0d2', [side * 0.56, 0.48, 0.71], undefined, 0.015),
  ]),
  ...arch([0, 0.1, 0.69], 0.42, 0.56, '#fff0d2', '#2f7bb0'),
  ...range(3).map((i) => box([0.012, 0.6, 0.02], '#5fa8d6', [(i - 1) * 0.12, 0.45, 0.745], undefined, 0.004)), { shape: BALL, color: GOLD, size: 0.03, at: [0.13, 0.45, 0.76] },
  // Awning of striped cloth over the door.
  ...range(7).map((i) => box([0.135, 0.028, 0.46], i % 2 ? '#fff6e6' : '#e2674f', [(i - 3) * 0.135, 1.05, 0.95], [0.38, 0, 0], 0.01)),
  ...[-0.42, 0.42].map((x) => limb([x, 0, 1.14], [x, 0.97, 1.14], 0.022, '#a9744a')),
  ...range(15).map((i): Piece => ({ shape: PILL, color: pick([BLUE, '#fff0d2', '#e2674f'], i), size: [0.036, 0.018, 0.012], at: [-0.8 + i * 0.114, 0.24, 0.69], turn: [0, 0, Math.PI / 4] })),
  // A rug in front.
  ...range(6).map((i) => box([0.8, 0.02, 0.09], pick(['#e2674f', GOLD, BLUE], i), [0, 0.02, 1.2 + i * 0.09], undefined, 0.006)),
])

const tallPalm = bake([...palm({ height: 2.6, lean: 0.4, radius: 0.17, fronds: 13, length: 1.3, leaflets: 14, nuts: 0 }), ...dates([0.55, 2.2, 0.26], 0.55, true), ...dates([0.2, 2.2, 0.2], 0.5, true)])
const smallPalm = bake([...palm({ height: 1.35, lean: -0.15, radius: 0.13, fronds: 9, length: 0.88, leaflets: 11, nuts: 0 }), ...dates([0.02, 1.08, 0.2], 0.36, true)])
const bigCactus = bake([
  ...cactusArm([0, 0, 0], 0.3, 2.2),
  ...bend([[0.2, 0.85, 0], [0.58, 0.87, 0], [0.66, 1.05, 0]], 0.17, '#5fae7a'), { shape: BALL, color: '#5fae7a', size: 0.17, at: [0.6, 0.9, 0] }, ...cactusArm([0.66, 0.95, 0], 0.18, 0.92),
  ...bend([[-0.2, 0.6, 0], [-0.54, 0.62, 0.04], [-0.6, 0.78, 0.04]], 0.15, '#5fae7a'), { shape: BALL, color: '#5fae7a', size: 0.155, at: [-0.55, 0.65, 0.04] }, ...cactusArm([-0.6, 0.7, 0.04], 0.16, 0.75),
  ...cactusFlower([0, 2.16, 0], 0.3, '#ff6fa3'), ...cactusFlower([0.66, 1.84, 0], 0.22, '#ffb14d'), ...cactusFlower([-0.6, 1.42, 0.04], 0.2, '#ff8fb8'),
])

const POOL: Point = [-4.05, 0, 1.3]
const CAMP: Point = [3.35, 0, 2.95]

const jar = (at: Point, size: number, color: string, band: string): Piece[] => place([
  { shape: BALL, color, size: [0.3, 0.36, 0.3], at: [0, 0.34, 0] }, { shape: STICK, color, size: [0.14, 0.2, 0.14], at: [0, 0.7, 0] }, { shape: new TorusGeometry(0.15, 0.035, 6, 18), color: band, at: [0, 0.79, 0], turn: [Math.PI / 2, 0, 0] },
  { shape: new TorusGeometry(0.292, 0.026, 6, 24), color: band, at: [0, 0.42, 0], turn: [Math.PI / 2, 0, 0] },
], { at, size })

const stillLife = bake([
  ...jetty({ planks: ['#d9ae80', '#cf9f70', '#e3bb90'], beam: '#a9744a', post: '#b98252', cap: BLUE }),
  ...stonePath(['#d9a673', '#cc9762', '#e6b987'], '#f3cf9f'),
  // A small pyramid of stone steps.
  ...place([
    ...range(8).flatMap((i): Piece[] => { const w = 1.5 * (1 - i / 8.4); return [box([w, 0.17, w], pick(['#e9bd82', '#dfae72'], i), [0, 0.08 + i * 0.16, 0], undefined, 0.02), ...range(Math.round(w * 5)).map((n) => box([0.012, 0.14, 0.012], '#c08d57', [-w / 2 + (n + 0.5) * (w / Math.round(w * 5)), 0.08 + i * 0.16, w / 2], undefined, 0.004))] }),
    { shape: PYRAMID, color: GOLD, size: [0.19, 0.26, 0.19], at: [0, 1.44, 0], turn: [0, Math.PI / 4, 0], glow: 1.1 },
    ...arch([0, 0, 0.77], 0.22, 0.2, '#c08d57', '#6b4a35'),
  ], { at: [4.45, 0, 0.35], turn: [0, -0.65, 0] }),
  // The oasis.
  ...place([
    { shape: STICK, color: '#4fc4cf', size: [0.8, 0.03, 0.62], at: [0, 0.012, 0], glow: 1.05 }, { shape: STICK, color: '#8be3df', size: [0.58, 0.036, 0.43], at: [0, 0.013, 0], glow: 1.06 },
    ...range(16).flatMap((i) => rocks([Math.cos(i * 0.393) * 0.84, 0, Math.sin(i * 0.393) * 0.66], 0.34, i, ['#dcb488', '#cfa274', '#ebc89f'])),
    ...range(5).flatMap((i) => range(6).map((n) => ({ ...leaf(LONG_LEAF, pick(['#6fbf74', '#8ed07f', '#5aa968'], n), 0, n * 1.05 + i, 1.05, 0.5), at: [Math.cos(i * 1.3 + 2) * 0.88, 0, Math.sin(i * 1.3 + 2) * 0.68] as Point }))),
    ...range(3).flatMap((i): Piece[] => { const at: Point = [-0.3 + i * 0.3, 0.035, 0.1 - (i % 2) * 0.24]; return [{ shape: STICK, color: '#5fb878', size: [0.12, 0.014, 0.12], at }, ...cactusFlower([at[0], 0.04, at[2]], 0.075, i % 2 ? '#ffd3e2' : '#ff9cc4')] }),
  ], { at: POOL, turn: [0, 0.4, 0] }),
  // Jars, a sleeping tent and a campfire.
  ...jar([-1.75, 0, -4.35], 0.85, '#d9744f', '#fff0d2'), ...jar([-2.2, 0, -4.65], 0.65, BLUE, GOLD), ...jar([1.85, 0, -4.5], 0.75, '#e2a24f', '#e2674f'),
  ...place([
    ...range(12).map((i): Piece => ({ shape: new ConeGeometry(1, 1, 3, 1, true, (i / 12) * TURN, TURN / 12), color: i % 2 ? '#fff6e6' : '#e2674f', size: [0.72, 1.1, 0.72], at: [0, 0.55, 0], shade: 0.2 })),
    ...arch([0, 0, 0.5], 0.26, 0.3, GOLD, '#6b4a35'), { shape: BALL, color: GOLD, size: 0.06, at: [0, 1.13, 0] },
  ], { at: [-3.2, 0, 3.15], turn: [0, 0.55, 0], size: 0.9 }),
  ...place([
    ...range(9).flatMap((i) => rocks([Math.cos(i * 0.7) * 0.24, 0, Math.sin(i * 0.7) * 0.24], 0.22, i, ['#c99a70', '#b98a62', '#dcb488'])),
    ...range(5).map((i) => limb([Math.cos(i * 1.257) * 0.17, 0.03, Math.sin(i * 1.257) * 0.17], [0, 0.19, 0], 0.028, '#8a5f40')),
    limb([-0.52, 0.09, 0.32], [-0.1, 0.09, 0.58], 0.09, '#b98252'),
  ], { at: CAMP }),
  ...cactusArm([2.65, 0, -4.4], 0.13, 0.62), ...cactusArm([2.88, 0, -4.25], 0.08, 0.34), ...cactusFlower([2.65, 0.6, -4.4], 0.13, '#ffb14d'),
  ...cactusArm([-2.95, 0, -4.1], 0.12, 0.5), ...cactusFlower([-2.95, 0.48, -4.1], 0.12, '#ff6fa3'),
  ...range(16).flatMap((i) => rocks(onCircle(0.45 + i * 0.355, 5.0 + (i % 3) * 0.25), 0.26 + (i % 3) * 0.07, i, ['#dcb488', '#cfa274', '#ebc89f'])),
  ...alongShore(20, (at, i) => i % 4 === 0 ? [...cactusArm(at, 0.09, 0.36), ...cactusFlower([at[0], at[1] + 0.35, at[2]], 0.09, pick(['#ff6fa3', '#ffb14d'], i / 4))] : rocks(at, 0.35 + (i % 3) * 0.08, i, ['#e3b98a', '#d6a878', '#efcda1'])),
  ...shoreRocks(['#d6a878', '#c89766', '#e3bb8e']),
])

const flame = bake([
  { shape: MEDIUM_BALL, color: '#ff8a3c', size: [0.1, 0.17, 0.1], at: [0, 0.14, 0], glow: 1.5 }, { shape: MEDIUM_BALL, color: '#ffd35a', size: [0.06, 0.12, 0.06], at: [0, 0.12, 0.05], glow: 1.8 }, { shape: CONE, color: '#ffb14d', size: [0.06, 0.2, 0.06], at: [0, 0.33, 0], glow: 1.6 },
])
function Flames() {
  const ref = useRef<Group>(null)
  useFrame(({ clock }) => ref.current?.children.forEach((one, i) => { one.scale.set(1, 0.85 + 0.25 * Math.sin(clock.elapsedTime * (7 + i) + i * 2), 1) }))
  return <group ref={ref} position={[CAMP[0], 0.08, CAMP[2]]}>{([[0, 0], [0.09, 0.05], [-0.08, 0.06]] as const).map(([x, z], i) => <mesh key={i} geometry={flame} material={bakedMaterial} position={[x, 0, z]} />)}</group>
}

const pot = bake(place(jar([0, -0.34, 0], 1, '#d9744f', '#fff0d2'), { turn: [0, 0, 1.2], size: 0.9 }))

const postShape = bake([
  box([0.17, 0.62, 0.17], CLAY, [0, 0.3, 0], undefined, 0.035), box([0.21, 0.07, 0.21], CLAY_DARK, [0, 0.62, 0], undefined, 0.02), { shape: BALL, color: BLUE, size: [0.085, 0.1, 0.085], at: [0, 0.7, 0] },
])
const panelShape = bake([
  box([PANEL_LENGTH, 0.3, 0.1], '#f3cb9b', [0, 0.15, 0], undefined, 0.03), box([PANEL_LENGTH, 0.05, 0.13], CLAY_DARK, [0, 0.32, 0], undefined, 0.015),
  ...range(7).map((i) => box([0.075, 0.075, 0.12], pick([BLUE, '#fff0d2', '#e2674f'], i), [(i - 3) * 0.17, 0.17, 0], [0, 0, Math.PI / 4], 0.012)),
])

/** Tufts of dry grass here and there. */
function DryGrass() {
  const blades = useMemo(() => {
    const random = seededRandom(11)
    const items: Placement[] = []
    range(isSmallDevice() ? 45 : 85).forEach((tuft) => {
      const [cx, , cz] = onCircle(0.35 + random() * (TURN - 0.7), tuft % 3 ? FENCE_RADIUS + (random() - 0.35) * 0.75 : 3.6 + random() * 1.9)
      if (!isOpenGrass(cx, cz, 0.3)) return
      range(14 + Math.floor(random() * 12)).forEach(() => {
        const [x, z] = [cx + (random() - 0.5) * 0.3, cz + (random() - 0.5) * 0.3]
        items.push({ position: [x, -0.005, z], rotationY: random() * TURN, scale: [0.026, 0.15 + random() * 0.16 + 0.04 * bumps(x, z), 0.09], color: pick(['#d8bd6a', '#c9ad58', '#b5b85f', '#e6cf86'], random() * 4) })
      })
    })
    return items
  }, [])
  return <Grass blades={blades} />
}
