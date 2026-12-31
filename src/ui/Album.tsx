import { useState } from 'react'
import { ANIMALS, animalsOf, ISLAND_IDS, ISLANDS } from '../game/config'
import { foundOn } from '../game/logic'
import { useGarden } from '../game/store'
import { AnimalIcon, IslandPicture } from './icons'
import { Modal } from './Modal'

export function Album({ onClose }: { onClose: () => void }) {
  const album = useGarden((s) => s.game.album)
  const [page, setPage] = useState(useGarden((s) => s.game.island))
  const animals = animalsOf(page)
  return (
    <Modal labelledBy="album-title" onClose={onClose}>
      <h2 id="album-title">Animal album</h2>
      <div className="pages" role="group" aria-label="Islands">
        {ISLAND_IDS.map((id) => (
          <button key={id} type="button" aria-label={ISLANDS[id].name} aria-pressed={id === page} onClick={() => setPage(id)}>
            <IslandPicture id={id} />
          </button>
        ))}
      </div>
      <p className="page-name" aria-live="polite"><strong>{ISLANDS[page].name}</strong> {foundOn(album, page).length} of {animals.length} found</p>
      <ul className="album">
        {animals.map((id) =>
          album.includes(id) ? (
            <li key={id}>
              <AnimalIcon id={id} />
              <strong>{ANIMALS[id].name}</strong>
              <span>{ANIMALS[id].note}</span>
            </li>
          ) : (
            <li key={id} className="is-unknown">
              <span className="unknown" aria-label="Unknown animal">?</span>
              <span>Not found yet</span>
            </li>
          ),
        )}
      </ul>
      <button type="button" className="main-button" onClick={onClose}>Back to the garden</button>
    </Modal>
  )
}
