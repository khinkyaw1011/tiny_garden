import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import { ExtrudeGeometry, MeshStandardMaterial, Shape, TorusGeometry, type Group } from 'three'
import { bake, BALL, bakedMaterial, box, cloudMaterial, LEAF, PILL, pick, place, range, seededRandom, SMALL_BALL, SMALL_LEAF, STICK, type Piece } from './bake'
import type { Point } from './layout'

const WALL = '#fff4e0'
const WOOD = '#b9825a'
const TRIM = '#fffaf0'
const HALF_WIDTH = 1.15
const HALF_DEPTH = 0.8
const WALL_TOP = 1.4
const RIDGE = 2.42

const houseShape = (() => {
  const random = seededRandom(5)
  const pieces: Piece[] = []

  // Walls, with a triangle under the roof.
  pieces.push(box([HALF_WIDTH * 2, WALL_TOP, HALF_DEPTH * 2], WALL, [0, WALL_TOP / 2, 0], undefined, 0.05, 2))
  const gable = new Shape()
  gable.moveTo(-HALF_WIDTH + 0.02, 0)
  gable.lineTo(HALF_WIDTH - 0.02, 0)
  gable.lineTo(0, RIDGE - WALL_TOP - 0.1)
  pieces.push({
    shape: new ExtrudeGeometry(gable, { depth: HALF_DEPTH * 2 - 0.04, bevelEnabled: false }),
    color: WALL,
    at: [0, WALL_TOP - 0.02, -HALF_DEPTH + 0.02],
  })

  // Round stones along the bottom.
  const STONES = ['#cfc6c0', '#bdb4b2', '#ddd5cc', '#c7bab0']
  const stone = (x: number, z: number) =>
    pieces.push({
      shape: BALL, color: pick(STONES, random() * 4), at: [x, 0.09, z],
      size: [0.13 + random() * 0.04, 0.12 + random() * 0.03, 0.1], turn: [0, random() * 3, 0],
    })
  range(11).forEach((i) => {
    const x = -HALF_WIDTH + i * 0.23
    if (Math.abs(x) > 0.36) stone(x, HALF_DEPTH + 0.02)
    stone(x, -HALF_DEPTH - 0.02)
  })
  range(7).forEach((i) => [-1, 1].forEach((side) => stone(side * (HALF_WIDTH + 0.02), -HALF_DEPTH + 0.12 + i * 0.23)))

  // Timber frame.
  for (const x of [-1, 1]) for (const z of [-1, 1]) {
    pieces.push(box([0.13, WALL_TOP, 0.13], WOOD, [x * (HALF_WIDTH - 0.02), WALL_TOP / 2, z * (HALF_DEPTH - 0.02)]))
  }
  pieces.push(box([HALF_WIDTH * 2 + 0.06, 0.12, 0.1], WOOD, [0, WALL_TOP - 0.01, HALF_DEPTH]))
  pieces.push(box([0.09, 0.42, 0.06], WOOD, [0, 2.06, HALF_DEPTH]))
  for (const side of [-1, 1]) pieces.push(box([0.08, 0.62, 0.05], WOOD, [side * 0.52, 1.66, HALF_DEPTH], [0, 0, side * 0.72]))

  // Roof: a board on each side covered with rows of rounded tiles.
  const TILES = ['#f08d86', '#f59d94', '#e97f7c', '#f7aaa0', '#ef938d']
  const slope = Math.atan2(RIDGE - 1.28, 1.42)
  const length = Math.hypot(RIDGE - 1.28, 1.42)
  for (const side of [-1, 1]) {
    const along = (distance: number, lift: number): [number, number] => [
      side * (Math.cos(slope) * distance + Math.sin(slope) * lift),
      RIDGE - Math.sin(slope) * distance + Math.cos(slope) * lift,
    ]
    const [bx, by] = along(length / 2, 0)
    pieces.push(box([length, 0.08, 2.06], '#c9716e', [bx, by, 0], [0, 0, -side * slope]))
    const rows = 8
    for (let row = 0; row < rows; row++) {
      const shift = row % 2 ? 0.115 : 0
      for (let i = 0; i < 9; i++) {
        const z = -0.98 + i * 0.23 + shift
        if (z > 1.02) continue
        const [x, y] = along(0.12 + row * 0.225, 0.075)
        pieces.push(box([0.3, 0.055, 0.215], pick(TILES, random() * 5), [x, y, z], [0, 0, -side * (slope - 0.13)], 0.027))
      }
    }
    // White boards along the front and back edges.
    for (const z of [-1.07, 1.07]) pieces.push(box([length + 0.06, 0.15, 0.07], TRIM, [bx, by + 0.01, z], [0, 0, -side * slope]))
  }
  pieces.push(...range(9).map((i): Piece => ({
    shape: PILL, color: pick(TILES, i), at: [0, RIDGE + 0.07, -0.98 + i * 0.245], turn: [Math.PI / 2, 0, 0], size: [0.1, 0.068, 0.085],
  })))

  // Front door with a round top.
  pieces.push(
    box([0.68, 0.9, 0.1], TRIM, [0, 0.45, HALF_DEPTH + 0.02]),
    { shape: STICK, color: TRIM, at: [0, 0.88, HALF_DEPTH + 0.02], turn: [Math.PI / 2, 0, 0], size: [0.34, 0.1, 0.34] },
    { shape: STICK, color: '#6fb3cf', at: [0, 0.88, HALF_DEPTH + 0.045], turn: [Math.PI / 2, 0, 0], size: [0.265, 0.1, 0.265] },
    ...range(4).map((i) => box([0.13, 0.88, 0.1], i % 2 ? '#7abdd8' : '#6fb3cf', [-0.198 + i * 0.132, 0.45, HALF_DEPTH + 0.05], undefined, 0.018)),
    { shape: SMALL_BALL, color: '#ffc94d', at: [0.18, 0.46, HALF_DEPTH + 0.13], size: 0.04 },
    { shape: STICK, color: '#fff0b8', at: [0, 0.86, HALF_DEPTH + 0.06], turn: [Math.PI / 2, 0, 0], size: [0.115, 0.1, 0.115] },
    box([0.025, 0.22, 0.03], TRIM, [0, 0.86, HALF_DEPTH + 0.11]),
    box([0.22, 0.025, 0.03], TRIM, [0, 0.86, HALF_DEPTH + 0.11]),
    box([1, 0.12, 0.42], '#d8cbbf', [0, 0.06, HALF_DEPTH + 0.26], undefined, 0.05, 2),
    box([0.78, 0.07, 0.24], '#e6dbcf', [0, 0.05, HALF_DEPTH + 0.52], undefined, 0.03, 2),
    box([0.5, 0.025, 0.22], '#e59a78', [0, 0.13, HALF_DEPTH + 0.25]),
  )

  // Windows with shutters and flower boxes.
  const window = (glass: string): Piece[] => [
    box([0.44, 0.48, 0.07], TRIM, [0, 0, 0]),
    box([0.34, 0.38, 0.05], glass, [0, 0, 0.025]),
    box([0.03, 0.4, 0.05], TRIM, [0, 0, 0.04]),
    box([0.36, 0.03, 0.05], TRIM, [0, 0.02, 0.04]),
    ...[-1, 1].flatMap((side) => [
      box([0.13, 0.5, 0.05], '#7fc3b2', [side * 0.29, 0, 0.02]),
      ...range(4).map((i) => box([0.09, 0.03, 0.03], '#97d3c4', [side * 0.29, -0.16 + i * 0.107, 0.045], [0.4, 0, 0], 0.01)),
    ]),
  ]
  const flowerBox: Piece[] = [
    box([0.56, 0.14, 0.18], '#c98f68', [0, 0, 0], undefined, 0.03, 2),
    ...range(16).map((i): Piece => ({ shape: SMALL_LEAF, color: pick(['#7fc36c', '#94d17d'], i), at: [-0.24 + (i % 8) * 0.068, 0.06, (i % 3) * 0.05 - 0.04], turn: [0, i * 1.7, 0.7], size: 0.14 })),
    ...range(9).map((i): Piece => ({ shape: SMALL_BALL, color: pick(['#ff9fbd', '#fff1a6', '#c5a8f5'], i), at: [-0.23 + i * 0.058, 0.13 + (i % 2) * 0.05, 0.03 + (i % 3) * 0.025], size: 0.043 })),
  ]
  for (const x of [-0.74, 0.74]) {
    pieces.push(...place(window('#ffe9a3'), { at: [x, 0.88, HALF_DEPTH + 0.01] }))
    pieces.push(...place(flowerBox, { at: [x, 0.56, HALF_DEPTH + 0.13] }))
  }
  for (const side of [-1, 1]) {
    pieces.push(...place(window('#bfe6f2'), { at: [side * (HALF_WIDTH + 0.01), 0.88, 0], turn: [0, side * Math.PI / 2, 0] }))
  }
  // Round window under the roof.
  pieces.push(
    { shape: STICK, color: '#ffe9a3', at: [0, 1.7, HALF_DEPTH + 0.01], turn: [Math.PI / 2, 0, 0], size: [0.16, 0.05, 0.16] },
    { shape: new TorusGeometry(0.17, 0.035, 8, 24), color: TRIM, at: [0, 1.7, HALF_DEPTH + 0.035] },
    box([0.025, 0.32, 0.03], TRIM, [0, 1.7, HALF_DEPTH + 0.04]),
    box([0.32, 0.025, 0.03], TRIM, [0, 1.7, HALF_DEPTH + 0.04]),
  )

  // Brick chimney.
  const BRICKS = ['#e0a78c', '#d99a80', '#e8b59b']
  for (let row = 0; row < 7; row++) for (let i = 0; i < 4; i++) {
    const turn = (i * Math.PI) / 2
    const offset = row % 2 ? 0.05 : -0.05
    pieces.push(...place([box([0.25, 0.105, 0.12], pick(BRICKS, random() * 3), [offset, 0, 0.11], undefined, 0.02)], { at: [0.68, 1.86 + row * 0.115, -0.35], turn: [0, turn, 0] }))
  }
  pieces.push(box([0.46, 0.09, 0.46], '#cfc6c0', [0.68, 2.68, -0.35], undefined, 0.035, 2))
  pieces.push({ shape: STICK, color: '#8a7570', at: [0.68, 2.735, -0.35], size: [0.13, 0.03, 0.13] })

  // Ivy climbing the left corner.
  range(110).forEach((i) => {
    const climb = random()
    const onSide = i % 2 === 0
    const spread = (1 - climb * 0.75) * 0.55 * random()
    pieces.push({
      shape: LEAF, color: pick(['#6fb562', '#83c66f', '#94d17d'], random() * 3), size: 0.1 + random() * 0.07,
      at: onSide ? [-HALF_WIDTH - 0.06, 0.12 + climb * 1.25, HALF_DEPTH - spread] : [-HALF_WIDTH + spread * 0.5, 0.12 + climb * 1.25, HALF_DEPTH + 0.07],
      turn: onSide ? [0, random() * 6, 1.35] : [1.35, random() * 6, 0],
    })
  })

  // Lantern by the door.
  pieces.push(
    box([0.04, 0.04, 0.16], '#6b5a55', [0.45, 1.16, HALF_DEPTH + 0.1], undefined, 0.01),
    { shape: STICK, color: '#6b5a55', at: [0.45, 1.13, HALF_DEPTH + 0.17], size: [0.055, 0.02, 0.055] },
    { shape: STICK, color: '#6b5a55', at: [0.45, 0.99, HALF_DEPTH + 0.17], size: [0.05, 0.02, 0.05] },
  )
  return bake(pieces)
})()

