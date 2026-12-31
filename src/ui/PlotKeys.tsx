import { PLANTS, STAGES } from '../game/config'
import { gardenOf, isThirsty, type Plot } from '../game/logic'
import { useGarden } from '../game/store'

const describe = (plot: Plot) =>
  plot === null
    ? 'empty'
    : `${PLANTS[plot.id].name}, ${STAGES[plot.stage]}${isThirsty(plot) ? ', needs water' : ''}`

/** Buttons for keyboards and screen readers, which cannot reach the 3D plots. */
export function PlotKeys() {
  const plots = useGarden((s) => gardenOf(s.game).plots)
  const selected = useGarden((s) => s.selected)
  const select = useGarden((s) => s.select)
  const hover = useGarden((s) => s.hover)
  return (
    <nav className="sr-only" aria-label="Garden plots">
      {plots.map((plot, index) => (
        <button
          key={index}
          type="button"
          aria-pressed={selected === index}
          onClick={() => select(index)}
          onFocus={() => hover(index)}
          onBlur={() => hover(null)}
        >
          Plot {index + 1}: {describe(plot)}
        </button>
      ))}
    </nav>
  )
}
