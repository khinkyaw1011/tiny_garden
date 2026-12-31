import { useEffect, type CSSProperties } from 'react'
import { ANIMAL_IDS, animalsOf, ISLAND_IDS, ISLANDS, levelOf, type IslandId } from '../game/config'
import { playSound } from '../game/sound'
import { useGarden } from '../game/store'
import { AnimalIcon } from './icons'
import { Modal } from './Modal'

const COLORS = ['#f9c5d6', '#ffd873', '#a9d6ec', '#b5dfa0', '#cbbcf0', '#f9b27c']

/** Shown once for every island, as soon as all its animals have been found. */
export function Celebration({ island }: { island: IslandId }) {
  const finish = useGarden((s) => s.finishCelebration)
  const sail = useGarden((s) => s.sail)
  const next = ISLAND_IDS[ISLAND_IDS.indexOf(island) + 1]
  const guests = next ? animalsOf(island) : ANIMAL_IDS
  useEffect(() => playSound('celebrate'), [])
  return (
    <Modal labelledBy="celebration-title" onClose={finish} className="celebration">
      <div className="confetti" aria-hidden="true">
        {Array.from({ length: 36 }, (_, i) => (
          <i
            key={i}
            style={{
              left: `${(i * 37) % 100}%`,
              background: COLORS[i % COLORS.length],
              '--delay': `${(i * 0.17) % 2.6}s`,
              '--turn': `${i % 2 ? 420 : -380}deg`,
            } as CSSProperties}
          />
        ))}
      </div>
      <div className={next ? 'parade' : 'parade is-everyone'}>
        {guests.map((id) => <AnimalIcon key={id} id={id} size={next ? 58 : 31} />)}
      </div>
      <h2 id="celebration-title">{next ? 'Level up!' : 'All levels complete!'}</h2>
      {next && (
        <p className="level-change">
          <span>Level {levelOf(island)}</span>
          <svg viewBox="0 0 24 24" width="22" height="22" role="img" aria-label="to"><path d="M4 12h15m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          <span className="is-new">Level {levelOf(next)}</span>
        </p>
      )}
      {next ? (
        <>
          <p>The {ISLANDS[island].name.toLowerCase()} is full: all {guests.length} animals came to visit. The {ISLANDS[next].name.toLowerCase()} is open now, with new plants and new animals.</p>
          <div className="modal-actions">
            <button
              type="button"
              className="main-button is-harvest"
              onClick={() => {
                finish()
                sail(next)
              }}
            >
              Sail to the {ISLANDS[next].name.toLowerCase()}
            </button>
            <button type="button" className="main-button is-quiet" onClick={finish}>Stay a little longer</button>
          </div>
        </>
      ) : (
        <>
          <p>All {guests.length} animals came to visit your {ISLAND_IDS.length} islands. Your gardens are the best place in the whole sea.</p>
          <button type="button" className="main-button is-harvest" onClick={finish}>Keep gardening</button>
        </>
      )}
    </Modal>
  )
}
