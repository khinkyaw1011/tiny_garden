import { useEffect, useState } from 'react'
import { ISLANDS, levelOf } from '../game/config'
import { useGarden } from '../game/store'

/** Time for the picture to fade out before the islands are swapped. */
const FADE_MS = 700
/** Fades back in after this long even if the 3D picture never reports that it is ready. */
const PATIENCE_MS = 12_000

/** Covers the change of islands with a short boat trip. */
export function Voyage() {
  const heading = useGarden((s) => s.heading)
  const arrive = useGarden((s) => s.arrive)
  const land = useGarden((s) => s.land)
  // Keeps the words in place while the cover fades away.
  const [last, setLast] = useState(heading)
  if (heading && heading !== last) setLast(heading)

  useEffect(() => {
    if (!heading) return
    const swap = window.setTimeout(arrive, FADE_MS)
    const giveUp = window.setTimeout(land, PATIENCE_MS)
    return () => {
      window.clearTimeout(swap)
      window.clearTimeout(giveUp)
    }
  }, [heading, arrive, land])

  return (
    <div className={heading ? 'voyage is-on' : 'voyage'} data-island={last} role="status">
      {last && (
        <>
          <svg viewBox="0 0 120 110" width="150" height="138" aria-hidden="true">
            <path d="M58 12v58H20C22 44 36 22 58 12Z" fill="#fffaf2" />
            <path d="M66 24c18 10 30 26 32 46H66Z" fill="#ffd873" />
            <path d="M62 8v66" stroke="#a97f62" strokeWidth="4" strokeLinecap="round" />
            <path d="M12 76h96c-4 16-14 24-28 24H40c-14 0-24-8-28-24Z" fill="#ff9d94" />
            <path d="M12 76h96l-2 7H14Z" fill="#fffaf2" />
          </svg>
          <p>{heading ? `Level ${levelOf(last)}: ${ISLANDS[last].name}` : ''}</p>
        </>
      )}
    </div>
  )
}
