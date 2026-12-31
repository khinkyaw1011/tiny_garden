import { useEffect, useRef } from 'react'
import { animalsOf, ISLAND_IDS, ISLANDS, levelOf } from '../game/config'
import { foundOn, isOpen } from '../game/logic'
import { useGarden } from '../game/store'
import { IslandPicture, LockIcon } from './icons'
import { Modal } from './Modal'

/** The map: go to any open island, or see what opens the next one. */
export function Islands({ onClose }: { onClose: () => void }) {
  const here = useGarden((s) => s.game.island)
  const album = useGarden((s) => s.game.album)
  const sail = useGarden((s) => s.sail)
  const list = useRef<HTMLUListElement>(null)
  // All islands do not fit on one screen, so start at the one you are on.
  useEffect(() => {
    list.current?.querySelector('[aria-current]')?.scrollIntoView({ block: 'center' })
  }, [])
  return (
    <Modal labelledBy="islands-title" onClose={onClose}>
      <h2 id="islands-title">Where to?</h2>
      <p>Your plants keep growing while you are away.</p>
      <ul className="islands" ref={list}>
        {ISLAND_IDS.map((id, i) => {
          const open = isOpen(album, id)
          const before = ISLAND_IDS[i - 1]
          return (
            <li key={id}>
              <button
                type="button"
                className="island"
                disabled={!open}
                aria-current={id === here || undefined}
                onClick={() => {
                  sail(id)
                  onClose()
                }}
              >
                <span className="island-picture">
                  <IslandPicture id={id} />
                  {!open && <span className="lock"><LockIcon size={30} /></span>}
                </span>
                <span className="island-text">
                  <span className="island-level">Level {levelOf(id)}</span>
                  <strong>{ISLANDS[id].name}</strong>
                  <span>
                    {open || !before
                      ? `${foundOn(album, id).length} of ${animalsOf(id).length} animals found`
                      : `Find all ${animalsOf(before).length} animals of the ${ISLANDS[before].name.toLowerCase()} first`}
                  </span>
                </span>
                {id === here && <span className="here">You are here</span>}
              </button>
            </li>
          )
        })}
      </ul>
      <div className="stays"><button type="button" className="main-button" onClick={onClose}>Back to the garden</button></div>
    </Modal>
  )
}