const glow = new MeshStandardMaterial({ color: '#fff0b8', emissive: '#ffd36b', emissiveIntensity: 1.1 })

export function House() {
  return (
    <group position={[0, 0, -3.65]}>
      <mesh geometry={houseShape} material={bakedMaterial} castShadow receiveShadow />
      <mesh geometry={BALL} material={glow} position={[0.45, 1.06, HALF_DEPTH + 0.17]} scale={[0.042, 0.055, 0.042]} />
      <Smoke position={[0.68, 2.8, -0.35]} />
    </group>
  )
}

const PUFFS = 5

export function Smoke({ position }: { position: Point }) {
  const ref = useRef<Group>(null)
  useFrame(({ clock }) => {
    ref.current?.children.forEach((puff, i) => {
      const t = (clock.elapsedTime * 0.14 + i / PUFFS) % 1
      puff.position.set(t * t * 0.7 + Math.sin(t * 9 + i) * 0.05, t * 1.5, -t * 0.2)
      puff.scale.setScalar(0.17 * Math.sin(Math.PI * Math.min(1, t * 1.02)) ** 0.7 + 0.001)
    })
  })
  return (
    <group ref={ref} position={position}>
      {range(PUFFS).map((i) => <mesh key={i} geometry={BALL} material={cloudMaterial} scale={0} />)}
    </group>
  )
}
