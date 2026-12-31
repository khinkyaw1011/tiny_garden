import {
  animalsOf,
  BLOOM_STAGE,
  GAME,
  ISLAND_IDS,
  ISLANDS,
  PLANTS,
  type AnimalId,
  type IslandId,
  type PlantId,
} from './config'

/**
 * The rules of the game as pure functions: state and time in, new state out.
 * Growth is worked out from saved timestamps, so it also moves on while the
 * tab is hidden or closed, and while the player is on another island.
 */

export interface Plant {
  id: PlantId
  /** Index into STAGES. */
  stage: number
  /** When the current growth began (ms). null means the soil is dry. */
  wateredAt: number | null
  /** When the plant reached full bloom (ms). null until then. */
  bloomedAt: number | null
}

export type Plot = Plant | null
export type TutorialStep = 'plant' | 'water' | 'harvest' | 'done'

/** What grows on one island. */
export interface Garden {
  plots: Plot[]
  /** When all plant types of the island were first in bloom together (ms), or null. */
  secretSince: number | null
}

export interface GameState {
  /** Where the player is now. */
  island: IslandId
  gardens: Record<IslandId, Garden>
  /** Shared by all islands. */
  coins: number
  album: AnimalId[]
  tutorial: TutorialStep
  /** Islands whose "everyone came to visit" card has been closed. */
  celebrated: IslandId[]
}

export type GameEvent =
  | { type: 'planted' }
  | { type: 'watered' }
  | { type: 'grew'; bloomed: boolean; island: IslandId }
  | { type: 'harvested'; coins: number }
  | { type: 'discovered'; animal: AnimalId }
  | { type: 'refused' }

export interface Result {
  state: GameState
  events: GameEvent[]
}

export interface Visitor {
  key: string
  animal: AnimalId
  /** null for the secret animal, which visits the whole garden. */
  plot: number | null
  /** When the animal sets off (ms). */
  startsAt: number
}

export const VISIT_DELAY_MS = GAME.visitDelaySeconds * 1000
export const TRAVEL_MS = GAME.travelSeconds * 1000

export const stageMs = (id: PlantId) => PLANTS[id].stageSeconds * 1000
export const isBlooming = (plot: Plot): plot is Plant => plot !== null && plot.stage >= BLOOM_STAGE
export const isGrowing = (plot: Plot) => plot !== null && plot.wateredAt !== null
export const isThirsty = (plot: Plot) =>
  plot !== null && plot.stage < BLOOM_STAGE && plot.wateredAt === null
export const canAfford = (state: GameState, id: PlantId) => state.coins >= PLANTS[id].seedCost

/** The garden of the island the player is on. */
export const gardenOf = (state: GameState): Garden => state.gardens[state.island]
export const foundOn = (album: AnimalId[], island: IslandId) =>
  animalsOf(island).filter((id) => album.includes(id))
export const islandComplete = (album: AnimalId[], island: IslandId) =>
  foundOn(album, island).length === animalsOf(island).length

/** The first island is always open. Every other one opens once the island before it is complete. */
export function isOpen(album: AnimalId[], island: IslandId): boolean {
  const before = ISLAND_IDS[ISLAND_IDS.indexOf(island) - 1]
  return before === undefined || (islandComplete(album, before) && isOpen(album, before))
}

const emptyGarden = (): Garden => ({
  plots: Array.from({ length: GAME.plotCount }, () => null),
  secretSince: null,
})

export function newGame(): GameState {
  return {
    island: 'meadow',
    gardens: Object.fromEntries(ISLAND_IDS.map((id) => [id, emptyGarden()])) as Record<IslandId, Garden>,
    coins: GAME.startCoins,
    album: [],
    tutorial: 'plant',
    celebrated: [],
  }
}

/** 0 to 1 progress through the current stage. */
export function growthProgress(plant: Plant, now: number): number {
  if (plant.wateredAt === null) return 0
  return Math.min(1, Math.max(0, (now - plant.wateredAt) / stageMs(plant.id)))
}

/** Animals that belong in an island's garden, including ones that have yet to set off. */
export function visitorsOf(garden: Garden, island: IslandId): Visitor[] {
  const visitors: Visitor[] = []
  garden.plots.forEach((plot, index) => {
    if (!isBlooming(plot) || plot.bloomedAt === null) return
    visitors.push({
      key: `${index}-${plot.bloomedAt}`,
      animal: PLANTS[plot.id].animal,
      plot: index,
      startsAt: plot.bloomedAt + VISIT_DELAY_MS,
    })
  })
  if (garden.secretSince !== null) {
    visitors.push({
      key: `secret-${garden.secretSince}`,
      animal: ISLANDS[island].secret,
      plot: null,
      startsAt: garden.secretSince + VISIT_DELAY_MS,
    })
  }
  return visitors
}

