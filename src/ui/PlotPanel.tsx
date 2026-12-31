import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { ANIMALS, BLOOM_STAGE, GAME, ISLANDS, PLANTS, STAGES } from '../game/config'
import { canAfford, gardenOf, growthProgress, isBlooming, isThirsty, stageMs, type Plant } from '../game/logic'
import { useGarden } from '../game/store'
import { CoinIcon, PlantIcon } from './icons'

export function PlotPanel() {
  const selected = useGarden((s) => s.selected)
  const plot = useGarden((s) => (s.selected === null ? null : (gardenOf(s.game).plots[s.selected] ?? null)))
  const tutorial = useGarden((s) => s.game.tutorial)
  if (selected === null) {
    return tutorial === 'done' ? <p className="hint">Tap a plot to look after it</p> : null
  }
  return (
    <section className="panel" aria-label={`Plot ${selected + 1}`}>
      {plot ? <PlantCare plant={plot} /> : <SeedShop />}
    </section>
  )
}

function SeedShop() {
  const game = useGarden((s) => s.game)
  const plant = useGarden((s) => s.plant)
  const { plants } = ISLANDS[game.island]
  return (
    <>
      <PanelTitle>Seed shop</PanelTitle>
      <ul className="seeds" style={{ '--count': plants.length } as CSSProperties}>
        {plants.map((id) => {
          const { name, seedCost, reward, stageSeconds } = PLANTS[id]
          const affordable = canAfford(game, id)
          return (
            <li key={id}>
              <button type="button" className="seed" disabled={!affordable} onClick={() => plant(id)}>
                <PlantIcon id={id} size={44} />
                <span className="seed-name">{name}</span>
                <span className="price">
                  {seedCost === 0 ? 'Free' : <><CoinIcon size={16} /><span className="sr-only">Costs </span>{seedCost}</>}
                </span>
                <span className="seed-note">
                  {affordable
                    ? <>Sells for {reward}<br />{stageSeconds}s per stage</>
                    : <>Needs {seedCost - game.coins} more</>}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </>
  )
}

function PlantCare({ plant }: { plant: Plant }) {
  const water = useGarden((s) => s.water)
  const harvest = useGarden((s) => s.harvest)
  const now = useNow(plant.wateredAt !== null)
  const { name, reward, animal } = PLANTS[plant.id]
  const progress = growthProgress(plant, now)
  const secondsLeft = Math.max(1, Math.ceil(((1 - progress) * stageMs(plant.id)) / 1000))
  const nextStage = STAGES[Math.min(BLOOM_STAGE, plant.stage + 1)]
  const blooming = isBlooming(plant)
  const thirsty = isThirsty(plant)

  return (
    <>
      <PanelTitle>{name}</PanelTitle>
      <div className="care">
        <PlantIcon id={plant.id} size={56} />
        <div className="care-info">
          <ol className="stages" aria-label={`Stage: ${STAGES[plant.stage]}`}>
            {STAGES.map((stage, i) => {
              const fill = i <= plant.stage ? 1 : i === plant.stage + 1 ? progress : 0
              return (
                <li key={stage} className={i === plant.stage ? 'is-current' : ''}>
                  <span className="bar"><span style={{ transform: `scaleX(${fill})` }} /></span>
                  {stage}
                </li>
              )
            })}
          </ol>
          <p className="care-text">
            {blooming
              ? `In bloom. A ${ANIMALS[animal].name.toLowerCase()} visits after ${GAME.visitDelaySeconds} seconds.`
              : thirsty
                ? 'The soil is dry.'
                : `Growing into a ${nextStage}…`}
          </p>
        </div>
      </div>
      {blooming ? (
        <button type="button" className="main-button is-harvest" onClick={harvest}>
          Harvest for <CoinIcon size={20} /> {reward}
        </button>
      ) : (
        <button type="button" className="main-button" onClick={water} disabled={!thirsty}>
          {thirsty ? 'Water' : `Ready in ${secondsLeft}s`}
        </button>
      )}
    </>
  )
}

function PanelTitle({ children }: { children: string }) {
  const select = useGarden((s) => s.select)
  return (
    <div className="panel-title">
      <h2>{children}</h2>
      <button type="button" className="close" onClick={() => select(null)} aria-label="Close">×</button>
    </div>
  )
}

/** The current time, refreshed while something is growing. */
function useNow(active: boolean) {
  const [, refresh] = useState(0)
  const timer = useRef(0)
  useEffect(() => {
    if (!active) return
    timer.current = window.setInterval(() => refresh((n) => n + 1), 200)
    return () => window.clearInterval(timer.current)
  }, [active])
  return Date.now()
}
