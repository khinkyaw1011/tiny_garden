import { animalsOf, ISLANDS, levelOf } from '../game/config'
import { foundOn } from '../game/logic'
import { useGarden } from '../game/store'
import { AlbumIcon, BoatIcon, CoinIcon, HelpIcon, ResetIcon, SoundIcon } from './icons'

export function TopBar({ albumLabel, newIsland, onAlbum, onIslands, onReset, onGuide }: {
  albumLabel: string
  /** Draws attention to the boat when there is an island the player has not tried yet. */
  newIsland: boolean
  onAlbum: () => void
  onIslands: () => void
  onReset: () => void
  onGuide: () => void
}) {
  const coins = useGarden((s) => s.game.coins)
  const muted = useGarden((s) => s.muted)
  const toggleMute = useGarden((s) => s.toggleMute)
  return (
    <header className="top-bar">
      <div className="chip coins" aria-label={`${coins} coins`} role="status">
        <CoinIcon />
        {/* The key restarts the little pop whenever the amount changes. */}
        <span key={coins} className="pop">{coins}</span>
      </div>
      <div className="level-row">
        <Level />
        <button type="button" className="chip icon-only" onClick={onGuide} aria-label="How to play" title="How to play">
          <HelpIcon />
        </button>
      </div>
      <div className="top-actions">
        <button type="button" className="chip icon-only" onClick={onIslands} aria-label={newIsland ? 'Islands, a new one is open' : 'Islands'} title="Islands">
          <BoatIcon />
          {newIsland && <span className="new-dot" />}
        </button>
        <button type="button" className="chip" onClick={onAlbum} aria-label={`Animal album, ${albumLabel} found`}>
          <AlbumIcon />
          <span>{albumLabel}</span>
        </button>
        <button type="button" className="chip icon-only" onClick={toggleMute} aria-pressed={muted} aria-label="Mute sounds" title={muted ? 'Sound is off' : 'Sound is on'}>
          <SoundIcon muted={muted} />
        </button>
        <button type="button" className="chip icon-only" onClick={onReset} aria-label="Reset garden" title="Reset garden">
          <ResetIcon />
        </button>
      </div>
    </header>
  )
}

/** Fills up with every animal found on this island. A full bar means the next level is open. */
function Level() {
  const island = useGarden((s) => s.game.island)
  const found = useGarden((s) => foundOn(s.game.album, s.game.island).length)
  const all = animalsOf(island).length
  return (
    <div className="chip level" role="img" aria-label={`Level ${levelOf(island)}, ${ISLANDS[island].name}: ${found} of ${all} animals found`}>
      <span>Level {levelOf(island)}</span>
      <span className="level-steps">
        {Array.from({ length: all }, (_, i) => <i key={`${island}-${i}`} className={i < found ? 'is-found' : ''} />)}
      </span>
    </div>
  )
}
