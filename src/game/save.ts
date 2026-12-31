import {
  ANIMAL_IDS,
  BLOOM_STAGE,
  GAME,
  ISLAND_IDS,
  ISLANDS,
  type AnimalId,
  type IslandId,
  type PlantId,
} from './config'
import { newGame, travelTo, type Garden, type GameState, type Plot, type TutorialStep } from './logic'

export const SAVE_KEY = 'tiny-garden/save'
export const MUTE_KEY = 'tiny-garden/muted'
/** Version 1 had a single garden. It becomes the meadow, see parseSave. */
const SAVE_VERSION = 2

type Loose = Record<string, unknown>
const isObject = (value: unknown): value is Loose =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

/** A usable timestamp that is never in the future, or null. */
function readTime(value: unknown, now: number): number | null {
  return typeof value === 'number' && Number.isFinite(value) && value > 0
    ? Math.min(value, now)
    : null
}

function readPlot(value: unknown, island: IslandId, now: number): Plot {
  if (!isObject(value) || !ISLANDS[island].plants.includes(value.id as PlantId)) return null
  const stage = Number.isInteger(value.stage) ? (value.stage as number) : 0
  const safeStage = Math.min(BLOOM_STAGE, Math.max(0, stage))
  const blooming = safeStage === BLOOM_STAGE
  return {
    id: value.id as PlantId,
    stage: safeStage,
    wateredAt: blooming ? null : readTime(value.wateredAt, now),
    bloomedAt: blooming ? (readTime(value.bloomedAt, now) ?? now) : null,
  }
}

function readGarden(value: unknown, island: IslandId, now: number): Garden {
  const garden = isObject(value) ? value : {}
  const plots = Array.isArray(garden.plots) ? garden.plots : []
  return {
    plots: Array.from({ length: GAME.plotCount }, (_, i) => readPlot(plots[i], island, now)),
    secretSince: readTime(garden.secretSince, now),
  }
}

/** Turns any text into a valid game. Bad or missing parts fall back to a fresh start. */
export function parseSave(text: string | null, now: number): GameState {
  const fresh = newGame()
  if (!text) return fresh

  let data: unknown
  try {
    data = JSON.parse(text)
  } catch {
    return fresh
  }
  if (!isObject(data)) return fresh
  // "celebrated" is left out for old saves, so the card shows again and tells the player about the new island.
  if (data.version === 1) data = { ...data, gardens: { meadow: { plots: data.plots, secretSince: data.foxSince } }, celebrated: [] }
  else if (data.version !== SAVE_VERSION) return fresh
  return readGame(data as Loose, now)
}

function readGame(data: Loose, now: number): GameState {
  const fresh = newGame()
  const gardens = isObject(data.gardens) ? data.gardens : {}
  const album = Array.isArray(data.album) ? data.album : []
  const steps: TutorialStep[] = ['plant', 'water', 'harvest', 'done']
  const celebrated = Array.isArray(data.celebrated) ? data.celebrated : []
  const game: GameState = {
    island: 'meadow',
    gardens: Object.fromEntries(ISLAND_IDS.map((id) => [id, readGarden(gardens[id], id, now)])) as Record<IslandId, Garden>,
    coins:
      typeof data.coins === 'number' && Number.isFinite(data.coins)
        ? Math.max(0, Math.floor(data.coins))
        : fresh.coins,
    album: ANIMAL_IDS.filter((id: AnimalId) => album.includes(id)),
    tutorial: steps.includes(data.tutorial as TutorialStep)
      ? (data.tutorial as TutorialStep)
      : fresh.tutorial,
    celebrated: ISLAND_IDS.filter((id) => celebrated.includes(id)),
  }
  // Stays on the meadow if the saved island is unknown or still closed.
  return ISLAND_IDS.includes(data.island as IslandId) ? travelTo(game, data.island as IslandId) : game
}

export const serializeSave = (state: GameState) =>
  JSON.stringify({ version: SAVE_VERSION, ...state })

// Storage can be blocked or full (private windows, strict settings). The game
// must still run then, it just will not remember anything.
export function readStorage(key: string): string | null {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

export function writeStorage(key: string, value: string): void {
  try {
    localStorage.setItem(key, value)
  } catch {
    // Nothing useful to do.
  }
}
