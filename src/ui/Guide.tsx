import type { ReactNode } from 'react'
import { useGarden } from '../game/store'
import { AlbumIcon, AnimalIcon, BoatIcon, CoinIcon, DropIcon, IslandPicture, PlantIcon, ResetIcon, SoundIcon } from './icons'
import { Modal } from './Modal'

const STEPS: { title: string; text: string; picture: ReactNode }[] = [
  { title: 'Plant', text: 'Tap a soil plot and pick a seed. Carrot seeds are free.', picture: <PlantIcon id="carrot" size={50} /> },
  { title: 'Water', text: 'Tap your plant, then Water. Do it again each time you see a blue drop.', picture: <DropIcon size={46} /> },
  { title: 'Wait for a visitor', text: 'When a plant blooms, an animal comes to see it. Carrots bring a bunny!', picture: <AnimalIcon id="bunny" size={58} /> },
  { title: 'Harvest', text: 'Tap the blooming plant, then Harvest. Your coins buy new seeds.', picture: <CoinIcon size={46} /> },
  { title: 'Find the secret animal', text: 'Let every kind of plant on the island bloom at the same time.', picture: <span className="guide-secret">?</span> },
  { title: 'Level up', text: 'Find all the animals of an island and sail to the next one.', picture: <span className="guide-island"><IslandPicture id="beach" /></span> },
]

const BUTTONS: { icon: ReactNode; text: string }[] = [
  { icon: <BoatIcon />, text: 'Go to another island' },
  { icon: <AlbumIcon />, text: 'See the animals you found' },
  { icon: <SoundIcon muted={false} />, text: 'Sound on or off' },
  { icon: <ResetIcon />, text: 'Delete everything and start again' },
]

/** The user manual. It opens by itself in a new garden, and with the "?" button at any time. */
export function Guide({ onClose }: { onClose: () => void }) {
  const isNew = useGarden((s) => s.game.tutorial === 'plant')
  return (
    <Modal labelledBy="guide-title" onClose={onClose} className="guide">
      <h2 id="guide-title">How to play</h2>
      <ol className="guide-steps">
        {STEPS.map(({ title, text, picture }, i) => (
          <li key={title}>
            <span className="guide-picture" aria-hidden="true">{picture}</span>
            <span className="guide-text"><strong>{i + 1}. {title}</strong>{text}</span>
          </li>
        ))}
      </ol>
      <h3>The buttons</h3>
      <ul className="guide-buttons">
        {BUTTONS.map(({ icon, text }) => <li key={text}><span aria-hidden="true">{icon}</span>{text}</li>)}
      </ul>
      <h3>Look around</h3>
      <p>Drag to turn the island. Pinch or scroll to come closer.</p>
      <div className="stays"><button type="button" className="main-button" onClick={onClose}>{isNew ? 'Start gardening' : 'Back to the garden'}</button></div>
    </Modal>
  )
}
