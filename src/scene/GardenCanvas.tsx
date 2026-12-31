import { Environment, Lightformer, OrbitControls, PerformanceMonitor } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Suspense, useLayoutEffect, useRef, useState } from 'react'
import { BackSide, NeutralToneMapping, PerspectiveCamera } from 'three'
import { useGarden } from '../game/store'
import { Island } from './Island'
import { Plots } from './Plots'
import { THEMES, type Theme } from './themes'
import { Visitors } from './Visitors'

export function GardenCanvas() {
  const select = useGarden((s) => s.select)
  const hovering = useGarden((s) => s.hovered !== null)
  const island = useGarden((s) => s.game.island)
  const { sky, soft, sun } = THEMES[island]
  const [sharpness, setSharpness] = useState(2)
  return (
    <Canvas
      className={hovering ? 'garden is-hovering' : 'garden'}
      // "percentage" is the soft shadow type that current three.js still supports.
      shadows="percentage"
      // Keeps soft colours clean in bright light, where the default would grey them.
      gl={{ toneMapping: NeutralToneMapping }}
      dpr={[1, sharpness]}
      camera={{ position: [6, 9, 12], fov: 36, near: 0.5, far: 120 }}
      onPointerMissed={() => select(null)}
      fallback={<p className="no-webgl">Tiny Garden needs WebGL to draw the island. Try turning on hardware acceleration or using another browser.</p>}
    >
      {/* Slow devices get a slightly softer picture instead of a jerky one. */}
      <PerformanceMonitor onDecline={() => setSharpness(1.2)} />
      <CameraRig />
      <Sky key={`sky-${island}`} colors={sky} />
      <hemisphereLight args={[soft.above, soft.below, soft.strength]} />
      <directionalLight
        position={[7, 10, 5]}
        intensity={sun.strength}
        color={sun.color}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-radius={4}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
        shadow-camera-left={-9}
        shadow-camera-right={9}
        shadow-camera-top={9}
        shadow-camera-bottom={-9}
        shadow-camera-near={1}
        shadow-camera-far={28}
      />
      {/* The key starts plots and animals afresh on every island, so nothing carries over. */}
      <Suspense key={island} fallback={null}>
        <Island id={island} />
        <Plots />
        <Visitors />
        <Landed />
      </Suspense>
    </Canvas>
  )
}

/** A tiny painted sky that lights the scene from all sides and adds soft shine. Drawn once. */
function Sky({ colors }: { colors: Theme['sky'] }) {
  return (
    <Environment frames={1} resolution={64} environmentIntensity={colors.strength}>
      <mesh scale={50}>
        <sphereGeometry args={[1, 16, 12]} />
        <meshBasicMaterial color={colors.around} side={BackSide} />
      </mesh>
      <Lightformer form="circle" intensity={3} color="#fff4df" position={[7, 10, 5]} scale={7} target={[0, 0, 0]} />
      <Lightformer intensity={0.9} color="#ffe9d6" position={[-9, 2, 4]} scale={[8, 5]} target={[0, 0, 0]} />
      <Lightformer intensity={0.7} color={colors.below} position={[0, -8, 0]} scale={[20, 20]} target={[0, 0, 0]} />
    </Environment>
  )
}

/** Tells the game that a new island is on screen. The first frames are slow, so it waits for a few. */
function Landed() {
  const frames = useRef(0)
  useFrame(() => {
    if (++frames.current === 4) useGarden.getState().land()
  })
  return null
}

/** Just under 90 degrees from straight up, so the camera always stays above the grass. */
const LOWEST_ANGLE = 1.38

/** Frames the garden for the screen shape, then lets the player turn and zoom. */
function CameraRig() {
  const camera = useThree((s) => s.camera)
  const size = useThree((s) => s.size)
  const portrait = size.width < size.height

  useLayoutEffect(() => {
    if (!(camera instanceof PerspectiveCamera)) return
    // On narrow screens the plots matter more than seeing the whole island at once.
    camera.fov = portrait ? 48 : 36
    if (portrait) camera.position.set(3.6, 12.2, 12.4)
    else camera.position.set(5.2, 9.6, 14)
    camera.updateProjectionMatrix()
  }, [camera, portrait])

  // Slide the picture into the space the panel leaves free, so it never hides the plots.
  const shift = useRef({ x: 0, y: 0, covered: 0 })
  useFrame((_, delta) => {
    if (!(camera instanceof PerspectiveCamera)) return
    const { width, height } = size
    const now = shift.current
    const open = useGarden.getState().selected !== null
    // Remember the tallest panel while it is open. Otherwise the view would
    // jump each time the shop and the plant card swap places.
    const covered = document.querySelector('.hud-bottom')?.clientHeight ?? 0
    now.covered = open ? Math.max(now.covered, covered) : covered

    const sideways = height <= 480 && open
    const x = sideways ? width * 0.24 : 0
    const y = sideways ? 0 : Math.min(now.covered / 2, height * 0.26)
    const ease = 1 - Math.exp(-delta * 7)
    now.x += (x - now.x) * ease
    now.y += (y - now.y) * ease
    camera.setViewOffset(width, height, Math.round(now.x), Math.round(now.y), width, height)
  })

  return (
    <OrbitControls
      makeDefault
      target={[0, 0.3, 0.5]}
      enablePan={false}
      enableDamping
      minDistance={6.5}
      maxDistance={portrait ? 32 : 24}
      minPolarAngle={0.15}
      maxPolarAngle={LOWEST_ANGLE}
      rotateSpeed={0.7}
    />
  )
}
