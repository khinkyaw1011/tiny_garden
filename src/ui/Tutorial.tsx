import { useGarden } from '../game/store'

const STEPS = [
  { id: 'plant', title: 'Plant', text: 'Tap a soil plot, then pick the free carrot seed.' },
  { id: 'water', title: 'Water', text: 'Tap your plant and water it. Water it again each time the blue drop shows.' },
  { id: 'harvest', title: 'Harvest', text: 'It is blooming! Wait for a visitor, then harvest it for coins.' },
] as const

export function Tutorial() {
  const step = useGarden((s) => s.game.tutorial)
  const skip = useGarden((s) => s.skipTutorial)
  const index = STEPS.findIndex((s) => s.id === step)
  const current = STEPS[index]
  if (!current) return null
  return (
    <section className="tutorial" aria-label="Tutorial" aria-live="polite">
      <div className="tutorial-head">
        <ol className="tutorial-steps" aria-hidden="true">
          {STEPS.map((s, i) => (
            <li key={s.id} className={i === index ? 'is-current' : i < index ? 'is-done' : ''}>{s.title}</li>
          ))}
        </ol>
        <button type="button" className="text-button" onClick={skip} aria-label="Skip tutorial">Skip</button>
      </div>
      <p>{current.text}</p>
    </section>
  )
}
