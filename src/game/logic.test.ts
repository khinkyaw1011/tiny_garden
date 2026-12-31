import { describe, expect, it } from 'vitest'
import { ANIMAL_IDS, animalsOf, BLOOM_STAGE, ISLAND_IDS, ISLANDS, PLANT_IDS, PLANTS, type IslandId, type PlantId } from './config'
import {
  gardenOf,
  harvestPlot,
  islandComplete,
  isOpen,
  isBlooming,
  isThirsty,
  newGame,
  plantSeed,
  settle,
  stageMs,
  travelTo,
  TRAVEL_MS,
  VISIT_DELAY_MS,
  visitorsOf,
  waterPlot,
  type GameState,
} from './logic'
import { parseSave, serializeSave } from './save'

const T0 = 1_800_000_000_000
const islandOf = (id: PlantId) => ISLAND_IDS.find((island) => ISLANDS[island].plants.includes(id))!
/** Standing on an island with plenty of coins. */
const rich = (coins = 1_000_000, island: IslandId = 'meadow'): GameState => ({ ...newGame(), coins, island })
const plotsOf = (state: GameState) => gardenOf(state).plots

/** Plants and waters until bloom. Returns the time of the bloom. */
function growToBloom(state: GameState, plot: number, id: PlantId, now: number) {
  let game = plantSeed(state, plot, id, now).state
  for (let i = 0; i < BLOOM_STAGE; i++) {
    game = waterPlot(game, plot, now).state
    now += stageMs(id)
    game = settle(game, now).state
  }
  return { game, now }
}

describe('growing', () => {
  it('grows one stage per watering, then the soil is dry', () => {
    let game = plantSeed(newGame(), 0, 'carrot', T0).state
    game = waterPlot(game, 0, T0).state
    game = settle(game, T0 + stageMs('carrot') - 1).state
    expect(plotsOf(game)[0]).toMatchObject({ stage: 0, wateredAt: T0 })
    game = settle(game, T0 + stageMs('carrot')).state
    expect(plotsOf(game)[0]).toMatchObject({ stage: 1, wateredAt: null })
    expect(isThirsty(plotsOf(game)[0]!)).toBe(true)
  })

  it('ignores watering while growing', () => {
    const game = waterPlot(plantSeed(newGame(), 0, 'carrot', T0).state, 0, T0).state
    expect(waterPlot(game, 0, T0 + 1000).state).toBe(game)
  })

  it('never kills or grows a dry plant, however long it waits', () => {
    const game = plantSeed(newGame(), 0, 'carrot', T0).state
    expect(settle(game, T0 + 1e10).state).toBe(game)
  })

  it('grows only one stage while the player is away', () => {
    const game = waterPlot(plantSeed(newGame(), 0, 'carrot', T0).state, 0, T0).state
    expect(plotsOf(settle(game, T0 + 1e10).state)[0]).toMatchObject({ stage: 1, wateredAt: null })
  })

  it('keeps blooming until harvested and dates the bloom by the clock, not the tick', () => {
    let { game, now } = growToBloom(newGame(), 0, 'carrot', T0)
    const bloomedAt = now
    game = settle(game, now + 1e10).state
    expect(plotsOf(game)[0]).toMatchObject({ stage: BLOOM_STAGE, bloomedAt })
    expect(waterPlot(game, 0, now + 1e10).state).toBe(game)
  })

  it('does not freeze when the clock moves back', () => {
    const game = waterPlot(plantSeed(newGame(), 0, 'carrot', T0).state, 0, T0).state
    const back = T0 - 1e9
    const fixed = settle(game, back).state
    expect(plotsOf(settle(fixed, back + stageMs('carrot')).state)[0]!.stage).toBe(1)
  })
})

