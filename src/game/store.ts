import { create } from 'zustand'
import { GAME, ISLAND_IDS, type AnimalId, type IslandId, type PlantId } from './config'
import {
  harvestPlot,
  islandComplete,
  isOpen,
  newGame,
  plantSeed,
  settle,
  travelTo,
  waterPlot,
  type GameState,
  type Result,
} from './logic'
import { MUTE_KEY, parseSave, readStorage, SAVE_KEY, serializeSave, writeStorage } from './save'
import { playSound, setMuted } from './sound'

interface Store {
  game: GameState
  selected: number | null
  hovered: number | null
  muted: boolean
  /** Newly found animals waiting to be announced. */
  news: AnimalId[]
  /** The island the boat is on its way to, or null. */
  heading: IslandId | null
  select: (index: number | null) => void
  hover: (index: number | null) => void
  tick: () => void
  plant: (id: PlantId) => void
  water: () => void
  harvest: () => void
  dismissNews: () => void
  /** Casts off. The picture fades out, then `arrive` swaps the islands and `land` fades it back in. */
  sail: (island: IslandId) => void
  arrive: () => void
  land: () => void
  skipTutorial: () => void
  finishCelebration: () => void
  toggleMute: () => void
  reset: () => void
}

const startMuted = readStorage(MUTE_KEY) === '1'
setMuted(startMuted)

export const useGarden = create<Store>()((set, get) => {
  const apply = ({ state, events }: Result) => {
    if (state !== get().game) set({ game: state })
    for (const event of events) {
      if (event.type === 'discovered') {
        set({ news: [...get().news, event.animal] })
        playSound('discovered')
      } else if (event.type === 'grew') {
        // Plants on the other islands grow quietly.
        if (event.island === get().game.island) playSound(event.bloomed ? 'bloomed' : 'grew')
      } else {
        playSound(event.type)
      }
    }
  }

  /** Runs a rule on the selected plot. */
  const onSelected = (rule: (game: GameState, index: number, now: number) => Result) => {
    const { game, selected } = get()
    if (selected !== null) apply(rule(game, selected, Date.now()))
  }

  return {
    game: parseSave(readStorage(SAVE_KEY), Date.now()),
    selected: null,
    hovered: null,
    muted: startMuted,
    news: [],
    heading: null,

    select: (index) => {
      if (index === get().selected) return
      set({ selected: index })
      if (index !== null) playSound('select')
    },
    hover: (index) => set({ hovered: index }),
    tick: () => apply(settle(get().game, Date.now())),
    plant: (id) => onSelected((game, index, now) => plantSeed(game, index, id, now)),
    water: () => onSelected(waterPlot),
    harvest: () => onSelected(harvestPlot),
    dismissNews: () => set({ news: get().news.slice(1) }),
    sail: (island) => {
      const { game, heading } = get()
      if (heading || island === game.island || !isOpen(game.album, island)) return
      set({ heading: island, selected: null, hovered: null })
      playSound('sail')
    },
    arrive: () => {
      const { game, heading } = get()
      if (heading) set({ game: travelTo(game, heading), selected: null, hovered: null })
    },
    land: () => set({ heading: null }),
    skipTutorial: () => set({ game: { ...get().game, tutorial: 'done' } }),
    finishCelebration: () => {
      const { game } = get()
      set({ game: { ...game, celebrated: ISLAND_IDS.filter((id) => islandComplete(game.album, id)) } })
    },
    toggleMute: () => {
      const muted = !get().muted
      set({ muted })
      setMuted(muted)
      writeStorage(MUTE_KEY, muted ? '1' : '0')
      playSound('select')
    },
    reset: () => set({ game: newGame(), selected: null, hovered: null, news: [], heading: null }),
  }
})

/** Starts the clock and saving. Returns a function that stops both. */
export function startGame(): () => void {
  const { tick } = useGarden.getState()
  tick()
  const timer = window.setInterval(tick, GAME.tickMs)

  const stopSaving = useGarden.subscribe((now, before) => {
    if (now.game !== before.game) writeStorage(SAVE_KEY, serializeSave(now.game))
  })

  // Follow changes made in another tab, so two open gardens cannot overwrite each other.
  const onStorage = (event: StorageEvent) => {
    if (event.key === SAVE_KEY) {
      useGarden.setState({ game: parseSave(event.newValue, Date.now()) })
    }
  }
  window.addEventListener('storage', onStorage)

  return () => {
    window.clearInterval(timer)
    stopSaving()
    window.removeEventListener('storage', onStorage)
  }
}
