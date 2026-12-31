import { useEffect } from 'react'
import { ANIMALS } from '../game/config'
import { useGarden } from '../game/store'
import { AnimalIcon } from './icons'

const SHOW_MS = 3500

/** Announces new animals one at a time. */
export function News() {
  const news = useGarden((s) => s.news)
  const dismiss = useGarden((s) => s.dismissNews)
  const animal = news[0]
  useEffect(() => {
    if (!animal) return
    const timer = window.setTimeout(dismiss, SHOW_MS)
    return () => window.clearTimeout(timer)
  }, [animal, dismiss])
  return (
    <div role="status" className="news-slot">
      {animal && (
        <div key={animal} className="news">
          <AnimalIcon id={animal} size={44} />
          <p><strong>{ANIMALS[animal].name}</strong> joined your album</p>
        </div>
      )}
    </div>
  )
}