describe('coins', () => {
  it('starts at 0 with free carrots only', () => {
    const game = newGame()
    expect(game.coins).toBe(0)
    for (const id of ISLANDS.meadow.plants) {
      const { state, events } = plantSeed(game, 0, id, T0)
      expect(plotsOf(state)[0] !== null).toBe(id === 'carrot')
      expect(state.coins).toBe(0)
      if (id !== 'carrot') expect(events).toContainEqual({ type: 'refused' })
    }
  })

  it.each(PLANT_IDS)('allows %s at the exact price and refuses it one coin short', (id) => {
    const { seedCost } = PLANTS[id]
    expect(plantSeed(rich(seedCost, islandOf(id)), 0, id, T0).state.coins).toBe(0)
    if (seedCost > 0) {
      const poor = rich(seedCost - 1, islandOf(id))
      expect(plantSeed(poor, 0, id, T0).state).toBe(poor)
    }
  })

  it('pays once, empties the plot and refuses early harvests', () => {
    const early = plantSeed(newGame(), 0, 'carrot', T0).state
    expect(harvestPlot(early, 0, T0).state).toBe(early)
    const { game, now } = growToBloom(newGame(), 0, 'carrot', T0)
    const once = harvestPlot(game, 0, now).state
    expect(once.coins).toBe(PLANTS.carrot.reward)
    expect(plotsOf(once)[0]).toBeNull()
    expect(harvestPlot(once, 0, now).state).toBe(once)
  })

  it('does not charge for an occupied plot', () => {
    const game = plantSeed(rich(), 0, 'tulip', T0).state
    expect(plantSeed(game, 0, 'pumpkin', T0).state).toBe(game)
  })
})

describe('animals', () => {
  it.each(PLANT_IDS)('brings the right animal to %s 5 seconds after it blooms', (id) => {
    const { game, now } = growToBloom(rich(1_000_000, islandOf(id)), 4, id, T0)
    expect(visitorsOf(gardenOf(game), game.island)).toEqual([
      { key: `4-${now}`, animal: PLANTS[id].animal, plot: 4, startsAt: now + 5000 },
    ])
    const arrives = now + VISIT_DELAY_MS + TRAVEL_MS
    expect(settle(game, arrives - 1).state.album).toEqual([])
    const met = settle(game, arrives)
    expect(met.state.album).toEqual([PLANTS[id].animal])
    // The second look must not announce it again.
    expect(settle(met.state, arrives + 1000).events).toEqual([])
    expect(visitorsOf(gardenOf(harvestPlot(met.state, 4, arrives).state), game.island)).toEqual([])
  })

  function bloomAll(island: IslandId, ids: readonly PlantId[]) {
    let game = rich(1_000_000, island)
    let now = T0
    ids.forEach((id, i) => ({ game, now } = growToBloom(game, i, id, now)))
    return { game, now }
  }

  it.each(ISLAND_IDS)('brings the secret animal of the %s only when all its plants bloom together', (island) => {
    const { plants, secret } = ISLANDS[island]
    let { game, now } = bloomAll(island, plants.slice(0, -1))
    expect(settle(game, now + 1e6).state.album).not.toContain(secret)
    ;({ game, now } = growToBloom(game, 8, plants.at(-1)!, now))
    expect(gardenOf(game).secretSince).toBe(now)
    const { album } = settle(game, now + VISIT_DELAY_MS + TRAVEL_MS).state
    expect(album).toHaveLength(animalsOf(island).length)
    expect(islandComplete(album, island)).toBe(true)
  })

  it('sends the fox home when one type is gone, but not for a spare', () => {
    let { game, now } = bloomAll('meadow', ISLANDS.meadow.plants)
    const { secretSince } = gardenOf(game)
    ;({ game, now } = growToBloom(game, 8, 'carrot', now))
    game = harvestPlot(game, 0, now).state
    expect(gardenOf(game).secretSince).toBe(secretSince)
    game = harvestPlot(game, 8, now).state
    expect(gardenOf(game).secretSince).toBeNull()
  })
})