/** The moment every plant type of the island was in bloom together, or null if one is missing. */
function allBloomingSince(plots: Plot[], island: IslandId): number | null {
  let since = 0
  for (const id of ISLANDS[island].plants) {
    const times = plots.flatMap((p) => (isBlooming(p) && p.id === id ? [p.bloomedAt ?? 0] : []))
    if (times.length === 0) return null
    since = Math.max(since, Math.min(...times))
  }
  return since
}

function settleGarden(garden: Garden, island: IslandId, now: number, events: GameEvent[]): Garden {
  let changed = false
  const plots = garden.plots.map((plot): Plot => {
    if (plot === null || plot.wateredAt === null) return plot
    if (plot.wateredAt > now) {
      // The device clock was moved back. Restart this stage rather than freeze it.
      changed = true
      return { ...plot, wateredAt: now }
    }
    const doneAt = plot.wateredAt + stageMs(plot.id)
    if (now < doneAt) return plot
    changed = true
    const stage = plot.stage + 1
    const bloomed = stage >= BLOOM_STAGE
    events.push({ type: 'grew', bloomed, island })
    return { ...plot, stage, wateredAt: null, bloomedAt: bloomed ? doneAt : null }
  })

  const since = allBloomingSince(plots, island)
  // Keep the first time while the set stays complete, so the secret animal does not restart its trip.
  const secretSince = since === null ? null : (garden.secretSince ?? since)
  return changed || secretSince !== garden.secretSince ? { plots, secretSince } : garden
}

/** Brings every island up to date with the clock. Returns the same object if nothing changed. */
export function settle(state: GameState, now: number): Result {
  const events: GameEvent[] = []
  let next = state
  for (const island of ISLAND_IDS) {
    const garden = settleGarden(next.gardens[island], island, now, events)
    if (garden !== next.gardens[island]) next = { ...next, gardens: { ...next.gardens, [island]: garden } }
  }
  if (next.tutorial === 'water' && gardenOf(next).plots.some(isBlooming)) next = { ...next, tutorial: 'harvest' }

  const album = [...next.album]
  for (const island of ISLAND_IDS) {
    for (const visitor of visitorsOf(next.gardens[island], island)) {
      if (now < visitor.startsAt + TRAVEL_MS || album.includes(visitor.animal)) continue
      album.push(visitor.animal)
      events.push({ type: 'discovered', animal: visitor.animal })
    }
  }
  if (album.length !== next.album.length) next = { ...next, album }

  return { state: next, events }
}

/** Moves the player to another island, if it is open. */
export function travelTo(state: GameState, island: IslandId): GameState {
  return island === state.island || !isOpen(state.album, island) ? state : { ...state, island }
}

const refuse = ({ state, events }: Result): Result => ({
  state,
  events: [...events, { type: 'refused' }],
})

function withPlot(state: GameState, index: number, plot: Plot): GameState {
  const garden = gardenOf(state)
  const plots = garden.plots.map((p, i) => (i === index ? plot : p))
  return { ...state, gardens: { ...state.gardens, [state.island]: { ...garden, plots } } }
}

/** Buys a seed and plants it in an empty plot. Each island only grows its own plants. */
export function plantSeed(before: GameState, index: number, id: PlantId, now: number): Result {
  const current = settle(before, now)
  const { state, events } = current
  const growsHere = ISLANDS[state.island].plants.includes(id)
  if (!growsHere || gardenOf(state).plots[index] !== null || !canAfford(state, id)) return refuse(current)

  const next = withPlot(state, index, { id, stage: 0, wateredAt: null, bloomedAt: null })
  next.coins = state.coins - PLANTS[id].seedCost
  if (next.tutorial === 'plant') next.tutorial = 'water'
  return { state: next, events: [...events, { type: 'planted' }] }
}

/** Starts one stage of growth. Does nothing while the plant is already growing. */
export function waterPlot(before: GameState, index: number, now: number): Result {
  const current = settle(before, now)
  const { state, events } = current
  const plot = gardenOf(state).plots[index]
  if (!plot || !isThirsty(plot)) return current
  return {
    state: withPlot(state, index, { ...plot, wateredAt: now }),
    events: [...events, { type: 'watered' }],
  }
}

/** Sells a blooming plant and empties its plot. */
export function harvestPlot(before: GameState, index: number, now: number): Result {
  const current = settle(before, now)
  const { state, events } = current
  const plot = gardenOf(state).plots[index] ?? null
  if (!isBlooming(plot)) return current

  const coins = PLANTS[plot.id].reward
  const next = withPlot(state, index, null)
  next.coins = state.coins + coins
  next.tutorial = 'done'
  const garden = gardenOf(next)
  if (allBloomingSince(garden.plots, next.island) === null) {
    next.gardens = { ...next.gardens, [next.island]: { ...garden, secretSince: null } }
  }
  return { state: next, events: [...events, { type: 'harvested', coins }] }
}
