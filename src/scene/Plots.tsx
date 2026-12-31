import { useFrame, type ThreeEvent } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import { MeshStandardMaterial, PlaneGeometry, type Group } from 'three'
import { GAME, type PlantId } from '../game/config'
import { gardenOf, isBlooming, isThirsty, type Plant } from '../game/logic'
import { useGarden } from '../game/store'
import { bake, bakedMaterial, BALL, box, CONE, pick, range, seededRandom, SMALL_BALL, type Piece } from './bake'
import { PLOT_SIZE, plotPosition, type Point } from './layout'
import { Ball } from './parts'
import { PlantModel } from './PlantModel'
import { NIGHT } from './themes'

const EDGE = PLOT_SIZE / 2 + 0.02
const frameShape = bake(
  range(4).flatMap((side): Piece[] => {
    const turn: Point = [0, (side * Math.PI) / 2, 0]
    const at = (x: number, y: number, z: number): Point => {
      const [cos, sin] = [Math.cos(turn[1]), Math.sin(turn[1])]
      return [x * cos + z * sin, y, z * cos - x * sin]
    }
    return [
      box([PLOT_SIZE, 0.13, 0.09], pick(['#d9a877', '#cf9c6c'], side), at(0, 0.06, EDGE), turn, 0.035, 2),
      box([PLOT_SIZE, 0.1, 0.08], pick(['#e6bb8c', '#dfb080'], side), at(0, 0.17, EDGE), turn, 0.035, 2),
      box([0.15, 0.32, 0.15], '#c48f60', at(EDGE, 0.12, EDGE), turn, 0.045, 2),
      { shape: BALL, color: '#f3d3a8', at: at(EDGE, 0.285, EDGE), size: [0.062, 0.03, 0.062] },
    ]
  }),
)

const glowing = (strength: number) => {
  const material = bakedMaterial.clone()
  material.emissive.set('#ffc93d')
  material.emissiveIntensity = strength
  return material
}
const hoveredFrame = glowing(0.28)
const selectedFrame = glowing(0.75)

/** Raked earth: four soft rows with loose crumbs on top. */
const soilShape = (() => {
  const random = seededRandom(14)
  const earth = new PlaneGeometry(PLOT_SIZE, PLOT_SIZE, 26, 26).rotateX(-Math.PI / 2)
  const height = (x: number, z: number) =>
    0.175 + 0.035 * Math.cos((z / PLOT_SIZE) * Math.PI * 8) + 0.008 * Math.sin(x * 17 + z * 9) + 0.006 * Math.sin(x * 31 - z * 23)
  const position = earth.getAttribute('position')
  for (let i = 0; i < position.count; i++) position.setY(i, height(position.getX(i), position.getZ(i)))
  earth.computeVertexNormals()
  return bake([
    { shape: earth, color: '#ffffff', shade: 0.8 },
    ...range(75).map((): Piece => {
      const x = (random() - 0.5) * PLOT_SIZE * 0.9
      const z = (random() - 0.5) * PLOT_SIZE * 0.9
      const size = 0.012 + random() * 0.022
      return { shape: SMALL_BALL, color: pick(['#ffffff', '#dcd2cc', '#fff3e6'], random() * 3), at: [x, height(x, z) + size * 0.3, z], size: [size, size * 0.8, size * 0.9], shade: 0.5 }
    }),
  ])
})()
const drySoil = new MeshStandardMaterial({ vertexColors: true, color: '#c69470', roughness: 1 })
const wetSoil = new MeshStandardMaterial({ vertexColors: true, color: '#7d4f39', roughness: 0.55 })

export function Plots() {
  return Array.from({ length: GAME.plotCount }, (_, index) => <PlotTile key={index} index={index} />)
}

/** A finger always moves a little. More than this many pixels counts as turning the camera. */
const TAP_SLOP = 10