describe('islands', () => {
  const met = (...islands: IslandId[]) => islands.flatMap(animalsOf)

  it('gives every plant and animal exactly one home, and every island a free first seed', () => {
    expect(ISLAND_IDS.flatMap((id) => ISLANDS[id].plants)).toEqual([...PLANT_IDS])
    expect(met(...ISLAND_IDS)).toEqual([...ANIMAL_IDS])
    for (const id of ISLAND_IDS) expect(PLANTS[ISLANDS[id].plants[0]!].seedCost).toBe(0)
  })

  it('opens one island at a time, once every animal before it is found', () => {
    const open = (album: ReturnType<typeof met>) => ISLAND_IDS.filter((id) => isOpen(album, id))
    expect(open([])).toEqual(['meadow'])
    expect(open(met('meadow').slice(1))).toEqual(['meadow'])
    expect(open(met('meadow'))).toEqual(['meadow', 'beach'])
    // Animals from later islands never open anything by themselves.
    expect(open(met('beach'))).toEqual(['meadow'])
    expect(open(met('meadow', 'beach'))).toEqual(['meadow', 'beach', 'snow'])
    expect(open(met('meadow', 'beach', 'snow'))).toEqual(['meadow', 'beach', 'snow', 'forest'])
    expect(open(met(...ISLAND_IDS))).toEqual([...ISLAND_IDS])
  })

  it('refuses to travel to a closed island', () => {
    const game = newGame()
    expect(travelTo(game, 'beach')).toBe(game)
    expect(travelTo({ ...game, album: met('meadow') }, 'beach').island).toBe('beach')
  })

  it('only grows the plants of the island', () => {
    const game = rich(10_000, 'beach')
    expect(plantSeed(game, 0, 'carrot', T0).state).toBe(game)
    expect(plantSeed(game, 0, 'hibiscus', T0).state.gardens.beach.plots[0]?.id).toBe('hibiscus')
  })

  it('shares coins, but keeps each garden and lets it grow while the player is away', () => {
    let game: GameState = { ...rich(100), album: met('meadow') }
    game = waterPlot(plantSeed(game, 2, 'tulip', T0).state, 2, T0).state
    game = travelTo(game, 'beach')
    expect(game.coins).toBe(90)
    expect(plotsOf(game)[2]).toBeNull()
    const { state, events } = settle(game, T0 + stageMs('tulip'))
    expect(events).toEqual([{ type: 'grew', bloomed: false, island: 'meadow' }])
    expect(state.gardens.meadow.plots[2]).toMatchObject({ id: 'tulip', stage: 1 })
  })
})

it('moves the tutorial from plant to water to harvest to done', () => {
  let game = newGame()
  expect(game.tutorial).toBe('plant')
  game = plantSeed(game, 0, 'carrot', T0).state
  expect(game.tutorial).toBe('water')
  const grown = growToBloom(newGame(), 0, 'carrot', T0)
  expect(grown.game.tutorial).toBe('harvest')
  expect(harvestPlot(grown.game, 0, grown.now).state.tutorial).toBe('done')
})

