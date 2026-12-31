import { lazy, Suspense, useEffect, useState } from 'react'
import { animalsOf, ISLAND_IDS } from './game/config'
import { foundOn, islandComplete, isOpen } from './game/logic'
import { unlockSound } from './game/sound'
import { startGame, useGarden } from './game/store'
import { Album } from './ui/Album'
import { Celebration } from './ui/Celebration'
import { ConfirmReset } from './ui/ConfirmReset'
import { Guide } from './ui/Guide'
import { Islands } from './ui/Islands'
import { News } from './ui/News'
import { PlotKeys } from './ui/PlotKeys'
import { PlotPanel } from './ui/PlotPanel'
import { TopBar } from './ui/TopBar'
import { Tutorial } from './ui/Tutorial'
import { Voyage } from './ui/Voyage'

// three.js is large, so the page and its buttons appear first.
const GardenCanvas = lazy(() =>
  import('./scene/GardenCanvas').then((module) => ({ default: module.GardenCanvas })),
)

/** Lets the player see the last animal settle in before the celebration covers it. */
const CELEBRATION_DELAY_MS = 3500

export function App() {
  /** A new garden starts with the guide. */
  const [open, setOpen] = useState<'album' | 'islands' | 'reset' | 'guide' | null>(() =>
    useGarden.getState().game.tutorial === 'plant' ? 'guide' : null)
  const island = useGarden((s) => s.game.island)
  const found = useGarden((s) => foundOn(s.game.album, s.game.island).length)
  const sailing = useGarden((s) => s.heading !== null)
  /** The first finished island that has not been celebrated yet. */
  const finished = useGarden(({ game }) => ISLAND_IDS.find((id) => islandComplete(game.album, id) && !game.celebrated.includes(id)))
  const celebrate = useDelayed(finished !== undefined && !sailing, CELEBRATION_DELAY_MS)
  const newIsland = useGarden(({ game }) => ISLAND_IDS.some((id) =>
    id !== game.island && isOpen(game.album, id) && foundOn(game.album, id).length === 0 && game.gardens[id].plots.every((plot) => plot === null)))

  useEffect(startGame, [])
  useEffect(() => {
    // "pointerup" and not "pointerdown": iOS only unlocks sound when the finger lifts.
    window.addEventListener('pointerup', unlockSound)
    window.addEventListener('keydown', unlockSound)
    return () => {
      window.removeEventListener('pointerup', unlockSound)
      window.removeEventListener('keydown', unlockSound)
    }
  }, [])

  const close = () => setOpen(null)
  return (
    <main className="app" data-island={island}>
      <h1 className="sr-only">Tiny Garden</h1>
      <Suspense fallback={<p className="loading">Growing the island…</p>}>
        <GardenCanvas />
      </Suspense>
      <PlotKeys />
      <div className="hud">
        <div className="hud-top">
          <TopBar
            albumLabel={`${found}/${animalsOf(island).length}`}
            newIsland={newIsland}
            onAlbum={() => setOpen('album')}
            onIslands={() => setOpen('islands')}
            onReset={() => setOpen('reset')}
            onGuide={() => setOpen('guide')}
          />
          <News />
        </div>
        <div className="hud-bottom">
          <Tutorial />
          <PlotPanel />
        </div>
      </div>
      {open === 'album' && <Album onClose={close} />}
      <Voyage />
      {open === 'islands' && <Islands onClose={close} />}
      {open === 'reset' && <ConfirmReset onClose={close} onNew={() => setOpen('guide')} />}
      {open === 'guide' && <Guide onClose={close} />}
      {celebrate && finished && open === null && <Celebration key={finished} island={finished} />}
    </main>
  )
}

/** Turns true once `value` has been true for a while, and false right away. */
function useDelayed(value: boolean, ms: number) {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    if (!value) return
    const timer = window.setTimeout(() => setReady(true), ms)
    return () => {
      window.clearTimeout(timer)
      setReady(false)
    }
  }, [value, ms])
  return value && ready
}