function PlotTile({ index }: { index: number }) {
  const plot = useGarden((s) => gardenOf(s.game).plots[index] ?? null)
  const selected = useGarden((s) => s.selected === index)
  const hovered = useGarden((s) => s.hovered === index)
  const select = useGarden((s) => s.select)
  const hover = useGarden((s) => s.hover)

  const wet = plot !== null && plot.wateredAt !== null

  const onClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation()
    if (event.delta <= TAP_SLOP) select(index)
  }
  const onPointerOver = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation()
    // On touch screens a hover would stay stuck after the finger lifts.
    if (event.pointerType === 'mouse') hover(index)
  }
  const onPointerOut = () => {
    if (useGarden.getState().hovered === index) hover(null)
  }

  return (
    <group
      position={plotPosition(index)}
      onClick={onClick}
      onPointerOver={onPointerOver}
      onPointerOut={onPointerOut}
    >
      <mesh
        geometry={frameShape}
        material={selected ? selectedFrame : hovered ? hoveredFrame : bakedMaterial}
        castShadow
        receiveShadow
      />
      <mesh geometry={soilShape} material={wet ? wetSoil : drySoil} receiveShadow />
      {plot && (
        <group position={[0, 0.19, 0]}>
          <PlantModel plant={plot} />
        </group>
      )}
      {plot && isThirsty(plot) && <ThirstyDrop height={dropHeight(plot)} />}
      {isBlooming(plot) && <Sparkles />}
      {wet && plot?.wateredAt && <Splash key={plot.wateredAt} wateredAt={plot.wateredAt} />}
    </group>
  )
}

const TALL_BUDS: Partial<Record<PlantId, number>> = { sunflower: 1.75 }
const dropHeight = ({ id, stage }: Plant) =>
  (stage === 2 && TALL_BUDS[id]) || 0.75 + stage * 0.28

const dropMaterial = new MeshStandardMaterial({ color: '#8fcdf0', roughness: 0.85 })
/** Shines, so it is easy to see at night. */
const nightDropMaterial = new MeshStandardMaterial({ color: '#a5e4ff', emissive: '#8fe0ff', emissiveIntensity: 0.75, roughness: 0.85 })

/** A floating drop that says "water me". */
function ThirstyDrop({ height }: { height: number }) {
  const ref = useRef<Group>(null)
  const material = NIGHT.has(useGarden((s) => s.game.island)) ? nightDropMaterial : dropMaterial
  useFrame(({ clock }) => {
    if (ref.current) ref.current.position.y = height + Math.sin(clock.elapsedTime * 2.4) * 0.05
  })
  return (
    <group ref={ref} position={[0, height, 0]}>
      <mesh geometry={BALL} material={material} scale={0.12} />
      <mesh geometry={CONE} material={material} scale={[0.105, 0.2, 0.105]} position={[0, 0.14, 0]} />
    </group>
  )
}

function Sparkles() {
  const ref = useRef<Group>(null)
  useFrame(({ clock }) => {
    ref.current?.children.forEach((star, i) => {
      const t = (clock.elapsedTime * 0.45 + i / 4) % 1
      const angle = i * 1.9 + clock.elapsedTime * 0.3
      star.position.set(Math.cos(angle) * 0.5, 0.4 + t * 1.1, Math.sin(angle) * 0.5)
      star.scale.setScalar(Math.sin(t * Math.PI) * 0.045)
    })
  })
  return (
    <group ref={ref}>
      {[0, 1, 2, 3].map((i) => (
        <Ball key={i} color="#fff2a8" size={0} castShadow={false} />
      ))}
    </group>
  )
}

const SPLASH_SECONDS = 0.7

/** Drops that fall on the soil right after watering. */
function Splash({ wateredAt }: { wateredAt: number }) {
  const ref = useRef<Group>(null)
  const age = useRef(0)
  useEffect(() => {
    // Skip the splash for a plant that was watered before the page loaded.
    if (Date.now() - wateredAt > 1000) age.current = SPLASH_SECONDS
  }, [wateredAt])
  useFrame((_, delta) => {
    const group = ref.current
    if (!group || !group.visible) return
    age.current += delta
    group.visible = age.current < SPLASH_SECONDS
    group.children.forEach((drop, i) => {
      const t = Math.min(1, Math.max(0, age.current / SPLASH_SECONDS * 1.5 - i * 0.07))
      drop.position.y = 1.5 - t * t * 1.3
      drop.scale.setScalar(t > 0 && t < 1 ? 0.055 : 0)
    })
  })
  return (
    <group ref={ref}>
      {Array.from({ length: 8 }, (_, i) => (
        <Ball key={i} color="#9ad6f5" size={0} castShadow={false}
          position={[Math.cos(i * 2.4) * (0.12 + i * 0.04), 1.5, Math.sin(i * 2.4) * (0.12 + i * 0.04)]} />
      ))}
    </group>
  )
}