describe('saving', () => {
  it('restores the same garden', () => {
    let { game, now } = growToBloom(rich(77), 3, 'tulip', T0)
    game = waterPlot(plantSeed(game, 5, 'carrot', now).state, 5, now).state
    expect(parseSave(serializeSave(game), now)).toEqual(game)
  })

  it('restores all islands and where the player was', () => {
    let game: GameState = travelTo({ ...rich(500), album: animalsOf('meadow') }, 'beach')
    game = waterPlot(plantSeed(game, 1, 'pineapple', T0).state, 1, T0).state
    expect(parseSave(serializeSave(game), T0)).toEqual(game)
    // Without the animals that open it, the beach is closed again.
    expect(parseSave(serializeSave({ ...game, album: [] }), T0).island).toBe('meadow')
  })

  it('turns a save from before the islands into the meadow', () => {
    const tulip = { id: 'tulip', stage: BLOOM_STAGE, wateredAt: null, bloomedAt: T0 - 5000 }
    const old = { version: 1, plots: [tulip], coins: 10, album: animalsOf('meadow'), foxSince: T0 - 9000, tutorial: 'done', celebrated: true }
    const game = parseSave(JSON.stringify(old), T0)
    expect(game.gardens.meadow.plots[0]).toEqual(tulip)
    expect(game.gardens.meadow.secretSince).toBe(T0 - 9000)
    expect(game).toMatchObject({ island: 'meadow', coins: 10, album: animalsOf('meadow'), tutorial: 'done', celebrated: [] })
    expect(isOpen(game.album, 'beach')).toBe(true)
  })

  it.each(ISLAND_IDS)('keeps the plants of the %s', (island) => {
    const { game, now } = growToBloom(rich(5, island), 2, ISLANDS[island].plants[0]!, T0)
    expect(parseSave(serializeSave(game), now).gardens[island]).toEqual(game.gardens[island])
  })

  it.each([3, 5, 10])('keeps a save from when there were only %i islands', (count) => {
    const gardens = Object.fromEntries(ISLAND_IDS.slice(0, count).map((id) => [id, newGame().gardens[id]]))
    const album = animalsOf('meadow')
    const old = { ...newGame(), version: 2, island: 'beach', gardens, coins: 42, album, celebrated: ['meadow'] }
    expect(parseSave(JSON.stringify(old), T0)).toEqual({ ...newGame(), island: 'beach', coins: 42, album, celebrated: ['meadow'] })
  })

  it.each([null, '', '{', 'null', '[]', '42', '{"version":99}'])('starts fresh from %s', (text) => {
    expect(parseSave(text, T0)).toEqual(newGame())
  })

  it('repairs damaged values', () => {
    const game = parseSave(
      JSON.stringify({
        version: 1,
        coins: -50,
        plots: [{ id: 'dinosaur' }, { id: 'tulip', stage: 99 }, { id: 'carrot', stage: 0, wateredAt: T0 * 2 }],
        album: ['bunny', 'bunny', 'dinosaur'],
        tutorial: 7,
      }),
      T0,
    )
    expect(game.coins).toBe(0)
    expect(plotsOf(game)).toHaveLength(9)
    expect(plotsOf(game)[0]).toBeNull()
    expect(plotsOf(game)[1]).toMatchObject({ stage: BLOOM_STAGE, bloomedAt: T0 })
    expect(plotsOf(game)[2]).toMatchObject({ wateredAt: T0 })
    expect(game.album).toEqual(['bunny'])
    expect(game.tutorial).toBe('plant')
  })
})

it('can be finished from an empty garden using only earned coins', () => {
  let game = newGame()
  let now = T0
  const minutes: string[] = []
  for (const island of ISLAND_IDS) {
    const { plants } = ISLANDS[island]
    const began = now
    // Nothing is carried over, so every island also works for a player who arrives with 0 coins.
    game = { ...travelTo(game, island), coins: 0 }
    expect(game.island).toBe(island)
    let steps = 0
    while (!islandComplete(game.album, island) && steps++ < 9000) {
      now += 1000
      game = settle(game, now).state
      for (let i = 0; i < plotsOf(game).length; i++) {
        const plot = plotsOf(game)[i]
        if (plot && isThirsty(plot)) game = waterPlot(game, i, now).state
        // The first plots collect one of each type for the secret animal, the rest earn coins.
        if (plot && isBlooming(plot) && i >= plants.length) game = harvestPlot(game, i, now).state
        if (plotsOf(game)[i] === null) game = plantSeed(game, i, plants[i] ?? plants[0]!, now).state
        expect(game.coins).toBeGreaterThanOrEqual(0)
      }
    }
    expect(islandComplete(game.album, island)).toBe(true)
    minutes.push(`${island} ${((now - began) / 60000).toFixed(1)}`)
  }
  expect(game.album).toHaveLength(ANIMAL_IDS.length)
  console.info(`Minutes per island: ${minutes.join(', ')}`)
})
